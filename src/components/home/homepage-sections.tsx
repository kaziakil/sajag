"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Flag,
  HelpCircle,
  Info,
  Link2,
  Lock,
  MessageSquareText,
  ShieldAlert,
} from "lucide-react";
import {
  FadeInSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/primitives";
import { SajagLogoMark } from "@/components/layout/sajag-logo";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocale } from "@/lib/localization/context";
import type { VerdictType } from "@/types/prototype";

export function HeroSection() {
  const { t } = useLocale();

  return (
    <section className="sajag-hero-surface relative overflow-hidden rounded-2xl border border-border-muted p-6 shadow-sm sm:p-10 lg:p-12">
      {/* Subtle ambient security glow (desktop only for mobile battery/perf) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 hidden h-64 w-64 rounded-full bg-secondary/10 blur-3xl sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 hidden h-64 w-64 rounded-full bg-primary/10 blur-3xl sm:block"
      />

      <div className="relative mx-auto max-w-3xl space-y-5 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-surface/90 px-4 py-1.5 text-xs font-semibold text-primary shadow-xs backdrop-blur-xs">
          <SajagLogoMark className="h-4 w-4 text-secondary" />
          <span>{t.hero.badge}</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.2]">
          {t.hero.headline}
        </h1>

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
          {t.hero.subheadline}
        </p>

        <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
          <Button size="lg" asChild className="shadow-sm">
            <Link href="/check/message">
              <MessageSquareText className="h-5 w-5" aria-hidden="true" />
              {t.hero.primaryCta}
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/check/url">
              <Link2 className="h-5 w-5" aria-hidden="true" />
              {t.hero.secondaryCta}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function QuickCheckSection() {
  const { t } = useLocale();

  return (
    <section aria-labelledby="quick-check-heading" className="space-y-4">
      <div className="space-y-1">
        <h2
          id="quick-check-heading"
          className="text-xl font-bold text-foreground sm:text-2xl"
        >
          {t.quickCheck.heading}
        </h2>
        <p className="text-sm text-text-secondary sm:text-base">
          {t.quickCheck.subheading}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card interactive className="border-border/80">
          <CardContent className="flex h-full flex-col justify-between gap-4 pt-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MessageSquareText className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge variant="clear">{t.quickCheck.statusTag}</Badge>
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {t.quickCheck.msgTitle}
              </h3>
              <p className="text-sm text-text-secondary">
                {t.quickCheck.msgDesc}
              </p>
            </div>
            <Button variant="default" asChild className="w-full sm:w-auto">
              <Link href="/check/message">
                {t.quickCheck.msgCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card interactive className="border-border/80">
          <CardContent className="flex h-full flex-col justify-between gap-4 pt-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <Link2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge variant="clear">{t.quickCheck.statusTag}</Badge>
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {t.quickCheck.urlTitle}
              </h3>
              <p className="text-sm text-text-secondary">
                {t.quickCheck.urlDesc}
              </p>
            </div>
            <Button variant="outline" asChild className="w-full sm:w-auto">
              <Link href="/check/url">
                {t.quickCheck.urlCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </CardContent>
        </Card>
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
      className="space-y-4"
    >
      <h2
        id="how-it-works-heading"
        className="text-xl font-bold text-foreground sm:text-2xl"
      >
        {t.howItWorks.heading}
      </h2>
      <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.howItWorks.steps.map((step) => (
          <StaggerItem key={step.num}>
            <Card interactive className="h-full">
              <CardContent className="space-y-2.5 pt-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-primary to-secondary text-sm font-bold text-white shadow-xs">
                  {step.num}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm text-text-secondary">{step.desc}</p>
              </CardContent>
            </Card>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}

const VERDICT_META: Record<
  VerdictType,
  {
    variant: "scam" | "suspicious" | "clear" | "unknown";
    Icon: typeof ShieldAlert;
  }
> = {
  likely_scam: { variant: "scam", Icon: ShieldAlert },
  suspicious: { variant: "suspicious", Icon: AlertTriangle },
  no_red_flags_found: { variant: "clear", Icon: Info },
  cant_tell: { variant: "unknown", Icon: HelpCircle },
};

export function VerdictExplanationSection() {
  const { t } = useLocale();

  return (
    <section aria-labelledby="verdicts-heading" className="space-y-4">
      <h2
        id="verdicts-heading"
        className="text-xl font-bold text-foreground sm:text-2xl"
      >
        {t.verdictsExplain.heading}
      </h2>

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
            <Card key={item.key}>
              <CardContent className="space-y-2 pt-5">
                <Badge variant={meta.variant}>
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </Badge>
                <p className="text-sm text-text-secondary">{item.desc}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export function CommonScamsSection() {
  const { t } = useLocale();

  return (
    <section aria-labelledby="common-scams-heading" className="space-y-4">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h2
            id="common-scams-heading"
            className="text-xl font-bold text-foreground sm:text-2xl"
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

      <StaggerGrid className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {t.commonScams.items.map((scam) => (
          <StaggerItem key={scam.title}>
            <Card interactive className="h-full">
              <CardContent className="space-y-1.5 pt-5">
                <h3 className="text-base font-semibold text-foreground">
                  {scam.title}
                </h3>
                <p className="text-sm text-text-secondary">{scam.desc}</p>
              </CardContent>
            </Card>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}

export function ReportAndPrivacySections() {
  const { t } = useLocale();

  return (
    <section className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardContent className="flex h-full flex-col justify-between gap-4 pt-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-bold text-primary">
              <Flag className="h-5 w-5" aria-hidden="true" />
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

      <Card className="bg-surface-muted">
        <CardContent className="flex h-full flex-col justify-between gap-4 pt-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-bold text-primary">
              <Lock className="h-5 w-5" aria-hidden="true" />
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
      <section className="rounded-2xl border border-primary/20 bg-linear-to-br from-[#0F2942] via-[#133654] to-[#0F766E] p-6 text-center text-primary-foreground shadow-sm sm:p-8">
        <div className="mx-auto max-w-2xl space-y-3">
          <h2 className="text-xl font-bold sm:text-2xl">
            {t.finalCta.heading}
          </h2>
          <p className="text-sm text-primary-foreground/90 sm:text-base">
            {t.finalCta.body}
          </p>
          <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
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
