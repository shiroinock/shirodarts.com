import type { NotFoundHandler } from "hono";
import { css } from "hono/css";

const className = css`
	padding-block: 2rem;

	span {
		color: var(--muted);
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
