mod store;
use pzprst::{Board, Options, Transform};
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value};
use std::{
    collections::{BTreeMap, HashMap},
    env,
    io::{self, BufRead, BufReader, Write},
    path::PathBuf,
    process::{Child, Command, Stdio},
};
use store::Store;
type Result<T> = std::result::Result<T, Box<dyn std::error::Error>>;

#[derive(Default, Serialize, Deserialize)]
struct Record {
    #[serde(default)]
    id: usize,
    #[serde(default)]
    schema: String,
    width: Option<usize>,
    height: Option<usize>,
    problem: String,
    solution: Option<String>,
    #[serde(default)]
    source: String,
    #[serde(default)]
    info: Map<String, Value>,
    #[serde(skip_serializing)]
    legacy: Option<String>,
    #[serde(skip_serializing)]
    genre: Option<String>,
}

// Reuse one Node process for varieties not yet ported to Rust.
#[derive(Default)]
struct Codec(Option<(Child, BufReader<std::process::ChildStdout>)>);
impl Codec {
    fn normalize(&mut self, row: &mut Record, names: &HashMap<String, String>) -> Result<String> {
        match row.schema.as_str() {
            "pk-text" => {
                let genre = row.genre.take().ok_or("pk-text needs a genre")?;
                if !genre.chars().all(|c| c.is_ascii_alphanumeric()) || genre.is_empty() {
                    return Err("invalid genre".into());
                }
                row.problem = text_body(&row.problem);
                let mut header = row.problem.split_whitespace();
                let h: usize = header.next().ok_or("missing height")?.parse()?;
                row.height = Some(h);
                row.width = Some(header.next().ok_or("missing width")?.parse()?);
                return Ok(genre);
            }
            "" | "pzpr-url" => (),
            _ => return Err(format!("unknown schema {}", row.schema).into()),
        }
        let pid = self.native(row)?;
        Ok(names
            .get(&pid)
            .ok_or_else(|| format!("unmapped PID {pid}"))?
            .clone())
    }

    fn native(&mut self, row: &mut Record) -> Result<String> {
        row.schema = "pzpr-url".into();
        match Board::from_url(&row.problem, &Options::default()) {
            Ok(board) => {
                row.problem = board.to_url()?;
                row.width = Some(board.cols());
                row.height = Some(board.rows());
                Ok(board.pid().into())
            }
            Err(pzprst::Error::UnsupportedPuzzle(_)) => {
                if self.0.is_none() {
                    let mut child = Command::new("node")
                        .args(["-e", include_str!("fallback.cjs")])
                        .stdin(Stdio::piped())
                        .stdout(Stdio::piped())
                        .spawn()?;
                    let out = BufReader::new(child.stdout.take().unwrap());
                    self.0 = Some((child, out));
                }
                let (child, out) = self.0.as_mut().unwrap();
                writeln!(
                    child.stdin.as_mut().unwrap(),
                    "{}",
                    serde_json::to_string(&row.problem)?
                )?;
                let mut line = String::new();
                out.read_line(&mut line)?;
                let (pid, body, w, h): (String, String, usize, usize) =
                    serde_json::from_str(&line)?;
                row.problem = body;
                row.width = Some(w);
                row.height = Some(h);
                Ok(pid)
            }
            Err(e) => Err(e.into()),
        }
    }
}

fn text_body(input: &str) -> String {
    input
        .trim()
        .lines()
        .map(|line| line.split_whitespace().collect::<Vec<_>>().join(" "))
        .collect::<Vec<_>>()
        .join("\n")
}

fn key(row: &Record) -> Result<(String, String)> {
    let body = match row.schema.as_str() {
        "pzpr-url" => native_key(&row.problem)?,
        "pk-text" => text_body(&row.problem),
        _ => return Err(format!("unknown schema {}", row.schema).into()),
    };
    Ok((row.schema.clone(), body))
}

fn native_key(body: &str) -> Result<String> {
    if !body.starts_with("slither/") && !body.starts_with("mashu/") {
        return Ok(body.into());
    }
    let b = Board::from_url(body, &Options::default())?;
    let mut best = body.to_owned();
    for t in Transform::ALL.into_iter().skip(1) {
        best = best.min(b.transform(t).to_url()?);
    }
    Ok(best)
}

impl Record {
    fn add_source(&mut self, s: String) {
        if s.is_empty() || self.source == s {
            return;
        }
        if self.source.is_empty() {
            self.source = s;
            return;
        }
        let sources = self
            .info
            .entry("sources")
            .or_insert_with(|| Value::Array(vec![]))
            .as_array_mut()
            .unwrap();
        let value = Value::String(s);
        if !sources.contains(&value) {
            sources.push(value)
        }
    }

    fn merge(&mut self, mut other: Record) -> Result<bool> {
        self.add_source(other.source);
        if let Some(Value::Array(extra)) = other.info.remove("sources") {
            for s in extra {
                if let Value::String(s) = s {
                    self.add_source(s)
                }
            }
        }
        for (k, v) in other.info {
            self.info.entry(k).or_insert(v);
        }
        if self.solution.is_some() || other.solution.is_none() {
            return Ok(false);
        }
        if self.schema == "pk-text" || self.problem == other.problem {
            self.solution = other.solution
        } else {
            let b = Board::from_state(other.solution.as_deref().unwrap(), &Options::default())?;
            for t in Transform::ALL {
                let moved = b.transform(t);
                if moved.to_url()? == self.problem {
                    self.solution = Some(moved.to_state()?);
                    return Ok(true);
                }
            }
            return Err("cannot align solution".into());
        }
        Ok(true)
    }
}

