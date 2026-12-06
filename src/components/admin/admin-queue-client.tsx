"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Alert } from "@/components/ui/alert";
import type { AdminNotification } from "@/server/admin/notifications";

interface AdminOverviewProps {
  staffId: string;
  role: string;
  metrics: {
    storageConfigured: boolean;
    reportsAwaitingReview: number | null;
    reportsUnderReview: number | null;
    verifiedPublishedIndicators: number;
    activeScamAlerts: number;
    pendingCorrections: number;
    auditEventCount: number;
  };
  notifications: AdminNotification[];
}

export function AdminQueueClient({
  staffId,
  role,
  metrics,
  notifications,
}: AdminOverviewProps) {
  return (
    <div className="space-y-6">
      {!metrics.storageConfigured && (
        <Alert variant="warning" role="status">
          <p className="text-xs">
            Live PostgreSQL report queue storage is unconfigured (`DEC-012`).
            Report queue counts are shown as unavailable rather than zero.
          </p>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">
              Reports Awaiting Review
            </p>
            <p className="text-2xl font-bold text-foreground">
              {metrics.reportsAwaitingReview ?? "Unavailable"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">
              Verified Published Indicators
            </p>
            <p className="text-2xl font-bold text-foreground">
              {metrics.verifiedPublishedIndicators}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Pending Corrections</p>
            <p className="text-2xl font-bold text-foreground">
              {metrics.pendingCorrections}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="space-y-2 p-4">
          <h2 className="text-sm font-semibold text-foreground">
            Operational Notifications ({notifications.length})
          </h2>
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            {notifications.map((n) => (
              <li key={n.id} className="rounded border border-border p-2">
                <span className="font-semibold uppercase text-foreground">
                  [{n.category}]
                </span>{" "}
                {n.title}
              </li>
            ))}
          </ul>
          <p className="pt-2 font-mono text-[11px] text-muted-foreground">
            Signed in: {staffId} · Role: {role}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
