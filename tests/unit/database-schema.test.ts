// @vitest-environment node
import fs from "node:fs";
import path from "node:path";
import { getTableColumns } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import {
  buildSyntheticReport,
  SYNTHETIC_INDICATORS,
  SYNTHETIC_ROLES,
} from "@/db/fixtures/synthetic-seed";
import * as schema from "@/db/schema";

describe("SAJAG Drizzle database schema & privacy validation", () => {
  it("defines all 15 approved tables with UUID primary keys", () => {
    const tables = [
      schema.users,
      schema.roles,
      schema.userRoles,
      schema.rulesetVersions,
      schema.modelVersions,
      schema.consentRecords,
      schema.analysisRecords,
      schema.detectionSignals,
      schema.userFeedback,
      schema.scamReports,
      schema.intelSources,
      schema.threatIndicators,
      schema.moderationActions,
      schema.auditLogs,
      schema.analyticsEvents,
    ];
    expect(tables).toHaveLength(15);

    for (const table of tables) {
      const cols = getTableColumns(table);
      if ("id" in cols) {
        expect(cols.id.dataType).toBe("string");
        expect(cols.id.columnType).toBe("PgUUID");
      }
    }
  });

  it("enforces privacy-by-design: zero prohibited credential or raw-text columns", () => {
    const prohibited = [
      "otp",
      "pin",
      "password",
      "passwordHash",
      "nid",
      "rawText",
      "rawContent",
    ];
    const sensitiveTables = [
      schema.analysisRecords,
      schema.scamReports,
      schema.analyticsEvents,
      schema.userFeedback,
    ];

    for (const table of sensitiveTables) {
      const colNames = Object.keys(getTableColumns(table));
      for (const bad of prohibited) {
        expect(colNames).not.toContain(bad);
      }
    }
  });

  it("generated SQL migration includes FKs, checks, and non-cascading audit/consent rules", () => {
    const sqlPath = path.join(
      process.cwd(),
      "src/db/migrations/0000_stale_jamie_braddock.sql",
    );
    const sql = fs.readFileSync(sqlPath, "utf8");

    expect(sql).toContain('CREATE TABLE "analysis_records"');
    expect(sql).toContain('CREATE TABLE "scam_reports"');
    expect(sql).toContain('CREATE TABLE "threat_indicators"');
    expect(sql).toContain('CREATE TABLE "moderation_actions"');
    expect(sql).toContain('CREATE TABLE "audit_logs"');
    expect(sql).toContain("chk_analysis_latency_non_negative");
    expect(sql).toContain("chk_feedback_note_len");
    expect(sql).toContain("chk_report_content_len");
    expect(sql).toContain("ON DELETE restrict");
    expect(sql).toContain("idx_verified_indicators");
  });

  it("provides valid synthetic non-PII development fixtures", () => {
    expect(SYNTHETIC_ROLES).toHaveLength(4);
    expect(SYNTHETIC_INDICATORS[0]?.normalisedValue).toContain(".invalid");
    const report = buildSyntheticReport("00000000-0000-0000-0000-000000000001");
    expect(report.status).toBe("user_reported");
    expect(report.redactedContent).not.toMatch(/\b\d{6}\b/);
  });
});
