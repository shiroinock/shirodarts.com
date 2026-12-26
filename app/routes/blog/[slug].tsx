import type { Context } from "hono";
import { css } from "hono/css";
import { excerpt, getPostBySlug } from "../../lib/blog";
import { canonicalUrl } from "../../lib/site";

const navClassName = css`
	margin-bottom: 2rem;
	display: flex;
	gap: 0.5rem;
	align-items: center;
	font-size: 0.9rem;
	color: var(--muted);
`;

const metaClassName = css`
	color: var(--muted);
	font-size: 0.9rem;
	margin: -0.5rem 0 2rem;
	padding-bottom: 1rem;
	border-bottom: 1px solid var(--rule);
`;

const contentClassName = css`
	h1,
	h2,
	h3,
	h4,
	h5,
	h6 {
		margin-top: 2rem;
		margin-bottom: 1rem;
	}

	h1 {
		font-size: 1.5rem;
	}

	h2 {
		font-size: 1.2rem;
		padding-bottom: 0.4rem;
		border-bottom: 1px solid var(--rule);
	}

	li {
		margin-bottom: 0.5rem;
	}

	ul,
	ol {
		padding-left: 1.5rem;
	}

	code {
		background: var(--code-bg);
		padding: 0.15rem 0.35rem;
		border-radius: 4px;
		font-family: ui-monospace, "SF Mono", Menlo, Consolas, "Courier New", monospace;
		font-size: 0.9em;
	}

	pre {
		background: var(--code-bg);
		padding: 1rem;
		border-radius: 6px;
		overflow-x: auto;
		margin: 0 0 1rem;
		line-height: 1.6;

		code {
			background: none;
			padding: 0;
		}
	}

	blockquote {
		border-left: 3px solid var(--rule);
		padding-left: 1rem;
		margin: 0 0 1rem;
		color: var(--muted);
	}

	img {
		border-radius: 4px;
		margin: 1rem 0;
	}

	table {
		display: block;
		max-width: 100%;
		overflow-x: auto;
		border-collapse: collapse;
		margin-bottom: 1rem;
		overflow-wrap: normal;

		th,
		td {
			border: 1px solid var(--rule);
			padding: 0.5rem 0.75rem;
			text-align: left;
		}

		th {
			background: var(--code-bg);
			font-weight: 700;
		}
	}

	hr {
		border: none;
		border-top: 1px solid var(--rule);
		margin: 2rem 0;
	}
`;

export default async function BlogPost(c: Context) {
  const slug = c.req.param("slug");
  if (!slug) {
    return c.notFound();
  }
  const post = await getPostBySlug(slug);

  if (!post) {
    return c.notFound();
  }

  const { title, date } = post.metadata;
  // 入ってきた path ではなく、見つけた記事の slug から作る(別の書き方の URL でも canonical は 1 つ)
  const postPath = `/blog/${encodeURIComponent(post.slug)}`;
  const description = post.metadata.description || excerpt(post.content, title);

  return c.render(
    <div>
      <nav class={navClassName}>
        <a href="/">ホーム</a>
        <span>/</span>
        <a href="/blog">ブログ</a>
      </nav>
      <article>
        <h1>{title}</h1>
        <div class={metaClassName}>{date}</div>
        <div class={contentClassName} dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </div>,
    {
      title,
      description,
      type: "article",
      path: postPath,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        ...(title ? { headline: title } : {}),
        ...(date ? { datePublished: date } : {}),
        ...(description ? { description } : {}),
        url: canonicalUrl(postPath),
        mainEntityOfPage: canonicalUrl(postPath),
        inLanguage: "ja",
      },
    },
  );
}
