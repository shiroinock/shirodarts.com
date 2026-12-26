import { describe, expect, it } from "vitest";
import { canonicalUrl, pageTitle, SITE_NAME, SITE_URL } from "./site";

describe("pageTitle", () => {
  it("題が無い・サイト名そのものなら、サイト名だけ", () => {
    expect(pageTitle()).toBe(SITE_NAME);
    expect(pageTitle(SITE_NAME)).toBe(SITE_NAME);
  });

  it("それ以外は「<題> | サイト名」", () => {
    expect(pageTitle("Blog")).toBe(`Blog | ${SITE_NAME}`);
  });
});

describe("canonicalUrl", () => {
  it("トップは / で終わる", () => {
    expect(canonicalUrl("/")).toBe(`${SITE_URL}/`);
  });

  it("クエリ・フラグメント・末尾の / を落とす", () => {
    expect(canonicalUrl("/blog/")).toBe(`${SITE_URL}/blog`);
    expect(canonicalUrl("/blog/hello?utm=x#top")).toBe(`${SITE_URL}/blog/hello`);
    expect(canonicalUrl("//blog")).toBe(`${SITE_URL}/blog`);
  });
});
