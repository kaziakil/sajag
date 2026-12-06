"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { UrlCheckerForm } from "@/features/url-check/url-checker-form";
import { useLocale } from "@/lib/localization/context";

export default function CheckUrlPage() {
  const { locale } = useLocale();

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{locale === "bn" ? "হোমে ফিরে যান" : "Back to Homepage"}</span>
      </Link>

      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-primary sm:text-3xl">
          {locale === "bn"
            ? "সন্দেহজনক লিংক যাচাই করুন"
            : "Check a Suspicious Link"}
        </h1>
        <p className="text-base text-text-secondary">
          {locale === "bn"
            ? "SMS, WhatsApp, ইমেইল বা সোশ্যাল মিডিয়ায় পাওয়া লিংক ক্লিক করার আগে যাচাই করতে এখানে পেস্ট করুন।"
            : "Paste a link you received through SMS, WhatsApp, email, or social media to check for potential warning signs."}
        </p>
      </header>

      <UrlCheckerForm />
    </div>
  );
}
