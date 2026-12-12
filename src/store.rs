use crate::{key, Record, Result};
use serde::Serialize;
use std::{
    collections::{BTreeSet, HashMap},
    fs,
    path::Path,
};

#[derive(Serialize)]
struct Shard {
    file: String,
    count: usize,
}

#[derive(Serialize)]
struct Manifest<'a> {
    name: &'a str,
    count_pbl: usize,
    count_sol: usize,
    size_min: Option<[usize; 2]>,
    size_max: Option<[usize; 2]>,
    count_spec: usize,
    shards: Vec<Shard>,
}

#[derive(Default)]
pub struct Store {
    pub rows: Vec<Record>,
    // Each end offset preserves the original shard boundary on append.
    ends: Vec<(String, usize)>,
    pub next: usize,
    next_shard: usize,
}

impl Store {
    pub fn load(dir: &Path, name: &str) -> Result<Self> {
        let mut db = Self::default();
        if !dir.exists() {
            return Ok(db);
        }
        let prefix = format!("{name}_dataset_");
        let mut files = vec![];
        for entry in fs::read_dir(dir)? {
            let file = entry?.file_name().to_string_lossy().into_owned();
            if let Some(n) = file
                .strip_prefix(&prefix)
                .and_then(|s| s.strip_suffix(".jsonl"))
            {
                files.push((n.parse::<usize>()?, file));
            }
        }
        files.sort();
        for (n, file) in files {
            db.next_shard = n + 1;
            for line in fs::read_to_string(dir.join(&file))?.lines() {
                let row: Record = serde_json::from_str(line)?;
                db.next = db.next.max(row.id + 1);
                db.rows.push(row);
            }
            db.ends.push((file, db.rows.len()));
        }
        Ok(db)
    }

    pub fn dedupe(&mut self) -> Result<()> {
        let mut kept = HashMap::new();
        let mut removed = BTreeSet::new();
        for i in 0..self.rows.len() {
            let k = key(&self.rows[i].problem)?;
            let index = kept.entry(k).or_insert(i);
            if *index == i {
                continue;
            }
            let mut drop = i;
            if self.rows[i].id < self.rows[*index].id {
                std::mem::swap(index, &mut drop);
            }
            let old = std::mem::take(&mut self.rows[drop]);
            println!("{} -> {}", old.id, self.rows[*index].id);
            self.rows[*index].merge(old)?;
            removed.insert(drop);
        }
        for (_, end) in &mut self.ends {
            *end -= removed.range(..*end).count();
        }
        let mut i = 0;
        self.rows.retain(|_| {
            i += 1;
            !removed.contains(&(i - 1))
        });
        Ok(())
    }

    pub fn save(&self, dir: &Path, name: &str) -> Result<()> {
        fs::create_dir_all(dir)?;
        let mut start = 0;
        let mut shards = vec![];
        for (i, (file, end)) in self.ends.iter().enumerate() {
            let stop = if i + 1 == self.ends.len() {
                (start + 500).min(self.rows.len())
            } else {
                *end
            };
            shards.push(Shard {
                file: file.clone(),
                count: stop - start,
            });
            start = stop;
        }
        let mut n = self.next_shard;
        while start < self.rows.len() {
            let count = 500.min(self.rows.len() - start);
            shards.push(Shard {
                file: format!("{name}_dataset_{n:03}.jsonl"),
                count,
            });
            start += count;
            n += 1;
        }
        let mut offset = 0;
        for shard in &shards {
            let mut output = vec![];
            for row in &self.rows[offset..offset + shard.count] {
                serde_json::to_writer(&mut output, row)?;
                output.push(b'\n');
            }
            let path = dir.join(&shard.file);
            if fs::read(&path).ok().as_ref() != Some(&output) {
                fs::write(path, output)?;
            }
            offset += shard.count;
        }
        let sizes: BTreeSet<_> = self
            .rows
            .iter()
            .filter_map(|r| {
                let (h, w) = (r.height?, r.width?);
                Some((h * w, [h, w]))
            })
            .collect();
        let summary = Manifest {
            name,
            count_pbl: self.rows.len(),
            count_sol: self.rows.iter().filter(|r| r.solution.is_some()).count(),
            size_min: sizes.first().map(|x| x.1),
            size_max: sizes.last().map(|x| x.1),
            count_spec: sizes.len(),
            shards,
        };
        fs::write(
            dir.join("manifest.json"),
            serde_json::to_string_pretty(&summary)? + "\n",
        )?;
        Ok(())
    }
}
