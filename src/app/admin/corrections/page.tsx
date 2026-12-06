import { AdminShell } from "@/components/layout/admin-shell";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdminPageSession } from "@/server/admin/page-guard";
import { getCorrectionRequests } from "@/server/intelligence/service";

export const dynamic = "force-dynamic";

export default async function AdminCorrectionsPage() {
  const session = await requireAdminPageSession(
    "/admin/corrections",
    "corrections:review",
  );
  const corrections = getCorrectionRequests();

  return (
    <AdminShell
      title="Corrections & Appeals"
      role={session.role}
      roleLabel={session.role}
    >
      <Card>
        <CardContent className="p-4 text-sm text-muted-foreground">
          {corrections.length === 0
            ? "No pending correction or appeal requests."
            : `${corrections.length} correction request(s) queued for review.`}
        </CardContent>
      </Card>
    </AdminShell>
  );
}
