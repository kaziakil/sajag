import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/validation/api";
import { messageInputSchema } from "@/lib/validation/forms";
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
      "check:message",
    );

    const contentType = req.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      checkAndRecordPartnerUsage(partner.partnerId, "analyze:message", false);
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
      checkAndRecordPartnerUsage(partner.partnerId, "analyze:message", false);
      return apiError("VALIDATION_ERROR", "Malformed JSON request body.", 400);
    }

    const parsed = messageInputSchema.safeParse(body);
    if (!parsed.success) {
      checkAndRecordPartnerUsage(partner.partnerId, "analyze:message", false);
      return apiError(
        "VALIDATION_ERROR",
        "Message must be between 10 and 2,000 characters.",
        400,
      );
    }

    const orchestrated = await orchestrateAnalysis({
      inputType: "message",
      text: parsed.data.text,
      clientIdentifier: `partner:${partner.partnerId}`,
    });

    checkAndRecordPartnerUsage(partner.partnerId, "analyze:message", true);

    const stored = storeSandboxAnalysisResult({
      partnerId: partner.partnerId,
      inputType: "message",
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
