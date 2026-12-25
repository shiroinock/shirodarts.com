import { describe, expect, it } from "vitest";
import { getAllPosts, getPostBySlug } from "./blog";

describe("getAllPosts", () => {
  it("記事を日付の降順で返す", async () => {
    const posts = await getAllPosts();

    expect(posts.length).toBeGreaterThan(0);
    const dates = posts.map((post) => post.metadata.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("slug と frontmatter の title・date を持つ", async () => {
    const posts = await getAllPosts();

    for (const post of posts) {
      expect(post.slug).toMatch(/^[\w-]+$/);
      expect(post.metadata.title).not.toBe("");
      expect(post.metadata.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});

describe("getPostBySlug", () => {
  it("ある記事は本文を HTML にして返す", async () => {
    const [first] = await getAllPosts();
    expect(first).toBeDefined();

    const post = await getPostBySlug(first?.slug ?? "");

    expect(post).not.toBeNull();
    expect(post?.slug).toBe(first?.slug);
    expect(post?.metadata).toEqual(first?.metadata);
    expect(post?.content).toContain("<");
    // frontmatter が本文に残らない
    expect(post?.content).not.toContain("title:");
  });

  it("無い slug は null を返す", async () => {
    expect(await getPostBySlug("this-post-does-not-exist")).toBeNull();
  });

  it("ディレクトリを抜ける slug は null を返す", async () => {
    expect(await getPostBySlug("../../package")).toBeNull();
  });
});
