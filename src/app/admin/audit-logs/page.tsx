import { AdminShell } from "@/components/layout/admin-shell";
import { Card, CardContent } from "@/components/ui/card";
import { listAdminAuditLogs } from "@/server/admin/audit";
import { requireAdminPageSession } from "@/server/admin/page-guard";

export const dynamic = "force-dynamic";

export default async function AdminAuditLogsPage() {
  const session = await requireAdminPageSession(
    "/admin/audit-logs",
    "audit:read",
  );
  const logs = listAdminAuditLogs();

  return (
    <AdminShell
      title="Administrative Audit Logs"
      role={session.role}
      roleLabel={session.role}
    >
      <Card>
        <CardContent className="space-y-2 p-4 text-sm">
          {logs.total === 0 ? (
            <p className="text-muted-foreground">
              No audit events recorded yet.
            </p>
          ) : (
            <ul className="space-y-1.5 font-mono text-xs">
              {logs.items.map((ev) => (
                <li
                  key={ev.eventId}
                  className="rounded border border-border p-2"
                >
                  {ev.timestamp} · {ev.actorRole} · {ev.action} · {ev.targetId}{" "}
                  ({ev.result})
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </AdminShell>
  );
}
