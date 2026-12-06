// @vitest-environment node
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { POST as submitReportPost } from "@/app/api/v1/reports/route";
import { GET as getReportStatus } from "@/app/api/v1/reports/[id]/status/route";
import {
  assertReportTransition,
  canTransitionReport,
} from "@/server/reporting/lifecycle";
import {
  CLAIMED_ORGANISATIONS,
  REPORT_CATEGORIES,
  REPORT_CHANNELS,
} from "@/server/reporting/taxonomy";
import {
  prepareSanitisedReport,
  reportSubmissionSchema,
} from "@/server/reporting/validation";

describe("Scam Reporting System (Prompt 34)", () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, "fetch");
  });

  afterEach(() => {
    fetchSpy.mockRestore();
  });

  it("defines 14 report categories, 7 channels, and 10 claimed organisations", () => {
    expect(REPORT_CATEGORIES).toHaveLength(14);
    expect(REPORT_CHANNELS).toHaveLength(7);
    expect(CLAIMED_ORGANISATIONS).toHaveLength(10);
  });

  it("enforces valid report lifecycle transitions and blocks invalid ones", () => {
    expect(canTransitionReport("user_reported", "under_review")).toBe(true);
    expect(canTransitionReport("under_review", "verified")).toBe(true);
    expect(canTransitionReport("closed", "under_review")).toBe(false);
    expect(() => assertReportTransition("closed", "verified")).toThrow();
  });

  it("redacts sensitive OTP/PIN/NID tokens and strips URL query tokens without fetching", () => {
    const parsed = reportSubmissionSchema.parse({
      category: "mfs_impersonation",
      channel: "sms",
      description: "Caller asked for my PIN: 4589 and NID 1234567890 urgently.",
      suspiciousUrl:
        "https://bkash-verify.example.com/login?token=secret123#frag",
      claimedOrganisation: "bkash",
      consentModeration: true,
      consentResearch: false,
    });

    const sanitised = prepareSanitisedReport(parsed);
    expect(sanitised.redactedCount).toBeGreaterThanOrEqual(2);
    expect(sanitised.redactedContent).not.toContain("4589");
    expect(sanitised.redactedContent).not.toContain("1234567890");
    expect(sanitised.extractedUrl).toBe(
      "https://bkash-verify.example.com/login",
    );
    expect(sanitised.dedupFingerprint).toHaveLength(64);
    expect(fetchSpy).not.toHaveBeenCalled();

    expect(() =>
      prepareSanitisedReport({
        ...parsed,
        suspiciousUrl: "http://127.0.0.1/admin",
      }),
    ).toThrow();
  });

  it("validates POST /api/v1/reports and degrades honestly with 503 when DB is unconfigured", async () => {
    const nonJson = new NextRequest("http://localhost:3000/api/v1/reports", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "hello",
    });
    expect((await submitReportPost(nonJson)).status).toBe(415);

    const missingConsent = new NextRequest(
      "http://localhost:3000/api/v1/reports",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          category: "mfs_impersonation",
          channel: "sms",
          description: "Received suspicious bKash closure SMS.",
          consentModeration: false,
        }),
      },
    );
    expect((await submitReportPost(missingConsent)).status).toBe(400);

    const validReq = new NextRequest("http://localhost:3000/api/v1/reports", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        category: "mfs_impersonation",
        channel: "sms",
        description: "Received suspicious bKash closure SMS asking for OTP.",
        consentModeration: true,
      }),
    });
    const res = await submitReportPost(validReq);
    expect(res.status).toBe(503);
  });

  it("validates GET /api/v1/reports/[id]/status UUID and DB availability", async () => {
    const badReq = new NextRequest(
      "http://localhost:3000/api/v1/reports/bad/status",
    );
    const badRes = await getReportStatus(badReq, {
      params: Promise.resolve({ id: "bad" }),
    });
    expect(badRes.status).toBe(400);

    const validId = "550e8400-e29b-41d4-a716-446655440000";
    const okReq = new NextRequest(
      `http://localhost:3000/api/v1/reports/${validId}/status`,
    );
    const okRes = await getReportStatus(okReq, {
      params: Promise.resolve({ id: validId }),
    });
    expect(okRes.status).toBe(503);
  });
});
