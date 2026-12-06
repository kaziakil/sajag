"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertTriangle, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocale } from "@/lib/localization/context";
import { SYNTHETIC_AWARENESS_GUIDES } from "@/lib/mock-data/synthetic-samples";

export default function LearnArticlePage() {
  const { locale } = useLocale();
  const params = useParams<{ slug: string }>();
  const guide =
    SYNTHETIC_AWARENESS_GUIDES.find((g) => g.slug === params.slug) ??
    SYNTHETIC_AWARENESS_GUIDES[0];

  if (!guide) {
    return null;
  }

  const how = locale === "bn" ? guide.howItWorksBn : guide.howItWorksEn;
  const flags = locale === "bn" ? guide.redFlagsBn : guide.redFlagsEn;
  const actions = locale === "bn" ? guide.actionsBn : guide.actionsEn;

  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <Link
        href="/learn"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{locale === "bn" ? "সব গাইডে ফিরুন" : "Back to Scam Guides"}</span>
      </Link>

      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-primary sm:text-3xl">
          {locale === "bn" ? guide.titleBn : guide.titleEn}
        </h1>
        <p className="text-base text-text-secondary">
          {locale === "bn" ? guide.summaryBn : guide.summaryEn}
        </p>
      </header>

      <Alert variant="warning" role="note">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p className="font-medium">
          {locale === "bn" ? guide.exampleBn : guide.exampleEn}
        </p>
      </Alert>

      <Card>
        <CardContent className="space-y-5 pt-6">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">
              {locale === "bn" ? "কীভাবে প্রতারণা কাজ করে" : "How this scam works"}
            </h2>
            <ol className="list-decimal space-y-1.5 pl-5 text-sm text-text-secondary">
              {how.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="space-y-2 border-t border-border-muted pt-4">
            <h2 className="text-lg font-semibold text-foreground">
              {locale === "bn" ? "সতর্কতামূলক লক্ষণ (Red Flags)" : "Warning Signs"}
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-text-secondary">
              {flags.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-2 border-t border-border-muted pt-4">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-secondary">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <span>{locale === "bn" ? "আপনার করণীয়" : "What to do"}</span>
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-foreground">
              {actions.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">
            {locale === "bn"
              ? "এমন কোনো মেসেজ পেলে এখনই যাচাই করুন"
              : "Check a suspicious message now"}
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/report">
            {locale === "bn" ? "প্রতারণা রিপোর্ট করুন" : "Report a scam"}
          </Link>
        </Button>
      </div>
    </article>
  );
}
