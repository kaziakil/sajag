// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import {
  submitIntelligenceCandidate,
  ThreatIntelligenceService,
  transitionIndicatorLifecycle,
} from "@/server/intelligence/service";
import { sendSafeNotificationEmail } from "@/server/notifications/service";

describe("Execution Directive 003 — Intelligence Lifecycle & Safe Notifications", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("enforces candidate -> moderator verify -> admin publish -> lookupUrl -> withdraw lifecycle", () => {
    const modSession = {
      userId: "mod-dir3",
      role: "moderator" as const,
      mfaVerified: true,
    };
    const adminSession = {
      userId: "admin-dir3",
      role: "admin" as const,
      mfaVerified: true,
    };

    const candidate = submitIntelligenceCandidate({
      session: modSession,
      indicatorType: "domain",
      rawValue: "directive3-phish.example.test",
      category: "mfs_impersonation",
      titleBn: "ভুয়া এমএফএস ডোমেইন",
      titleEn: "Fake MFS Domain",
      summaryBn: "সিন্থেটিক পরীক্ষার ডোমেইন",
      summaryEn: "Synthetic test domain",
    });

    // Unverified/unpublished candidate must not match lookupUrl
    expect(
      ThreatIntelligenceService.lookupUrl(
        "https://directive3-phish.example.test/login",
      ),
    ).toBeNull();

    // Candidate -> under_verification -> verified -> published (admin only) -> active match
    transitionIndicatorLifecycle({
      session: adminSession,
      indicatorId: candidate.id,
      nextStatus: "under_verification",
    });

    transitionIndicatorLifecycle({
      session: adminSession,
      indicatorId: candidate.id,
      nextStatus: "verified",
    });

    expect(() =>
      transitionIndicatorLifecycle({
        session: modSession,
        indicatorId: candidate.id,
        nextStatus: "published",
      }),
    ).toThrow();

    transitionIndicatorLifecycle({
      session: adminSession,
      indicatorId: candidate.id,
      nextStatus: "published",
    });

    const activeMatch = ThreatIntelligenceService.lookupUrl(
      "https://directive3-phish.example.test/login",
    );
    expect(activeMatch?.id).toBe(candidate.id);

    // Revoke -> no longer active in checking lookups
    transitionIndicatorLifecycle({
      session: adminSession,
      indicatorId: candidate.id,
      nextStatus: "revoked",
      revocationReason: "Synthetic test revocation",
    });

    expect(
      ThreatIntelligenceService.lookupUrl(
        "https://directive3-phish.example.test/login",
      ),
    ).toBeNull();
  });

  it("sends privacy-safe notifications via Resend and degrades gracefully when unconfigured or failing", async () => {
    const skipped = await sendSafeNotificationEmail({
      toEmail: "user@example.test",
      template: "report_received",
      referenceId: "rep-001",
    });
    expect(skipped.delivered).toBe(false);
    expect(skipped.mode).toBe("unconfigured_skipped");

    const optedOut = await sendSafeNotificationEmail({
      toEmail: "user@example.test",
      template: "report_status_changed",
      referenceId: "rep-002",
      userOptedIn: false,
    });
    expect(optedOut.mode).toBe("unsubscribed_skipped");

    vi.stubEnv("RESEND_API_KEY", "re_test_12345");
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ id: "email_123" }), { status: 200 }),
    );
    const sent = await sendSafeNotificationEmail({
      toEmail: "user@example.test",
      template: "report_received",
      referenceId: "rep-003",
    });
    expect(sent.delivered).toBe(true);
    expect(sent.mode).toBe("resend");
    expect(sent.messageId).toBe("email_123");

    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("timeout"));
    const failed = await sendSafeNotificationEmail({
      toEmail: "user@example.test",
      template: "account_security_event",
      referenceId: "sec-004",
      userOptedIn: false, // security notifications override marketing/status opt-out
    });
    expect(failed.delivered).toBe(false);
    expect(failed.mode).toBe("delivery_failed");
  });
});
