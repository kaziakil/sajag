// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { NextRequest } from "next/server";
import { POST as analyzePartnerMessage } from "@/app/api/partner/v1/analyze/message/route";
import { POST as analyzePartnerUrl } from "@/app/api/partner/v1/analyze/url/route";
import { GET as getPartnerIntelFeed } from "@/app/api/partner/v1/intelligence/feed/route";
import { GET as getPartnerResult } from "@/app/api/partner/v1/results/[id]/route";
import { GET as getPartnerUsage } from "@/app/api/partner/v1/usage/route";
import {
  authenticateSandboxPartner,
  listPartnerContributionsForOrg,
  registerSandboxPartner,
  resetPartnerSandboxForTests,
  revokeSandboxCredential,
  rotateSandboxCredential,
  submitPartnerContribution,
  suspendSandboxPartner,
  terminateSandboxPartner,
} from "@/server/ecosystem/partner-sandbox";

describe("Ecosystem Partner Sandbox, Isolation & Contribution Pipeline (Prompt 49)", () => {
  it("enforces partner scopes, revocation, cross-partner isolation, and candidate-only ingestion", () => {
    resetPartnerSandboxForTests();

    registerSandboxPartner(
      {
        partnerId: "sandbox-bank-a",
        name: "Synthetic Bank A",
        environment: "sandbox",
        status: "active",
        scopes: ["intel:contribute", "intel:read"],
        reliabilityScore: "provisional",
      },
      "sandbox_token_bank_a_1234",
    );

    registerSandboxPartner(
      {
        partnerId: "sandbox-telco-b",
        name: "Synthetic Telco B",
        environment: "sandbox",
        status: "active",
        scopes: ["intel:read"],
        reliabilityScore: "provisional",
      },
      "sandbox_token_telco_b_5678",
    );

    // Telco B lacks intel:contribute scope -> 403
    expect(() =>
      submitPartnerContribution({
        rawToken: "sandbox_token_telco_b_5678",
        indicatorType: "domain",
        indicatorValue: "phishing-example.com",
        provenanceNote: "Observed in synthetic SMS sandbox feed",
      }),
    ).toThrow(/scope/i);

    // Missing provenance -> 400
    expect(() =>
      submitPartnerContribution({
        rawToken: "sandbox_token_bank_a_1234",
        indicatorType: "domain",
        indicatorValue: "phishing-example.com",
        provenanceNote: "short",
      }),
    ).toThrow(/provenance/i);

    // Valid contribution -> candidate only + PII redacted
    const contrib = submitPartnerContribution({
      rawToken: "sandbox_token_bank_a_1234",
      indicatorType: "message_pattern",
      indicatorValue: "Your OTP 482910 is required at fake-bank.example.com",
      provenanceNote: "Synthetic bank fraud desk sandbox alert #01",
    });
    expect(contrib.status).toBe("candidate");
    expect(contrib.redactedCount).toBeGreaterThanOrEqual(1);

    // Cross-partner isolation -> Telco B cannot read Bank A's contributions
    expect(() =>
      listPartnerContributionsForOrg(
        "sandbox_token_telco_b_5678",
        "sandbox-bank-a",
      ),
    ).toThrow(/Cross-partner/i);

    // Revocation -> Bank A token fails with 401
    revokeSandboxCredential("sandbox_token_bank_a_1234");
    expect(() =>
      authenticateSandboxPartner("sandbox_token_bank_a_1234", "intel:read"),
    ).toThrow(/revoked/i);
  });

  it("executes simulated SAJAG Demo Financial Services integration with isolation, quotas, rotation & feed", async () => {
    resetPartnerSandboxForTests();

    const initialToken = "demo_fin_token_v1_secret";
    const rotatedToken = "demo_fin_token_v2_secret";
    const otherToken = "other_partner_token_secret";

    registerSandboxPartner(
      {
        partnerId: "sajag-demo-financial",
        name: "SAJAG Demo Financial Services",
        environment: "sandbox",
        status: "active",
        scopes: ["check:message", "check:url", "intel:read"],
        reliabilityScore: "established",
        dailyQuota: 5,
      },
      initialToken,
    );

    registerSandboxPartner(
      {
        partnerId: "other-sandbox-org",
        name: "Other Sandbox Org",
        environment: "sandbox",
        status: "active",
        scopes: ["check:message"],
        reliabilityScore: "provisional",
      },
      otherToken,
    );

    // 1. Message check via /api/partner/v1/analyze/message with Idempotency-Key
    const msgRes = await analyzePartnerMessage(
      new NextRequest("http://localhost:3000/api/partner/v1/analyze/message", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${initialToken}`,
          "idempotency-key": "demo-req-001",
        },
        body: JSON.stringify({
          text: "Urgent bKash block notice! Send OTP 482910 immediately to verify.",
        }),
      }),
    );
    expect(msgRes.status).toBe(200);
    const msgBody = await msgRes.json();
    expect(msgBody.ok).toBe(true);
    expect(msgBody.data.sandbox).toBe(true);
    expect(msgBody.data.environment).toBe("sandbox");
    const analysisId = msgBody.data.analysisId as string;

    // 2. URL check via /api/partner/v1/analyze/url
    const urlRes = await analyzePartnerUrl(
      new NextRequest("http://localhost:3000/api/partner/v1/analyze/url", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${initialToken}`,
        },
        body: JSON.stringify({
          url: "https://bkash-verify-sandbox.example.test/login",
        }),
      }),
    );
    expect(urlRes.status).toBe(200);

    // 3. Result retrieval & cross-partner IDOR check
    const ownResult = await getPartnerResult(
      new NextRequest(
        `http://localhost:3000/api/partner/v1/results/${analysisId}`,
        {
          headers: { authorization: `Bearer ${initialToken}` },
        },
      ),
      { params: Promise.resolve({ id: analysisId }) },
    );
    expect(ownResult.status).toBe(200);

    const idorResult = await getPartnerResult(
      new NextRequest(
        `http://localhost:3000/api/partner/v1/results/${analysisId}`,
        {
          headers: { authorization: `Bearer ${otherToken}` },
        },
      ),
      { params: Promise.resolve({ id: analysisId }) },
    );
    expect(idorResult.status).toBe(404);

    // 4. Usage metering & synthetic intelligence feed
    const usageRes = await getPartnerUsage(
      new NextRequest("http://localhost:3000/api/partner/v1/usage", {
        headers: { authorization: `Bearer ${initialToken}` },
      }),
    );
    const usageBody = await usageRes.json();
    expect(usageBody.data.endpoints.length).toBe(2);

    const feedRes = await getPartnerIntelFeed(
      new NextRequest(
        "http://localhost:3000/api/partner/v1/intelligence/feed",
        {
          headers: { authorization: `Bearer ${initialToken}` },
        },
      ),
    );
    const feedBody = await feedRes.json();
    expect(feedBody.data.synthetic).toBe(true);
    expect(feedBody.data.items.length).toBeGreaterThanOrEqual(2);

    // 5. Credential rotation: old token stops working, rotated token succeeds
    rotateSandboxCredential(initialToken, rotatedToken);
    const oldTokenRes = await getPartnerUsage(
      new NextRequest("http://localhost:3000/api/partner/v1/usage", {
        headers: { authorization: `Bearer ${initialToken}` },
      }),
    );
    expect(oldTokenRes.status).toBe(401);

    const rotatedRes = await getPartnerUsage(
      new NextRequest("http://localhost:3000/api/partner/v1/usage", {
        headers: { authorization: `Bearer ${rotatedToken}` },
      }),
    );
    expect(rotatedRes.status).toBe(200);

    // 6. Quota enforcement (dailyQuota = 5)
    for (let i = 0; i < 3; i++) {
      await analyzePartnerMessage(
        new NextRequest(
          "http://localhost:3000/api/partner/v1/analyze/message",
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
              authorization: `Bearer ${rotatedToken}`,
            },
            body: JSON.stringify({
              text: "Synthetic quota test message number " + i,
            }),
          },
        ),
      );
    }
    const overQuotaRes = await analyzePartnerMessage(
      new NextRequest("http://localhost:3000/api/partner/v1/analyze/message", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${rotatedToken}`,
        },
        body: JSON.stringify({
          text: "Synthetic quota overflow message test",
        }),
      }),
    );
    expect(overQuotaRes.status).toBe(429);

    // 7. Temporary suspension & permanent termination (Workstream L)
    suspendSandboxPartner("sajag-demo-financial");
    const suspendedRes = await getPartnerUsage(
      new NextRequest("http://localhost:3000/api/partner/v1/usage", {
        headers: { authorization: `Bearer ${rotatedToken}` },
      }),
    );
    expect(suspendedRes.status).toBe(403);

    terminateSandboxPartner("sajag-demo-financial");
    const terminatedRes = await getPartnerUsage(
      new NextRequest("http://localhost:3000/api/partner/v1/usage", {
        headers: { authorization: `Bearer ${rotatedToken}` },
      }),
    );
    expect(terminatedRes.status).toBe(401);
  });
});
