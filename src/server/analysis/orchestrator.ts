import "server-only";

import { randomUUID } from "node:crypto";
import { runRuleEngine } from "@/server/detection/engine";
import type { AggregatedDetectionOutput } from "@/server/detection/types";
import { AppError } from "@/server/errors/app-error";
import { logEvent } from "@/server/logging/logger";
import { preprocessMessage } from "@/server/preprocessing/pipeline";
import { checkRateLimit } from "@/server/rate-limit/limiter";
import { preprocessUrl } from "@/server/url-processing/analyzer";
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
  engineStatus: "pending_integration";
  detection: AggregatedDetectionOutput;
}

/**
 * Centralised unified analysis orchestrator.
 * Coordinates rate limiting, preprocessing, lifecycle transitions, and correlation logging
 * while keeping detection rules and ML inference strictly decoupled.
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

  let processingTimeMs = 0;
  let detection: AggregatedDetectionOutput;
  if (payload.inputType === "message") {
    const pre = preprocessMessage(payload.text);
    detection = runRuleEngine({ inputType: "message", preprocessed: pre });
    processingTimeMs = Number(
      (pre.processingTimeMs + detection.processingTimeMs).toFixed(2),
    );
    logEvent("info", "Unified orchestrator preprocessed message and evaluated rules", {
      correlationId,
      inputType: "message",
      language: pre.language,
      charLength: pre.structuralFeatures.charCount,
      redactedCount: pre.redactedCount,
      ruleEngineVersion: detection.engineVersion,
      triggeredRuleCount: detection.triggeredRules.length,
      processingTimeMs,
    });
  } else {
    const pre = preprocessUrl(payload.originalUrl, payload.canonicalUrl);
    detection = runRuleEngine({ inputType: "url", preprocessed: pre });
    processingTimeMs = Number(
      (pre.processingTimeMs + detection.processingTimeMs).toFixed(2),
    );
    logEvent("info", "Unified orchestrator preprocessed URL and evaluated rules", {
      correlationId,
      inputType: "url",
      scheme: pre.features.scheme,
      isKnownShortener: pre.features.isKnownShortener,
      sensitiveParamCount: pre.sensitiveQueryParams.length,
      ruleEngineVersion: detection.engineVersion,
      triggeredRuleCount: detection.triggeredRules.length,
      processingTimeMs,
    });
  }

  // Final Verdict Engine is not yet connected — transition honestly to awaiting_engine
  state = assertValidTransition(state, "awaiting_engine");

  return {
    analysisId,
    correlationId,
    inputType: payload.inputType,
    lifecycleState: state,
    processingTimeMs,
    engineStatus: "pending_integration",
    detection,
  };
}
