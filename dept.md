# dept: 182

依存ライブラリが最新版からどれだけ遅れているか。最新版までに出たリリースを major / minor / patch に分けて数え、重みを掛けて足したもの([スコアの定義](https://github.com/shiroinock/dept#スコアの定義))。

- 合計 **182** = major 2 × 30 + minor 27 × 3 + patch 41 × 1
- 12 / 14 パッケージが遅れている、1.6 libyears
- ロックファイル:`./pnpm-lock.yaml`

| SCORE | PACKAGE | CURRENT | LATEST | MAJ | MIN | PAT | LIBYEAR | KIND |
| ---: | --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| 66 | `@types/node` | 25.9.12 | 26.6.12 | 1 | 6 | 18 | 0.0 | dev |
| 39 | `@cloudflare/workers-types` | 5.20261203.1 | 5.20261229.1 | 0 | 13 | 0 | 0.1 | dev |
| 30 | `@hono/vite-dev-server` | 0.26.1 | 0.27.0 | 1 | 0 | 0 | 0.5 | dev |
| 23 | `wrangler` | 4.171.0 | 4.177.0 | 0 | 6 | 5 | 0.1 | dev |
| 5 | `marked` | 18.4.0 | 18.4.5 | 0 | 0 | 5 | 0.1 | prod |
| 5 | `vite` | 8.4.1 | 8.4.6 | 0 | 0 | 5 | 0.1 | dev |
| 3 | `@hono/vite-build` | 1.12.0 | 1.13.0 | 0 | 1 | 0 | 0.0 | dev |
| 3 | `tsx` | 4.23.15 | 4.23.18 | 0 | 0 | 3 | 0.3 | dev |
| 3 | `typescript` | 7.0.2 | 7.1.2 | 0 | 1 | 0 | 0.4 | dev |
| 2 | `@biomejs/biome` | 2.6.10 | 2.6.12 | 0 | 0 | 2 | 0.1 | dev |
| 2 | `hono` | 5.0.5 | 5.0.7 | 0 | 0 | 2 | 0.0 | prod |
| 1 | `honox` | 0.1.63 | 0.1.64 | 0 | 0 | 1 | 0.1 | prod |

<details>
<summary>最新の依存(2 件)</summary>

| PACKAGE | VERSION | KIND |
| --- | --- | --- |
| `husky` | 9.1.7 | dev |
| `vitest` | 5.1.2 | dev |

</details>

---

[dept](https://github.com/shiroinock/dept) で作成
