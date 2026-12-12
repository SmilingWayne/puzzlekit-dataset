# PuzzleKit JSONL 规格

一行一题，题面决定身份。每个题型独立编号、分片和统计。[迁移计划与实测数据](JSONL_PLAN.md)

## 记录

取自现有 Masyu 的 `02_6x6`。示例用原题的连线生成了完整答案。

```json
{"id":0,"schema":"pzpr-url","width":6,"height":6,"problem":"mashu/6/6/00016f769000","solution":"K6gqKCoz5spNLM4o5TLjMuPSU0BAJI4hiGMEZhhBZIwUDBUgQlyG2PWAZQzA0FCBy0ABBrlAfBBEZ8IVIGmDSEKUoXMMiFEGAA","source":"https://www.janko.at/Raetsel/Masyu/002.a.htm","info":{}}
```

| 字段 | 约定 |
|---|---|
| `id` | 题型内唯一。空库从 0 开始，新增取现存最大 ID 加一。允许断号，删除最大 ID 后该号码可再次分配。 |
| `schema` | 同时规定题面和答案的读法。格式不兼容时换名。 |
| `width`、`height` | 从题面取主体列数、行数，外侧提示不计。无法用矩形表示时均为 `null`。 |
| `problem` | 完整题面字符串。 |
| `solution` | 完整答案字符串，未收录为 `null`。 |
| `source` | 首个已知出处，未知为 `""`。 |
| `info` | 可扩展的 JSON 对象，默认 `{}`。内部字段均可选，例如 `{"author":"mathgrant"}`，其他出处按出现顺序去重放入 `sources` 数组。 |

| schema | problem | solution 非空时 |
|---|---|---|
| `pzpr-url` | pzpr 原生编码器输出的 URL body，去掉站点和问号，保留规则标志 | 同方向的完整原生 FileIO → UTF-8 → raw DEFLATE → 无填充 Base64URL，仅存 state 串 |
| `pk-text` | PuzzleKit 按题型定义的文本 | 同一题型约定的答案文本 |

第一阶段只写 `pzpr-url`。原生 FileIO 自带版本。旧文本答案转换完成后才能填入。暂时没有答案、没有求解器都可以收题。

## 分片与统计

`assets/data/Masyu/Masyu_dataset_000.jsonl` 使用 UTF-8，每行一个 JSON 对象，行尾 LF。无表头和空行。每片最多 500 题，任一分片都可以不足 500 题。新题只追加到末片，满后新建下一片。

同目录的 `manifest.json` 由 JSONL 生成。以仅含上面一题的目录为例。

```json
{
  "name": "Masyu",
  "count_pbl": 1,
  "count_sol": 1,
  "size_min": [6, 6],
  "size_max": [6, 6],
  "count_spec": 1,
  "shards": [{"file": "Masyu_dataset_000.jsonl", "count": 1}]
}
```

- `count_pbl` 是该题型的总题数，`count_sol` 是有答案的题数。`shards[].count` 是该片的实际行数。
- `size_min` 和 `size_max` 取面积最小、最大的实际尺寸，按 `[height, width]` 表示。同面积按行、列排序。`count_spec` 是不同尺寸的数量，6×8 和 8×6 分列。无尺寸记录跳过尺寸统计，全无尺寸时两端为 null、规格数为 0。
- 每批写入只为变更的题型重建一次 manifest。README 直接读取上述摘要。

## 查重与合并

1. 用原生编码器统一别名和编码，取得完整 body。一般题型直接比较 body。
2. Slitherlink 和 Masyu 比较四种旋转及其镜像的八个完整 body，取字典序最小者作查找键。矩形转 90° 时宽高随盘面交换。其他题型按规则逐个启用对称变换。
3. 从该题型已有记录建立内存映射 `键 → id`。批内每新增一题立即加入。查重返回已有 id 或“新题”。键只用于查找，不写入记录。
4. 命中后沿用已有 id、方向和答案，补充来源。已有答案为空时，可把新答案随盘面变换到已有方向后补入。作者、出处、答案均不参与判重。

例如 pzplus 的 `slither/4/1/g1d` 旋转 180° 得到 `slither/4/1/g3b`。两条只占一个 id，保留先入库的方向。

事后发现两条已入库记录重复时，保留较小的 ID，按上述规则合并信息，删除另一行。其余记录不移动、不改号，中间分片不回填。
