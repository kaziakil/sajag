// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { orchestrateAnalysis } from "@/server/analysis/orchestrator";
import {
  SYNTHETIC_MESSAGE_CORPUS,
  SYNTHETIC_URL_CORPUS,
} from "@/server/detection/corpus";
import { runRuleEngine } from "@/server/detection/engine";
import {
  getActiveRules,
  getAllRules,
  getRuleAuditTrail,
  setRuleActivation,
} from "@/server/detection/registry";
import { preprocessMessage } from "@/server/preprocessing/pipeline";
import { preprocessUrl } from "@/server/url-processing/analyzer";

describe("Rule-Based Scam Detection Engine (Prompt 31)", () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, "fetch");
  });

  afterEach(() => {
    fetchSpy.mockRestore();
  });

  it("distinguishes OTP disclosure requests from educational OTP warnings", () => {
    const scamPre = preprocessMessage(
      "আপনার বিকাশ অ্যাকাউন্ট বন্ধ হয়ে যাবে। চালু রাখতে এখনই OTP দিন।",
    );
    const scamOut = runRuleEngine({
      inputType: "message",
      preprocessed: scamPre,
    });
    expect(scamOut.triggeredRules.map((r) => r.ruleId)).toContain(
      "MSG-CRED-001",
    );
    expect(scamOut.triggeredRules.map((r) => r.ruleId)).toContain(
      "MSG-IMP-MFS-001",
    );

    const eduPre = preprocessMessage(
      "বিকাশ থেকে সতর্কবার্তা: আপনার পিন বা ওটিপি কখনো শেয়ার করবেন না এবং কাউকে দেবেন না।",
    );
    const eduOut = runRuleEngine({
      inputType: "message",
      preprocessed: eduPre,
    });
    expect(eduOut.triggeredRules).toHaveLength(0);
  });

  it("does not flag mere MFS/bank mentions without pressure or credential requests", () => {
    const receiptPre = preprocessMessage(
      "আপনার বিকাশ অ্যাকাউন্টে ৫০০ টাকা ক্যাশ-ইন সফল হয়েছে। বর্তমান ব্যালেন্স ১২০০ টাকা।",
    );
    const receiptOut = runRuleEngine({
      inputType: "message",
      preprocessed: receiptPre,
    });
    expect(receiptOut.triggeredRules).toHaveLength(0);
  });

  it("never exposes raw OTP/PIN digits in evidence output", () => {
    const pre = preprocessMessage(
      "Send your OTP 948271 and PIN 4589 immediately.",
    );
    const out = runRuleEngine({ inputType: "message", preprocessed: pre });
    expect(out.evidence.length).toBeGreaterThan(0);
    const serialized = JSON.stringify(out);
    expect(serialized).not.toContain("948271");
    expect(serialized).not.toContain("4589");
  });

  it("evaluates URL rules statically without issuing fetch() calls and respects official domains", () => {
    const officialPre = preprocessUrl(
      "https://www.bkash.com/en/help",
      "https://www.bkash.com/en/help",
    );
    const officialOut = runRuleEngine({
      inputType: "url",
      preprocessed: officialPre,
    });
    expect(officialOut.triggeredRules.map((r) => r.ruleId)).not.toContain(
      "URL-LOOK-001",
    );

    const lookalikePre = preprocessUrl(
      "https://bkash-verify.example.com/login?token=secret123",
      "https://bkash-verify.example.com/login?token=secret123",
    );
    const lookalikeOut = runRuleEngine({
      inputType: "url",
      preprocessed: lookalikePre,
    });
    const ruleIds = lookalikeOut.triggeredRules.map((r) => r.ruleId);
    expect(ruleIds).toContain("URL-LOOK-001");
    expect(ruleIds).toContain("URL-CRED-001");
    expect(JSON.stringify(lookalikeOut)).not.toContain("secret123");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("enforces rule governance: skips inactive rules and blocks unreviewed activation or unauthorized roles", () => {
    const allMsg = getAllRules("message");
    const activeMsg = getActiveRules("message");
    expect(allMsg.length).toBeGreaterThan(activeMsg.length);
    expect(activeMsg.some((r) => r.id === "MSG-IMP-LEGACY-001")).toBe(false);

    const adminSession = {
      userId: "admin-1",
      role: "admin" as const,
      mfaVerified: true,
    };
    const publicSession = {
      userId: "user-1",
      role: "authenticated_user" as const,
      mfaVerified: false,
    };

    expect(() =>
      setRuleActivation({
        ruleId: "MSG-IMP-LEGACY-001",
        active: true,
        session: adminSession,
        reason: "Attempt unreviewed activation",
      }),
    ).toThrow(/Cannot activate unreviewed rule/);

    expect(() =>
      setRuleActivation({
        ruleId: "MSG-PRIZE-001",
        active: false,
        session: publicSession,
        reason: "Unauthorized toggle",
      }),
    ).toThrow();

    // Valid admin toggle & rollback
    setRuleActivation({
      ruleId: "MSG-PRIZE-001",
      active: false,
      session: adminSession,
      reason: "Temporary review",
    });
    expect(
      getActiveRules("message").some((r) => r.id === "MSG-PRIZE-001"),
    ).toBe(false);
    setRuleActivation({
      ruleId: "MSG-PRIZE-001",
      active: true,
      session: adminSession,
      reason: "Rollback after review",
    });
    expect(getRuleAuditTrail().length).toBeGreaterThanOrEqual(2);
  });

  it("integrates with orchestrateAnalysis returning structured evidence without fabricating verdicts", async () => {
    const res = await orchestrateAnalysis({
      inputType: "message",
      text: "Apnar Nagad account bondho hoye jabe, ekhoni OTP pathan verify korun.",
      clientIdentifier: "rule-engine-test-client",
    });

    expect(res.lifecycleState).toBe("completed");
    expect(res.engineStatus).toBe("rule_verdict_active");
    expect(res.detection.engineVersion).toBe("rules-1.0.0");
    expect(res.detection.triggeredRules.length).toBeGreaterThanOrEqual(2);
    expect(res.detection.evidence.length).toBe(
      res.detection.triggeredRules.length,
    );
    expect(res.detection.evidence[0]?.explanationBn.length).toBeGreaterThan(0);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("achieves high precision and recall on the synthetic message & URL evaluation corpus within latency bounds", () => {
    let tp = 0;
    let fp = 0;
    let tn = 0;
    let fn = 0;
    let maxLatencyMs = 0;

    for (const sample of SYNTHETIC_MESSAGE_CORPUS) {
      const pre = preprocessMessage(sample.text);
      const out = runRuleEngine({ inputType: "message", preprocessed: pre });
      maxLatencyMs = Math.max(maxLatencyMs, out.processingTimeMs);

      const predicted = out.triggeredRules.length > 0;
      if (sample.expectedSuspicious && predicted) tp++;
      else if (!sample.expectedSuspicious && predicted) fp++;
      else if (!sample.expectedSuspicious && !predicted) tn++;
      else fn++;

      for (const expectedId of sample.expectedRuleIds) {
        expect(out.triggeredRules.map((r) => r.ruleId)).toContain(expectedId);
      }
    }

    for (const sample of SYNTHETIC_URL_CORPUS) {
      const pre = preprocessUrl(sample.url, sample.url);
      const out = runRuleEngine({ inputType: "url", preprocessed: pre });
      maxLatencyMs = Math.max(maxLatencyMs, out.processingTimeMs);

      const predicted = out.triggeredRules.length > 0;
      if (sample.expectedSuspicious && predicted) tp++;
      else if (!sample.expectedSuspicious && predicted) fp++;
      else if (!sample.expectedSuspicious && !predicted) tn++;
      else fn++;

      for (const expectedId of sample.expectedRuleIds) {
        expect(out.triggeredRules.map((r) => r.ruleId)).toContain(expectedId);
      }
    }

    const precision = tp / (tp + fp);
    const recall = tp / (tp + fn);
    const f1 = (2 * precision * recall) / (precision + recall);
    const fpr = fp / (fp + tn);

    expect(precision).toBe(1);
    expect(recall).toBe(1);
    expect(f1).toBe(1);
    expect(fpr).toBe(0);
    expect(maxLatencyMs).toBeLessThan(50);
  });
});
