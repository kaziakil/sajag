import { NextRequest } from "next/server";
import { toNextJsHandler } from "better-auth/next-js";
import { apiError } from "@/lib/validation/api";
import { getAuth, isAuthConfigured } from "@/server/auth";
import { checkRateLimit } from "@/server/rate-limit/limiter";

export const dynamic = "force-dynamic";

async function handleAuthRequest(req: NextRequest, method: "GET" | "POST") {
  if (!isAuthConfigured()) {
    return apiError(
      "SERVICE_UNAVAILABLE",
      "Authentication service is not configured in this environment.",
      503,
    );
  }

  if (method === "POST") {
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const rl = await checkRateLimit("admin", clientIp);
    if (!rl.allowed) {
      return apiError(
        "RATE_LIMITED",
        "Too many authentication attempts. Please wait before trying again.",
        429,
      );
    }
  }

  try {
    const handler = toNextJsHandler(getAuth());
    return await (method === "GET" ? handler.GET(req) : handler.POST(req));
  } catch {
    return apiError(
      "SERVICE_UNAVAILABLE",
      "Authentication service is temporarily unavailable.",
      503,
    );
  }
}

export async function GET(req: NextRequest) {
  return handleAuthRequest(req, "GET");
}

export async function POST(req: NextRequest) {
  return handleAuthRequest(req, "POST");
}
