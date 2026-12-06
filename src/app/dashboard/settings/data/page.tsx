import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Card, CardContent } from "@/components/ui/card";
import { requireDashboardPageSession } from "@/server/dashboard/page-guard";
import { getOrInitProfile } from "@/server/dashboard/service";

export const dynamic = "force-dynamic";

export default async function DashboardDataPage() {
  const session = await requireDashboardPageSession("/dashboard/settings/data");
  const profile = getOrInitProfile(session);

  return (
    <DashboardShell
      title="Data Export & Account Deletion"
      displayName={profile.displayName}
    >
      <Card>
        <CardContent className="space-y-3 p-4 text-sm">
          <p className="text-muted-foreground">
            You may export your profile, saved guides, preferences, and eligible
            check/report metadata via{" "}
            <code>GET /api/v1/dashboard/data/export</code>, or request account
            deletion via <code>POST /api/v1/dashboard/data/delete</code>.
          </p>
          <p className="text-xs text-muted-foreground">
            Account deletion removes personal profile and preferences
            immediately while preserving anonymised statutory/audit records as
            required by policy.
          </p>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
