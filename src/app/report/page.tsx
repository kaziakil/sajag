"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Lock, PhoneCall } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ApiClientError, apiRequest } from "@/lib/api/client";
import { useLocale } from "@/lib/localization/context";
import { hasLikelySensitiveSecret } from "@/lib/security/pii-redactor";
import { cn } from "@/lib/utils/cn";
import {
  CLAIMED_ORGANISATIONS,
  REPORT_CATEGORIES,
  REPORT_CHANNELS,
  type ClaimedOrganisationId,
  type ReportCategoryId,
  type ReportChannelId,
} from "@/server/reporting/taxonomy";

interface ReportSubmitResponse {
  reportId: string;
  status: string;
  redactedCount: number;
  createdAt: string;
}

function ReportFormContent() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const searchParams = useSearchParams();
  const analysisRefId = searchParams.get("ref") ?? undefined;

  const [category, setCategory] =
    useState<ReportCategoryId>("mfs_impersonation");
  const [channel, setChannel] = useState<ReportChannelId>("sms");
  const [claimedOrganisation, setClaimedOrganisation] =
    useState<ClaimedOrganisationId>("none");
  const [description, setDescription] = useState("");
  const [suspiciousUrl, setSuspiciousUrl] = useState(
    () => searchParams.get("url") ?? "",
  );
  const [incidentDate, setIncidentDate] = useState("");
  const [requestedMoneyOrSecret, setRequestedMoneyOrSecret] = useState(false);
  const [alreadyAffected, setAlreadyAffected] = useState(false);
  const [consentModeration, setConsentModeration] = useState(false);
  const [consentResearch, setConsentResearch] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<ReportSubmitResponse | null>(null);

  const hasPiiWarning = hasLikelySensitiveSecret(description);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (description.trim().length < 10) {
      setError(
        isBn
          ? "অনুগ্রহ করে অন্তত ১০ অক্ষরের সন্দেহজনক ঘটনার বিবরণ দিন।"
          : "Please enter at least 10 characters describing what happened.",
      );
      return;
    }
    if (!consentModeration) {
      setError(
        isBn
          ? "রিপোর্ট জমা দিতে মডারেশন যাচাইয়ের সম্মতি প্রয়োজন।"
          : "Please confirm moderation review consent before submitting.",
      );
      return;
    }

    setSubmitting(true);
    try {
      const data = await apiRequest<ReportSubmitResponse>("/api/v1/reports", {
        method: "POST",
        body: {
          category,
          channel,
          claimedOrganisation,
          description: description.trim(),
          suspiciousUrl: suspiciousUrl.trim() || undefined,
          incidentDate: incidentDate || undefined,
          requestedMoneyOrSecret,
          alreadyAffected,
          analysisRefId,
          consentModeration: true,
          consentResearch,
        },
      });
      setSubmitted(data);
    } catch (err) {
      if (err instanceof ApiClientError && err.status === 503) {
        setError(
          isBn
            ? "রিপোর্ট সংরক্ষণের ডেটাবেস এই পরিবেশে এখনো যুক্ত হয়নি। আপনার লেখা তথ্য মুছে যায়নি।"
            : "Report storage is not yet provisioned in this preview environment. Your form input has been preserved.",
        );
      } else if (err instanceof ApiClientError) {
        setError(err.message);
      } else {
        setError(
          isBn
            ? "রিপোর্ট পাঠানো যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।"
            : "Could not submit report. Your input has been preserved—please try again.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl space-y-6 px-4 py-10 sm:px-6">
        <Card className="border-emerald-300 bg-emerald-50/40">
          <CardContent className="space-y-4 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <div className="space-y-2">
                <h1 className="text-xl font-bold text-foreground">
                  {isBn
                    ? "ডিজিটাল পরিসর নিরাপদ রাখতে সাহায্য করার জন্য ধন্যবাদ।"
                    : "Thank you for helping make digital spaces safer."}
                </h1>
                <p className="text-sm text-foreground">
                  {isBn
                    ? "সজাগ আপনার রিপোর্টটি গ্রহণ করেছে। থ্রেট-ইন্টেলিজেন্সে যুক্ত হওয়ার আগে অনুমোদিত মডারেটররা এটি পর্যালোচনা করবেন।"
                    : "Your report has been received by SAJAG. It may be reviewed before any information is considered for the threat-intelligence system."}
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  {isBn ? "রেফারেন্স আইডি: " : "Report Reference: "}
                  {submitted.reportId} · {submitted.status}
                </p>
              </div>
            </div>

            <Alert variant="info" role="note">
              <p className="text-xs">
                {isBn
                  ? "রিপোর্ট জমা দেওয়া মানেই অভিযোগটি তাৎক্ষণিকভাবে যাচাইকৃত বা প্রমাণিত নয়।"
                  : "Submitting a report does not mean that the reported activity has already been verified."}
              </p>
            </Alert>

            <div className="flex flex-wrap gap-3 pt-2 text-sm font-semibold">
              <Link href="/check/message" className="underline">
                {isBn ? "আরেকটি মেসেজ যাচাই করুন" : "Check a Message"}
              </Link>
              <Link href="/learn" className="underline">
                {isBn ? "সচেতনতা গাইড পড়ুন" : "Visit Awareness Centre"}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-8 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-primary sm:text-3xl">
          {isBn ? "সন্দেহজনক প্রতারণা রিপোর্ট করুন" : "Report a Suspicious Scam"}
        </h1>
        <p className="text-sm text-text-secondary">
          {isBn
            ? "কোনো অ্যাকাউন্ট না খুলেই সন্দেহজনক মেসেজ, লিংক বা ঘটনার তথ্য জানান। ব্যক্তিগত পিন, ওটিপি বা এনআইডি দেবেন না।"
            : "Share details of suspicious messages, links, or calls anonymously. Never include your personal PIN, OTP, password, or NID."}
        </p>
      </header>

      <Card className="border-t-4 border-t-secondary border-border shadow-md">
        <CardContent className="p-5 sm:p-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {analysisRefId && (
              <Alert variant="info" role="note">
                <p className="text-xs font-mono">
                  {isBn
                    ? "সংযুক্ত বিশ্লেষণ রেফারেন্স: "
                    : "Linked Analysis Reference: "}
                  {analysisRefId}
                </p>
              </Alert>
            )}

            <div className="space-y-2">
              <label
                htmlFor="report-category"
                className="block text-sm font-semibold text-foreground"
              >
                {isBn ? "১. প্রতারণার ধরন *" : "1. Report Category *"}
              </label>
              <select
                id="report-category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as ReportCategoryId)
                }
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm"
              >
                {REPORT_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {isBn ? cat.bn : cat.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <span className="block text-sm font-semibold text-foreground">
                {isBn ? "২. যোগাযোগের মাধ্যম *" : "2. Communication Channel *"}
              </span>
              <div className="flex flex-wrap gap-2">
                {REPORT_CHANNELS.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    aria-pressed={channel === ch.id}
                    onClick={() => setChannel(ch.id)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                      channel === ch.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:bg-muted",
                    )}
                  >
                    {isBn ? ch.bn : ch.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="report-org"
                className="block text-sm font-semibold text-foreground"
              >
                {isBn
                  ? "৩. কোন প্রতিষ্ঠানের নাম ব্যবহার করা হয়েছিল? (ঐচ্ছিক)"
                  : "3. Claimed Organisation (Optional)"}
              </label>
              <select
                id="report-org"
                value={claimedOrganisation}
                onChange={(e) =>
                  setClaimedOrganisation(
                    e.target.value as ClaimedOrganisationId,
                  )
                }
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm"
              >
                {CLAIMED_ORGANISATIONS.map((org) => (
                  <option key={org.id} value={org.id}>
                    {isBn ? org.bn : org.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="report-description"
                className="block text-sm font-semibold text-foreground"
              >
                {isBn
                  ? "৪. কী ঘটেছে বা কী অনুরোধ করা হয়েছে? *"
                  : "4. Describe what happened *"}
              </label>
              <textarea
                id="report-description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={
                  isBn
                    ? "যেমন: অজানা নম্বর থেকে বিকাশ অ্যাকাউন্ট বন্ধের ভয় দেখিয়ে কোড চেয়েছে..."
                    : "e.g., Received an SMS claiming my MFS account will close and asking for a code..."
                }
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
              {hasPiiWarning && (
                <Alert variant="warning" role="alert">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs">
                    {isBn
                      ? "সতর্কতা: আপনার বিবরণে পিন, ওটিপি বা এনআইডি থাকতে পারে—জমা দিলে স্বয়ংক্রিয়ভাবে তা মুছে ফেলা হবে।"
                      : "Notice: Your description may contain a PIN, OTP, or NID—sensitive tokens will be redacted automatically."}
                  </span>
                </Alert>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="report-url"
                  className="block text-xs font-semibold text-foreground"
                >
                  {isBn ? "সন্দেহজনক লিংক (ঐচ্ছিক)" : "Suspicious URL (Optional)"}
                </label>
                <input
                  id="report-url"
                  type="url"
                  value={suspiciousUrl}
                  onChange={(e) => setSuspiciousUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="report-date"
                  className="block text-xs font-semibold text-foreground"
                >
                  {isBn
                    ? "ঘটনার আনুমানিক তারিখ (ঐচ্ছিক)"
                    : "Incident Date (Optional)"}
                </label>
                <input
                  id="report-date"
                  type="date"
                  value={incidentDate}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="space-y-2.5 rounded-lg border border-border bg-muted/30 p-4 text-xs">
              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={requestedMoneyOrSecret}
                  onChange={(e) => setRequestedMoneyOrSecret(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  {isBn
                    ? "টাকা, পিন, ওটিপি বা পাসওয়ার্ড চাওয়া হয়েছিল"
                    : "Money, PIN, OTP, or password was requested"}
                </span>
              </label>

              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={alreadyAffected}
                  onChange={(e) => setAlreadyAffected(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  {isBn
                    ? "আমি ইতিমধ্যে টাকা বা কোড দিয়ে ফেলেছি (ঐচ্ছিক)"
                    : "I have already sent money or shared a code (optional)"}
                </span>
              </label>

              {alreadyAffected && (
                <Alert variant="warning" role="note">
                  <PhoneCall
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {isBn
                      ? "অবিলম্বে আপনার ব্যাংক বা এমএফএস হেল্পলাইনে (যেমন ১৬২৪৭ / ১৬১৬৭) যোগাযোগ করে পিন পরিবর্তন করুন।"
                      : "Immediately contact your bank or MFS helpline and change your PIN/password."}
                  </span>
                </Alert>
              )}
            </div>

            <div className="space-y-2.5 rounded-lg border border-border p-4 text-xs">
              <p className="flex items-center gap-1.5 font-semibold text-foreground">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                {isBn ? "গোপনীয়তা ও সম্মতি" : "Privacy Review & Consent"}
              </p>

              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={consentModeration}
                  onChange={(e) => setConsentModeration(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  {isBn
                    ? "আমি সম্মত যে অনুমোদিত মডারেটররা যাচাইয়ের জন্য এই সংশোধিত (redacted) রিপোর্টটি পর্যালোচনা করতে পারবেন। *"
                    : "I consent to authorised SAJAG moderators reviewing this redacted report. *"}
                </span>
              </label>

              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={consentResearch}
                  onChange={(e) => setConsentResearch(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  {isBn
                    ? "প্রতারণা শনাক্তকরণ উন্নয়নে বেনামী (anonymised) গবেষণায় ব্যবহারের অনুমতি দিচ্ছি (ঐচ্ছিক)।"
                    : "Allow anonymised use to improve scam detection research (optional)."}
                </span>
              </label>
            </div>

            {error && (
              <Alert variant="danger" role="alert">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm">{error}</span>
              </Alert>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="w-full"
            >
              {submitting
                ? isBn
                  ? "জমা দেওয়া হচ্ছে..."
                  : "Submitting..."
                : isBn
                  ? "রিপোর্ট জমা দিন"
                  : "Submit Report"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense
      fallback={<div className="p-8 text-center text-sm">Loading...</div>}
    >
      <ReportFormContent />
    </Suspense>
  );
}
