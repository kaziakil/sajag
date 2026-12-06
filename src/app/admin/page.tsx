"use client";

import { useState } from "react";
import { CheckCircle2, ClipboardList, Search, ShieldAlert, XCircle } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import {
  applyMockModerationAction,
  getInitialMockReports,
} from "@/lib/mock-services/mock-admin";
import { cn } from "@/lib/utils/cn";
import type { MockReportItem, ModerationStatus } from "@/types/prototype";

export default function AdminPrototypePage() {
  const [reports, setReports] = useState<MockReportItem[]>(() => getInitialMockReports());
  const [selectedId, setSelectedId] = useState<string>("rep_sim_001");
  const [statusFilter, setStatusFilter] = useState<ModerationStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [pendingAction, setPendingAction] = useState<{
    status: ModerationStatus;
    label: string;
  } | null>(null);
  const [reasonNote, setReasonNote] = useState("");
  const [auditLog, setAuditLog] = useState<string[]>([
    "2026-12-06 14:25 • Moderator (Simulated) viewed queue",
  ]);

  const filtered = reports.filter((r) => {
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    const matchesSearch =
      !search.trim() ||
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.redactedContent.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const selected = reports.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  function confirmAction(e: React.FormEvent) {
    e.preventDefault();
    if (!selected || !pendingAction) return;
    const note = reasonNote.trim() || `Marked ${pendingAction.status} in prototype`;
    setReports((prev) =>
      applyMockModerationAction(prev, selected.id, pendingAction.status, note),
    );
    setAuditLog((prev) => [
      `${new Date().toISOString().slice(0, 16).replace("T", " ")} • ${selected.id} → ${pendingAction.status} (${note})`,
      ...prev,
    ]);
    setPendingAction(null);
    setReasonNote("");
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      <Alert variant="warning" role="note">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-semibold">
            Simulated Admin & Moderation Prototype (Synthetic Data Only)
          </p>
          <p className="text-xs">
            Production requires Better Auth MFA + RBAC. Actions here update local prototype state only and do not modify public records.
          </p>
        </div>
      </Alert>

      {/* Overview Stats */}
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          { label: "Pending Reports", count: reports.filter((r) => r.status === "pending").length },
          { label: "Needs Review", count: reports.filter((r) => r.status === "needs_review").length },
          { label: "Approved (Mock)", count: reports.filter((r) => r.status === "approved").length },
          { label: "Rejected (Mock)", count: reports.filter((r) => r.status === "rejected").length },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-4">
              <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold text-primary">{stat.count}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["all", "pending", "needs_review", "approved", "rejected"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={cn(
                "min-h-10 rounded-lg border px-3 text-xs font-semibold capitalize",
                statusFilter === st
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-text-secondary",
              )}
            >
              {st.replace("_", " ")}
            </button>
          ))}
        </div>
        <div className="relative sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="admin-search" className="sr-only">
            Search queue
          </label>
          <input
            id="admin-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID or content..."
            className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm"
          />
        </div>
      </div>

      {/* Split Queue & Redacted Detail */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardContent className="divide-y divide-border-muted p-0 pt-2">
            {filtered.length === 0 ? (
              <p className="p-5 text-sm text-muted-foreground">
                No synthetic reports match the current filter.
              </p>
            ) : (
              filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={cn(
                    "flex w-full flex-col gap-1 p-4 text-left transition-colors hover:bg-surface-muted",
                    selected?.id === item.id && "bg-surface-muted",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-primary">
                      {item.id}
                    </span>
                    <Badge
                      variant={
                        item.status === "approved"
                          ? "clear"
                          : item.status === "rejected"
                            ? "scam"
                            : "suspicious"
                      }
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <p className="line-clamp-2 text-xs text-text-secondary">
                    {item.redactedContent}
                  </p>
                </button>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardContent className="space-y-4 pt-5">
            {selected ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-muted pb-3">
                  <div>
                    <h2 className="font-mono text-base font-bold text-primary">
                      {selected.id}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Category: {selected.category} • Channel: {selected.channel} • {selected.submittedAt}
                    </p>
                  </div>
                  <Badge>{selected.status}</Badge>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    PII-Redacted Sample Evidence
                  </p>
                  <p className="rounded-lg border border-border-muted bg-background p-3 text-sm text-foreground">
                    {selected.redactedContent}
                  </p>
                  {selected.defangedUrl && (
                    <p className="font-mono text-xs text-text-secondary">
                      Defanged IOC: {selected.defangedUrl}
                    </p>
                  )}
                </div>

                {selected.reviewNote && (
                  <p className="text-xs text-secondary">
                    Latest review note: {selected.reviewNote}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 border-t border-border-muted pt-4">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() =>
                      setPendingAction({ status: "approved", label: "Approve Indicator" })
                    }
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setPendingAction({
                        status: "needs_review",
                        label: "Request Further Review",
                      })
                    }
                  >
                    Request Review
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() =>
                      setPendingAction({ status: "rejected", label: "Reject Report" })
                    }
                  >
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    Reject
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Select a report from the queue.</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Audit Log */}
      <Card>
        <CardContent className="space-y-2 pt-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <ClipboardList className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Simulated Moderation Audit Log</span>
          </h2>
          <ul className="space-y-1 font-mono text-xs text-muted-foreground">
            {auditLog.map((entry, idx) => (
              <li key={idx}>{entry}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Dialog
        open={Boolean(pendingAction)}
        onClose={() => setPendingAction(null)}
        title={pendingAction?.label ?? "Confirm Moderation Action"}
      >
        <form onSubmit={confirmAction} className="space-y-4">
          <p className="text-sm text-text-secondary">
            Confirm simulated moderation decision for{" "}
            <strong className="font-mono">{selected?.id}</strong>.
          </p>
          <div>
            <label htmlFor="mod-reason" className="mb-1 block text-sm font-medium">
              Mandatory Reason / Audit Note
            </label>
            <input
              id="mod-reason"
              type="text"
              required
              value={reasonNote}
              onChange={(e) => setReasonNote(e.target.value)}
              placeholder="e.g., Confirmed synthetic lookalike phishing pattern"
              className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setPendingAction(null)}>
              Cancel
            </Button>
            <Button type="submit">Confirm Action</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
