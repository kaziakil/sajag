"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLocale } from "@/lib/localization/context";
import { SYNTHETIC_AWARENESS_GUIDES } from "@/lib/mock-data/synthetic-samples";
import { cn } from "@/lib/utils/cn";
import type { ScamCategory } from "@/types/prototype";

export default function LearnPage() {
  const { locale } = useLocale();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ScamCategory | "all">("all");

  const filtered = SYNTHETIC_AWARENESS_GUIDES.filter((g) => {
    const matchesCat =
      selectedCategory === "all" || g.category === selectedCategory;
    const text = `${g.titleBn} ${g.titleEn} ${g.summaryBn} ${g.summaryEn}`.toLowerCase();
    const matchesQuery = !query.trim() || text.includes(query.trim().toLowerCase());
    return matchesCat && matchesQuery;
  });

  const filters: { id: ScamCategory | "all"; bn: string; en: string }[] = [
    { id: "all", bn: "সব", en: "All" },
    { id: "mfs_impersonation", bn: "বিকাশ/নগদ", en: "MFS" },
    { id: "otp_pin", bn: "OTP / PIN", en: "OTP / PIN" },
    { id: "courier_parcel", bn: "কুরিয়ার", en: "Courier" },
    { id: "fake_job", bn: "ভুয়া চাকরি", en: "Fake Jobs" },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-primary sm:text-3xl">
          {locale === "bn" ? "সচেতনতা কেন্দ্র (Scam Guides)" : "Scam Awareness Centre"}
        </h1>
        <p className="text-base text-text-secondary">
          {locale === "bn"
            ? "বাংলাদেশে প্রচলিত প্রতারণার কৌশল এবং বাঁচার সহজ উপায় জানুন।"
            : "Learn common scam tactics in Bangladesh and practical ways to stay safe."}
        </p>
      </div>

      {/* Search & Category Chips */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelectedCategory(f.id)}
              aria-pressed={selectedCategory === f.id}
              className={cn(
                "min-h-11 rounded-full border px-3.5 text-sm font-medium transition-colors",
                selectedCategory === f.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-text-secondary hover:bg-surface-muted",
              )}
            >
              {locale === "bn" ? f.bn : f.en}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="learn-search" className="sr-only">
            {locale === "bn" ? "গাইড খুঁজুন" : "Search guides"}
          </label>
          <input
            id="learn-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={locale === "bn" ? "গাইড খুঁজুন..." : "Search guides..."}
            className="h-11 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="space-y-3 pt-6 text-center">
            <p className="text-sm text-text-secondary">
              {locale === "bn"
                ? "এই অনুসন্ধানে কোনো গাইড পাওয়া যায়নি।"
                : "No guides matched your search."}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="text-sm font-semibold text-primary underline"
            >
              {locale === "bn" ? "সব গাইড দেখুন" : "View all guides"}
            </button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {filtered.map((guide) => (
            <Card key={guide.slug} className="flex flex-col justify-between">
              <CardContent className="space-y-3 pt-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{locale === "bn" ? "সতর্কতা গাইড" : "Safety Guide"}</span>
                </div>
                <h2 className="text-lg font-semibold text-foreground">
                  {locale === "bn" ? guide.titleBn : guide.titleEn}
                </h2>
                <p className="text-sm text-text-secondary">
                  {locale === "bn" ? guide.summaryBn : guide.summaryEn}
                </p>
                <Link
                  href={`/learn/${guide.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>{locale === "bn" ? "বিস্তারিত পড়ুন" : "Read full guide"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
