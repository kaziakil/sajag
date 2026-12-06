"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MessageCheckerForm } from "@/features/message-check/message-checker-form";
import { useLocale } from "@/lib/localization/context";

export default function CheckMessagePage() {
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
            ? "সন্দেহজনক মেসেজ যাচাই করুন"
            : "Check a Suspicious Message"}
        </h1>
        <p className="text-base text-text-secondary">
          {locale === "bn"
            ? "সন্দেহজনক SMS, WhatsApp বা সোশ্যাল মিডিয়ার মেসেজ এখানে পেস্ট করুন। কোনো লগইন ছাড়াই বেনামে ব্যবহারযোগ্য।"
            : "Paste a suspicious SMS, WhatsApp message, or social media text to inspect warning signs anonymously."}
        </p>
      </header>

      <MessageCheckerForm />
    </div>
  );
}
