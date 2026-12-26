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

// ページごとのスタイルも含め、<style id="hono-css"> の中身を取り出す
async function styleOf(path: string): Promise<{ html: string; style: string }> {
  const html = await (await app.request(path)).text();
  const style = html.match(/<style id="hono-css">([\s\S]*?)<\/style>/)?.[1] ?? "";
  return { html, style };
}

describe.each([
  ["トップ", () => "/"],
  ["記事一覧", () => "/blog"],
  ["記事", () => postPath],
  ["無いページ", () => "/this-page-does-not-exist"],
])("%s の見た目", (_name, getPath) => {
  it("色と段の幅が CSS の変数で、明るい色と暗い色(OS の設定に従う)が入っている", async () => {
    const { style } = await styleOf(getPath());

    expect(style).toContain(":root");
    for (const name of ["--bg", "--fg", "--muted", "--rule", "--link", "--code-bg", "--measure"]) {
      expect(style).toContain(`${name}:`);
    }
    expect(style).toContain("color-scheme");
    // 暗い側の @media の中で、色の変数が上書きされている
    const dark = style.match(/@media\s*\(prefers-color-scheme:\s*dark\)\s*\{([\s\S]*)/)?.[1] ?? "";
    for (const name of ["--bg", "--fg", "--muted", "--rule", "--link", "--code-bg"]) {
      expect(dark).toContain(`${name}:`);
    }
  });

  it("Web フォントも外の CSS も読み込まず、JS も足さない", async () => {
    const { html, style } = await styleOf(getPath());

    expect(style).not.toContain("@font-face");
    expect(style).not.toContain("@import");
    expect(style).not.toMatch(/url\(\s*["']?https?:/);
    expect(html).not.toContain('rel="stylesheet"');
    expect(html).not.toContain("fonts.googleapis.com");
    expect(html).not.toMatch(/<script(?![^>]*application\/ld\+json)/);
  });

  it("暗い表示の切り替えの button は無い", async () => {
    const { html } = await styleOf(getPath());

    expect(html).not.toContain("<button");
  });
});
