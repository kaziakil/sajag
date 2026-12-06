import { AdminShell } from "@/components/layout/admin-shell";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdminPageSession } from "@/server/admin/page-guard";
import { searchPublicIntelligence } from "@/server/intelligence/service";

export const dynamic = "force-dynamic";

export default async function AdminIntelligencePage() {
  const session = await requireAdminPageSession(
    "/admin/intelligence",
    "intelligence:read",
  );
  const intel = searchPublicIntelligence({});

  return (
    <AdminShell
      title="Intelligence Verification & Publications"
      role={session.role}
      roleLabel={session.role}
    >
      <Card>
        <CardContent className="space-y-2 p-4 text-sm">
          <p className="text-muted-foreground">
            Active published indicators: {intel.total}. Separation of duties is
            enforced for all verification and publication transitions.
          </p>
        </CardContent>
      </Card>
    </AdminShell>
  );
}
