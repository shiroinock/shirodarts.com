import { css } from "hono/css";
import { createRoute } from "honox/factory";
import { SITE_NAME, SITE_URL } from "../lib/site";

const linksClassName = css`
	margin-top: 1.5rem;
	display: flex;
	flex-wrap: wrap;
	gap: 0.25rem 1rem;

	span {
		color: var(--muted);
	}
`;

function Home() {
  return (
    <div>
      <h1>Welcome to shirodarts.com</h1>
      <p>Built with HonoX and Cloudflare Pages</p>
      <div class={linksClassName}>
        <a href="/blog">Blog</a>
        <span>|</span>
        <a href="https://github.com/shiroinock" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <span>|</span>
        <a href="https://x.com/shirodarts" target="_blank" rel="noopener noreferrer">
          X
        </a>
      </div>
    </div>
  );
}

export default createRoute((c) =>
  c.render(<Home />, {
    title: SITE_NAME,
    description: "shirodarts の個人サイト。ブログと、GitHub・X へのリンクを載せています。",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "ja",
    },
  }),
);
