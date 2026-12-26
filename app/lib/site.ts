export const SITE_NAME = "shirodarts.com";
export const SITE_URL = "https://shirodarts.com";

/** ページの題。トップ以外は「<題> | shirodarts.com」にする */
export function pageTitle(title?: string): string {
  return title && title !== SITE_NAME ? `${title} | ${SITE_NAME}` : SITE_NAME;
}

/** canonical の URL。クエリとフラグメントは付けない。末尾の / は(トップ以外)落とす */
export function canonicalUrl(path: string): string {
  const clean = (path.split(/[?#]/)[0] ?? "/").replace(/\/{2,}/g, "/");
  const normalized = clean.length > 1 ? clean.replace(/\/+$/, "") : clean;
  return `${SITE_URL}${normalized === "" ? "/" : normalized}`;
}
