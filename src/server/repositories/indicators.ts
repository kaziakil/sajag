import "server-only";

import { eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { threatIndicators } from "@/db/schema";

/**
 * Parameterised repository query example for verified threat indicators.
 */
export async function countVerifiedIndicators(): Promise<number> {
  const db = getDb();
  const rows = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(threatIndicators)
    .where(eq(threatIndicators.status, "verified"));

  return rows[0]?.count ?? 0;
}
