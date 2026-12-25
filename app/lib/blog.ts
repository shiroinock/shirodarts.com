import { marked } from "marked";

export interface PostMetadata {
  title: string;
  date: string;
  /** frontmatter の description(任意) */
  description?: string;
}

const EXCERPT_LENGTH = 120;

const NAMED_ENTITIES = new Map([
  ["nbsp", " "],
  ["lt", "<"],
  ["gt", ">"],
  ["quot", '"'],
  ["apos", "'"],
  ["amp", "&"],
]);

/** 実体参照を 1 つ戻す。不正な値(NUL などの制御文字・範囲外・サロゲート)や知らない名前はそのまま残す */
function decodeEntity(match: string, body: string): string {
  const named = NAMED_ENTITIES.get(body.toLowerCase());
  if (named !== undefined) {
    return named;
  }
  const code = /^#x/i.test(body) ? Number.parseInt(body.slice(2), 16) : Number(body.slice(1));
  const valid =
    Number.isInteger(code) &&
    code >= 0x20 &&
    code <= 0x10ffff &&
    !(code >= 0x7f && code <= 0x9f) &&
    !(code >= 0xd800 && code <= 0xdfff);
  return valid ? String.fromCodePoint(code) : match;
}

/** HTML をプレーンな文にする(ブロックのタグは空白に、行内のタグは何も入れずに外す) */
function textOf(html: string): string {
  return html
    .replace(/<(script|style|pre)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(
      /<\/?(p|h[1-6]|li|ul|ol|dl|dt|dd|br|blockquote|table|thead|tbody|tr|th|td|div|section|figure|hr)\b[^>]*>/gi,
      " ",
    )
    .replace(/<[^>]*>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, decodeEntity)
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * 記事の HTML から、description に使う文を作る(先頭の 120 字)。
 * 本文の先頭の <h1> が記事の題と同じなら、題の繰り返しなので除く。コードのブロックと script・style も除く
 */
export function excerpt(html: string, title = "", maxLength = EXCERPT_LENGTH): string {
  const leadingH1 = html.match(/^\s*<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const body =
    leadingH1 && title && textOf(leadingH1[1] ?? "") === title
      ? html.slice(leadingH1[0].length)
      : html;
  const text = textOf(body);
  const chars = Array.from(text);
  return chars.length > maxLength ? `${chars.slice(0, maxLength).join("")}…` : text;
}

export interface Post {
  slug: string;
  metadata: PostMetadata;
  content: string;
}

export interface PostPreview {
  slug: string;
  metadata: PostMetadata;
}

/**
 * シンプルなfrontmatterパーサー
 */
function parseFrontmatter(markdown: string): {
  data: PostMetadata;
  content: string;
} {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = markdown.match(frontmatterRegex);

  if (!match) {
    return {
      data: { title: "", date: "" },
      content: markdown,
    };
  }

  const frontmatter = match[1] || "";
  const content = match[2] || "";
  const data: PostMetadata = { title: "", date: "" };

  // シンプルなYAMLパース（title と date のみ）
  const titleMatch = frontmatter.match(/^title:\s*["'](.*)["']/m);
  const dateMatch = frontmatter.match(/^date:\s*["'](.*)["']/m);
  const descriptionMatch = frontmatter.match(/^description:\s*["'](.*)["']/m);

  if (titleMatch?.[1]) {
    data.title = titleMatch[1];
  }
  if (dateMatch?.[1]) {
    data.date = dateMatch[1];
  }
  if (descriptionMatch?.[1]) {
    data.description = descriptionMatch[1];
  }

  return { data, content };
}

// ビルド時にMarkdownファイルを読み込む
const modules = import.meta.glob("/content/blog/*.md", {
  query: "?raw",
  import: "default",
});

/**
 * すべてのブログ記事のメタデータを取得（日付降順）
 */
export async function getAllPosts(): Promise<PostPreview[]> {
  const posts: PostPreview[] = [];

  for (const [path, resolver] of Object.entries(modules)) {
    const slug = path.replace("/content/blog/", "").replace(/\.md$/, "");
    const rawContent = (await (resolver as () => Promise<string>)()) as string;
    const { data } = parseFrontmatter(rawContent);

    posts.push({
      slug,
      metadata: data,
    });
  }

  // 日付降順でソート
  return posts.sort((a, b) => {
    if (a.metadata.date < b.metadata.date) {
      return 1;
    }
    return -1;
  });
}

/**
 * 指定されたスラッグの記事を取得
 */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const modulePath = `/content/blog/${slug}.md`;
    const resolver = modules[modulePath];

    if (!resolver) {
      return null;
    }

    const rawContent = (await (resolver as () => Promise<string>)()) as string;
    const { data, content } = parseFrontmatter(rawContent);

    // Markdown を HTML に変換
    const html = await marked.parse(content, {
      gfm: true,
      breaks: true,
    });

    return {
      slug,
      metadata: data,
      content: html,
    };
  } catch (_error) {
    return null;
  }
}
