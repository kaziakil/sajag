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
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { CheckerWorkspace } from "@/components/checker/checker-workspace";
import {
  FadeInSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/primitives";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/localization/context";
import type { VerdictType } from "@/types/prototype";

export function HeroSection() {
  const { locale, t } = useLocale();

  const trustPoints =
    locale === "bn"
      ? [
          "বাংলা, বাংলিশ ও ইংরেজি মেসেজ এবং ওয়েব লিংক যাচাই",
          "বিশ্লেষণের আগেই ব্যক্তিগত পিন ও ওটিপি স্বয়ংক্রিয়ভাবে গোপন করা হয়",
          "কোনো অ্যাকাউন্ট বা লগইন ছাড়াই ৪-ধাপের স্পষ্ট ফলাফল",
        ]
      : [
          "Checks Bangla, Banglish & English messages and web links",
          "Personal PINs & OTPs are automatically redacted before analysis",
          "Clear 4-tier verdict with reasons—no account required",
        ];

  return (
    <section className="border-b border-border-muted bg-background">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:py-14">
        {/* Left editorial column */}
        <div className="space-y-5 lg:col-span-5 lg:pt-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-secondary">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-[2.5rem] lg:leading-[1.16]">
            {t.hero.headline}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-text-secondary">
            {t.hero.subheadline}
          </p>

          <ul className="space-y-2.5 border-t border-border-muted pt-4 text-sm text-text-secondary">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-primary">
            <Link
              href="/check/message"
              className="inline-flex items-center gap-1.5 underline decoration-border underline-offset-4 hover:text-secondary"
            >
              <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.primaryCta}
            </Link>
            <Link
              href="/check/url"
              className="inline-flex items-center gap-1.5 underline decoration-border underline-offset-4 hover:text-secondary"
            >
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.secondaryCta}
            </Link>
          </div>
        </div>

        {/* Right product workbench */}
        <div className="lg:col-span-7">
          <CheckerWorkspace />
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const { t } = useLocale();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b border-border-muted bg-surface-muted/70 py-12 sm:py-14"
    >
      <div className="mx-auto max-w-6xl space-y-7 px-4 sm:px-6">
        <h2
          id="how-it-works-heading"
          className="text-2xl font-bold tracking-tight text-primary sm:text-3xl"
        >
          {t.howItWorks.heading}
        </h2>

        <StaggerGrid className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.howItWorks.steps.map((step) => (
            <StaggerItem key={step.num}>
              <div className="space-y-2.5 border-t-2 border-primary/20 pt-4">
                <span className="inline-block font-mono text-xs font-semibold text-secondary">
                  0{step.num}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {step.desc}
                </p>
              </div>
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
    borderClass: "border-l-4 border-l-[#0D6E66]",
    Icon: Info,
  },
  cant_tell: {
    variant: "unknown",
    borderClass: "border-l-4 border-l-[#64748B]",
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
              <div
                key={item.key}
                className={`space-y-2 rounded-lg border border-border-muted bg-surface p-5 ${meta.borderClass}`}
              >
                <Badge variant={meta.variant}>
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </Badge>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const SCAM_ICONS = [Smartphone, KeyRound, Briefcase, Gift, Link2, Landmark];

export function CommonScamsSection() {
  const { t } = useLocale();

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

        <StaggerGrid className="grid gap-x-10 gap-y-0 md:grid-cols-2">
          {t.commonScams.items.map((scam, idx) => {
            const Icon = SCAM_ICONS[idx % SCAM_ICONS.length] ?? Smartphone;
            return (
              <StaggerItem key={scam.title}>
                <div className="flex items-start gap-3.5 border-b border-border-muted py-4">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-muted text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-foreground">
                      {scam.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {scam.desc}
                    </p>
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
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 font-bold text-primary">
              <Flag className="h-5 w-5 text-secondary" aria-hidden="true" />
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
        </div>

        <div className="flex flex-col justify-between gap-5 border-t border-border-muted pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 font-bold text-primary">
              <Lock className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 className="text-xl">{t.privacyTrust.heading}</h2>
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
        </div>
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
            <Button
              variant="secondary"
              size="lg"
              asChild
              className="bg-[#0D6E66] text-white hover:bg-[#0A5952]"
            >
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
