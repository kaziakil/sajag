import { NextRequest } from "next/server";
import { apiError } from "@/lib/validation/api";
import { urlInputSchema } from "@/lib/validation/forms";
import { orchestrateAnalysis } from "@/server/analysis/orchestrator";
import { toSafeErrorResponse } from "@/server/errors/app-error";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return apiError(
      "UNSUPPORTED_MEDIA_TYPE",
      "Content-Type must be application/json.",
      415,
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

  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  try {
    const orchestrated = await orchestrateAnalysis({
      inputType: "url",
      originalUrl: typeof rawUrl === "string" ? rawUrl.trim() : parsed.data,
      canonicalUrl: parsed.data,
      clientIdentifier: clientIp,
    });

    return apiError(
      "DETECTION_ENGINE_PENDING",
      "Your link format is valid, but the live URL reputation and detection engine is not yet connected.",
      501,
      {
        analysisId: orchestrated.analysisId,
        correlationId: orchestrated.correlationId,
        lifecycleState: orchestrated.lifecycleState,
        ruleEngineVersion: orchestrated.detection.engineVersion,
        triggeredRuleCount: orchestrated.detection.triggeredRules.length,
      },
    );
  } catch (err) {
    return toSafeErrorResponse(err);
  }
}
