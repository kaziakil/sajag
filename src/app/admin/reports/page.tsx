import { AdminShell } from "@/components/layout/admin-shell";
import { Card, CardContent } from "@/components/ui/card";
import { listModerationQueue } from "@/server/admin/operations";
import { requireAdminPageSession } from "@/server/admin/page-guard";

export const dynamic = "force-dynamic";

export default async function AdminReportsPage() {
  const session = await requireAdminPageSession(
    "/admin/reports",
    "reports:read",
  );
  const queue = listModerationQueue(session);

  return (
    <AdminShell
      title="Report Moderation Queue"
      role={session.role}
      roleLabel={session.role}
    >
      <Card>
        <CardContent className="p-4 text-sm text-muted-foreground">
          {queue.total === 0
            ? "No reports currently in the moderation queue."
            : `Showing ${queue.items.length} of ${queue.total} reports.`}
        </CardContent>
      </Card>
    </AdminShell>
  );
}
