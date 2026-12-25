import type { NotFoundHandler } from "hono";
import { css } from "hono/css";

const className = css`
	text-align: center;
	padding: 4rem 1rem;
	font-family: sans-serif;
	color: #666;

	a {
		color: #0070f3;
		text-decoration: none;

		&:hover {
			text-decoration: underline;
		}
	}
`;

const handler: NotFoundHandler = (c) => {
  c.status(404);
  return c.render(
    <div class={className}>
      <h1>404 - ページが見つかりません</h1>
      <p>
        <a href="/">ホームへ</a>
        <span> | </span>
        <a href="/blog">ブログへ</a>
      </p>
    </div>,
    { title: "ページが見つかりません", noindex: true },
  );
};

export default handler;
