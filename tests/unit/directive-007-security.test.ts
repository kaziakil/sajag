// @vitest-environment node
import fs from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { POST as mlClassifyPost } from "@/app/api/internal/ml/classify/route";
import { POST as feedbackPost } from "@/app/api/v1/feedback/route";
import { POST as correctionPost } from "@/app/api/v1/intelligence/correction/route";
import {
  hasLikelySensitiveSecret,
  redactSensitiveTokens,
} from "@/lib/security/pii-redactor";
import {
  isPrivateOrLocalHostname,
  urlInputSchema,
} from "@/lib/validation/forms";
import { isSafeRelativeRedirect } from "@/server/auth";
import { detectAndRedactSensitiveInfo } from "@/server/preprocessing/sensitive-data";
import {
  checkRateLimit,
  resetMemoryRateLimiterForTests,
} from "@/server/rate-limit/limiter";

describe("Execution Directive 007 — Security, Privacy & SSRF Regression Suite", () => {
  afterEach(() => {
    resetMemoryRateLimiterForTests();
    vi.restoreAllMocks();
  });

  it("redacts Bangla and English BD mobile numbers, NIDs, OTPs, PINs, and payment cards", () => {
    const input =
      "আমার নম্বর ০১৭১২৩৪৫৬৭৮, এনআইডি ১২৩৪৫৬৭৮৯০, ওটিপি ৪৮২৯১০, পিন ১২৩৪, কার্ড 4111-1111-1111-1111 এবং ফি Tk 350";
    const res = detectAndRedactSensitiveInfo(input);
    expect(res.redactedText).toContain("[REDACTED_PHONE]");
    expect(res.redactedText).toContain("[REDACTED_NID]");
    expect(res.redactedText).toContain("[REDACTED_OTP]");
    expect(res.redactedText).toContain("[REDACTED_PIN]");
    expect(res.redactedText).toContain("[REDACTED_CARD]");
    expect(res.redactedText).toContain("Tk 350");
    expect(res.redactedText).not.toContain("০১৭১২৩৪৫৬৭৮");
    expect(res.redactedText).not.toContain("৪৮২৯১০");
    expect(res.redactedText).not.toContain("4111-1111-1111-1111");

    expect(hasLikelySensitiveSecret("আপনার ওটিপি ৪৮২৯১০ দিন")).toBe(true);
    const clientRedacted = redactSensitiveTokens(
      "এনআইডি ১২৩৪৫৬৭৮৯০ এবং পিন ৪৩২১",
    );
    expect(clientRedacted.redactedText).toContain("[NID_REDACTED]");
    expect(clientRedacted.redactedText).toContain("[SECRET_REDACTED]");
  });

  it("blocks SSRF targets (IPv6, cloud metadata, decimal/hex IP, and embedded userinfo)", () => {
    const ssrfHosts = [
      "localhost",
      "sub.localhost",
      "127.0.0.1",
      "169.254.169.254",
      "metadata.google.internal",
      "[::1]",
      "[fe80::1]",
      "[::ffff:127.0.0.1]",
      "2130706433",
      "0x7f.0.0.1",
      "100.100.100.200",
    ];
    for (const host of ssrfHosts) {
      expect(isPrivateOrLocalHostname(host)).toBe(true);
    }

    const blockedUrls = [
      "http://169.254.169.254/latest/meta-data",
      "http://metadata.google.internal/computeMetadata/v1/",
      "http://[::1]:3000/admin",
      "https://user:pass@bkash.com/login",
      "javascript:alert(1)",
      "file:///etc/passwd",
    ];
    for (const u of blockedUrls) {
      expect(urlInputSchema.safeParse(u).success).toBe(false);
    }
    expect(urlInputSchema.safeParse("https://bkash.com/verify").success).toBe(
      true,
    );
  });

  it("enforces Content-Type, auth, rate limiting, and PII redaction on API routes", async () => {
    const badFeedback = new NextRequest("http://localhost/api/v1/feedback", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "bad",
    });
    expect((await feedbackPost(badFeedback)).status).toBe(415);

    const badCorrection = new NextRequest(
      "http://localhost/api/v1/intelligence/correction",
      {
        method: "POST",
        headers: { "content-type": "text/plain" },
        body: "bad",
      },
    );
    expect((await correctionPost(badCorrection)).status).toBe(415);

    const unauthMl = new NextRequest(
      "http://localhost/api/internal/ml/classify",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: "test message", language: "english" }),
      },
    );
    expect((await mlClassifyPost(unauthMl)).status).toBe(401);

    // Exhaust feedback rate limit using forced memory fallback
    for (let i = 0; i < 15; i++) {
      const r = await checkRateLimit("feedback", "dir7-attacker", {
        forceMemoryFallback: true,
      });
      expect(r.allowed).toBe(true);
    }
    const blocked = await checkRateLimit("feedback", "dir7-attacker", {
      forceMemoryFallback: true,
    });
    expect(blocked.allowed).toBe(false);
  });

  it("prevents open redirects and preserves strict security headers", () => {
    expect(isSafeRelativeRedirect("https://evil.com")).toBe("/admin");
    expect(isSafeRelativeRedirect("//evil.com")).toBe("/admin");
    expect(isSafeRelativeRedirect("/admin/reports")).toBe("/admin/reports");

    const nextCfg = fs.readFileSync(
      path.join(process.cwd(), "next.config.ts"),
      "utf8",
    );
    expect(nextCfg).toContain("X-Frame-Options");
    expect(nextCfg).toContain("Strict-Transport-Security");
    expect(nextCfg).toContain("Content-Security-Policy");
    expect(nextCfg).toContain("no-store");
  });
});
