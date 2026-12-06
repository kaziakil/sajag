// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import sitemap from "@/app/sitemap";
import {
  getPublishedArticleBySlug,
  listFaqs,
  listPublishedAwareness,
  listQuizQuestions,
  publishAwarenessArticle,
  searchGlossary,
} from "@/server/awareness/service";

describe("Awareness & Education Centre (Prompt 39)", () => {
  it("lists only published articles and hides draft content from public search and sitemap", () => {
    const published = listPublishedAwareness();
    expect(published.length).toBeGreaterThanOrEqual(5);
    expect(
      published.some((a) => a.slug === "internal-unpublished-draft-guide"),
    ).toBe(false);
    expect(
      getPublishedArticleBySlug("internal-unpublished-draft-guide"),
    ).toBeNull();
    expect(
      getPublishedArticleBySlug("mfs-account-suspension-scam"),
    ).not.toBeNull();

    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls.some((u) => u.endsWith("/learn/what-to-do"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/learn/quizzes"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/learn/glossary"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/learn/faq"))).toBe(true);
    expect(
      urls.some((u) => u.includes("internal-unpublished-draft-guide")),
    ).toBe(false);
  });

  it("supports glossary search, FAQ, and quizzes including legitimate examples", () => {
    expect(searchGlossary("OTP").length).toBeGreaterThanOrEqual(1);
    expect(listFaqs().length).toBeGreaterThanOrEqual(4);
    const quizzes = listQuizQuestions();
    expect(quizzes.length).toBeGreaterThanOrEqual(3);
    expect(quizzes.some((q) => q.isLegitimateExample === true)).toBe(true);
  });

  it("enforces RBAC and reference checks when publishing awareness content", () => {
    expect(() =>
      publishAwarenessArticle({
        session: {
          userId: "u1",
          role: "authenticated_user",
          mfaVerified: false,
        },
        articleId: "aw-draft-999",
      }),
    ).toThrow();

    expect(() =>
      publishAwarenessArticle({
        session: { userId: "mod-1", role: "moderator", mfaVerified: true },
        articleId: "aw-draft-999",
      }),
    ).toThrow(/without references/);
  });
});
