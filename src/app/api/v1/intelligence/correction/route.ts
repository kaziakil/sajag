import { NextRequest } from "next/server";
import { z } from "zod";
import { apiError, apiSuccess } from "@/lib/validation/api";
import { toSafeErrorResponse } from "@/server/errors/app-error";
import { submitIndicatorCorrection } from "@/server/intelligence/service";

export const dynamic = "force-dynamic";

const correctionSchema = z.object({
  indicatorId: z.string().min(1).max(120),
  reasonCategory: z.enum([
    "inaccurate",
    "resolved_or_expired",
    "legitimate_entity",
    "privacy_concern",
  ]),
  explanation: z.string().trim().min(10).max(1000),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return apiError("VALIDATION_ERROR", "Malformed JSON request body.", 400);
  }

  const parsed = correctionSchema.safeParse(body);
  if (!parsed.success) {
    return apiError(
      "VALIDATION_ERROR",
      "Please provide indicator ID, reason category, and an explanation (10-1000 chars).",
      400,
    );
  }

  try {
    const record = submitIndicatorCorrection(parsed.data);
    return apiSuccess(record, 201);
  } catch (err) {
    return toSafeErrorResponse(err);
  }
}
