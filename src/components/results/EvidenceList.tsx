"use client";

import type { EvidenceItem, ScamCategory } from "@/server/detection/types";

interface EvidenceListProps {
  evidence: EvidenceItem[];
  locale: "bn" | "en";
}

const GROUP_LABELS: Record<ScamCategory, { bn: string; en: string }> = {
  social_engineering: {
    bn: "ক্রেডেনশিয়াল, জরুরি চাপ ও সামাজিক প্রকৌশল",
    en: "Credential & social-engineering indicators",
  },
  mfs_impersonation: {
    bn: "মোবাইল ফিন্যান্সিয়াল সার্ভিস ছদ্মবেশ",
    en: "MFS impersonation indicators",
  },
  bank_impersonation: {
    bn: "ব্যাংক ও কার্ড ছদ্মবেশ",
    en: "Bank & card impersonation indicators",
  },
  government_impersonation: {
    bn: "সরকারি সংস্থা ছদ্মবেশ",
    en: "Government authority indicators",
  },
  delivery_marketplace: {
    bn: "ডেলিভারি ও অগ্রিম পেমেন্ট অনুরোধ",
    en: "Payment & delivery fee requests",
  },
  job_recruitment: {
    bn: "চাকরি ও নিয়োগ সংক্রান্ত ফি",
    en: "Recruitment & job fee indicators",
  },
  prize_reward: {
    bn: "পুরস্কার ও লটারি দাবি",
    en: "Prize & lottery claims",
  },
  investment_financial: {
    bn: "বিনিয়োগ ও নিশ্চিত লাভের প্রলোভন",
    en: "Investment & profit promises",
  },
  phishing_url: {
    bn: "সন্দেহজনক লিংক ও ডোমেইন কাঠামো",
    en: "Suspicious link & domain indicators",
  },
};

export function EvidenceList({ evidence, locale }: EvidenceListProps) {
  const isBn = locale === "bn";
  if (evidence.length === 0) return null;

  const grouped = new Map<ScamCategory, EvidenceItem[]>();
  for (const item of evidence) {
    const existing = grouped.get(item.evidenceCategory) ?? [];
    existing.push(item);
    grouped.set(item.evidenceCategory, existing);
  }

  return (
    <section
      aria-label={isBn ? "শনাক্তকৃত প্রমাণ" : "Detected evidence"}
      className="space-y-3"
    >
      <h3 className="text-sm font-semibold text-foreground">
        {isBn ? "শনাক্তকৃত সতর্কতা সংকেত (Evidence)" : "Detected Warning Signs"}
      </h3>
      <div className="space-y-3">
        {Array.from(grouped.entries()).map(([category, items]) => (
          <div key={category} className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {isBn ? GROUP_LABELS[category].bn : GROUP_LABELS[category].en}
            </h4>
            <ul className="space-y-2">
              {items.map((ev) => (
                <li
                  key={ev.evidenceId}
                  className="rounded-lg border border-border bg-muted/40 p-3 text-sm space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium text-foreground">
                      {isBn ? ev.explanationBn : ev.explanationEn}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {ev.severity} · {ev.reliability}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <strong>
                      {isBn ? "কেন গুরুত্বপূর্ণ: " : "Why it matters: "}
                    </strong>
                    {isBn ? ev.whyItMattersBn : ev.whyItMattersEn}
                  </p>
                  <p className="text-xs text-muted-foreground italic">
                    <strong>{isBn ? "সীমাবদ্ধতা: " : "Limitation: "}</strong>
                    {isBn ? ev.limitationBn : ev.limitationEn}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
