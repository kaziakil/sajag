// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import {
  getImpactSummaryMetrics,
  recordPrivacySafeImpactEvent,
  resetImpactEventsForTests,
} from "@/server/impact/metrics";

describe("Impact Measurement, North-Star & Guardrail Metrics (Prompt 53)", () => {
  it("distinguishes passive result views from explicit decision-change/confirmation north-star responses", () => {
    resetImpactEventsForTests();

    recordPrivacySafeImpactEvent({
      event: "check_completed",
      channel: "web",
      language: "bn",
      verdict: "likely_scam",
      rawText: "must never be stored",
      timestamp: "2026-12-07T00:00:00Z",
    });
    recordPrivacySafeImpactEvent({
      event: "result_viewed",
      channel: "web",
      language: "bn",
      timestamp: "2026-12-07T00:00:01Z",
    });
    const stored = recordPrivacySafeImpactEvent({
      event: "feedback_submitted",
      channel: "web",
      language: "bn",
      decisionOutcome: "changed",
      timestamp: "2026-12-07T00:00:05Z",
    });

    expect(
      (stored as unknown as Record<string, unknown>).rawText,
    ).toBeUndefined();

    const summary = getImpactSummaryMetrics();
    expect(summary.completedChecks).toBe(1);
    expect(summary.resultsViewed).toBe(1);
    expect(summary.explicitFeedbackCount).toBe(1);
    expect(summary.northStarDecisionImpactCount).toBe(1);
    expect(summary.northStarRateAmongRespondents).toBe(1);
    expect(summary.cantTellRate).toBe(0);
  });
});
