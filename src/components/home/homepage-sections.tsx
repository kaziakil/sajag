"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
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
  Smartphone,
} from "lucide-react";
import { CheckerWorkspace } from "@/components/checker/checker-workspace";
import { SecurityVisualNetwork } from "@/components/home/SecurityVisualNetwork";
import { SajagLogoMark } from "@/components/layout/sajag-logo";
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
  const { locale, t } = useLocale();

  const trustPills =
    locale === "bn"
      ? [
          "বাংলা, বাংলিশ ও ইংরেজি",
          "পিন/ওটিপি বাদ দিয়ে বিশ্লেষণ",
          "৪-ধাপের স্পষ্ট ফলাফল",
        ]
      : [
          "Bangla, Banglish & English",
          "PII-Scrubbed Analysis",
          "4-Tier Clear Verdicts",
        ];

  return (
    <section className="sajag-navy-hero sajag-grid-pattern relative overflow-hidden border-b border-white/10 text-white">
      {/* Controlled desktop-only ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 hidden h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 hidden h-80 w-80 rounded-full bg-teal-500/15 blur-3xl lg:block"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:py-20">
        <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-white/10 px-4 py-1.5 text-xs font-semibold text-cyan-200 backdrop-blur-xs">
            <SajagLogoMark className="h-4 w-4 text-cyan-300" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.18]">
            {t.hero.headline}
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg lg:mx-0">
            {t.hero.subheadline}
          </p>

          <div className="flex flex-col justify-center gap-3 pt-1 sm:flex-row lg:justify-start">
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="bg-[#0F766E] text-white shadow-lg shadow-teal-950/30 hover:bg-[#115E59]"
            >
              <Link href="/check/message">
                <MessageSquareText className="h-5 w-5" aria-hidden="true" />
                {t.hero.primaryCta}
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white/25 bg-white/10 text-white hover:border-cyan-300/50 hover:bg-white/15"
            >
              <Link href="/check/url">
                <Link2 className="h-5 w-5" aria-hidden="true" />
                {t.hero.secondaryCta}
              </Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-slate-300 lg:justify-start">
            {trustPills.map((pill) => (
              <span key={pill} className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-teal-400"
                  aria-hidden="true"
                />
                {pill}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <SecurityVisualNetwork locale={locale} />
        </div>
      </div>
    </section>
  );
}

export function QuickCheckSection() {
  const { locale, t } = useLocale();

  return (
    <section
      id="quick-check"
      aria-labelledby="quick-check-heading"
      className="space-y-6"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
            {locale === "bn" ? "তাৎক্ষণিক বিশ্লেষণ" : "Live Scam Verification"}
          </span>
          <h2
            id="quick-check-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {t.quickCheck.heading}
          </h2>
          <p className="text-sm text-text-secondary sm:text-base">
            {t.quickCheck.subheading}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href="/check/message">
              {t.quickCheck.msgCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/check/url">
              {t.quickCheck.urlCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Real live quick-check workbench */}
      <CheckerWorkspace />
    </section>
  );
}

