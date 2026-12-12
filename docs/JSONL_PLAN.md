# JSONL 迁移计划 · 2026-12-13

**待确认。** 已完成三源盘点、两题型试算和一条答案转换。[规格](JSONL_SPEC.md) · [逐题型清单](JSONL_INVENTORY.tsv)。主库仍按[旧 JSON 规格](SCHEMA.md)运行。

今晚建议先交付 Slitherlink 和 Masyu 两个完整题库，再批量收录其他题型的现成 URL。旧文本按题型补入。**17,852** 是首批试算题数，**133,790** 是包含首批在内的当前候选数。其余题型目前只合并了相同的规范 URL，启用更多对称变换后数字还会变。

## 盘点

| 输入 | 原始记录 | 本轮使用 |
|---|---:|---|
| 工作区 `research/puzsq-puzzlink/puzsq_puzzlink.csv` | 59,859 | `puzzlink_url`，出处取 `puzsq_url` |
| 仓库 `puzzlink_crawlers/logs/merged_puzzles.csv` | 76,677 | `puzz_link_url`，出处取 `pzplus/<name>` |
| `assets/data` 的 203 个编号 JSON 分片 | 59,673 | 137 个题型，47,918 条有旧答案。本轮取两型全部 12,096 条 |

- 两份 CSV 共有 7,114 个相同 URL，合并后有 129,374 个不同 URL。按行送入 pzprst，135,147 行可重编码。另有 17 个题型共 1,381 行由本地 pzprjs 读出，包括 curvedata、kinkonkan。剩余 4 条 FileIO 链接、4 条尺寸异常记录暂留原表。
- CSV 最终得到 261 个 PID、129,292 个不同的规范 body。加入旧库两型后共 133,888 个，再按两型的旋转和镜像合并 98 个。
- 旧库按工作区 `puzzlekit/docs/puzzle_table.json` 能映射 77 个目录、41,862 条。其中两型已试转，其余 29,766 条待做文本映射。另有 60 个目录、17,811 条尚未匹配，先查别名和规则，再决定哪些需要 `pk-text`。

清单每行对应一个旧目录或新增 PID。空 PID 表示暂无映射，空目录表示只有外部数据。前两列计数 `old_rows / old_solved` 描述旧库。后四个输入列依次为两份 CSV 成功重编码的行数、旧库带 URL 行数、已试转的纯文本行数。最后两列为这些输入按规范 body、再按首批对称规则合并的结果。

## 首批实测

| 题型 | 旧库有 URL | 旧库仅文本 | 两份 CSV | 规范 body 去重后 | 再合并旋转、镜像 | 比去重后的旧库新增 |
|---|---:|---:|---:|---:|---:|---:|
| Slitherlink | 4,830 | 1,157 | 7,856 | 8,695 | 8,613 | 2,705 |
| Masyu | 3,175 | 2,934 | 6,016 | 9,255 | 9,239 | 3,135 |

旧文本首行按行、列读入。Slitherlink 数字直接写入线索，8 条使用点号的题按空格处理。Masyu 白圈、黑圈分别写 1、2。用 pzprjs 输出题面，再由 pzprst 生成八个方向。规格里的 Masyu 样例将旧答案的东、南连线写入原生棋盘，已在 pzprjs 中完成判定。其余 9,142 条旧答案尚未批量转换。

## 实现取舍

保留原规划里按题型映射旧文本的思路。仓库现有 `pzprcodec/bridge.js` 能将棋盘属性交给 JS 编码，适合一次性转换。旧 `ingest/pipeline.py` 依赖已移除的 `puzzlekit.formats.dataset_text`，直接退役。旧规划中的混存答案、求解器验收和逐属性往返校验一并取消。

长期只维护一个 Rust 命令行工具。用 pzprst 的 `Board::from_url`、`to_url`、`Transform::ALL` 和 `to_state`。查重和导入共用同一张内存表。Rust 暂未覆盖的题型用本地 pzprjs 批量转出 body。工具只负责读取、合并、分片和统计。

## 今晚的执行顺序

| 进度 | 工作 | 完成标志 |
|---|---|---|
| 已完成 | 盘点三源，试算两型 | 逐题型清单和真实样例可供确认 |
| 待做 1 | 实现 `lookup` 和 `import`。按已有 JSONL、旧分片、puzsq、pzplus 的顺序处理，先 dry-run | 报告列出每型新增、合并、补答案、暂留数量。旋转样例命中同一 id |
| 待做 2 | 在独立输出目录生成两型分片和 manifest，转换旧答案 | 旧 id 能追到新 id。未转出的答案保留在旧分片，迁移清单记录对应关系，JSONL 暂填 null |
| 待做 3 | 按报告切换两型，放行 `.gitignore` 中被 `*.jsonl` 忽略的数据分片。将其余 URL 按 PID 分批导入 | 优先 Yajilin、Heyawake、Akari，分别有 25,366、12,457、5,218 个规范 body。已映射的沿用旧目录，新 PID 建立固定目录映射 |
| 待做 4 | 补 Hashi、LITS、Shakashaka、Tapa 文本 | 共 6,896 条，其中 5,210 条无旧答案，可先转题面。重复题沿用已有 id |
| 切换后 | 清旧入口，更新 README、AGENTS 和统计脚本 | 每批只重建变更题型的 manifest。README 从 manifest 汇总题数、答案数和尺寸，未迁题型仍读旧分片 |

旧库优先保留原始出处和答案。切换前看一次 dry-run 报告，确认后再写入。迁移对照表单独保存旧目录、分片、旧 id 和新 id，方便回填答案。

**清理顺序**　先把 pzplus 原始 CSV 移出待删的爬虫目录，保留两份本地快照。现有定时任务每天 09:00、19:00（北京时间）写 `ingest/daily`。切换时暂停定时采集，把分支积压交给新导入器，随后移除旧 workflow 和抓取脚本。旧 `crawlers/`、`puzzlink_crawlers/`、`tools/puzzle-scraper/`、`ingest/`、`cleaners/` 及对应测试随最后一个使用方退役。仅保留一组真实样例覆盖查重、合并与分片。
