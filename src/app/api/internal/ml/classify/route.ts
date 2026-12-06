import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/validation/api";
import { getAdminSessionContext } from "@/server/admin/session";
import { getActiveProductionModel } from "@/server/ml/registry";
import { classifyWithMlService } from "@/server/ml/service";
import { mlClassificationRequestSchema } from "@/server/ml/types";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const internalToken = process.env.ML_INFERENCE_TOKEN;
  const authHeader = req.headers.get("authorization");
  const hasInternalToken =
    Boolean(internalToken) && authHeader === `Bearer ${internalToken}`;

  if (!hasInternalToken) {
    const session = await getAdminSessionContext();
    if (!session || (session.role !== "admin" && session.role !== "system_operator")) {
      return apiError(
        "AUTHENTICATION_ERROR",
        "Internal ML inference requires authentication.",
        401,
      );
    }
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return apiError("VALIDATION_ERROR", "Malformed JSON request body.", 400);
  }

  const parsed = mlClassificationRequestSchema.safeParse(body);
  if (!parsed.success) {
    return apiError("VALIDATION_ERROR", "Invalid ML classification payload.", 400);
  }

  const activeModel = getActiveProductionModel();
  if (!activeModel) {
    return apiError(
      "SERVICE_UNAVAILABLE",
      "No approved production ML model is currently active.",
      503,
    );
  }

  const prediction = await classifyWithMlService({
    text: parsed.data.text,
    language: parsed.data.language,
  });
  return apiSuccess(prediction, 200);
}
