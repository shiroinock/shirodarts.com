# dept: 87

依存ライブラリが最新版からどれだけ遅れているか。最新版までに出たリリースを major / minor / patch に分けて数え、重みを掛けて足したもの([スコアの定義](https://github.com/shiroinock/dept#スコアの定義))。

- 合計 **87** = major 1 × 30 + minor 13 × 3 + patch 18 × 1
- 7 / 14 パッケージが遅れている、0.8 libyears
- ロックファイル:`./pnpm-lock.yaml`

| SCORE | PACKAGE | CURRENT | LATEST | MAJ | MIN | PAT | LIBYEAR | KIND |
| ---: | --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| 64 | `@types/node` | 25.9.12 | 26.6.11 | 1 | 6 | 16 | 0.0 | dev |
| 9 | `@cloudflare/workers-types` | 5.20261129.1 | 5.20261203.1 | 0 | 3 | 0 | 0.0 | dev |
| 6 | `wrangler` | 4.169.1 | 4.171.0 | 0 | 2 | 0 | 0.0 | dev |
| 3 | `@hono/vite-build` | 1.11.1 | 1.12.0 | 0 | 1 | 0 | 0.7 | dev |
| 3 | `marked` | 18.3.0 | 18.4.0 | 0 | 1 | 0 | 0.0 | prod |
| 1 | `@biomejs/biome` | 2.6.9 | 2.6.10 | 0 | 0 | 1 | 0.0 | dev |
| 1 | `vite` | 8.4.0 | 8.4.1 | 0 | 0 | 1 | 0.0 | dev |

<details>
<summary>最新の依存(7 件)</summary>

| PACKAGE | VERSION | KIND |
| --- | --- | --- |
| `@hono/vite-dev-server` | 0.26.1 | dev |
| `hono` | 4.13.23 | prod |
| `honox` | 0.1.63 | prod |
| `husky` | 9.1.7 | dev |
| `tsx` | 4.23.15 | dev |
| `typescript` | 7.0.2 | dev |
| `vitest` | 5.1.2 | dev |

</details>

---

[dept](https://github.com/shiroinock/dept) で作成
