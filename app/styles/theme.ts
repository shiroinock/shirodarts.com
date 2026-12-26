import { css } from "hono/css";

// サイト全体の見た目。色と段の幅は CSS の変数にまとめ、暗い表示は OS の設定(prefers-color-scheme)に従うだけにする。
// Web フォントは読み込まず、OS の書体を並べて使う。太さは 400 と 700 の 2 つだけ。
export const theme = css`
	:-hono-global {
		:root {
			color-scheme: light dark;
			--bg: #ffffff;
			--fg: #1d2330;
			--muted: #5b6474;
			--rule: #e3e6ec;
			--link: #0a5bd3;
			--code-bg: #f3f5f8;
			--measure: 36rem;
		}

		@media (prefers-color-scheme: dark) {
			:root {
				--bg: #171a21;
				--fg: #e6e8ee;
				--muted: #9aa3b5;
				--rule: #2d3340;
				--link: #86b4ff;
				--code-bg: #20242d;
			}
		}

		*,
		*::before,
		*::after {
			box-sizing: border-box;
		}

		html {
			-webkit-text-size-adjust: 100%;
			text-size-adjust: 100%;
		}

		body {
			max-width: var(--measure);
			margin: 0 auto;
			padding-inline: 1rem;
			background: var(--bg);
			color: var(--fg);
			font-family:
				system-ui, -apple-system, "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP", "Yu Gothic UI",
				"Yu Gothic", Meiryo, sans-serif;
			font-size: 1.0625rem;
			font-weight: 400;
			line-height: 1.8;
			overflow-wrap: break-word;
		}

		header {
			padding-block: 1rem;
			border-bottom: 1px solid var(--rule);
			font-weight: 700;
		}

		header a {
			color: var(--fg);
			text-decoration: none;
		}

		main {
			padding-block: 2rem 3rem;
		}

		footer {
			padding-block: 1.5rem 2.5rem;
			border-top: 1px solid var(--rule);
			color: var(--muted);
		}

		h1,
		h2,
		h3,
		h4,
		h5,
		h6 {
			margin: 2rem 0 1rem;
			font-weight: 700;
			line-height: 1.4;
		}

		h1 {
			margin-top: 0;
			font-size: 1.9rem;
		}

		h2 {
			font-size: 1.2rem;
		}

		h3,
		h4,
		h5,
		h6 {
			font-size: 1.05rem;
		}

		p,
		ul,
		ol {
			margin: 0 0 1rem;
		}

		a {
			color: var(--link);
			text-underline-offset: 0.2em;
		}

		a:focus-visible {
			outline: 2px solid var(--link);
			outline-offset: 2px;
		}

		small {
			font-size: 0.85rem;
		}

		img,
		video,
		iframe,
		svg {
			max-width: 100%;
		}

		/* iframe と svg は height 属性の値を残す(auto にすると iframe は 150px に潰れる) */
		img,
		video {
			height: auto;
		}
	}
`;
