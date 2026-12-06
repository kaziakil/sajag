// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { GET as healthGet } from "@/app/api/v1/health/route";
import { GET as readyGet } from "@/app/api/v1/health/ready/route";
import { GET as statusGet } from "@/app/api/v1/status/route";
import { redactLogMetadata } from "@/server/logging/logger";
import {
  getOperationalSloSnapshot,
  recordOperationalEvent,
  resetOperationalTelemetryForTests,
} from "@/server/operations/telemetry";

describe("Post-Launch Operations, Privacy-Safe Logging & SLO Monitoring (Prompt 48)", () => {
  it("redacts sensitive message, URL, cookie, email, and token fields from log metadata", () => {
    const clean = redactLogMetadata({
      correlationId: "corr-101",
      rawText: "secret otp 1234",
      rawUrl: "https://example.com/?token=abc",
      cookie: "session=xyz",
      email: "user@example.com",
      nested: { otp: "9988", phone: "+8801700000000" },
    });

    expect(clean.correlationId).toBe("corr-101");
    expect(clean.rawText).toBe("[REDACTED]");
    expect(clean.rawUrl).toBe("[REDACTED]");
    expect(clean.cookie).toBe("[REDACTED]");
    expect(clean.email).toBe("[REDACTED]");
    expect((clean.nested as Record<string, unknown>).otp).toBe("[REDACTED]");
    expect((clean.nested as Record<string, unknown>).phone).toBe("[REDACTED]");
  });

  it("tracks SLO availability, p95 latency, error-budget breaches, and cant_tell surges", () => {
    resetOperationalTelemetryForTests();

    for (let i = 0; i < 15; i++) {
      recordOperationalEvent({
        ok: true,
        latencyMs: 120 + i * 5,
        verdict: i < 5 ? "cant_tell" : "suspicious",
      });
    }
    for (let i = 0; i < 5; i++) {
      recordOperationalEvent({ ok: false, latencyMs: 400, mlFallback: true });
    }

    const snap = getOperationalSloSnapshot();
    expect(snap.totalRequests).toBe(20);
    expect(snap.failedRequests).toBe(5);
    expect(snap.availabilityRatio).toBe(0.75);
    expect(snap.errorBudgetBreached).toBe(true);
    expect(snap.cantTellSurgeAlert).toBe(true);
    expect(snap.mlFallbacks).toBe(5);
    expect(snap.p95LatencyMs).toBeGreaterThanOrEqual(190);
  });

  it("exposes health, readiness, and status endpoints safely", async () => {
    const h = await healthGet();
    expect(h.status).toBe(200);

    const r = await readyGet();
    expect([200, 503]).toContain(r.status);

    const s = await statusGet();
    expect(s.status).toBe(200);
    expect(s.headers.get("Cache-Control")).toBe("no-store");
  });
});
