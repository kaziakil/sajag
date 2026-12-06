// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: async () => new Headers(),
}));

import { GET as auditLogsGet } from "@/app/api/v1/admin/audit-logs/route";
import { GET as overviewGet } from "@/app/api/v1/admin/overview/route";
import { GET as systemHealthGet } from "@/app/api/v1/admin/system-health/route";
import { listAdminAuditLogs } from "@/server/admin/audit";
import { listAdminNotificationsForRole } from "@/server/admin/notifications";
import {
  assignReportToReviewer,
  getAdminOverviewMetrics,
  getPlatformHealthStatus,
  moderateReportStatus,
  type ModerationQueueRecord,
} from "@/server/admin/operations";
import {
  assertAdminPermission,
  hasAdminPermission,
} from "@/server/admin/permissions";

describe("Admin Workspace, RBAC & Audit Operations (Prompt 36)", () => {
  it("enforces granular RBAC permissions and blocks privilege escalation", () => {
    expect(hasAdminPermission("moderator", "reports:moderate")).toBe(true);
    expect(hasAdminPermission("moderator", "intelligence:publish")).toBe(false);
    expect(hasAdminPermission("moderator", "audit:read")).toBe(false);
    expect(hasAdminPermission("admin", "intelligence:publish")).toBe(true);
    expect(hasAdminPermission("admin", "health:read")).toBe(true);

    expect(() => assertAdminPermission(null, "dashboard:view")).toThrow();
    expect(() =>
      assertAdminPermission(
        { userId: "u1", role: "authenticated_user", mfaVerified: false },
        "dashboard:view",
      ),
    ).toThrow();
    expect(() =>
      assertAdminPermission(
        { userId: "m1", role: "moderator", mfaVerified: true },
        "intelligence:publish",
      ),
    ).toThrow();
  });

  it("assigns, moderates, notifies, and records immutable audit events", () => {
    const modSession = {
      userId: "mod-1",
      role: "moderator" as const,
      mfaVerified: true,
    };
    const pool: ModerationQueueRecord[] = [
      {
        id: "rep-1001",
        category: "mfs_impersonation",
        channel: "sms",
        redactedContent: "Redacted suspicious SMS.",
        status: "user_reported",
        assignedReviewerId: null,
        assignmentHistory: [],
        statusHistory: [],
        createdAt: "2026-12-06T00:00:00.000Z",
      },
    ];

    assignReportToReviewer({
      session: modSession,
      reportId: "rep-1001",
      reviewerId: "mod-2",
      reason: "Initial triage assignment",
      records: pool,
    });
    expect(pool[0]?.assignedReviewerId).toBe("mod-2");
    expect(pool[0]?.assignmentHistory).toHaveLength(1);

    moderateReportStatus({
      session: modSession,
      reportId: "rep-1001",
      nextStatus: "under_review",
      reason: "Checking URL indicators",
      records: pool,
    });
    expect(pool[0]?.status).toBe("under_review");
    expect(pool[0]?.statusHistory).toHaveLength(1);

    // Invalid lifecycle jump rejected
    expect(() =>
      moderateReportStatus({
        session: modSession,
        reportId: "rep-1001",
        nextStatus: "user_reported",
        reason: "Invalid backward transition",
        records: pool,
      }),
    ).toThrow();

    const audits = listAdminAuditLogs();
    expect(audits.total).toBeGreaterThanOrEqual(2);
    expect(Object.isFrozen(audits.items[0])).toBe(true);
    expect(
      listAdminNotificationsForRole("moderator").length,
    ).toBeGreaterThanOrEqual(1);
  });

  it("distinguishes unconfigured storage from zero in overview metrics and system health", () => {
    const adminSession = {
      userId: "admin-1",
      role: "admin" as const,
      mfaVerified: true,
    };
    const overview = getAdminOverviewMetrics(adminSession);
    expect(overview.storageConfigured).toBe(false);
    expect(overview.reportsAwaitingReview).toBeNull();
    expect(overview.verifiedPublishedIndicators).toBeGreaterThanOrEqual(1);

    const health = getPlatformHealthStatus(adminSession);
    expect(health.apiStatus).toBe("healthy");
    expect(health.databaseConfigured).toBe(false);
  });

  it("blocks unauthenticated requests on admin API routes with 401", async () => {
    expect((await overviewGet()).status).toBe(401);
    expect((await systemHealthGet()).status).toBe(401);
    expect(
      (
        await auditLogsGet(
          new NextRequest("http://localhost:3000/api/v1/admin/audit-logs"),
        )
      ).status,
    ).toBe(401);
  });
});
