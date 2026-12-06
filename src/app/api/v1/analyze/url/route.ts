import { NextRequest } from "next/server";
import { apiError } from "@/lib/validation/api";
import { urlInputSchema } from "@/lib/validation/forms";
import { logEvent } from "@/server/logging/logger";
import { checkRateLimit } from "@/server/rate-limit/limiter";
import { preprocessUrl } from "@/server/url-processing/analyzer";

export const dynamic = "force-dynamic";

/**
 * Authoritative validation, SSRF-guard, rate-limit, and static URL preprocessing
 * boundary for POST /api/v1/analyze/url.
 * NEVER fetches external URLs or logs raw submitted URLs.
 * Returns honest 501 DETECTION_ENGINE_PENDING until Stage 5 reputation/rules engine lands.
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
  const rl = await checkRateLimit("analyze_url", clientIp);
  if (!rl.allowed) {
    return apiError(
      "RATE_LIMITED",
      "Too many URL check requests. Please wait a moment and try again.",
      429,
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return apiError("VALIDATION_ERROR", "Malformed JSON request body.", 400);
  }

  const rawUrl =
    body && typeof body === "object" && "url" in body
      ? (body as { url: unknown }).url
      : undefined;

  const parsed = urlInputSchema.safeParse(rawUrl);
  if (!parsed.success) {
    const code = parsed.error.issues[0]?.message ?? "URL_INVALID";
    return apiError(
      "VALIDATION_ERROR",
      `Invalid or unsupported URL (${code}).`,
      400,
    );
  }

  const preprocessed = preprocessUrl(
    typeof rawUrl === "string" ? rawUrl.trim() : parsed.data,
    parsed.data,
  );

  // Log only non-PII operational metadata (never raw URL or query values)
  logEvent("info", "URL statically preprocessed (detection engine pending)", {
    route: "/api/v1/analyze/url",
    urlPreprocVersion: preprocessed.version,
    scheme: preprocessed.features.scheme,
    isKnownShortener: preprocessed.features.isKnownShortener,
    sensitiveParamCount: preprocessed.sensitiveQueryParams.length,
    processingTimeMs: preprocessed.processingTimeMs,
  });

  return apiError(
    "DETECTION_ENGINE_PENDING",
    "Your link format is valid, but the live URL reputation and detection engine is not yet connected.",
    501,
  );
}
