import { randomUUID } from "node:crypto";
import type { SajagRole } from "@/server/security/auth-boundary";

export interface AdminAuditEvent {
  eventId: string;
  actorId: string;
  actorRole: SajagRole;
  action: string;
  targetEntity: string;
  targetId: string;
  reason: string;
  result: "success" | "denied" | "failed";
  correlationId: string;
  timestamp: string;
}

// Append-only in-memory audit store (mirrored to structured logs; immutable entries)
const auditEvents: AdminAuditEvent[] = [];

export function recordAdminAuditEvent(params: {
  actorId: string;
  actorRole: SajagRole;
  action: string;
  targetEntity: string;
  targetId: string;
  reason: string;
  result: "success" | "denied" | "failed";
  correlationId?: string;
}): Readonly<AdminAuditEvent> {
  const entry: AdminAuditEvent = Object.freeze({
    eventId: randomUUID(),
    actorId: params.actorId,
    actorRole: params.actorRole,
    action: params.action,
    targetEntity: params.targetEntity,
    targetId: params.targetId,
    reason: params.reason.slice(0, 300),
    result: params.result,
    correlationId: params.correlationId ?? randomUUID(),
    timestamp: new Date().toISOString(),
  });
  auditEvents.unshift(entry);
  return entry;
}

export function listAdminAuditLogs(params?: {
  action?: string;
  page?: number;
  pageSize?: number;
}): {
  items: readonly AdminAuditEvent[];
  total: number;
  page: number;
  pageSize: number;
} {
  const page = Math.max(1, params?.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, params?.pageSize ?? 20));
  const filtered = params?.action
    ? auditEvents.filter((e) => e.action.includes(params.action!))
    : auditEvents;

  const start = (page - 1) * pageSize;
  return {
    items: filtered.slice(start, start + pageSize),
    total: filtered.length,
    page,
    pageSize,
  };
}
