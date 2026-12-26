import { Style } from "hono/css";
import { jsxRenderer } from "hono/jsx-renderer";
import { canonicalUrl, pageTitle, SITE_NAME } from "../lib/site";
import { theme } from "../styles/theme";

export default jsxRenderer(({ children, title, description, type, noindex, path, jsonLd }, c) => {
  const fullTitle = pageTitle(title);
  const url = canonicalUrl(path ?? c.req.path);

  return (
    <html lang="ja">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{fullTitle}</title>
        {description && <meta name="description" content={description} />}
        {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content="ja_JP" />
        <meta property="og:type" content={type ?? "website"} />
        <meta property="og:title" content={fullTitle} />
        {description && <meta property="og:description" content={description} />}
        {!noindex && <meta property="og:url" content={url} />}
        <meta name="twitter:card" content="summary" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        {jsonLd && (
          <script
            type="application/ld+json"
            // "<" を escape して、値の中の "</script>" で script が閉じないようにする
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
          />
        )}
        <Style>{theme}</Style>
      </head>
      <body>
        <header>
          <a href="/">shirodarts.com</a>
        </header>
        <main>{children}</main>
        <footer>
          <small>&copy; shirodarts.com</small>
        </footer>
      </body>
    </html>
  );
});
