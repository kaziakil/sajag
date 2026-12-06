"use client";

import Link from "next/link";
import { useLocale } from "@/lib/localization/context";

export function SiteFooter() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-border-muted bg-surface py-8 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-foreground">{t.brandName}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t.footer.disclaimer}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-4 text-xs font-medium">
            <Link href="/about" className="hover:text-foreground">
              {t.nav.about}
            </Link>
            <Link href="/privacy" className="hover:text-foreground">
              {t.nav.privacy}
            </Link>
            <Link href="/learn" className="hover:text-foreground">
              {t.nav.learn}
            </Link>
            <Link href="/report" className="hover:text-foreground">
              {t.nav.report}
            </Link>
            <Link href="/admin" className="hover:text-foreground">
              {t.nav.admin}
            </Link>
          </nav>
        </div>
        <p className="border-t border-border-muted pt-3 text-xs font-medium text-text-secondary">
          {t.footer.emergency}
        </p>
      </div>
    </footer>
  );
}
