// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { AppError, toSafeErrorResponse } from "@/server/errors/app-error";
import { redactLogMetadata } from "@/server/logging/logger";
import { checkRateLimit } from "@/server/rate-limit/limiter";
import { assertRole } from "@/server/security/auth-boundary";

describe("Backend foundation: errors, logging, RBAC & rate limiting", () => {
  it("redacts sensitive keys in structured log metadata", () => {
    const clean = redactLogMetadata({
      route: "/api/v1/analyze/message",
      otp: "123456",
      pin: "4321",
      rawText: "secret sms content",
      nested: { token: "abc", ok: true },
    });

    expect(clean.route).toBe("/api/v1/analyze/message");
    expect(clean.otp).toBe("[REDACTED]");
    expect(clean.pin).toBe("[REDACTED]");
    expect(clean.rawText).toBe("[REDACTED]");
    expect((clean.nested as Record<string, unknown>).token).toBe("[REDACTED]");
    expect((clean.nested as Record<string, unknown>).ok).toBe(true);
  });

  it("maps AppError and unknown errors to safe non-leaking responses", async () => {
    const appRes = toSafeErrorResponse(
      new AppError("VALIDATION_ERROR", "Invalid payload"),
    );
    expect(appRes.status).toBe(400);
    const appBody = await appRes.json();
    expect(appBody.ok).toBe(false);
    expect(appBody.error.code).toBe("VALIDATION_ERROR");

    const unknownRes = toSafeErrorResponse(new Error("SENSITIVE_DB_STACK"));
    expect(unknownRes.status).toBe(500);
    const unknownBody = await unknownRes.json();
    expect(unknownBody.error.message).not.toContain("SENSITIVE_DB_STACK");
  });

  it("enforces server-side RBAC and MFA for staff roles", () => {
    expect(() => assertRole(null, ["moderator"])).toThrowError(
      /Authentication is required/i,
    );
    expect(() =>
      assertRole({ userId: "u1", role: "public", mfaVerified: false }, [
        "moderator",
      ]),
    ).toThrowError(/permission/i);
    expect(() =>
      assertRole({ userId: "u2", role: "moderator", mfaVerified: false }, [
        "moderator",
      ]),
    ).toThrowError(/Multi-factor authentication/i);

    const ok = assertRole(
      { userId: "u3", role: "moderator", mfaVerified: true },
      ["moderator", "admin"],
    );
    expect(ok.userId).toBe("u3");
  });

  it("bypasses rate limit safely when Upstash env vars are unconfigured", async () => {
    const decision = await checkRateLimit("analyze_message", "test-client");
    expect(decision.allowed).toBe(true);
    expect(decision.mode).toBe("unconfigured_bypass");
  });
});
