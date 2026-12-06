import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Card, CardContent } from "@/components/ui/card";
import { requireDashboardPageSession } from "@/server/dashboard/page-guard";
import {
  getOrInitProfile,
  getUserHistoryById,
} from "@/server/dashboard/service";

export const dynamic = "force-dynamic";

export default async function DashboardHistoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await requireDashboardPageSession(`/dashboard/history/${id}`);
  const profile = getOrInitProfile(session);
  const item = getUserHistoryById(session.userId, id);

  return (
    <DashboardShell
      title="Historical Check Detail"
      displayName={profile.displayName}
    >
      <Card>
        <CardContent className="space-y-2 p-4 text-sm">
          <p>
            <strong>Verdict:</strong> {item.verdict}
          </p>
          <p>
            <strong>Policy Version:</strong> {item.policyVersion}
          </p>
          <p>
            <strong>Summary:</strong> {item.summaryEn}
          </p>
          <Link
            href="/dashboard/history"
            className="text-xs font-semibold underline"
          >
            Back to Check History
          </Link>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
