import { NextRequest } from "next/server";
import { apiSuccess } from "@/lib/validation/api";
import { getPartnerUsageSummary } from "@/server/ecosystem/partner-sandbox";
import { toSafeErrorResponse } from "@/server/errors/app-error";

export const dynamic = "force-dynamic";

function extractBearerToken(req: NextRequest): string | null {
  const auth = req.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return null;
  return auth.slice("Bearer ".length).trim() || null;
}

export async function GET(req: NextRequest) {
  try {
    const summary = getPartnerUsageSummary(extractBearerToken(req));
    return apiSuccess(summary, 200);
  } catch (err) {
    return toSafeErrorResponse(err);
  }
}
