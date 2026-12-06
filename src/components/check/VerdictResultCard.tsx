"use client";

import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ShieldAlert,
  Flag,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { VerdictAssessment, PublicVerdict } from "@/server/verdict/types";

interface VerdictResultCardProps {
  assessment: VerdictAssessment;
  locale: "bn" | "en";
}

const VERDICT_META: Record<
  PublicVerdict,
  {
    labelBn: string;
    labelEn: string;
    variant: "danger" | "warning" | "success" | "info";
    badgeClass: string;
  }
> = {
  likely_scam: {
    labelBn: "সম্ভাব্য প্রতারণা (Likely scam)",
    labelEn: "Likely scam",
    variant: "danger",
    badgeClass: "bg-red-100 text-red-900 border-red-300",
  },
  suspicious: {
    labelBn: "সন্দেহজনক (Suspicious)",
    labelEn: "Suspicious",
    variant: "warning",
    badgeClass: "bg-amber-100 text-amber-950 border-amber-300",
  },
  no_red_flags_found: {
    labelBn: "বড় কোনো সতর্কতা সংকেত পাওয়া যায়নি (No red flags found)",
    labelEn: "No red flags found",
    variant: "success",
    badgeClass: "bg-emerald-100 text-emerald-950 border-emerald-300",
  },
  cant_tell: {
    labelBn: "নিশ্চিত হওয়া যায়নি (Can't tell)",
    labelEn: "Can't tell",
    variant: "info",
    badgeClass: "bg-slate-100 text-slate-900 border-slate-300",
  },
};

function VerdictIcon({ verdict }: { verdict: PublicVerdict }) {
  switch (verdict) {
    case "likely_scam":
      return <ShieldAlert className="h-6 w-6 shrink-0" aria-hidden="true" />;
    case "suspicious":
      return <AlertTriangle className="h-6 w-6 shrink-0" aria-hidden="true" />;
    case "no_red_flags_found":
      return <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />;
    case "cant_tell":
      return <HelpCircle className="h-6 w-6 shrink-0" aria-hidden="true" />;
  }
}

export function VerdictResultCard({
  assessment,
  locale,
}: VerdictResultCardProps) {
  const meta = VERDICT_META[assessment.verdict];
  const isBn = locale === "bn";
  const limitations = isBn ? assessment.limitationsBn : assessment.limitationsEn;

  return (
    <Card
      aria-live="polite"
      data-testid="verdict-result-card"
      className="border-2 border-border"
    >
      <CardHeader className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-semibold ${meta.badgeClass}`}
          >
            <VerdictIcon verdict={assessment.verdict} />
            <span>{isBn ? meta.labelBn : meta.labelEn}</span>
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {assessment.assessmentPolicyVersion} · {assessment.ruleEngineVersion}
          </span>
        </div>

        <h2 className="text-lg font-semibold leading-snug text-foreground">
          {isBn ? assessment.summaryBn : assessment.summaryEn}
        </h2>
        <p className="text-sm text-foreground">
          {isBn ? assessment.mainReasonBn : assessment.mainReasonEn}
        </p>
      </CardHeader>

      <CardContent className="space-y-5">
        {assessment.evidence.length > 0 && (
          <section aria-label={isBn ? "শনাক্তকৃত প্রমাণ" : "Detected evidence"} className="space-y-2.5">
            <h3 className="text-sm font-semibold text-foreground">
              {isBn ? "কেন এই মূল্যায়ন করা হয়েছে" : "Detected Warning Signs"}
            </h3>
            <ul className="space-y-2">
              {assessment.evidence.map((ev) => (
                <li
                  key={ev.evidenceId}
                  className="rounded-lg border border-border bg-muted/40 p-3 text-sm space-y-1"
                >
                  <p className="font-medium text-foreground">
                    {isBn ? ev.explanationBn : ev.explanationEn}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isBn ? ev.whyItMattersBn : ev.whyItMattersEn}
                  </p>
                  <p className="text-xs text-muted-foreground italic">
                    {isBn ? ev.limitationBn : ev.limitationEn}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-label={isBn ? "করণীয়" : "Recommended actions"} className="space-y-2">
          <h3 className="text-sm font-semibold text-foreground">
            {isBn ? "এখন আপনার করণীয়" : "Recommended Next Steps"}
          </h3>
          <ul className="list-disc pl-5 space-y-1 text-sm text-foreground">
            {assessment.recommendedActions.map((act) => (
              <li key={act.id}>{isBn ? act.textBn : act.textEn}</li>
            ))}
          </ul>
        </section>

        <Alert variant={meta.variant} role="note">
          <div className="space-y-1 text-xs">
            <p className="font-semibold">
              {isBn ? "গুরুত্বপূর্ণ সীমাবদ্ধতা" : "Important Limitations"}
            </p>
            {limitations.map((lim, idx) => (
              <p key={idx}>{lim}</p>
            ))}
          </div>
        </Alert>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-muted-foreground">
          <Link
            href="/report"
            className="inline-flex items-center gap-1.5 font-medium underline hover:text-foreground"
          >
            <Flag className="h-3.5 w-3.5" aria-hidden="true" />
            {isBn ? "সন্দেহজনক মনে হলে রিপোর্ট করুন" : "Report a suspicious scam or error"}
          </Link>
          <span className="font-mono">
            ID: {assessment.assessmentId.slice(0, 8)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
