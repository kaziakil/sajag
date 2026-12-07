"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Flag,
  Gift,
  HelpCircle,
  Info,
  KeyRound,
  Landmark,
  Link2,
  Lock,
  MessageSquareText,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { CheckerWorkspace } from "@/components/checker/checker-workspace";
import { VerificationPipelineVisual } from "@/components/home/VerificationPipelineVisual";
import {
  FadeInSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/primitives";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocale } from "@/lib/localization/context";
import type { VerdictType } from "@/types/prototype";

export function HeroSection() {
  const { t } = useLocale();

  return (
    <section className="sajag-editorial-navy border-b border-white/10 text-white">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:py-14">
        {/* Left editorial & product-storytelling column */}
        <div className="space-y-5 lg:col-span-6 lg:pt-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-teal-200">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.16]">
            {t.hero.headline}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-200">
            {t.hero.subheadline}
          </p>

          <VerificationPipelineVisual />

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs font-semibold text-slate-200">
            <Link
              href="/check/message"
              className="inline-flex items-center gap-1.5 underline decoration-white/30 underline-offset-4 hover:text-teal-200"
            >
              <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.primaryCta}
            </Link>
            <Link
              href="/check/url"
              className="inline-flex items-center gap-1.5 underline decoration-white/30 underline-offset-4 hover:text-teal-200"
            >
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.secondaryCta}
            </Link>
          </div>
        </div>

        {/* Right Signature Checker Workbench */}
        <div className="lg:col-span-6">
          <CheckerWorkspace />
        </div>
      </div>
    </section>
  );
}

const STEP_ICONS = [ClipboardCheck, Lock, FileSearch, ShieldCheck];

export function HowItWorksSection() {
  const { t } = useLocale();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b border-border-muted bg-surface-muted py-12 sm:py-14"
    >
      <div className="mx-auto max-w-6xl space-y-7 px-4 sm:px-6">
        <h2
          id="how-it-works-heading"
          className="text-2xl font-bold tracking-tight text-primary sm:text-3xl"
        >
          {t.howItWorks.heading}
        </h2>

        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.howItWorks.steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length] ?? ClipboardCheck;
            return (
              <StaggerItem key={step.num}>
                <Card variant="default" className="h-full">
                  <CardContent className="space-y-3 p-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-secondary">
                        0{step.num}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {step.desc}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}

const VERDICT_META: Record<
  VerdictType,
  {
    variant: "scam" | "suspicious" | "clear" | "unknown";
    borderClass: string;
    Icon: typeof ShieldAlert;
  }
> = {
  likely_scam: {
    variant: "scam",
    borderClass: "border-l-4 border-l-[var(--verdict-scam-border)]",
    Icon: ShieldAlert,
  },
  suspicious: {
    variant: "suspicious",
    borderClass: "border-l-4 border-l-[var(--verdict-suspicious-border)]",
    Icon: AlertTriangle,
  },
  no_red_flags_found: {
    variant: "clear",
    borderClass: "border-l-4 border-l-[var(--verdict-clear-border)]",
    Icon: Info,
  },
  cant_tell: {
    variant: "unknown",
    borderClass: "border-l-4 border-l-[var(--verdict-unknown-border)]",
    Icon: HelpCircle,
  },
};

