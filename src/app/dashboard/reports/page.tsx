import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Card, CardContent } from "@/components/ui/card";
import { requireDashboardPageSession } from "@/server/dashboard/page-guard";
import { getOrInitProfile, listUserReports } from "@/server/dashboard/service";

export const dynamic = "force-dynamic";

export default async function DashboardReportsPage() {
  const session = await requireDashboardPageSession("/dashboard/reports");
  const profile = getOrInitProfile(session);
  const reports = listUserReports(session.userId);

  return (
    <DashboardShell
      title="My Submitted Reports"
      displayName={profile.displayName}
    >
      {reports.length === 0 ? (
        <Card>
          <CardContent className="p-4 text-sm text-muted-foreground">
            You have no reports linked to this account.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {reports.map((rep) => (
            <Card key={rep.reportId}>
              <CardContent className="flex items-center justify-between p-4 text-sm">
                <div>
                  <p className="font-semibold">
                    {rep.category} · {rep.status}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {rep.redactedSummary}
                  </p>
                </div>
                <Link
                  href={`/dashboard/reports/${rep.reportId}`}
                  className="text-xs font-semibold underline"
                >
                  Details
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
