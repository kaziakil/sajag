import "server-only";

import { redactLogMetadata } from "@/server/logging/logger";

export type ImpactEventName =
  | "check_initiated"
  | "check_completed"
  | "result_viewed"
  | "evidence_expanded"
  | "recommendation_viewed"
  | "protective_action_acknowledged"
  | "feedback_submitted"
  | "report_submitted"
  | "learning_activity_completed"
  | "follow_up_survey_completed";

export type DecisionOutcome = "changed" | "confirmed" | "unsure";

export interface ImpactEventRecord {
  event: ImpactEventName;
  channel: "web" | "android";
  language: "bn" | "en";
  decisionOutcome?: DecisionOutcome;
  verdict?: "likely_scam" | "suspicious" | "no_red_flags_found" | "cant_tell";
  timestamp: string;
}

const impactEvents: ImpactEventRecord[] = [];

export function recordPrivacySafeImpactEvent(
  input: ImpactEventRecord & Record<string, unknown>,
): ImpactEventRecord {
  // Strip any accidental raw text, URLs, or PII before recording
  redactLogMetadata(input);

  const safe: ImpactEventRecord = {
    event: input.event,
    channel: input.channel,
    language: input.language,
    ...(input.decisionOutcome
      ? { decisionOutcome: input.decisionOutcome }
      : {}),
    ...(input.verdict ? { verdict: input.verdict } : {}),
    timestamp: input.timestamp || new Date().toISOString(),
  };
  impactEvents.push(safe);
  return safe;
}

export function getImpactSummaryMetrics() {
  const resultsViewed = impactEvents.filter(
    (e) => e.event === "result_viewed",
  ).length;
  const feedbackResponses = impactEvents.filter(
    (e) => e.event === "feedback_submitted" && e.decisionOutcome !== undefined,
  );
  const decisionChangedOrConfirmed = feedbackResponses.filter(
    (e) => e.decisionOutcome === "changed" || e.decisionOutcome === "confirmed",
  ).length;
  const cantTellCount = impactEvents.filter(
    (e) => e.event === "check_completed" && e.verdict === "cant_tell",
  ).length;
  const completedChecks = impactEvents.filter(
    (e) => e.event === "check_completed",
  ).length;

  return {
    completedChecks,
    resultsViewed,
    explicitFeedbackCount: feedbackResponses.length,
    northStarDecisionImpactCount: decisionChangedOrConfirmed,
    northStarRateAmongRespondents:
      feedbackResponses.length > 0
        ? decisionChangedOrConfirmed / feedbackResponses.length
        : 0,
    cantTellRate: completedChecks > 0 ? cantTellCount / completedChecks : 0,
  };
}

export function resetImpactEventsForTests() {
  impactEvents.length = 0;
}
