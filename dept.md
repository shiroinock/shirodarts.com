# dept: 137

依存ライブラリが最新版からどれだけ遅れているか。最新版までに出たリリースを major / minor / patch に分けて数え、重みを掛けて足したもの([スコアの定義](https://github.com/shiroinock/dept#スコアの定義))。

- 合計 **137** = major 2 × 30 + minor 15 × 3 + patch 32 × 1
- 9 / 14 パッケージが遅れている、0.4 libyears
- ロックファイル:`./pnpm-lock.yaml`

| SCORE | PACKAGE | CURRENT | LATEST | MAJ | MIN | PAT | LIBYEAR | KIND |
| ---: | --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| 66 | `@types/node` | 25.9.12 | 26.6.12 | 1 | 6 | 18 | 0.0 | dev |
| 36 | `hono` | 4.13.23 | 5.0.3 | 1 | 0 | 6 | 0.0 | prod |
| 18 | `@cloudflare/workers-types` | 5.20261203.1 | 5.20261211.1 | 0 | 6 | 0 | 0.0 | dev |
| 9 | `wrangler` | 4.171.0 | 4.173.1 | 0 | 2 | 3 | 0.0 | dev |
| 3 | `@hono/vite-build` | 1.12.0 | 1.13.0 | 0 | 1 | 0 | 0.0 | dev |
| 2 | `vite` | 8.4.1 | 8.4.3 | 0 | 0 | 2 | 0.0 | dev |
| 1 | `@biomejs/biome` | 2.6.10 | 2.6.11 | 0 | 0 | 1 | 0.0 | dev |
| 1 | `marked` | 18.4.0 | 18.4.1 | 0 | 0 | 1 | 0.0 | prod |
| 1 | `tsx` | 4.23.15 | 4.23.16 | 0 | 0 | 1 | 0.2 | dev |

<details>
<summary>最新の依存(5 件)</summary>

| PACKAGE | VERSION | KIND |
| --- | --- | --- |
| `@hono/vite-dev-server` | 0.26.1 | dev |
| `honox` | 0.1.63 | prod |
| `husky` | 9.1.7 | dev |
| `typescript` | 7.0.2 | dev |
| `vitest` | 5.1.2 | dev |

</details>

---

[dept](https://github.com/shiroinock/dept) で作成
