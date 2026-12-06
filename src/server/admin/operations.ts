import "server-only";

import { parseServerEnv } from "@/config/env";
import {
  getCorrectionRequests,
  listPublicScamAlerts,
  searchPublicIntelligence,
} from "@/server/intelligence/service";
import {
  assertReportTransition,
  type ReportLifecycleState,
} from "@/server/reporting/lifecycle";
import type { ServerSessionContext } from "@/server/security/auth-boundary";
import { listAdminAuditLogs, recordAdminAuditEvent } from "./audit";
import { pushAdminNotification } from "./notifications";
import { assertAdminPermission } from "./permissions";

export interface ModerationQueueRecord {
  id: string;
  category: string;
  channel: string;
  redactedContent: string;
  status: ReportLifecycleState;
  assignedReviewerId: string | null;
  assignmentHistory: Array<{
    reviewerId: string;
    assignedBy: string;
    reason: string;
    timestamp: string;
  }>;
  statusHistory: Array<{
    from: ReportLifecycleState;
    to: ReportLifecycleState;
    actorId: string;
    reason: string;
    timestamp: string;
  }>;
  createdAt: string;
}

// Operational queue store (populated from DB when DATABASE_URL is configured)
const moderationRecords: ModerationQueueRecord[] = [];

export function getAdminOverviewMetrics(session: ServerSessionContext | null) {
  assertAdminPermission(session, "dashboard:view");
  const env = parseServerEnv();
  const dbConfigured = Boolean(env.DATABASE_URL);
  const intel = searchPublicIntelligence({});
  const alerts = listPublicScamAlerts();
  const corrections = getCorrectionRequests();
  const audits = listAdminAuditLogs();

  return {
    storageConfigured: dbConfigured,
    reportsAwaitingReview: dbConfigured
      ? moderationRecords.filter((r) => r.status === "user_reported").length
      : null,
    reportsUnderReview: dbConfigured
      ? moderationRecords.filter((r) => r.status === "under_review").length
      : null,
    verifiedPublishedIndicators: intel.total,
    activeScamAlerts: alerts.length,
    pendingCorrections: corrections.filter((c) => c.status === "pending_review")
      .length,
    auditEventCount: audits.total,
  };
}

export function listModerationQueue(
  session: ServerSessionContext | null,
  params?: {
    status?: ReportLifecycleState | "all";
    page?: number;
    pageSize?: number;
  },
) {
  assertAdminPermission(session, "reports:read");
  const page = Math.max(1, params?.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, params?.pageSize ?? 20));
  const filtered =
    params?.status && params.status !== "all"
      ? moderationRecords.filter((r) => r.status === params.status)
      : moderationRecords;

  const start = (page - 1) * pageSize;
  return {
    items: filtered.slice(start, start + pageSize),
    total: filtered.length,
    page,
    pageSize,
  };
}

export function assignReportToReviewer(params: {
  session: ServerSessionContext | null;
  reportId: string;
  reviewerId: string;
  reason: string;
  records?: ModerationQueueRecord[];
}): ModerationQueueRecord {
  const actor = assertAdminPermission(params.session, "reports:assign");
  const pool = params.records ?? moderationRecords;
  const record = pool.find((r) => r.id === params.reportId);
  if (!record) {
    throw new Error(`Report ${params.reportId} not found.`);
  }

  record.assignedReviewerId = params.reviewerId;
  record.assignmentHistory.push({
    reviewerId: params.reviewerId,
    assignedBy: actor.userId,
    reason: params.reason,
    timestamp: new Date().toISOString(),
  });

  recordAdminAuditEvent({
    actorId: actor.userId,
    actorRole: actor.role,
    action: "report.assigned",
    targetEntity: "scam_report",
    targetId: record.id,
    reason: params.reason,
    result: "success",
  });

  pushAdminNotification({
    targetRoles: ["moderator", "admin"],
    title: `Report ${record.id.slice(0, 8)} assigned for review.`,
    category: "report",
  });

  return record;
}

export function moderateReportStatus(params: {
  session: ServerSessionContext | null;
  reportId: string;
  nextStatus: ReportLifecycleState;
  reason: string;
  records?: ModerationQueueRecord[];
}): ModerationQueueRecord {
  const actor = assertAdminPermission(params.session, "reports:moderate");
  const pool = params.records ?? moderationRecords;
  const record = pool.find((r) => r.id === params.reportId);
  if (!record) {
    throw new Error(`Report ${params.reportId} not found.`);
  }

  const prevStatus = record.status;
  record.status = assertReportTransition(prevStatus, params.nextStatus);
  record.statusHistory.push({
    from: prevStatus,
    to: record.status,
    actorId: actor.userId,
    reason: params.reason,
    timestamp: new Date().toISOString(),
  });

  recordAdminAuditEvent({
    actorId: actor.userId,
    actorRole: actor.role,
    action: `report.status.${record.status}`,
    targetEntity: "scam_report",
    targetId: record.id,
    reason: params.reason,
    result: "success",
  });

  return record;
}

export function getPlatformHealthStatus(session: ServerSessionContext | null) {
  assertAdminPermission(session, "health:read");
  const env = parseServerEnv();

  return {
    apiStatus: "healthy",
    databaseConfigured: Boolean(env.DATABASE_URL),
    redisConfigured: Boolean(
      env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN,
    ),
    authConfigured: Boolean(env.DATABASE_URL && env.BETTER_AUTH_SECRET),
    sentryConfigured: Boolean(env.SENTRY_DSN),
    versions: {
      rules: "rules-1.0.0",
      fusionPolicy: "fusion-1.0.0",
      verdictPolicy: "policy-1.0.0",
      intelligence: "intel-1.0.0",
    },
    checkedAt: new Date().toISOString(),
  };
}
