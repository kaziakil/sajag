// @vitest-environment node
import fs from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";
import { getTableColumns } from "drizzle-orm";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import * as schema from "@/db/schema";
import { POST as analyzeMessagePost } from "@/app/api/v1/analyze/message/route";
import { POST as analyzeUrlPost } from "@/app/api/v1/analyze/url/route";
import { GET as healthReadyGet } from "@/app/api/v1/health/ready/route";
import {
  _seedDashboardTestRecords,
  getOrInitProfile,
  getUserHistoryById,
  requestAccountDeletion,
  updateUserConsentSettings,
} from "@/server/dashboard/service";
import {
  authenticateSandboxPartner,
  checkAndRecordPartnerUsage,
  registerSandboxPartner,
  revokeSandboxCredential,
} from "@/server/ecosystem/partner-sandbox";
import {
  getPublicIndicatorById,
  submitIntelligenceCandidate,
  transitionIndicatorLifecycle,
} from "@/server/intelligence/service";
import {
  moderateReportStatus,
  type ModerationQueueRecord,
} from "@/server/admin/operations";
import { submitScamReport } from "@/server/reporting/service";

describe("Execution Directive 005 — End-to-End Integration & Migration Checks", () => {
  it("verifies extended PostgreSQL schema tables and reproducible SQL migration 0001", () => {
    const newTables = [
      schema.reportStatusHistory,
      schema.indicatorVersions,
      schema.userProfiles,
      schema.userAnalysisHistory,
      schema.userSavedResources,
      schema.userNotifications,
      schema.userNotificationPrefs,
      schema.userConsentSettings,
      schema.accountDeletionRequests,
      schema.notificationDeliveryLogs,
    ];
    for (const table of newTables) {
      expect(Object.keys(getTableColumns(table)).length).toBeGreaterThan(0);
    }
    expect(Object.keys(getTableColumns(schema.scamReports))).toContain(
      "reporterUserId",
    );

    const migPath = path.join(
      process.cwd(),
      "src/db/migrations/0001_lowly_hiroim.sql",
    );
    expect(fs.existsSync(migPath)).toBe(true);
    const sql = fs.readFileSync(migPath, "utf8");
    expect(sql).toContain('CREATE TABLE "report_status_history"');
    expect(sql).toContain('CREATE TABLE "indicator_versions"');
    expect(sql).toContain('CREATE TABLE "user_consent_settings"');
    expect(sql).toContain('CREATE TABLE "notification_delivery_logs"');
  });

  it("Journey A: anonymous scam check API validates inputs and returns real detection verdict", async () => {
    const badCtReq = new NextRequest(
      "http://localhost/api/v1/analyze/message",
      {
        method: "POST",
        headers: { "content-type": "text/plain" },
        body: "hello",
      },
    );
    expect((await analyzeMessagePost(badCtReq)).status).toBe(415);

    const badJsonReq = new NextRequest(
      "http://localhost/api/v1/analyze/message",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: "{bad",
      },
    );
    expect((await analyzeMessagePost(badJsonReq)).status).toBe(400);

    const msgReq = new NextRequest("http://localhost/api/v1/analyze/message", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        text: "bKash notice: share your OTP 123456 immediately or account suspended.",
      }),
    });
    const msgRes = await analyzeMessagePost(msgReq);
    expect(msgRes.status).toBe(200);
    const msgBody = (await msgRes.json()) as {
      ok: boolean;
      data: { verdict: string; reasons: Array<{ ruleId: string }> };
    };
    expect(msgBody.ok).toBe(true);
    expect(["likely_scam", "suspicious"]).toContain(msgBody.data.verdict);
    expect(msgBody.data.reasons.length).toBeGreaterThan(0);

    const urlReq = new NextRequest("http://localhost/api/v1/analyze/url", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ url: "https://bit.ly/3example" }),
    });
    const urlRes = await analyzeUrlPost(urlReq);
    expect(urlRes.status).toBe(200);
  });

  it("Journey C & D: reporting fails safely when DB unconfigured and moderation enforces RBAC/MFA", async () => {
    await expect(
      submitScamReport({
        input: {
          category: "mfs_impersonation",
          channel: "sms",
          description:
            "Fake bKash SMS asking for PIN 4321 and urgent verification.",
          claimedOrganisation: "none",
          suspiciousUrl: undefined,
          incidentDate: undefined,
          requestedMoneyOrSecret: true,
          alreadyAffected: false,
          consentModeration: true,
          consentResearch: false,
        },
        clientIdentifier: "dir5-test-client",
      }),
    ).rejects.toMatchObject({ code: "DATABASE_ERROR" });

    const queue: ModerationQueueRecord[] = [
      {
        id: "rep-dir5-1",
        category: "mfs_impersonation",
        channel: "sms",
        redactedContent: "Redacted scam report content for moderation test.",
        status: "user_reported",
        assignedReviewerId: null,
        assignmentHistory: [],
        statusHistory: [],
        createdAt: new Date().toISOString(),
      },
    ];

    expect(() =>
      moderateReportStatus({
        session: { userId: "mod-1", role: "moderator", mfaVerified: false },
        reportId: "rep-dir5-1",
        nextStatus: "under_review",
        reason: "No MFA",
        records: queue,
      }),
    ).toThrow(/Multi-factor authentication/i);

    const updated = moderateReportStatus({
      session: { userId: "mod-1", role: "moderator", mfaVerified: true },
      reportId: "rep-dir5-1",
      nextStatus: "under_review",
      reason: "Queued for verification",
      records: queue,
    });
    expect(updated.status).toBe("under_review");
    expect(updated.statusHistory).toHaveLength(1);
  });

  it("Journey E: threat intelligence enforces separation of duties, publication, and revocation", () => {
    const admin1 = {
      userId: "admin-submitter",
      role: "admin" as const,
      mfaVerified: true,
    };
    const admin2 = {
      userId: "admin-reviewer",
      role: "admin" as const,
      mfaVerified: true,
    };

    const cand = submitIntelligenceCandidate({
      session: admin1,
      indicatorType: "domain",
      rawValue: "https://Dir5-Scam-Test.example.com/login",
      category: "phishing_url",
      titleBn: "টেস্ট ফিশিং ডোমেইন",
      titleEn: "Test phishing domain",
      summaryBn: "সারাংশ",
      summaryEn: "Summary",
    });

    expect(() =>
      transitionIndicatorLifecycle({
        session: admin1,
        indicatorId: cand.id,
        nextStatus: "verified",
      }),
    ).toThrow(/Separation of duties/i);

    transitionIndicatorLifecycle({
      session: admin2,
      indicatorId: cand.id,
      nextStatus: "under_verification",
    });
    transitionIndicatorLifecycle({
      session: admin2,
      indicatorId: cand.id,
      nextStatus: "verified",
    });
    transitionIndicatorLifecycle({
      session: admin2,
      indicatorId: cand.id,
      nextStatus: "published",
    });
    expect(getPublicIndicatorById(cand.id)?.verificationStatus).toBe(
      "verified",
    );

    transitionIndicatorLifecycle({
      session: admin2,
      indicatorId: cand.id,
      nextStatus: "revoked",
      revocationReason: "False positive resolved",
    });
    expect(getPublicIndicatorById(cand.id)).toBeNull();
  });

  it("Journey F: user privacy consent, ownership boundaries, and account deletion", () => {
    const session = {
      userId: "user-dir5-a",
      email: "usera@example.com",
      name: "User A",
      mfaVerified: false,
    };
    getOrInitProfile(session);
    const consent = updateUserConsentSettings(session.userId, true);
    expect(consent.researchContribution).toBe(true);

    _seedDashboardTestRecords({
      history: {
        analysisId: "ana-dir5-1",
        ownerUserId: session.userId,
        inputType: "message",
        verdict: "suspicious",
        summaryBn: "সারাংশ",
        summaryEn: "Summary",
        analysisStatus: "completed",
        policyVersion: "policy-1.0.0",
        createdAt: new Date().toISOString(),
      },
    });

    expect(() => getUserHistoryById("user-dir5-b", "ana-dir5-1")).toThrow(
      /Access denied/i,
    );

    const del = requestAccountDeletion(session);
    expect(del.status).toBe("completed");
  });

  it("Journey G: partner API authenticates hashed tokens, meters usage, and rejects revoked tokens", () => {
    registerSandboxPartner(
      {
        partnerId: "partner-dir5",
        name: "Dir5 Bank",
        environment: "sandbox",
        status: "active",
        scopes: ["check:message", "intel:read"],
        reliabilityScore: "provisional",
      },
      "sajag_sbx_dir5_secret_token",
    );

    const org = authenticateSandboxPartner(
      "sajag_sbx_dir5_secret_token",
      "check:message",
    );
    expect(org.partnerId).toBe("partner-dir5");

    const usage = checkAndRecordPartnerUsage(
      org.partnerId,
      "/api/partner/v1/analyze/message",
      true,
    );
    expect(usage.totalRequests).toBe(1);

    revokeSandboxCredential("sajag_sbx_dir5_secret_token");
    expect(() =>
      authenticateSandboxPartner(
        "sajag_sbx_dir5_secret_token",
        "check:message",
      ),
    ).toThrow(/revoked|invalid/i);
  });

  it("Observability: readiness endpoint returns 503 when database is unconfigured", async () => {
    const res = await healthReadyGet();
    expect(res.status).toBe(503);
    const body = (await res.json()) as {
      ok: boolean;
      error: { code: string; details?: { database: string; redis: string } };
    };
    expect(body.ok).toBe(false);
    expect(body.error.code).toBe("SERVICE_UNAVAILABLE");
  });
});