export function VerdictExplanationSection() {
  const { t } = useLocale();

  return (
    <section aria-labelledby="verdicts-heading" className="py-12 sm:py-14">
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
        <div className="space-y-1.5">
          <h2
            id="verdicts-heading"
            className="text-2xl font-bold tracking-tight text-primary sm:text-3xl"
          >
            {t.verdictsExplain.heading}
          </h2>
          <p className="text-sm text-text-secondary sm:text-base">
            {t.verdictsExplain.subheading}
          </p>
        </div>

        <Alert variant="warning" role="note">
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0"
            aria-hidden="true"
          />
          <div className="space-y-0.5">
            <p className="font-semibold">{t.verdictsExplain.disclaimerTitle}</p>
            <p>{t.verdictsExplain.disclaimerBody}</p>
          </div>
        </Alert>

        <div className="grid gap-4 sm:grid-cols-2">
          {t.verdictsExplain.items.map((item) => {
            const meta = VERDICT_META[item.key];
            const Icon = meta.Icon;
            return (
              <Card
                key={item.key}
                variant="default"
                interactive
                className={meta.borderClass}
              >
                <CardContent className="space-y-2.5 p-5">
                  <Badge variant={meta.variant}>
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Badge>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const SCAM_ICONS = [Smartphone, KeyRound, Gift, Briefcase, Link2, Landmark];

const FICTIONAL_EXAMPLES_BN = [
  "নমুনা: “অ্যাকাউন্ট সাময়িক বন্ধ হয়েছে, চালু করতে [লিংক]-এ তথ্য দিন”",
  "নমুনা: “ভুলে আপনার নম্বরে ৬ সংখ্যার কোড গেছে, দয়া করে পাঠান”",
  "নমুনা: “আপনি পুরস্কার জিতেছেন, কুরিয়ার চার্জ ৫০০ টাকা পাঠান”",
  "নমুনা: “বাসায় বসে দৈনিক আয়—রেজিস্ট্রেশনের জন্য অগ্রিম জমা দিন”",
  "নমুনা: “প্রতি সপ্তাহে নিশ্চিত ৩০% মুনাফা—আজই বিনিয়োগ করুন”",
  "নমুনা: “আপনার পার্সেল আটকে আছে, কাস্টমস ফি দিতে ক্লিক করুন”",
  "নমুনা: “সরকারি ভাতা/এনআইডি যাচাই করতে জরুরি ফি পাঠান”",
];

const FICTIONAL_EXAMPLES_EN = [
  "Example: “Account restricted—verify immediately via [link]”",
  "Example: “Sent a 6-digit code by mistake, please forward it”",
  "Example: “You won a reward—send a small processing fee to claim”",
  "Example: “Guaranteed daily income—pay a registration deposit first”",
  "Example: “Fixed 30% weekly returns—join our verified group today”",
  "Example: “Parcel held at customs—tap [link] to pay clearance fee”",
  "Example: “Official allowance notice—submit fee before deadline”",
];

export function CommonScamsSection() {
  const { locale, t } = useLocale();
  const examples =
    locale === "bn" ? FICTIONAL_EXAMPLES_BN : FICTIONAL_EXAMPLES_EN;

  return (
    <section
      aria-labelledby="common-scams-heading"
      className="border-y border-border-muted bg-surface py-12 sm:py-14"
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <h2
              id="common-scams-heading"
              className="text-2xl font-bold tracking-tight text-primary sm:text-3xl"
            >
              {t.commonScams.heading}
            </h2>
            <p className="text-sm text-text-secondary">
              {t.commonScams.subheading}
            </p>
          </div>
          <Button variant="outline" size="sm" asChild className="self-start">
            <Link href="/learn">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              {t.commonScams.cta}
            </Link>
          </Button>
        </div>

        <StaggerGrid className="grid gap-4 md:grid-cols-2">
          {t.commonScams.items.map((scam, idx) => {
            const Icon = SCAM_ICONS[idx % SCAM_ICONS.length] ?? Smartphone;
            const example = examples[idx];
            return (
              <StaggerItem key={scam.title}>
                <div className="flex h-full items-start gap-3.5 rounded-lg border border-border-muted bg-background/60 p-4">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-foreground">
                      {scam.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {scam.desc}
                    </p>
                    {example && (
                      <p className="rounded bg-surface-muted px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                        {example}
                      </p>
                    )}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}

export function ReportAndPrivacySections() {
  const { t } = useLocale();

  return (
    <section className="py-12 sm:py-14">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2">
        <Card variant="muted">
          <CardContent className="flex h-full flex-col justify-between gap-5 p-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 font-bold text-primary">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <Flag className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="text-xl">{t.reportCallout.heading}</h2>
              </div>
              <p className="text-sm text-text-secondary">
                {t.reportCallout.body}
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-text-secondary">
                {t.reportCallout.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
            <Button variant="secondary" asChild className="self-start">
              <Link href="/report">
                {t.reportCallout.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card variant="default">
          <CardContent className="flex h-full flex-col justify-between gap-5 p-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 font-bold text-primary">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="text-xl">{t.privacyTrust.heading}</h2>
              </div>
              <ul className="space-y-2.5 text-sm text-text-secondary">
                {t.privacyTrust.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button variant="outline" asChild className="self-start">
              <Link href="/privacy">{t.privacyTrust.cta}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export function FinalCTASection() {
  const { t } = useLocale();

  return (
    <FadeInSection>
      <section className="sajag-editorial-navy border-t border-white/10 py-12 text-white sm:py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t.finalCta.heading}
            </h2>
            <p className="text-sm text-slate-200 sm:text-base">
              {t.finalCta.body}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/check/message">{t.finalCta.primary}</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              <Link href="/learn">{t.finalCta.secondary}</Link>
            </Button>
          </div>
        </div>
      </section>
    </FadeInSection>
  );
}
