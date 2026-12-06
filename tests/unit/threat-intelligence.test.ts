// @vitest-environment node
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { GET as listIntelligenceGet } from "@/app/api/v1/intelligence/route";
import { GET as getIndicatorByIdGet } from "@/app/api/v1/intelligence/[id]/route";
import { POST as submitCorrectionPost } from "@/app/api/v1/intelligence/correction/route";
import {
  normaliseDomain,
  normaliseIndicatorUrl,
  normalisePhonePrivacyPreserving,
} from "@/server/intelligence/normalisation";
import {
  getCorrectionRequests,
  getPublicIndicatorById,
  searchPublicIntelligence,
  submitIntelligenceCandidate,
  ThreatIntelligenceService,
  transitionIndicatorLifecycle,
} from "@/server/intelligence/service";

describe("Threat Intelligence Platform (Prompt 35)", () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, "fetch");
  });

  afterEach(() => {
    fetchSpy.mockRestore();
  });

  it("normalises domains, strips URL tracking params, and masks phone numbers", () => {
    expect(normaliseDomain("  BKASH-Verify.Example.COM. ")).toBe(
      "bkash-verify.example.com",
    );
    expect(
      normaliseIndicatorUrl(
        "https://Example.COM/login?utm_source=fb&fbclid=123&token=abc",
      ),
    ).toBe("https://example.com/login?token=abc");

    const phone = normalisePhonePrivacyPreserving("+8801711223344");
    expect(phone.masked).toBe("017****44");
    expect(phone.hash).toHaveLength(64);
    expect(phone.masked).not.toContain("17112233");
  });

  it("excludes internal candidates, expired indicators, and revoked indicators from public search and detection", () => {
    const publicSearch = searchPublicIntelligence({});
    const ids = publicSearch.items.map((i) => i.id);
    expect(ids).toContain("intel-mfs-otp-001");
    expect(ids).toContain("intel-phish-domain-002");
    expect(ids).not.toContain("intel-internal-candidate-901");
    expect(ids).not.toContain("intel-expired-902");
    expect(ids).not.toContain("intel-revoked-903");

    expect(getPublicIndicatorById("intel-internal-candidate-901")).toBeNull();
    expect(getPublicIndicatorById("intel-expired-902")).toBeNull();
    expect(getPublicIndicatorById("intel-revoked-903")).toBeNull();

    expect(
      ThreatIntelligenceService.lookupDomain("bkash-verify.example.com")?.id,
    ).toBe("intel-phish-domain-002");
    expect(
      ThreatIntelligenceService.lookupUrl(
        "https://bkash-verify.example.com/login?utm_source=sms",
      )?.id,
    ).toBe("intel-phish-domain-002");

    expect(
      ThreatIntelligenceService.lookupDomain(
        "unverified-candidate.example.org",
      ),
    ).toBeNull();
    expect(
      ThreatIntelligenceService.lookupDomain("expired-phish.example.net"),
    ).toBeNull();
    expect(
      ThreatIntelligenceService.lookupDomain("revoked-domain.example.org"),
    ).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("enforces separation of duties and RBAC on candidate verification, publication, and revocation", () => {
    const moderatorSession = {
      userId: "mod-user-1",
      role: "moderator" as const,
      mfaVerified: true,
    };
    const adminSession = {
      userId: "admin-user-2",
      role: "admin" as const,
      mfaVerified: true,
    };
    const sameAdminSubmitter = {
      userId: "mod-user-1",
      role: "admin" as const,
      mfaVerified: true,
    };

    const candidate = submitIntelligenceCandidate({
      session: moderatorSession,
      indicatorType: "domain",
      rawValue: "test-scam-site.example.org",
      category: "phishing_links",
      titleBn: "টেস্ট ডোমেইন",
      titleEn: "Test Domain",
      summaryBn: "টেস্ট সারসংক্ষেপ",
      summaryEn: "Test summary",
    });
    expect(candidate.status).toBe("candidate");

    // Same user cannot self-verify
    transitionIndicatorLifecycle({
      session: adminSession,
      indicatorId: candidate.id,
      nextStatus: "under_verification",
    });

    expect(() =>
      transitionIndicatorLifecycle({
        session: sameAdminSubmitter,
        indicatorId: candidate.id,
        nextStatus: "verified",
      }),
    ).toThrow(/Separation of duties/);

    // Different admin can verify, publish, and revoke
    transitionIndicatorLifecycle({
      session: adminSession,
      indicatorId: candidate.id,
      nextStatus: "verified",
    });
    transitionIndicatorLifecycle({
      session: adminSession,
      indicatorId: candidate.id,
      nextStatus: "published",
    });
    expect(
      ThreatIntelligenceService.lookupDomain("test-scam-site.example.org")?.id,
    ).toBe(candidate.id);

    transitionIndicatorLifecycle({
      session: adminSession,
      indicatorId: candidate.id,
      nextStatus: "revoked",
      revocationReason: "False positive test",
    });
    expect(
      ThreatIntelligenceService.lookupDomain("test-scam-site.example.org"),
    ).toBeNull();
  });

  it("handles public API endpoints and correction requests cleanly", async () => {
    const listReq = new NextRequest(
      "http://localhost:3000/api/v1/intelligence?q=bkash",
    );
    const listRes = await listIntelligenceGet(listReq);
    expect(listRes.status).toBe(200);
    const listBody = await listRes.json();
    expect(listBody.data.items.length).toBeGreaterThanOrEqual(1);

    const hiddenRes = await getIndicatorByIdGet(
      new NextRequest(
        "http://localhost:3000/api/v1/intelligence/intel-internal-candidate-901",
      ),
      { params: Promise.resolve({ id: "intel-internal-candidate-901" }) },
    );
    expect(hiddenRes.status).toBe(404);

    const corrReq = new NextRequest(
      "http://localhost:3000/api/v1/intelligence/correction",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          indicatorId: "intel-mfs-otp-001",
          reasonCategory: "inaccurate",
          explanation: "Please clarify wording for this advisory.",
        }),
      },
    );
    const corrRes = await submitCorrectionPost(corrReq);
    expect(corrRes.status).toBe(201);
    expect(getCorrectionRequests().length).toBeGreaterThanOrEqual(1);
    // Original indicator remains published until reviewed
    expect(getPublicIndicatorById("intel-mfs-otp-001")).not.toBeNull();
  });
});
