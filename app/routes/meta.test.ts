import { createApp } from "honox/server";
import { beforeAll, describe, expect, it } from "vitest";
import { getAllPosts } from "../lib/blog";
import { SITE_URL } from "../lib/site";

type App = ReturnType<typeof createApp>;

let app: App;
let postSlug: string;
let postTitle: string;

beforeAll(async () => {
  app = createApp();
  const [first] = await getAllPosts();
  if (!first) {
    throw new Error("content/blog に記事が無いので、記事ページを検査できない");
  }
  postSlug = first.slug;
  postTitle = first.metadata.title;
});

async function headOf(path: string): Promise<string> {
  const res = await app.request(path);
  const html = await res.text();
  return html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/)?.[1] ?? "";
}

function metaContent(head: string, attr: "name" | "property", key: string): string | undefined {
  const tag = head.match(new RegExp(`<meta ${attr}="${key}"[^>]*>`))?.[0];
  return tag?.match(/content="([^"]*)"/)?.[1];
}

function jsonLd(head: string): Record<string, unknown> | undefined {
  const body = head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  return body ? JSON.parse(body) : undefined;
}

describe("トップ", () => {
  it("title・description・canonical・OGP・WebSite の JSON-LD がある", async () => {
    const head = await headOf("/");

    expect(head).toContain("<title>shirodarts.com</title>");
    expect(metaContent(head, "name", "description")).toBeTruthy();
    expect(head).toContain(`<link rel="canonical" href="${SITE_URL}/"`);
    expect(metaContent(head, "property", "og:title")).toBe("shirodarts.com");
    expect(metaContent(head, "property", "og:type")).toBe("website");
    expect(metaContent(head, "property", "og:url")).toBe(`${SITE_URL}/`);
    expect(metaContent(head, "name", "twitter:card")).toBe("summary");
    expect(jsonLd(head)).toMatchObject({ "@type": "WebSite", url: SITE_URL, inLanguage: "ja" });
  });
});

describe("記事一覧", () => {
  it("title が「Blog | shirodarts.com」で、canonical が /blog", async () => {
    const head = await headOf("/blog");

    expect(head).toContain("<title>Blog | shirodarts.com</title>");
    expect(metaContent(head, "name", "description")).toBeTruthy();
    expect(head).toContain(`<link rel="canonical" href="${SITE_URL}/blog"`);
    expect(jsonLd(head)).toBeUndefined();
  });
});

describe("記事", () => {
  it("記事の題が title に入り、description・article・BlogPosting がある", async () => {
    const head = await headOf(`/blog/${postSlug}`);
    const url = `${SITE_URL}/blog/${postSlug}`;

    expect(head).toContain(`<title>${postTitle} | shirodarts.com</title>`);
    expect(metaContent(head, "name", "description")).toBeTruthy();
    expect(head).toContain(`<link rel="canonical" href="${url}"`);
    expect(metaContent(head, "property", "og:type")).toBe("article");
    expect(jsonLd(head)).toMatchObject({
      "@type": "BlogPosting",
      headline: postTitle,
      url,
      mainEntityOfPage: url,
    });
  });
});

describe("記事の別の書き方の URL", () => {
  it("パーセントエンコードした URL でも、canonical は記事の slug から作る", async () => {
    const [firstChar = ""] = Array.from(postSlug);
    const percent = Array.from(new TextEncoder().encode(firstChar))
      .map((byte) => `%${byte.toString(16).padStart(2, "0")}`)
      .join("");
    const encoded = `${percent}${postSlug.slice(firstChar.length)}`;
    const res = await app.request(`/blog/${encoded}`);
    const head = (await res.text()).match(/<head\b[^>]*>([\s\S]*?)<\/head>/)?.[1] ?? "";

    expect(res.status).toBe(200);
    expect(head).toContain(`<link rel="canonical" href="${SITE_URL}/blog/${postSlug}"`);
    expect(metaContent(head, "property", "og:url")).toBe(`${SITE_URL}/blog/${postSlug}`);
  });
});

describe("無いページ", () => {
  it.each(["/blog/this-post-does-not-exist", "/this-page-does-not-exist"])(
    "%s は noindex で、canonical と og:url が無い",
    async (path) => {
      const res = await app.request(path);
      const head = (await res.text()).match(/<head\b[^>]*>([\s\S]*?)<\/head>/)?.[1] ?? "";

      expect(res.status).toBe(404);
      expect(head).toContain("<title>ページが見つかりません | shirodarts.com</title>");
      expect(head).toContain('<meta name="robots" content="noindex"');
      expect(head).not.toContain('rel="canonical"');
      expect(head).not.toContain('property="og:url"');
      expect(metaContent(head, "name", "description")).toBeUndefined();
    },
  );
});
