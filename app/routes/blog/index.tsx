import { css } from "hono/css";
import { createRoute } from "honox/factory";
import { getAllPosts, type PostPreview } from "../../lib/blog";

const navClassName = css`
	margin-bottom: 2rem;
	display: flex;
	gap: 0.5rem;
	align-items: center;
	font-size: 0.9rem;
	color: var(--muted);
`;

const postListClassName = css`
	list-style: none;
	margin: 0;
	padding: 0;
`;

const postItemClassName = css`
	display: grid;
	grid-template-columns: 7.5rem 1fr;
	gap: 0 1rem;
	align-items: baseline;
	padding: 0.75rem 0;
	border-bottom: 1px solid var(--rule);

	&:last-child {
		border-bottom: none;
	}

	@media (max-width: 30rem) {
		grid-template-columns: 1fr;
	}
`;

const postMetaClassName = css`
	color: var(--muted);
	font-size: 0.9rem;
	font-variant-numeric: tabular-nums;
`;

const postTitleClassName = css`
	font-size: 1rem;
	margin: 0;
`;

function Blog({ posts }: { posts: PostPreview[] }) {
  return (
    <div>
      <nav class={navClassName}>
        <a href="/">ホーム</a>
        <span>/</span>
        <span>ブログ</span>
      </nav>
      <h1>Blog</h1>
      {posts.length === 0 ? (
        <p>記事がまだありません。</p>
      ) : (
        <ul class={postListClassName}>
          {posts.map((post) => (
            <li key={post.slug} class={postItemClassName}>
              <div class={postMetaClassName}>{post.metadata.date}</div>
              <h2 class={postTitleClassName}>
                <a href={`/blog/${post.slug}`}>{post.metadata.title}</a>
              </h2>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default createRoute(async (c) => {
  const posts = await getAllPosts();

  return c.render(<Blog posts={posts} />, {
    title: "Blog",
    description: "shirodarts.com のブログの記事一覧。",
  });
});
