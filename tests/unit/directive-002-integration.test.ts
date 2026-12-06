// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { NextRequest } from "next/server";
import { POST as analyzeMessagePost } from "@/app/api/v1/analyze/message/route";
import { POST as analyzeUrlPost } from "@/app/api/v1/analyze/url/route";
import * as schema from "@/db/schema";
import {
  checkRateLimit,
  RATE_LIMIT_POLICIES,
  resetMemoryRateLimiterForTests,
} from "@/server/rate-limit/limiter";

describe("Execution Directive 002 — Persistence, Redis Fallback & Integration", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    resetMemoryRateLimiterForTests();
  });

  it("enforces conservative memory fallback rate limits when Redis is unconfigured/forced", async () => {
    resetMemoryRateLimiterForTests();
    const limit = RATE_LIMIT_POLICIES.reports.limit;

    for (let i = 0; i < limit; i++) {
      const res = await checkRateLimit("reports", "client-fallback-1", {
        forceMemoryFallback: true,
      });
      expect(res.allowed).toBe(true);
      expect(res.mode).toBe("memory_fallback");
    }

    const blocked = await checkRateLimit("reports", "client-fallback-1", {
      forceMemoryFallback: true,
    });
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.mode).toBe("memory_fallback");
  });

  it("uses Upstash REST API when configured and falls back safely if Upstash fails", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://upstash.example.test");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test_upstash_token");

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ result: 1 }), { status: 200 }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ result: 1 }), { status: 200 }),
      );

    const ok = await checkRateLimit("analyze_message", "client-upstash-1");
    expect(ok.allowed).toBe(true);
    expect(ok.mode).toBe("upstash");
    expect(fetchMock).toHaveBeenCalled();

    // Simulate Upstash outage -> falls back to memory_fallback instead of crashing
    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(
      new Error("ECONNREFUSED"),
    );
    const degraded = await checkRateLimit(
      "analyze_message",
      "client-upstash-2",
    );
    expect(degraded.allowed).toBe(true);
    expect(degraded.mode).toBe("memory_fallback");
  });

  it("exports persistent partner Drizzle tables alongside core schema", () => {
    expect(schema.partnerOrgs).toBeDefined();
    expect(schema.partnerCredentials).toBeDefined();
    expect(schema.partnerUsageLogs).toBeDefined();
  });

  it("rejects malformed JSON, invalid URLs, and unsupported content types cleanly", async () => {
    const wrongType = await analyzeMessagePost(
      new NextRequest("http://localhost:3000/api/v1/analyze/message", {
        method: "POST",
        headers: { "content-type": "text/plain" },
        body: "hello",
      }),
    );
    expect(wrongType.status).toBe(415);

    const badJson = await analyzeMessagePost(
      new NextRequest("http://localhost:3000/api/v1/analyze/message", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: "{bad-json",
      }),
    );
    expect(badJson.status).toBe(400);

    const badUrl = await analyzeUrlPost(
      new NextRequest("http://localhost:3000/api/v1/analyze/url", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url: "javascript:alert(1)" }),
      }),
    );
    expect(badUrl.status).toBe(400);
  });
});