fn main() -> Result<()> {
    let mut args = env::args().skip(1);
    let command = args.next().unwrap_or_default();
    let root = env::var_os("PK_DATA")
        .map(PathBuf::from)
        .unwrap_or_else(|| "assets/data".into());
    let names: HashMap<String, String> = serde_json::from_str(include_str!("pids.json"))?;
    let mut codec = Codec::default();
    if command == "lookup" {
        let arg = args.next().ok_or("missing URL or --text")?;
        let mut row = if arg == "--text" {
            Record {
                schema: "pk-text".into(),
                genre: args.next(),
                problem: io::read_to_string(io::stdin())?,
                ..Default::default()
            }
        } else {
            Record {
                problem: arg,
                ..Default::default()
            }
        };
        let name = codec.normalize(&mut row, &names)?;
        let target = key(&row)?;
        for r in Store::load(&root.join(&name), &name)?.rows {
            if key(&r)? == target {
                println!("{name}\t{}", r.id);
                return Ok(());
            }
        }
        println!("{name}\tnew");
        return Ok(());
    }
    if command == "dedupe" {
        let name = args.next().ok_or("missing dataset name")?;
        if name.is_empty()
            || !name.chars().all(|c| c.is_ascii_alphanumeric())
            || !root.join(&name).is_dir()
        {
            return Err("unknown dataset".into());
        }
        let dir = root.join(&name);
        let mut db = Store::load(&dir, &name)?;
        db.dedupe()?;
        if args.any(|a| a == "--write") && !db.rows.is_empty() {
            db.save(&dir, &name)?
        }
        return Ok(());
    }
    if command != "import" {
        return Err("usage: pkdata lookup URL | pkdata lookup --text NAME < problem.txt | pkdata dedupe NAME [--write] | pkdata import [--write] < input.jsonl".into());
    }
    let write = args.any(|a| a == "--write");
    let mut groups: BTreeMap<String, Vec<Record>> = BTreeMap::new();
    for line in io::stdin().lock().lines() {
        let mut r: Record = serde_json::from_str(&line?)?;
        let name = codec
            .normalize(&mut r, &names)
            .map_err(|e| format!("{}: {e}", r.problem))?;
        groups.entry(name).or_default().push(r);
    }
    eprintln!(
        "{}\tadded\tmerged\tfilled\ttotal\tsolved",
        if write { "write" } else { "preview" }
    );
    for (name, rows) in groups {
        let dir = root.join(&name);
        let mut db = Store::load(&dir, &name)?;
        let mut index = HashMap::new();
        for (i, r) in db.rows.iter().enumerate() {
            index.entry(key(r)?).or_insert(i);
        }
        let (mut added, mut merged, mut filled) = (0, 0, 0);
        for mut r in rows {
            let k = key(&r)?;
            let legacy = r.legacy.take();
            let id = if let Some(&i) = index.get(&k) {
                merged += 1;
                let old = &mut db.rows[i];
                if old.merge(r)? {
                    filled += 1
                }
                old.id
            } else {
                added += 1;
                index.insert(k, db.rows.len());
                r.id = db.next;
                db.next += 1;
                db.rows.push(r);
                db.next - 1
            };
            if let Some(old) = legacy {
                println!("{old}\t{name}\t{id}")
            }
        }
        eprintln!(
            "{name}\t{added}\t{merged}\t{filled}\t{}\t{}",
            db.rows.len(),
            db.rows.iter().filter(|r| r.solution.is_some()).count()
        );
        if write {
            db.save(&dir, &name)?;
        }
    }
    Ok(())
}

#[test]
fn merge_rotated_solution_across_shards() -> Result<()> {
    let state="K6gqKCoz5spNLM4o5TLjMuPSU0BAJI4hiGMEZhhBZIwUDBUgQlyG2PWAZQzA0FCBy0ABBrlAfBBEZ8IVIGmDSEKUoXMMiFEGAA";
    let moved = Board::from_state(state, &Options::default())?.transform(Transform::Rot90);
    let dir = env::temp_dir().join(format!("pkdata-{}", std::process::id()));
    std::fs::create_dir_all(&dir)?;
    let first = serde_json::json!({"id":4,"problem":"mashu/6/6/00016f769000","source":"a","height":6,"width":6,"schema":"pzpr-url"});
    let second = serde_json::json!({"id":8,"schema":"pzpr-url","problem":moved.to_url()?,"solution":moved.to_state()?,"source":"b"});
    std::fs::write(dir.join("Masyu_dataset_000.jsonl"), first.to_string())?;
    std::fs::write(dir.join("Masyu_dataset_001.jsonl"), second.to_string())?;
    let mut db = Store::load(&dir, "Masyu")?;
    db.dedupe()?;
    db.save(&dir, "Masyu")?;
    let result = Store::load(&dir, "Masyu")?;
    assert_eq!(result.rows.len(), 1);
    let row = &result.rows[0];
    assert_eq!(row.id, 4);
    assert_eq!(row.info["sources"][0], "b");
    let restored = Board::from_state(row.solution.as_deref().unwrap(), &Options::default())?;
    assert_eq!(
        restored.to_fileio()?,
        Board::from_state(state, &Options::default())?.to_fileio()?
    );
    assert_eq!(
        std::fs::metadata(dir.join("Masyu_dataset_001.jsonl"))?.len(),
        0
    );
    std::fs::remove_dir_all(dir)?;
    Ok(())
}
