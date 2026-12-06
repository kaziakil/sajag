import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Card, CardContent } from "@/components/ui/card";
import { requireDashboardPageSession } from "@/server/dashboard/page-guard";
import {
  getNotificationPreferences,
  getOrInitProfile,
  listUserNotifications,
} from "@/server/dashboard/service";

export const dynamic = "force-dynamic";

export default async function DashboardNotificationsPage() {
  const session = await requireDashboardPageSession("/dashboard/notifications");
  const profile = getOrInitProfile(session);
  const items = listUserNotifications(session.userId);
  const prefs = getNotificationPreferences(session.userId);

  return (
    <DashboardShell title="Notifications" displayName={profile.displayName}>
      <Card>
        <CardContent className="space-y-2 p-4 text-xs text-muted-foreground">
          <p>
            Preferences: Report Updates ({String(prefs.reportUpdates)}) ·
            Security Alerts ({String(prefs.securityAlerts)}) · Email (
            {String(prefs.emailEnabled)})
          </p>
        </CardContent>
      </Card>
      {items.length === 0 ? (
        <Card>
          <CardContent className="p-4 text-sm text-muted-foreground">
            You have no notifications.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {items.map((n) => (
            <Card key={n.id}>
              <CardContent className="p-4 text-sm">
                <p className="font-medium">{n.titleEn}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
