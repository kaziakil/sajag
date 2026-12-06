import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Card, CardContent } from "@/components/ui/card";
import { requireDashboardPageSession } from "@/server/dashboard/page-guard";
import {
  getOrInitProfile,
  getUserReportById,
} from "@/server/dashboard/service";

export const dynamic = "force-dynamic";

export default async function DashboardReportDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await requireDashboardPageSession(`/dashboard/reports/${id}`);
  const profile = getOrInitProfile(session);
  const report = getUserReportById(session.userId, id);

  return (
    <DashboardShell
      title="Report Status Detail"
      displayName={profile.displayName}
    >
      <Card>
        <CardContent className="space-y-2 p-4 text-sm">
          <p>
            <strong>Reference:</strong> {report.reportId}
          </p>
          <p>
            <strong>Category:</strong> {report.category}
          </p>
          <p>
            <strong>Status:</strong> {report.status}
          </p>
          <p>
            <strong>Redacted Summary:</strong> {report.redactedSummary}
          </p>
          <Link
            href="/dashboard/reports"
            className="text-xs font-semibold underline"
          >
            Back to My Reports
          </Link>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
