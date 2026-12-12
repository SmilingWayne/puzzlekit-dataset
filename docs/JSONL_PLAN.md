# JSONL 迁移进展 · 2026-12-13

第一阶段已在本地分支完成。**261 个题型，142,167 道题，10,721 道有答案，488 个分片。** [数据规格](JSONL_SPEC.md) · [最新统计](../README.md#jsonl-inventory) · [旧 ID 对照表](migration/ids.tsv)

## 入库结果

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

## 尚待处理

- 旧 JSON 保留 132 个目录、41,405 条记录，其中 37,098 条带旧答案。部分与现有 JSONL 重合，不能直接相加。下一批优先转换 Yajilin、Heyawake、Akari、Nurikabe 的旧题和答案，按现有 ID 补全。
- [9 道带空洞的 LITS](../assets/data/LITS/LITS_dataset_000.json) 连同答案保留在旧分片。[15 份无连线的旧答案](migration/empty-answers.tsv) 按空答案处理。pzplus 的 `nurikabe1934`、`nurikabe1941`、`lits0735`、`yajilin16210` 暂未入库。
- `pk-text` 仍待按题型定义。当前工具只接收 pzpr 题面。转换更多题型时按规则决定是否启用旋转和镜像。
- 本分支已移除旧采集任务。合并前核对远端 `ingest/daily` 在 `15cb016` 之后的新增记录，按增量导入。原始 CSV 快照在工作区 `research/puzsq-puzzlink/` 和 `research/pzplus-puzzlink/`，不随本仓库提交。
