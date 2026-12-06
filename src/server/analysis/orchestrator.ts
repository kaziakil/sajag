import "server-only";

import { randomUUID } from "node:crypto";
import { runRuleEngine } from "@/server/detection/engine";
import type { AggregatedDetectionOutput } from "@/server/detection/types";
import { AppError } from "@/server/errors/app-error";
import { logEvent } from "@/server/logging/logger";
import { classifyWithMlService } from "@/server/ml/service";
import { preprocessMessage } from "@/server/preprocessing/pipeline";
import { checkRateLimit } from "@/server/rate-limit/limiter";
import { saveAnalysisAssessment } from "@/server/repositories/analysis";
import { preprocessUrl } from "@/server/url-processing/analyzer";
import { assessVerdict } from "@/server/verdict/engine";
import type { VerdictAssessment } from "@/server/verdict/types";
import {
  assertValidTransition,
  type AnalysisLifecycleState,
} from "./lifecycle";

export type AnalysisInputPayload =
  | { inputType: "message"; text: string; clientIdentifier: string }
  | {
      inputType: "url";
      originalUrl: string;
      canonicalUrl: string;
      clientIdentifier: string;
    };

export interface OrchestratedAnalysisResult {
  analysisId: string;
  correlationId: string;
  inputType: "message" | "url";
  lifecycleState: AnalysisLifecycleState;
  processingTimeMs: number;
  engineStatus: "rule_verdict_active";
  mlStatus: "completed" | "disabled" | "unavailable" | "failed";
  detection: AggregatedDetectionOutput;
  assessment: VerdictAssessment;
}

/**
 * Centralised unified analysis orchestrator.
 * Coordinates rate limiting, preprocessing, rule-based detection, verdict classification,
 * lifecycle transitions, best-effort metadata persistence, and non-PII correlation logging.
 */
export async function orchestrateAnalysis(
  payload: AnalysisInputPayload,
): Promise<OrchestratedAnalysisResult> {
  const analysisId = randomUUID();
  const correlationId = randomUUID();
  let state: AnalysisLifecycleState = "received";

  state = assertValidTransition(state, "validating");

  const policy = payload.inputType === "message" ? "analyze_message" : "analyze_url";
  const rl = await checkRateLimit(policy, payload.clientIdentifier);
  if (!rl.allowed) {
    throw new AppError(
      "RATE_LIMITED",
      "Too many check requests. Please wait a moment and try again.",
      429,
    );
  }

  state = assertValidTransition(state, "preprocessing");

  let preTimeMs = 0;
  let detection: AggregatedDetectionOutput;
  let detectedLang = "unknown";
  let hasSufficientContext = true;
  let mlStatus: OrchestratedAnalysisResult["mlStatus"] = "disabled";

  if (payload.inputType === "message") {
    const pre = preprocessMessage(payload.text);
    preTimeMs = pre.processingTimeMs;
    detectedLang = pre.language;
    hasSufficientContext = pre.structuralFeatures.charCount >= 10;
    state = assertValidTransition(state, "processing");
    detection = runRuleEngine({ inputType: "message", preprocessed: pre });
    const mlRes = await classifyWithMlService({
      text: pre.redactedText,
      language: pre.language,
    });
    mlStatus = mlRes.status;
    logEvent("info", "Unified orchestrator evaluated message", {
      correlationId,
      inputType: "message",
      language: pre.language,
      charLength: pre.structuralFeatures.charCount,
      redactedCount: pre.redactedCount,
      ruleEngineVersion: detection.engineVersion,
      triggeredRuleCount: detection.triggeredRules.length,
    });
  } else {
    const pre = preprocessUrl(payload.originalUrl, payload.canonicalUrl);
    preTimeMs = pre.processingTimeMs;
    detectedLang = "url";
    hasSufficientContext = pre.hostname.length > 0;
    state = assertValidTransition(state, "processing");
    detection = runRuleEngine({ inputType: "url", preprocessed: pre });
    logEvent("info", "Unified orchestrator evaluated URL", {
      correlationId,
      inputType: "url",
      scheme: pre.features.scheme,
      isKnownShortener: pre.features.isKnownShortener,
      sensitiveParamCount: pre.sensitiveQueryParams.length,
      ruleEngineVersion: detection.engineVersion,
      triggeredRuleCount: detection.triggeredRules.length,
    });
  }

  const assessment = assessVerdict({
    assessmentId: analysisId,
    detection,
    inputType: payload.inputType,
    analysisStatus: "completed",
    hasSufficientContext,
  });

  state = assertValidTransition(state, "completed");

  const processingTimeMs = Number(
    (preTimeMs + detection.processingTimeMs + assessment.processingTimeMs).toFixed(2),
  );
  assessment.processingTimeMs = processingTimeMs;

  // Best-effort metadata-only persistence when DATABASE_URL is configured
  try {
    await saveAnalysisAssessment({ assessment, detectedLang });
  } catch {
    logEvent("warn", "Skipped assessment persistence due to storage error", {
      correlationId,
      inputType: payload.inputType,
    });
  }

  return {
    analysisId,
    correlationId,
    inputType: payload.inputType,
    lifecycleState: state,
    processingTimeMs,
    engineStatus: "rule_verdict_active",
    mlStatus,
    detection,
    assessment,
  };
}
