import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Card, CardContent } from "@/components/ui/card";
import { requireDashboardPageSession } from "@/server/dashboard/page-guard";
import { getOrInitProfile } from "@/server/dashboard/service";

export const dynamic = "force-dynamic";

export default async function DashboardSettingsPage() {
  const session = await requireDashboardPageSession("/dashboard/settings");
  const profile = getOrInitProfile(session);

  return (
    <DashboardShell
      title="Profile & Security Settings"
      displayName={profile.displayName}
    >
      <Card>
        <CardContent className="space-y-2 p-4 text-sm">
          <p>
            <strong>Display Name:</strong> {profile.displayName}
          </p>
          <p>
            <strong>Email:</strong> {profile.email}
          </p>
          <p>
            <strong>Preferred Language:</strong> {profile.preferredLanguage}
          </p>
          <p>
            <strong>Timezone:</strong> {profile.timezone}
          </p>
          <p>
            <strong>MFA Enabled:</strong> {session.mfaVerified ? "Yes" : "No"}
          </p>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
