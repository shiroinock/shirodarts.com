import { describe, expect, it } from "vitest";
import { excerpt, getAllPosts, getPostBySlug } from "./blog";

describe("excerpt", () => {
  it("タグを外し、空白をまとめる", () => {
    expect(excerpt("<h2>見出し</h2>\n<p>本文  です</p>")).toBe("見出し 本文 です");
  });

  it("先頭の <h1> が記事の題と同じなら除く(違えば残す)", () => {
    expect(excerpt("<h1>題</h1><p>本文</p>", "題")).toBe("本文");
    expect(excerpt("<h1>見出し</h1><p>本文</p>", "題")).toBe("見出し 本文");
    expect(excerpt("<h1>題</h1><p>本文</p>")).toBe("題 本文");
    // h1 が先頭でなければ残す
    expect(excerpt("<p>前置き</p><h1>題</h1>", "題")).toBe("前置き 題");
  });

  it("script・style・コードのブロックは除く", () => {
    expect(
      excerpt("<pre><code>x()</code></pre><p>本文</p><script>y()</script><style>p{}</style>"),
    ).toBe("本文");
  });

  it("行内のタグは空白を入れずに外す", () => {
    expect(excerpt('<p>詳しくは<a href="/x">こちら</a>をご覧<strong>ください</strong>。</p>')).toBe(
      "詳しくはこちらをご覧ください。",
    );
  });

  it("HTML の実体参照を戻す", () => {
    expect(
      excerpt("<p>a &amp; b &lt;c&gt; &quot;d&quot; &#39;e&#39; &#x27;f&#x27;&nbsp;g</p>"),
    ).toBe("a & b <c> \"d\" 'e' 'f' g");
  });

  it("不正な数値参照では落ちず、二重に戻さない", () => {
    expect(excerpt("<p>&#x110000; &#99999999; &#xD800; &foo;</p>")).toBe(
      "&#x110000; &#99999999; &#xD800; &foo;",
    );
    expect(excerpt("<p>&#38;lt;</p>")).toBe("&lt;");
    // Object.prototype のメンバーの名前を引かない
    expect(excerpt("<p>&constructor; &toString; &__proto__;</p>")).toBe(
      "&constructor; &toString; &__proto__;",
    );
    // NUL などの制御文字は戻さない
    expect(excerpt("<p>&#0; &#x1f; &#x7f;</p>")).toBe("&#0; &#x1f; &#x7f;");
  });

  it("表のセルの間に空白を入れる", () => {
    expect(
      excerpt("<table><tr><th>名前</th><th>値</th></tr><tr><td>a</td><td>b</td></tr></table>"),
    ).toBe("名前 値 a b");
  });

  it("<preview> のような別のタグを <pre> と取り違えない", () => {
    expect(excerpt("<p>前<preview>x</preview>後</p><pre>code</pre>")).toBe("前x後");
  });

  it("上限(既定 120 字)を超えたら、字数で切って … を付ける", () => {
    const long = `<p>${"あ".repeat(130)}</p>`;
    const result = excerpt(long);

    expect(Array.from(result)).toHaveLength(121);
    expect(result.endsWith("…")).toBe(true);
    expect(excerpt(`<p>${"あ".repeat(120)}</p>`)).toBe("あ".repeat(120));
  });
});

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
  });

  it("無い slug は null を返す", async () => {
    expect(await getPostBySlug("this-post-does-not-exist")).toBeNull();
  });
});
