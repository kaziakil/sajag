// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { validateDeploymentEnvironment } from "@/config/env";
import { orchestrateAnalysis } from "@/server/analysis/orchestrator";
import {
  getImpactSummaryMetrics,
  recordPrivacySafeImpactEvent,
  resetImpactEventsForTests,
} from "@/server/impact/metrics";

describe("Execution Directive 009 — Pilot Instrumentation & Staging Gate Verification", () => {
  afterEach(() => {
    resetImpactEventsForTests();
  });

  it("automatically records zero-PII message & URL check metrics from orchestrateAnalysis", async () => {
    resetImpactEventsForTests();

    await orchestrateAnalysis({
      inputType: "message",
      text: "জরুরি: আপনার বিকাশ পিন ১২৩৪ এবং ওটিপি ৪৮২৯১০ দিন।",
      clientIdentifier: "pilot-test-1",
    });

    await orchestrateAnalysis({
      inputType: "url",
      originalUrl: "https://bkash-bonus-claim.example.com/login",
      canonicalUrl: "https://bkash-bonus-claim.example.com/login",
      clientIdentifier: "pilot-test-2",
    });

    const summary = getImpactSummaryMetrics();
    expect(summary.completedChecks).toBe(2);
    expect(summary.messageChecks).toBe(1);
    expect(summary.urlChecks).toBe(1);
  });

  it("tracks north-star decision impact, unhelpful feedback, and reports without storing PII", () => {
    resetImpactEventsForTests();

    const ev = recordPrivacySafeImpactEvent({
      event: "feedback_submitted",
      channel: "web",
      language: "bn",
      decisionOutcome: "changed",
      helpful: true,
      rawText: "secret scam text must never persist",
      otp: "123456",
      timestamp: new Date().toISOString(),
    });
    expect("rawText" in ev).toBe(false);
    expect("otp" in ev).toBe(false);

    recordPrivacySafeImpactEvent({
      event: "feedback_submitted",
      channel: "web",
      language: "en",
      decisionOutcome: "unsure",
      helpful: false,
      timestamp: new Date().toISOString(),
    });

    recordPrivacySafeImpactEvent({
      event: "report_submitted",
      channel: "web",
      language: "bn",
      timestamp: new Date().toISOString(),
    });

    const summary = getImpactSummaryMetrics();
    expect(summary.explicitFeedbackCount).toBe(2);
    expect(summary.northStarDecisionImpactCount).toBe(1);
    expect(summary.northStarRateAmongRespondents).toBe(0.5);
    expect(summary.unhelpfulFeedbackCount).toBe(1);
    expect(summary.reportSubmittedCount).toBe(1);
  });

  it("blocks Stage A readiness when mandatory staging secrets are unprovisioned", () => {
    const check = validateDeploymentEnvironment({
      NODE_ENV: "production",
      APP_ENV: "staging",
    });
    expect(check.ok).toBe(false);
    expect(check.missing).toEqual(
      expect.arrayContaining([
        "DATABASE_URL",
        "BETTER_AUTH_SECRET",
        "BETTER_AUTH_URL",
      ]),
    );
  });
});
