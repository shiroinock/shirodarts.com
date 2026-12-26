import type {} from "hono";
import "vite/client";

type Head = {
  /** ページの題(「 | shirodarts.com」は renderer が付ける)。無ければサイト名だけ */
  title?: string;
  /** meta description と og:description。無ければ出さない */
  description?: string;
  /** og:type。既定は website */
  type?: "website" | "article";
  /** true なら検索に載せない(robots noindex)。canonical と og:url も出さない(404 用) */
  noindex?: boolean;
  /** canonical と og:url に使う path。無ければリクエストの path(記事は、見つけた記事の slug から作った path を渡す) */
  path?: string;
  /** JSON-LD(構造化データ)。そのまま `<script type="application/ld+json">` に入れる */
  jsonLd?: Record<string, unknown>;
};

declare module "hono" {
  // module augmentation は interface でないと hono の型に合わさらない(type だと head が型に入らない)
  interface ContextRenderer {
    // biome-ignore lint/style/useShorthandFunctionType: type だと hono の ContextRenderer に合わさらない
    (content: string | Promise<string>, head?: Head): Response | Promise<Response>;
  }
}
