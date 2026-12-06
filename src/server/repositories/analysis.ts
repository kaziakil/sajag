import "server-only";

import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { analysisRecords } from "@/db/schema";

export async function findAnalysisRecordById(id: string) {
  const db = getDb();
  const rows = await db
    .select({
      id: analysisRecords.id,
      inputType: analysisRecords.inputType,
      detectedLang: analysisRecords.detectedLang,
      verdict: analysisRecords.verdict,
      latencyMs: analysisRecords.latencyMs,
      createdAt: analysisRecords.createdAt,
    })
    .from(analysisRecords)
    .where(eq(analysisRecords.id, id))
    .limit(1);

  return rows[0] ?? null;
}
