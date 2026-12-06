// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

vi.mock("server-only", () => ({}));

import { POST as feedbackPost } from "@/app/api/v1/feedback/route";
import { orchestrateAnalysis } from "@/server/analysis/orchestrator";
import {
  SYNTHETIC_MESSAGE_CORPUS,
  SYNTHETIC_URL_CORPUS,
} from "@/server/detection/corpus";
import { runRuleEngine } from "@/server/detection/engine";
import { preprocessMessage } from "@/server/preprocessing/pipeline";
import { preprocessUrl } from "@/server/url-processing/analyzer";
import { assessVerdict } from "@/server/verdict/engine";
import {
  getClassificationPolicy,
  getPolicyAuditTrail,
  updateClassificationPolicy,
} from "@/server/verdict/policy";
import type { PublicVerdict } from "@/server/verdict/types";

describe("Verdict Engine, Risk Classification & Calibration Foundation (Prompt 32)", () => {
  it("classifies failed, incomplete, or insufficient-context checks as cant_tell (never no_red_flags_found)", () => {
    const emptyDetection = runRuleEngine({
      inputType: "message",
      preprocessed: preprocessMessage("Hello world test"),
    });

    const failedAssessment = assessVerdict({
      assessmentId: "test-failed-1",
      detection: emptyDetection,
      inputType: "message",
      analysisStatus: "failed",
      hasSufficientContext: true,
    });
    expect(failedAssessment.verdict).toBe("cant_tell");

    const insufficientAssessment = assessVerdict({
      assessmentId: "test-insuff-1",
      detection: emptyDetection,
      inputType: "message",
      analysisStatus: "completed",
      hasSufficientContext: false,
    });
    expect(insufficientAssessment.verdict).toBe("cant_tell");

    const partialRuleFailure = assessVerdict({
      assessmentId: "test-partial-1",
      detection: { ...emptyDetection, failedRuleIds: ["MSG-CRED-001"] },
      inputType: "message",
      analysisStatus: "completed",
      hasSufficientContext: true,
    });
    expect(partialRuleFailure.verdict).toBe("cant_tell");
  });

  it("handles contradictory evidence conservatively by preferring cant_tell", () => {
    const pre = preprocessMessage("আপনার বিকাশ অ্যাকাউন্ট বন্ধ হয়ে যাবে।");
    const det = runRuleEngine({ inputType: "message", preprocessed: pre });
    const withContradiction = {
      ...det,
      contradictions: [
        {
          signalA: "SIG-IMP-MFS",
          signalB: "SIG-EDU-CONTEXT",
          reason: "Educational quote detected alongside warning terms.",
        },
      ],
    };

    const res = assessVerdict({
      assessmentId: "test-contra-1",
      detection: withContradiction,
      inputType: "message",
    });
    expect(res.verdict).toBe("cant_tell");
  });

  it("enforces conservative URL classification (single structural anomaly -> suspicious; lookalike + credential -> likely_scam; plain HTTP -> no_red_flags_found)", () => {
    const shortener = assessVerdict({
      assessmentId: "url-1",
      detection: runRuleEngine({
        inputType: "url",
        preprocessed: preprocessUrl(
          "https://bit.ly/3xyz",
          "https://bit.ly/3xyz",
        ),
      }),
      inputType: "url",
    });
    expect(shortener.verdict).toBe("suspicious");

    const lookalikeAndCred = assessVerdict({
      assessmentId: "url-2",
      detection: runRuleEngine({
        inputType: "url",
        preprocessed: preprocessUrl(
          "https://bkash-verify.example.com/login?token=abc",
          "https://bkash-verify.example.com/login?token=abc",
        ),
      }),
      inputType: "url",
    });
    expect(lookalikeAndCred.verdict).toBe("likely_scam");

    const plainHttp = assessVerdict({
      assessmentId: "url-3",
      detection: runRuleEngine({
        inputType: "url",
        preprocessed: preprocessUrl(
          "http://example.com/info",
          "http://example.com/info",
        ),
      }),
      inputType: "url",
    });
    expect(plainHttp.verdict).toBe("no_red_flags_found");
    expect(plainHttp.limitationsEn.join(" ")).toMatch(
      /never be treated as a guarantee/i,
    );
  });

  it("never outputs retired Safe/Review/Refer labels or arbitrary scam percentages", async () => {
    const res = await orchestrateAnalysis({
      inputType: "message",
      text: "আপনার বিকাশ অ্যাকাউন্ট বন্ধ হয়ে যাবে। চালু রাখতে এখনই OTP দিন।",
      clientIdentifier: "verdict-test-client",
    });

    expect(res.lifecycleState).toBe("completed");
    expect(res.assessment.verdict).toBe("likely_scam");
    const serialized = JSON.stringify(res.assessment);
    expect(serialized).not.toMatch(/\b(Safe|Review|Refer)\b/);
    expect(serialized).not.toMatch(/\d+%\s*scam/i);
  });

  it("enforces policy governance with RBAC and audit trail", () => {
    const adminSession = {
      userId: "admin-1",
      role: "admin" as const,
      mfaVerified: true,
    };
    const userSession = {
      userId: "user-1",
      role: "authenticated_user" as const,
      mfaVerified: false,
    };

    expect(() =>
      updateClassificationPolicy({
        session: userSession,
        reason: "Unauthorized change",
        updates: { urlLikelyScamMinHighSeveritySignals: 1 },
      }),
    ).toThrow();

    expect(() =>
      updateClassificationPolicy({
        session: adminSession,
        reason: "Unreviewed change",
        updates: { reviewed: false },
      }),
    ).toThrow();

    updateClassificationPolicy({
      session: adminSession,
      reason: "Regression verification",
      updates: { urlLikelyScamMinHighSeveritySignals: 2 },
    });
    expect(getClassificationPolicy().urlLikelyScamMinHighSeveritySignals).toBe(
      2,
    );
    expect(getPolicyAuditTrail().length).toBeGreaterThanOrEqual(1);
  });

  it("evaluates 4-class verdict accuracy across the synthetic corpus without false reassurance", () => {
    const counts: Record<PublicVerdict, number> = {
      likely_scam: 0,
      suspicious: 0,
      no_red_flags_found: 0,
      cant_tell: 0,
    };
    let falseReassuranceCount = 0;

    for (const sample of SYNTHETIC_MESSAGE_CORPUS) {
      const out = assessVerdict({
        assessmentId: sample.id,
        detection: runRuleEngine({
          inputType: "message",
          preprocessed: preprocessMessage(sample.text),
        }),
        inputType: "message",
      });
      counts[out.verdict]++;
      if (sample.expectedSuspicious && out.verdict === "no_red_flags_found") {
        falseReassuranceCount++;
      }
    }

    for (const sample of SYNTHETIC_URL_CORPUS) {
      const out = assessVerdict({
        assessmentId: sample.id,
        detection: runRuleEngine({
          inputType: "url",
          preprocessed: preprocessUrl(sample.url, sample.url),
        }),
        inputType: "url",
      });
      counts[out.verdict]++;
      if (sample.expectedSuspicious && out.verdict === "no_red_flags_found") {
        falseReassuranceCount++;
      }
    }

    expect(falseReassuranceCount).toBe(0);
    expect(counts.likely_scam).toBeGreaterThan(0);
    expect(counts.suspicious).toBeGreaterThan(0);
    expect(counts.no_red_flags_found).toBe(11);
  });

  it("validates POST /api/v1/feedback input and degrades cleanly when DB is unconfigured", async () => {
    const badReq = new NextRequest("http://localhost:3000/api/v1/feedback", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        analysisId: "bad-id",
        decisionOutcome: "confirmed",
        helpful: true,
      }),
    });
    expect((await feedbackPost(badReq)).status).toBe(400);

    const validReq = new NextRequest("http://localhost:3000/api/v1/feedback", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        analysisId: "550e8400-e29b-41d4-a716-446655440000",
        decisionOutcome: "confirmed",
        helpful: true,
        note: "My OTP 123456 was requested",
      }),
    });
    expect((await feedbackPost(validReq)).status).toBe(503);
  });
});
