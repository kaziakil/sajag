// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import {
  authenticateSandboxPartner,
  listPartnerContributionsForOrg,
  registerSandboxPartner,
  resetPartnerSandboxForTests,
  revokeSandboxCredential,
  submitPartnerContribution,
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
});
