import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/validation/api";
import { urlInputSchema } from "@/lib/validation/forms";
import { orchestrateAnalysis } from "@/server/analysis/orchestrator";
import {
  authenticateSandboxPartner,
  checkAndRecordPartnerUsage,
  storeSandboxAnalysisResult,
} from "@/server/ecosystem/partner-sandbox";
import { toSafeErrorResponse } from "@/server/errors/app-error";

export const dynamic = "force-dynamic";

function extractBearerToken(req: NextRequest): string | null {
  const auth = req.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return null;
  return auth.slice("Bearer ".length).trim() || null;
}

export async function POST(req: NextRequest) {
  try {
    const partner = authenticateSandboxPartner(
      extractBearerToken(req),
      "check:url",
    );

    const contentType = req.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      checkAndRecordPartnerUsage(partner.partnerId, "analyze:url", false);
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
      checkAndRecordPartnerUsage(partner.partnerId, "analyze:url", false);
      return apiError("VALIDATION_ERROR", "Malformed JSON request body.", 400);
    }

    const rawUrl =
      body && typeof body === "object" && "url" in body
        ? (body as { url: unknown }).url
        : undefined;

    const parsed = urlInputSchema.safeParse(rawUrl);
    if (!parsed.success) {
      checkAndRecordPartnerUsage(partner.partnerId, "analyze:url", false);
      const code = parsed.error.issues[0]?.message ?? "URL_INVALID";
      return apiError(
        "VALIDATION_ERROR",
        `Invalid or unsupported URL (${code}).`,
        400,
      );
    }

    const orchestrated = await orchestrateAnalysis({
      inputType: "url",
      originalUrl: typeof rawUrl === "string" ? rawUrl.trim() : parsed.data,
      canonicalUrl: parsed.data,
      clientIdentifier: `partner:${partner.partnerId}`,
    });

    checkAndRecordPartnerUsage(partner.partnerId, "analyze:url", true);

    const stored = storeSandboxAnalysisResult({
      partnerId: partner.partnerId,
      inputType: "url",
      assessment: orchestrated.assessment,
      idempotencyKey: req.headers.get("idempotency-key") ?? undefined,
    });

    return apiSuccess(
      {
        analysisId: stored.analysisId,
        partnerId: partner.partnerId,
        environment: "sandbox",
        sandbox: true,
        assessment: orchestrated.assessment,
        createdAt: stored.createdAt,
      },
      200,
    );
  } catch (err) {
    return toSafeErrorResponse(err);
  }
}
