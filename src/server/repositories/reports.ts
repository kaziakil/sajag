import "server-only";

import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { consentRecords, scamReports } from "@/db/schema";
import type { SanitisedReportPayload } from "@/server/reporting/validation";

export async function findDuplicateReportCandidate(
  extractedUrl: string | null,
): Promise<string | null> {
  if (!extractedUrl) return null;
  const db = getDb();
  const rows = await db
    .select({ id: scamReports.id })
    .from(scamReports)
    .where(eq(scamReports.extractedUrl, extractedUrl))
    .orderBy(desc(scamReports.createdAt))
    .limit(1);

  return rows[0]?.id ?? null;
}

export async function persistScamReport(params: {
  sanitised: SanitisedReportPayload;
  subjectRef: string;
  policyVersion: string;
  duplicateOfId: string | null;
}) {
  const db = getDb();
  const purgeAfter = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);

  return db.transaction(async (tx) => {
    const [modConsent] = await tx
      .insert(consentRecords)
      .values({
        subjectRef: params.subjectRef,
        purpose: "moderation_review",
        policyVersion: params.policyVersion,
        granted: true,
      })
      .returning({ id: consentRecords.id });

    if (!modConsent) {
      throw new Error("Failed to record moderation consent.");
    }

    if (params.sanitised.consentResearch) {
      await tx.insert(consentRecords).values({
        subjectRef: params.subjectRef,
        purpose: "anonymised_research",
        policyVersion: params.policyVersion,
        granted: true,
      });
    }

    const [report] = await tx
      .insert(scamReports)
      .values({
        category: params.sanitised.category,
        channel: params.sanitised.channel,
        redactedContent: params.sanitised.redactedContent,
        extractedUrl: params.sanitised.extractedUrl,
        alreadyAffected: params.sanitised.alreadyAffected,
        status: "user_reported",
        duplicateOfId: params.duplicateOfId,
        consentId: modConsent.id,
        purgeAfter,
      })
      .returning({
        id: scamReports.id,
        status: scamReports.status,
        duplicateOfId: scamReports.duplicateOfId,
        createdAt: scamReports.createdAt,
      });

    if (!report) {
      throw new Error("Failed to persist scam report.");
    }

    return report;
  });
}

export async function findReportStatusById(id: string) {
  const db = getDb();
  const rows = await db
    .select({
      id: scamReports.id,
      category: scamReports.category,
      status: scamReports.status,
      createdAt: scamReports.createdAt,
      updatedAt: scamReports.updatedAt,
    })
    .from(scamReports)
    .where(eq(scamReports.id, id))
    .limit(1);

  return rows[0] ?? null;
}
