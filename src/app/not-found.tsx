"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/localization/context";

export default function NotFound() {
  const { locale } = useLocale();

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-primary">
        {locale === "bn" ? "পৃষ্ঠাটি পাওয়া যায়নি" : "Page not found"}
      </h1>
      <p className="mt-2 text-base text-text-secondary">
        {locale === "bn"
          ? "আপনি যে ঠিকানাটি খুঁজছেন তা পাওয়া যায়নি বা সরানো হয়েছে।"
          : "The page you are looking for could not be found or has moved."}
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Button asChild>
          <Link href="/">
            {locale === "bn" ? "হোমে ফিরে যান" : "Return home"}
          </Link>
        </Button>
      </div>
    </div>
  );
}
