import { createApp } from "honox/server";
import { beforeAll, describe, expect, it } from "vitest";
import { getAllPosts } from "../lib/blog";

type App = ReturnType<typeof createApp>;

let app: App;
let postPath: string;

beforeAll(async () => {
  app = createApp();
  const [first] = await getAllPosts();
  if (!first) {
    throw new Error("content/blog に記事が無いので、記事ページを検査できない");
  }
  postPath = `/blog/${first.slug}`;
});

async function render(path: string) {
  const res = await app.request(path);
  return { res, html: await res.text() };
}

function head(html: string): string {
  const match = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/);
  return match?.[1] ?? "";
}

describe.each([
  ["トップ", () => "/", 200],
  ["記事一覧", () => "/blog", 200],
  ["記事", () => postPath, 200],
  ["無い記事", () => "/blog/this-post-does-not-exist", 404],
  ["無いページ", () => "/this-page-does-not-exist", 404],
])("%s", (_name, getPath, status) => {
  it(`${status} で HTML を返す`, async () => {
    const { res, html } = await render(getPath());

    expect(res.status).toBe(status);
    if (status === 404) {
      // _404.tsx のページが出ている(Hono 既定の "404 Not Found" ではない)
      expect(html).toContain("ページが見つかりません");
    }
    expect(res.headers.get("content-type")).toContain("text/html");
  });

  it("<header>・<main>・<footer> が 1 つずつ、この順にある", async () => {
    const { html } = await render(getPath());

    for (const tag of ["header", "main", "footer"]) {
      expect(html.match(new RegExp(`<${tag}[\\s>]`, "g"))).toHaveLength(1);
    }
    const at = (tag: string) => html.search(new RegExp(`<${tag}[\\s>]`));
    expect(at("header")).toBeLessThan(at("main"));
    expect(at("main")).toBeLessThan(at("footer"));
    // ページの本文(見出し)が <main> の中に入っている
    expect(html).toMatch(/<main[\s>][\s\S]*<h1[\s>][\s\S]*<\/main>/);
  });

  it("<!DOCTYPE html> で始まり、lang が ja", async () => {
    const { html } = await render(getPath());

    expect(html.startsWith("<!DOCTYPE html>")).toBe(true);
    expect(html).toContain('<html lang="ja">');
  });

  it("<head> に charset・viewport・title がある", async () => {
    const { html } = await render(getPath());
    const h = head(html);

    expect(h).toContain('<meta charset="utf-8"');
    expect(h).toContain('name="viewport"');
    expect(h).toMatch(/<title>[^<]+<\/title>/);
  });

  // <Style /> の付け忘れで、hono/css のスタイルが効かなくなるのを止める
  it('<head> の中に <style id="hono-css"> がある', async () => {
    const { html } = await render(getPath());

    expect(head(html)).toContain('<style id="hono-css">');
    // class を使っているなら、そのスタイルが中身に入っている
    expect(head(html)).toMatch(/<style id="hono-css">[^<]*\{/);
  });

  it('<style id="hono-css"> は 1 つだけ', async () => {
    const { html } = await render(getPath());

    expect(html.match(/<style id="hono-css">/g)).toHaveLength(1);
  });
});
