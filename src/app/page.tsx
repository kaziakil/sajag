"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Eye, Lock, ShieldAlert } from "lucide-react";
import { CheckerWorkspace } from "@/components/checker/checker-workspace";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocale } from "@/lib/localization/context";
import { SYNTHETIC_AWARENESS_GUIDES } from "@/lib/mock-data/synthetic-samples";

export default function HomePage() {
  const { locale, t } = useLocale();

  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 py-8 sm:px-6 sm:py-10">
      {/* Hero + Unified Checker (PUB-001) */}
      <section className="space-y-6">
        <div className="space-y-2.5 text-center sm:text-left">
          <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-4xl">
            {t.hero.headline}
          </h1>
          <p className="text-base text-text-secondary sm:text-lg">
            {t.hero.subheadline}
          </p>
        </div>

        <CheckerWorkspace />
      </section>

      {/* How SAJAG Works (3 Steps) */}
      <section aria-labelledby="how-it-works-heading" className="space-y-4">
        <h2
          id="how-it-works-heading"
          className="text-xl font-semibold text-foreground"
        >
          {locale === "bn" ? "SAJAG কীভাবে কাজ করে" : "How SAJAG Works"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              step: "১",
              stepEn: "1",
              titleBn: "মেসেজ বা লিংক দিন",
              titleEn: "Paste message or link",
              descBn: "কোনো লগইন ছাড়াই সন্দেহজনক লেখা বা লিংক পেস্ট করুন।",
              descEn: "Paste any suspicious SMS, WhatsApp text, or URL anonymously.",
            },
            {
              step: "২",
              stepEn: "2",
              titleBn: "লক্ষণ ও কারণ দেখুন",
              titleEn: "See clear evidence",
              descBn: "প্রতারণার ধরন, ভুয়া ডোমেইন ও ঝুঁকির কারণ সহজ ভাষায় জানুন।",
              descEn: "Understand why something looks risky in plain language.",
            },
            {
              step: "৩",
              stepEn: "3",
              titleBn: "নিরাপদ সিদ্ধান্ত নিন",
              titleEn: "Decide safely",
              descBn: "টাকা বা কোড দেওয়ার আগে পরবর্তী করণীয় দেখে নিন।",
              descEn: "Follow practical next steps before sending money or codes.",
            },
          ].map((item) => (
            <Card key={item.stepEn}>
              <CardContent className="space-y-1.5 pt-5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {locale === "bn" ? item.step : item.stepEn}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {locale === "bn" ? item.titleBn : item.titleEn}
                </h3>
                <p className="text-sm text-text-secondary">
                  {locale === "bn" ? item.descBn : item.descEn}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Awareness Preview */}
      <section aria-labelledby="awareness-preview-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="awareness-preview-heading"
            className="text-xl font-semibold text-foreground"
          >
            {locale === "bn"
              ? "সাধারণ প্রতারণার কৌশল চিনুন"
              : "Recognise Common Scam Tactics"}
          </h2>
          <Link
            href="/learn"
            className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:underline"
          >
            <span>{locale === "bn" ? "সব গাইড" : "All guides"}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {SYNTHETIC_AWARENESS_GUIDES.slice(0, 2).map((guide) => (
            <Card key={guide.slug}>
              <CardContent className="space-y-2.5 pt-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{locale === "bn" ? "সচেতনতা গাইড" : "Scam Guide"}</span>
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {locale === "bn" ? guide.titleBn : guide.titleEn}
                </h3>
                <p className="text-sm text-text-secondary">
                  {locale === "bn" ? guide.summaryBn : guide.summaryEn}
                </p>
                <Link
                  href={`/learn/${guide.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  <span>{locale === "bn" ? "বিস্তারিত পড়ুন" : "Read guide"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Privacy & Report CTA */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Card className="bg-surface-muted">
          <CardContent className="space-y-2.5 pt-5">
            <div className="flex items-center gap-2 font-semibold text-primary">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === "bn" ? "গোপনীয়তা ও সীমাবদ্ধতা" : "Privacy & Honest Limits"}
              </span>
            </div>
            <p className="text-sm text-text-secondary">
              {locale === "bn"
                ? "আপনার যাচাই করা মেসেজ জনসমক্ষে প্রকাশ করা হয় না এবং SAJAG কখনোই '১০০% নিরাপদ' নিশ্চয়তা দেয় না।"
                : "Your checked messages are never published publicly, and SAJAG never claims '100% safe'."}
            </p>
            <Button variant="outline" size="sm" asChild>
              <Link href="/privacy">
                <Eye className="h-4 w-4" aria-hidden="true" />
                {t.nav.privacy}
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-2.5 pt-5">
            <div className="flex items-center gap-2 font-semibold text-primary">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === "bn"
                  ? "নতুন প্রতারণার মেসেজ পেয়েছেন?"
                  : "Received a new scam message?"}
              </span>
            </div>
            <p className="text-sm text-text-secondary">
              {locale === "bn"
                ? "আপনার পরিচয় গোপন রেখেই রিপোর্ট করুন—যাচাইয়ের পর অন্যদের সতর্ক করতে সাহায্য করবে।"
                : "Report it anonymously—reviewed indicators help protect others."}
            </p>
            <Button variant="secondary" size="sm" asChild>
              <Link href="/report">{t.nav.report}</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
