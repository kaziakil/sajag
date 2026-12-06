import { AdminShell } from "@/components/layout/admin-shell";
import { Card, CardContent } from "@/components/ui/card";
import { getPlatformHealthStatus } from "@/server/admin/operations";
import { requireAdminPageSession } from "@/server/admin/page-guard";

export const dynamic = "force-dynamic";

export default async function AdminSystemHealthPage() {
  const session = await requireAdminPageSession(
    "/admin/system-health",
    "health:read",
  );
  const health = getPlatformHealthStatus(session);

  return (
    <AdminShell
      title="Platform Operations & System Health"
      role={session.role}
      roleLabel={session.role}
    >
      <Card>
        <CardContent className="space-y-2 p-4 font-mono text-xs">
          <p>API Status: {health.apiStatus}</p>
          <p>Database Configured: {String(health.databaseConfigured)}</p>
          <p>Redis Configured: {String(health.redisConfigured)}</p>
          <p>Auth Configured: {String(health.authConfigured)}</p>
          <p>Sentry Configured: {String(health.sentryConfigured)}</p>
        </CardContent>
      </Card>
    </AdminShell>
  );
}
