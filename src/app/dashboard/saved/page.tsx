import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Card, CardContent } from "@/components/ui/card";
import { requireDashboardPageSession } from "@/server/dashboard/page-guard";
import {
  getOrInitProfile,
  listSavedResources,
} from "@/server/dashboard/service";

export const dynamic = "force-dynamic";

export default async function DashboardSavedPage() {
  const session = await requireDashboardPageSession("/dashboard/saved");
  const profile = getOrInitProfile(session);
  const items = listSavedResources(session.userId);

  return (
    <DashboardShell
      title="Saved Educational Resources"
      displayName={profile.displayName}
    >
      {items.length === 0 ? (
        <Card>
          <CardContent className="p-4 text-sm text-muted-foreground">
            No saved guides yet. Explore the{" "}
            <Link href="/learn" className="underline">
              Awareness Centre
            </Link>{" "}
            to save resources.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex items-center justify-between p-4 text-sm">
                <span className="font-medium">{item.titleEn}</span>
                <Link
                  href={item.href}
                  className="text-xs font-semibold underline"
                >
                  Open
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
