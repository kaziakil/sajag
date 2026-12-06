import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Card, CardContent } from "@/components/ui/card";
import { requireDashboardPageSession } from "@/server/dashboard/page-guard";
import {
  getOrInitProfile,
  getUserConsentSettings,
} from "@/server/dashboard/service";

export const dynamic = "force-dynamic";

export default async function DashboardPrivacyPage() {
  const session = await requireDashboardPageSession(
    "/dashboard/settings/privacy",
  );
  const profile = getOrInitProfile(session);
  const consent = getUserConsentSettings(session.userId);

  return (
    <DashboardShell
      title="Privacy & Consent Controls"
      displayName={profile.displayName}
    >
      <Card>
        <CardContent className="space-y-2 p-4 text-sm">
          <p>
            <strong>Optional Research Contribution Consent:</strong>{" "}
            {consent.researchContribution ? "Granted" : "Not granted"}
          </p>
          <p className="text-xs text-muted-foreground">
            Core message and URL checking never require optional research
            consent and never retain raw OTPs, PINs, or NIDs.
          </p>
          <Link href="/privacy" className="text-xs font-semibold underline">
            Read Full Privacy Policy
          </Link>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
