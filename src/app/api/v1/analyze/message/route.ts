import { NextRequest } from "next/server";
import { apiError } from "@/lib/validation/api";
import { messageInputSchema } from "@/lib/validation/forms";
import { logEvent } from "@/server/logging/logger";
import { preprocessMessage } from "@/server/preprocessing/pipeline";
import { checkRateLimit } from "@/server/rate-limit/limiter";

export const dynamic = "force-dynamic";

/**
 * Authoritative validation, rate-limit, and preprocessing boundary for POST /api/v1/analyze/message.
 * Live detection engine is deferred to Stage 5/Prompt 29+; returns honest 501 status
 * without logging raw submitted message content or returning fake verdicts.
 */
export async function POST(req: NextRequest) {
  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return apiError(
      "UNSUPPORTED_MEDIA_TYPE",
      "Content-Type must be application/json.",
      415,
    );
  }

  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = await checkRateLimit("analyze_message", clientIp);
  if (!rl.allowed) {
    return apiError(
      "RATE_LIMITED",
      "Too many message check requests. Please wait a moment and try again.",
      429,
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return apiError("VALIDATION_ERROR", "Malformed JSON request body.", 400);
  }

  const parsed = messageInputSchema.safeParse(body);
  if (!parsed.success) {
    return apiError(
      "VALIDATION_ERROR",
      "Message must be between 10 and 2,000 characters.",
      400,
    );
  }

  const preprocessed = preprocessMessage(parsed.data.text);

  // Log only non-PII operational metadata (never raw or unredacted text)
  logEvent("info", "Message preprocessed (detection engine pending)", {
    route: "/api/v1/analyze/message",
    preprocessingVersion: preprocessed.version,
    language: preprocessed.language,
    charLength: preprocessed.structuralFeatures.charCount,
    redactedCount: preprocessed.redactedCount,
    processingTimeMs: preprocessed.processingTimeMs,
  });

  return apiError(
    "DETECTION_ENGINE_PENDING",
    "Your message format is valid, but the live scam detection engine is not yet connected.",
    501,
  );
}
