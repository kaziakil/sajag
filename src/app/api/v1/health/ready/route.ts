import { sql } from "drizzle-orm";
import { parseServerEnv } from "@/config/env";
import { getDb } from "@/db";
import { apiError, apiSuccess } from "@/lib/validation/api";
import { logEvent } from "@/server/logging/logger";

export const dynamic = "force-dynamic";

export async function GET() {
  const env = parseServerEnv();

  const checks = {
    database: env.DATABASE_URL ? "configured" : "not_configured",
    redis:
      env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN
        ? "configured"
        : "not_configured",
  } as const;

  if (!env.DATABASE_URL) {
    return apiError(
      "SERVICE_UNAVAILABLE",
      "Required database dependency is not configured.",
      503,
      checks,
    );
  }

  try {
    const db = getDb();
    await db.execute(sql`SELECT 1`);
    return apiSuccess(
      {
        service: "sajag-web",
        status: "ready",
        checks: { ...checks, database: "reachable" },
        timestamp: new Date().toISOString(),
      },
      200,
    );
  } catch {
    logEvent("error", "Readiness database check failed", {
      route: "/api/v1/health/ready",
      environment: env.NODE_ENV,
    });
    return apiError(
      "DATABASE_ERROR",
      "Database dependency is currently unreachable.",
      503,
    );
  }
}
