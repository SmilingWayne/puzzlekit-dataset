# JSONL 迁移进展 · 2026-12-13

**存量题面迁移完成。** 322 个题型，589 个分片，180,342 道题。其中 162,221 道使用 `pzpr-url`，18,121 道使用 `pk-text`。共 24,543 道带答案。

[规格](JSONL_SPEC.md) · [最新统计](../README.md#jsonl-inventory) · [旧 ID 对照表](migration/ids.tsv) · [逐题型迁移表](migration/genres.tsv)

## 第二批 · 剩余 132 个旧目录

| 目标格式 | 输入 | 合并 | 新增 | 旧答案处理 |
|---|---:|---:|---:|---|
| pzpr-url | 23,284 | 3,230 | 20,054 | 23,276 份旧文本答案待转换 |
| pk-text | 18,121 | 0 | 18,121 | 直接保留 13,822 份文本答案 |
| 合计 | 41,405 | 3,230 | 38,175 | 本批未求解 |

原生适配逐题重开 URL 核对线索，文本按题型检查布局与参数。全批重复导入预览新增 0 条。旧分片已退出 Git 当前版本。逐题型表中的 `carried` 表示保留的文本答案数，`deferred` 表示留在历史版本中的旧答案数。[恢复方式与转换程序](../migration/README.md)

- Box、CountryRoad、LITS、Magnets、Minesweeper、Skyscraper、Starbattle 共用两种 schema。LITS 原有 6,534 道，新增 9 道带空洞的文本题，共 6,543 道。
- Hakyuu 并入 RippleEffect，Magnetic 并入 Magnets，Kakurasu 并入 Box。Foseruzu 按房间大小 4 和 5 进入 FourCells、FiveCells，大小 10 的题保留文本。
- 旧 Patchwork 和 Renban 的规则与原生同名题型不同，分列为 PatchworkRegions 和 RenbanLatin。Kakkuru 来源是拉丁和，保留原题型文本。

## 第一批 · 六个旧题型与外部 URL

第一批完成时有 261 个题型、142,167 道题、10,721 份答案和 488 个分片。

| 输入 | 纳入合并的记录数 | 处理 |
|---|---:|---|
| 旧库 `77e1c60` | 18,983 | 转换六个题型的题面和原有答案 |
| `ingest/daily` 截至 `15cb016` | 1,737 | 纳入五个题型的新增题。另有 715 条 Shingoki 追加至旧 JSON |
| puzsq | 59,859 | 含 4 条由原生 FileIO 链接转出的题面 |
| pzplus | 76,673 | 另有 4 条尺寸异常，保留在原始 CSV |
| **合计** | **157,252** | **合并 15,085 条，重复导入预览新增 0 条** |

旧库优先，保留已有方向和来源。转换出的 10,805 份答案经 pzprjs 判定完成，去重后保留 10,721 份。仅 Slitherlink、Masyu 按旋转和镜像合并，其余按规范 URL body 合并。

| 已转换旧文本的题型 | JSONL 题数（含外部来源） | 有答案 |
|---|---:|---:|
| Slitherlink | 8,614 | 5,875 |
| Masyu | 9,826 | 3,169 |
| LITS | 6,534 | 401 |
| Shakashaka | 6,200 | 367 |
| Hashi | 3,630 | 909 |
| Tapa | 2,677 | 0 |

[初筛清单](JSONL_INVENTORY.tsv) 记录迁移前的试算，只试转了两个题型，未计入 daily 增量。最终数量以各题型 manifest 为准。旧 ID 对照表首列为题型目录、原文件名和旧 ID 的组合，增量加 `daily/` 前缀。

## 后续

- 优先按新 ID 补充原生答案，历史文本可从 `bc8cbea` 的对应分片取回。现有答案未重新求解或统一验证。
- pzplus 的 `nurikabe1934`、`nurikabe1941`、`lits0735`、`yajilin16210` 尺寸异常，暂留原 CSV。[第一批 15 份无连线的旧答案](migration/empty-answers.tsv) 按空答案处理。
- 本分支已移除旧采集任务。合并前核对 `ingest/daily` 在 `15cb016` 之后的新增记录。原始 CSV 在工作区 `research/puzsq-puzzlink/` 和 `research/pzplus-puzzlink/`。
