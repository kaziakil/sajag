// @vitest-environment node
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { validateDeploymentEnvironment } from "@/config/env";
import { captureSafeException, parseSentryDsn } from "@/server/logging/sentry";
import {
  checkRateLimit,
  RATE_LIMIT_POLICIES,
  resetMemoryRateLimiterForTests,
} from "@/server/rate-limit/limiter";

describe("Execution Directive 006 — Infrastructure, Env Separation & Observability", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    resetMemoryRateLimiterForTests();
  });

  it("enforces environment separation and mandatory config for staging/production", () => {
    const localOk = validateDeploymentEnvironment({
      NODE_ENV: "development",
      APP_ENV: "local",
    });
    expect(localOk.ok).toBe(true);

    const localTargetingProd = validateDeploymentEnvironment({
      NODE_ENV: "development",
      APP_ENV: "local",
      BETTER_AUTH_URL: "https://sajag.org.bd",
    });
    expect(localTargetingProd.ok).toBe(false);
    expect(localTargetingProd.errors[0]).toMatch(/sajag\.org\.bd/);

    const stagingMissing = validateDeploymentEnvironment({
      NODE_ENV: "production",
      APP_ENV: "staging",
    });
    expect(stagingMissing.ok).toBe(false);
    expect(stagingMissing.missing).toEqual(
      expect.arrayContaining([
        "DATABASE_URL",
        "BETTER_AUTH_SECRET",
        "BETTER_AUTH_URL",
      ]),
    );

    const prodHttpUrl = validateDeploymentEnvironment({
      NODE_ENV: "production",
      APP_ENV: "production",
      DATABASE_URL: "postgresql://u:p@host/db",
      BETTER_AUTH_SECRET: "a".repeat(32),
      BETTER_AUTH_URL: "http://sajag.org.bd",
      UPSTASH_REDIS_REST_URL: "https://redis.upstash.io",
      UPSTASH_REDIS_REST_TOKEN: "tok",
    });
    expect(prodHttpUrl.ok).toBe(false);
    expect(prodHttpUrl.errors[0]).toMatch(/HTTPS/i);
  });

  it("parses Sentry DSN safely and scrubs sensitive tokens from error payloads", async () => {
    expect(parseSentryDsn("https://abc123@o1.ingest.sentry.io/456")).toEqual({
      storeUrl: "https://o1.ingest.sentry.io/api/456/store/",
      publicKey: "abc123",
    });
    expect(parseSentryDsn("https://invalid-dsn")).toBeNull();

    const unconfigured = await captureSafeException(new Error("boom"));
    expect(unconfigured.mode).toBe("unconfigured_skipped");

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify({ id: "evt1" }), { status: 200 }),
      );

    vi.stubEnv("SENTRY_DSN", "https://abc123@o1.ingest.sentry.io/456");
    vi.stubEnv("SENTRY_ENVIRONMENT", "staging");

    const res = await captureSafeException(
      new Error("Failure near OTP 123456"),
      { rawText: "secret scam sms", route: "/api/v1/analyze/message" },
    );
    expect(res.captured).toBe(true);
    expect(res.mode).toBe("sentry_http");

    const sentBody = JSON.parse(
      (fetchMock.mock.calls[0]?.[1]?.body as string) ?? "{}",
    ) as {
      environment: string;
      exception: { values: Array<{ value: string }> };
      extra: Record<string, unknown>;
    };
    expect(sentBody.environment).toBe("staging");
    expect(sentBody.exception.values[0]?.value).not.toContain("123456");
    expect(sentBody.extra.rawText).toBe("[REDACTED]");

    vi.unstubAllEnvs();
  });

  it("degrades Redis rate limiting to conservative memory fallback on outage/timeout", async () => {
    expect(RATE_LIMIT_POLICIES.auth.limit).toBe(10);

    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.upstash.io");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-token");
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("ETIMEDOUT"));

    const decision = await checkRateLimit("auth", "client-ip-hash");
    expect(decision.allowed).toBe(true);
    expect(decision.mode).toBe("memory_fallback");

    vi.unstubAllEnvs();
  });

  it("verifies least-privilege CI/CD permissions and Drizzle migration check", () => {
    const ci = fs.readFileSync(
      path.join(process.cwd(), ".github/workflows/ci.yml"),
      "utf8",
    );
    expect(ci).toContain("contents: read");
    expect(ci).toContain("drizzle-kit check");

    const release = fs.readFileSync(
      path.join(process.cwd(), ".github/workflows/release.yml"),
      "utf8",
    );
    expect(release).toContain("contents: read");
    expect(release).toContain("drizzle-kit check");
  });
});
