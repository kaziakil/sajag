// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { redactLogMetadata } from "@/server/logging/logger";

describe("Growth SEO, Sitemap, Robots & Privacy-Safe Analytics (Prompt 50)", () => {
  it("disallows private routes (/admin, /dashboard, /results, /api) in robots.ts and exposes sitemap", () => {
    const config = robots();
    const rule = Array.isArray(config.rules) ? config.rules[0] : config.rules;
    expect(rule?.disallow).toContain("/admin");
    expect(rule?.disallow).toContain("/dashboard");
    expect(rule?.disallow).toContain("/results/");
    expect(rule?.disallow).toContain("/api/");
    expect(config.sitemap).toMatch(/\/sitemap\.xml$/);
  });

  it("includes only public routes and published awareness guides in sitemap.xml", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls.some((u) => u.endsWith("/check/message"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/learn"))).toBe(true);
    expect(urls.some((u) => u.includes("/admin"))).toBe(false);
    expect(urls.some((u) => u.includes("/dashboard"))).toBe(false);
    expect(urls.some((u) => u.includes("/results/"))).toBe(false);
  });

  it("ensures growth/campaign telemetry metadata never retains raw messages or URLs", () => {
    const clean = redactLogMetadata({
      campaign: "bangla-mfs-awareness",
      channel: "university-club",
      rawText: "sensitive user message",
      rawUrl: "https://private.example.com/?otp=1234",
    });
    expect(clean.campaign).toBe("bangla-mfs-awareness");
    expect(clean.rawText).toBe("[REDACTED]");
    expect(clean.rawUrl).toBe("[REDACTED]");
  });
});
