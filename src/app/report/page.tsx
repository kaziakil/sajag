"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Lock, PhoneCall } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocale } from "@/lib/localization/context";
import { submitMockReport } from "@/lib/mock-services/mock-reporting";
import { cn } from "@/lib/utils/cn";
import type { ScamCategory, ScamChannel } from "@/types/prototype";

const CATEGORIES: { id: ScamCategory; bn: string; en: string }[] = [
  { id: "mfs_impersonation", bn: "বিকাশ/নগদ/রকেট প্রতারণা", en: "MFS Impersonation" },
  { id: "otp_pin", bn: "OTP বা PIN চুরি", en: "OTP / PIN Theft" },
  { id: "fake_job", bn: "ভুয়া চাকরি / অনলাইন কাজ", en: "Fake Job / Task" },
  { id: "courier_parcel", bn: "কুরিয়ার / পার্সেল", en: "Courier / Parcel" },
  { id: "lottery_prize", bn: "লটারি / পুরস্কার", en: "Lottery / Prize" },
  { id: "phishing_link", bn: "ভুয়া ওয়েবসাইট / লিংক", en: "Phishing Link" },
  { id: "other", bn: "অন্যান্য", en: "Other" },
];

const CHANNELS: { id: ScamChannel; bn: string; en: string }[] = [
  { id: "sms", bn: "SMS", en: "SMS" },
  { id: "whatsapp", bn: "WhatsApp", en: "WhatsApp" },
  { id: "facebook", bn: "Facebook / Messenger", en: "Facebook / Messenger" },
  { id: "phone_call", bn: "ফোন কল", en: "Phone Call" },
  { id: "other", bn: "অন্যান্য", en: "Other" },
];

