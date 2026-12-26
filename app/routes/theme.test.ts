import { createApp } from "honox/server";
import { beforeAll, describe, expect, it } from "vitest";

type App = ReturnType<typeof createApp>;

let app: App;

beforeAll(() => {
  app = createApp();
});

// ページごとのスタイルも含め、<style id="hono-css"> の中身を取り出す
async function styleOf(path: string): Promise<{ html: string; style: string }> {
  const html = await (await app.request(path)).text();
  const style = html.match(/<style id="hono-css">([\s\S]*?)<\/style>/)?.[1] ?? "";
  return { html, style };
}

describe.each([["/"], ["/blog"], ["/blog/hello-world"], ["/this-page-does-not-exist"]])(
  "%s の見た目",
  (path) => {
    it("色と段の幅が CSS の変数で、明るい色と暗い色(OS の設定に従う)が入っている", async () => {
      const { style } = await styleOf(path);

      expect(style).toContain(":root");
      for (const name of ["--bg", "--fg", "--muted", "--rule", "--link", "--measure"]) {
        expect(style).toContain(`${name}:`);
      }
      expect(style).toContain("color-scheme");
      expect(style).toMatch(/@media\s*\(prefers-color-scheme:\s*dark\)/);
    });

    it("Web フォントも外の CSS も読み込まず、JS も足さない", async () => {
      const { html, style } = await styleOf(path);

      expect(style).not.toContain("@font-face");
      expect(style).not.toContain("@import");
      expect(style).not.toMatch(/url\(\s*["']?https?:/);
      expect(html).not.toContain('rel="stylesheet"');
      expect(html).not.toContain("fonts.googleapis.com");
      expect(html).not.toMatch(/<script(?![^>]*application\/ld\+json)/);
    });

    it("暗い表示の切り替えの button は無い", async () => {
      const { html } = await styleOf(path);

      expect(html).not.toContain("<button");
    });
  },
);
