import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Card, CardContent } from "@/components/ui/card";
import { requireDashboardPageSession } from "@/server/dashboard/page-guard";
import {
  getOrInitProfile,
  listSavedResources,
  listUserHistory,
  listUserNotifications,
  listUserReports,
} from "@/server/dashboard/service";

export const dynamic = "force-dynamic";

export default async function DashboardOverviewPage() {
  const session = await requireDashboardPageSession("/dashboard");
  const profile = getOrInitProfile(session);
  const history = listUserHistory(session.userId);
  const reports = listUserReports(session.userId);
  const saved = listSavedResources(session.userId);
  const notifications = listUserNotifications(session.userId);

  return (
    <DashboardShell
      title="Welcome to Your SAJAG Dashboard"
      displayName={profile.displayName}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Eligible Checks</p>
            <p className="text-2xl font-bold">{history.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Submitted Reports</p>
            <p className="text-2xl font-bold">{reports.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Saved Guides</p>
            <p className="text-2xl font-bold">{saved.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">
              Unread Notifications
            </p>
            <p className="text-2xl font-bold">
              {notifications.filter((n) => !n.read).length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="flex flex-wrap gap-4 p-4 text-sm font-semibold">
          <Link href="/check/message" className="underline">
            Check a Message
          </Link>
          <Link href="/check/url" className="underline">
            Check a URL
          </Link>
          <Link href="/report" className="underline">
            Report a Scam
          </Link>
          <Link href="/learn" className="underline">
            Explore Safety Guides
          </Link>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