function ReportFormContent() {
  const { locale, t } = useLocale();
  const searchParams = useSearchParams();
  const [category, setCategory] = useState<ScamCategory>("mfs_impersonation");
  const [channel, setChannel] = useState<ScamChannel>("sms");
  const [content, setContent] = useState("");
  const [url, setUrl] = useState(() => searchParams.get("url") ?? "");
  const [incidentDate, setIncidentDate] = useState("");
  const [alreadyAffected, setAlreadyAffected] = useState(false);
  const [consentModeration, setConsentModeration] = useState(false);
  const [consentResearch, setConsentResearch] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (content.trim().length < 10) {
      setError(
        locale === "bn"
          ? "অনুগ্রহ করে অন্তত ১০ অক্ষরের সন্দেহজনক মেসেজ বা বিবরণ দিন।"
          : "Please enter at least 10 characters describing the suspicious message.",
      );
      return;
    }
    if (!consentModeration) {
      setError(
        locale === "bn"
          ? "রিপোর্ট জমা দিতে মডারেশন যাচাইয়ের সম্মতি প্রয়োজন।"
          : "Please confirm moderation review consent before submitting.",
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitMockReport({
        category,
        channel,
        content,
        url: url || undefined,
        incidentDate: incidentDate || undefined,
        alreadyAffected,
        consentModeration,
        consentResearch,
      });
      setSubmittedId(res.reportId);
    } catch {
      setError(
        locale === "bn"
          ? "সিমুলেটেড জমা দেওয়ার সময় ত্রুটি হয়েছে। আপনার তথ্য নিরাপদ আছে—আবার চেষ্টা করুন।"
          : "Simulated submission error. Your input is preserved—please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    return (
      <Card className="border-border">
        <CardContent className="space-y-5 pt-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-secondary" aria-hidden="true" />
            <div>
              <h1 className="text-xl font-bold text-foreground">
                {locale === "bn"
                  ? "আপনার রিপোর্ট জমা হয়েছে (সিমুলেটেড)"
                  : "Report Submitted (Simulated)"}
              </h1>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                ID: {submittedId}
              </p>
            </div>
          </div>

          <ul className="list-disc space-y-1.5 pl-5 text-sm text-text-secondary">
            <li>
              {locale === "bn"
                ? "এটি প্রোটোটাইপ সিমুলেশন—বাস্তব কোনো ডেটাবেসে সংরক্ষিত হয়নি।"
                : "This is a prototype simulation—no real report was persisted."}
            </li>
            <li>
              {locale === "bn"
                ? "প্রকৃত সিস্টেমে রিপোর্ট স্বয়ংক্রিয়ভাবে প্রকাশিত হয় না; যাচাইয়ের পর ব্যবহৃত হয়।"
                : "In production, reports are never auto-published; human review is required."}
            </li>
            <li>
              {locale === "bn"
                ? "রিপোর্ট করা মানে হারানো টাকা ফেরতের নিশ্চয়তা নয়।"
                : "Submitting a report does not guarantee financial recovery."}
            </li>
          </ul>

          {alreadyAffected && (
            <Alert variant="warning" role="note">
              <PhoneCall className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold">
                  {locale === "bn" ? "জরুরি করণীয়" : "Immediate Safety Steps"}
                </p>
                <p>
                  {locale === "bn"
                    ? "অবিলম্বে অফিসিয়াল হেল্পলাইন (১৬২৪৭ / ১৬১৬৭ / ৯৯৯)-এ কল করুন, পিন বদলান এবং কোনো 'রিকভারি ফি' দেবেন না।"
                    : "Call official helplines (16247 / 16167 / 999) immediately, change your PIN, and never pay 'recovery fees'."}
                </p>
              </div>
            </Alert>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild>
              <Link href="/">
                {locale === "bn" ? "আরেকটি মেসেজ চেক করুন" : "Check another message"}
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/learn">{t.nav.learn}</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border">
      <CardContent className="space-y-5 pt-6">
        <div>
          <h1 className="text-2xl font-bold text-primary">
            {locale === "bn" ? "প্রতারণার রিপোর্ট করুন" : "Report a Suspected Scam"}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {locale === "bn"
              ? "কোনো লগইন বা আপনার ব্যক্তিগত পরিচয় ছাড়াই বেনামে রিপোর্ট করুন।"
              : "Submit anonymously without an account or personal identity details."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Category */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-foreground">
              {locale === "bn" ? "১. প্রতারণার ধরন *" : "1. Scam Category *"}
            </legend>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  aria-pressed={category === c.id}
                  className={cn(
                    "min-h-11 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
                    category === c.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-text-secondary hover:bg-surface-muted",
                  )}
                >
                  {locale === "bn" ? c.bn : c.en}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Channel */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-foreground">
              {locale === "bn" ? "২. কোথায় পেয়েছেন? *" : "2. Where did you receive it? *"}
            </legend>
            <div className="flex flex-wrap gap-2">
              {CHANNELS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setChannel(ch.id)}
                  aria-pressed={channel === ch.id}
                  className={cn(
                    "min-h-11 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
                    channel === ch.id
                      ? "border-secondary bg-secondary text-secondary-foreground"
                      : "border-border bg-background text-text-secondary hover:bg-surface-muted",
                  )}
                >
                  {locale === "bn" ? ch.bn : ch.en}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Content */}
          <div>
            <label
              htmlFor="report-content"
              className="mb-1.5 block text-sm font-semibold text-foreground"
            >
              {locale === "bn"
                ? "৩. সন্দেহজনক মেসেজ বা ঘটনার বিবরণ *"
                : "3. Suspicious Message or Description *"}
            </label>
            <textarea
              id="report-content"
              rows={4}
              maxLength={2000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={
                locale === "bn"
                  ? "আপনার নিজের নাম, পিন বা OTP বাদ দিয়ে মেসেজটি দিন..."
                  : "Paste message or describe what happened (omit your PIN/OTP/NID)..."
              }
              className="w-full rounded-lg border border-border bg-surface p-3 text-base"
            />
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.checker.privacyNote}</span>
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="report-url"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                {locale === "bn"
                  ? "৪. সন্দেহজনক লিংক (ঐচ্ছিক)"
                  : "4. Suspicious URL (Optional)"}
              </label>
              <input
                id="report-url"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="report-date"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                {locale === "bn"
                  ? "৫. আনুমানিক তারিখ (ঐচ্ছিক)"
                  : "5. Incident Date (Optional)"}
              </label>
              <input
                id="report-date"
                type="date"
                value={incidentDate}
                onChange={(e) => setIncidentDate(e.target.value)}
                className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm"
              />
            </div>
          </div>

          {/* Already Affected Toggle */}
          <label className="flex min-h-11 cursor-pointer items-start gap-2.5 rounded-lg border border-border-muted bg-background p-3 text-sm">
            <input
              type="checkbox"
              checked={alreadyAffected}
              onChange={(e) => setAlreadyAffected(e.target.checked)}
              className="mt-1"
            />
            <span>
              {locale === "bn"
                ? "আমি ইতিমধ্যে টাকা পাঠিয়েছি বা PIN/OTP শেয়ার করে ফেলেছি"
                : "I already sent money or shared my PIN/OTP"}
            </span>
          </label>

          {alreadyAffected && (
            <Alert variant="warning" role="note">
              <PhoneCall className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {locale === "bn"
                  ? "এখনই অফিসিয়াল হেল্পলাইন (১৬২৪৭ / ১৬১৬৭ / ৯৯৯)-এ কল করুন এবং আপনার পিন পরিবর্তন করুন।"
                  : "Please call your official MFS helpline (16247 / 16167) or 999 immediately and change your PIN."}
              </span>
            </Alert>
          )}

          {/* Consents */}
          <div className="space-y-2 rounded-lg border border-border-muted bg-surface-muted p-3.5 text-sm">
            <label className="flex min-h-11 cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={consentModeration}
                onChange={(e) => setConsentModeration(e.target.checked)}
                className="mt-1"
              />
              <span>
                {locale === "bn"
                  ? "আমি বুঝতে পেরেছি যে রিপোর্টটি যাচাইয়ের পর গোপনীয়তা রক্ষা করে মডারেশনে ব্যবহৃত হবে (স্বয়ংক্রিয়ভাবে প্রকাশ হবে না)। *"
                  : "I understand this report will be reviewed by moderators under privacy rules and is not auto-published. *"}
              </span>
            </label>

            <label className="flex min-h-11 cursor-pointer items-start gap-2.5 text-xs text-text-secondary">
              <input
                type="checkbox"
                checked={consentResearch}
                onChange={(e) => setConsentResearch(e.target.checked)}
                className="mt-1"
              />
              <span>
                {locale === "bn"
                  ? "ঐচ্ছিক: ব্যক্তিগত তথ্য মুছে প্রতারণা শনাক্তকরণ গবেষণায় বেনামে ব্যবহারের অনুমতি দিচ্ছি।"
                  : "Optional: Allow PII-redacted text to improve scam detection research."}
              </span>
            </label>
          </div>

          {error && (
            <Alert variant="danger" role="alert">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </Alert>
          )}

          <Button type="submit" size="lg" disabled={submitting} className="w-full">
            {submitting
              ? locale === "bn"
                ? "জমা দেওয়া হচ্ছে..."
                : "Submitting..."
              : locale === "bn"
                ? "রিপোর্ট জমা দিন (সিমুলেটেড)"
                : "Submit Report (Simulated)"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function ReportPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <Suspense fallback={<div className="h-64 rounded-xl bg-surface-muted" />}>
        <ReportFormContent />
      </Suspense>
    </div>
  );
}
