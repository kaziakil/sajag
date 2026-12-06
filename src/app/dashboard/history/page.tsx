import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Card, CardContent } from "@/components/ui/card";
import { requireDashboardPageSession } from "@/server/dashboard/page-guard";
import { getOrInitProfile, listUserHistory } from "@/server/dashboard/service";

export const dynamic = "force-dynamic";

export default async function DashboardHistoryPage() {
  const session = await requireDashboardPageSession("/dashboard/history");
  const profile = getOrInitProfile(session);
  const items = listUserHistory(session.userId);

  return (
    <DashboardShell title="Check History" displayName={profile.displayName}>
      {items.length === 0 ? (
        <Card>
          <CardContent className="p-4 text-sm text-muted-foreground">
            No retained check history for this account yet. Anonymous checks
            remain private and are not attached automatically.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card key={item.analysisId}>
              <CardContent className="flex items-center justify-between p-4 text-sm">
                <div>
                  <p className="font-semibold">
                    {item.verdict} · {item.inputType}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.summaryEn}
                  </p>
                </div>
                <Link
                  href={`/dashboard/history/${item.analysisId}`}
                  className="text-xs font-semibold underline"
                >
                  View
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