export function HowItWorksSection() {
  const { locale, t } = useLocale();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="space-y-5"
    >
      <div className="space-y-1">
        <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
          {locale === "bn" ? "কাজের প্রক্রিয়া" : "Verification Flow"}
        </span>
        <h2
          id="how-it-works-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          {t.howItWorks.heading}
        </h2>
      </div>

      <div className="relative">
        {/* Desktop visual pipeline connector */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-10 right-10 top-9 hidden h-0.5 bg-linear-to-r from-primary/20 via-secondary/40 to-primary/20 lg:block"
        />
        <StaggerGrid className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.howItWorks.steps.map((step) => (
            <StaggerItem key={step.num}>
              <Card interactive className="h-full border-border/80 bg-surface">
                <CardContent className="space-y-3 pt-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-primary to-secondary text-sm font-bold text-white shadow-xs">
                    {step.num}
                  </span>
                  <h3 className="text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {step.desc}
                  </p>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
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
    borderClass: "border-l-4 border-l-[#DC2626]",
    Icon: ShieldAlert,
  },
  suspicious: {
    variant: "suspicious",
    borderClass: "border-l-4 border-l-[#D97706]",
    Icon: AlertTriangle,
  },
  no_red_flags_found: {
    variant: "clear",
    borderClass: "border-l-4 border-l-[#0F766E]",
    Icon: Info,
  },
  cant_tell: {
    variant: "unknown",
    borderClass: "border-l-4 border-l-[#64748B]",
    Icon: HelpCircle,
  },
};

export function VerdictExplanationSection() {
  const { locale, t } = useLocale();

  return (
    <section aria-labelledby="verdicts-heading" className="space-y-5">
      <div className="space-y-1">
        <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
          {locale === "bn" ? "ফলাফলের অর্থ" : "Verdict System"}
        </span>
        <h2
          id="verdicts-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          {t.verdictsExplain.heading}
        </h2>
      </div>

      <Alert variant="warning" role="note">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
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
            <Card key={item.key} interactive className={meta.borderClass}>
              <CardContent className="space-y-2.5 pt-5">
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
    </section>
  );
}

const SCAM_ICONS = [Smartphone, KeyRound, Briefcase, Gift, Link2, Landmark];

export function CommonScamsSection() {
  const { locale, t } = useLocale();

  return (
    <section aria-labelledby="common-scams-heading" className="space-y-5">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
            {locale === "bn" ? "বাংলাদেশ প্রেক্ষাপট" : "Threat Landscape"}
          </span>
          <h2
            id="common-scams-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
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

      <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.commonScams.items.map((scam, idx) => {
          const Icon = SCAM_ICONS[idx % SCAM_ICONS.length] ?? ShieldAlert;
          return (
            <StaggerItem key={scam.title}>
              <Card interactive className="h-full">
                <CardContent className="space-y-2.5 pt-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/8 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-foreground">
                    {scam.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {scam.desc}
                  </p>
                </CardContent>
              </Card>
            </StaggerItem>
          );
        })}
      </StaggerGrid>
    </section>
  );
}

export function ReportAndPrivacySections() {
  const { t } = useLocale();

  return (
    <section className="grid gap-6 md:grid-cols-2">
      <Card interactive className="border-border">
        <CardContent className="flex h-full flex-col justify-between gap-5 pt-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 font-bold text-primary">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                <Flag className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-lg">{t.reportCallout.heading}</h2>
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
            <Link href="/report">{t.reportCallout.cta}</Link>
          </Button>
        </CardContent>
      </Card>

      <Card interactive className="border-primary/15 bg-surface-muted/80">
        <CardContent className="flex h-full flex-col justify-between gap-5 pt-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 font-bold text-primary">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-lg">{t.privacyTrust.heading}</h2>
            </div>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-text-secondary">
              {t.privacyTrust.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
          <Button variant="outline" asChild className="self-start">
            <Link href="/privacy">{t.privacyTrust.cta}</Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}

export function FinalCTASection() {
  const { t } = useLocale();

  return (
    <FadeInSection>
      <section className="sajag-navy-hero sajag-grid-pattern relative overflow-hidden rounded-2xl border border-white/10 p-8 text-center text-white shadow-lg sm:p-10">
        <div className="relative mx-auto max-w-2xl space-y-4">
          <h2 className="text-2xl font-bold sm:text-3xl">
            {t.finalCta.heading}
          </h2>
          <p className="text-sm text-slate-200 sm:text-base">
            {t.finalCta.body}
          </p>
          <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
            <Button
              variant="secondary"
              size="lg"
              asChild
              className="bg-[#0F766E] text-white hover:bg-[#115E59]"
            >
              <Link href="/check/message">{t.finalCta.primary}</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-white/30 bg-white/10 text-white hover:bg-white/15"
            >
              <Link href="/learn">{t.finalCta.secondary}</Link>
            </Button>
          </div>
        </div>
      </section>
    </FadeInSection>
  );
}
