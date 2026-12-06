"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SajagLogoMark } from "@/components/layout/sajag-logo";
import { useLocale } from "@/lib/localization/context";
import { cn } from "@/lib/utils/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLocale();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.check, match: (p: string) => p === "/" },
    { href: "/report", label: t.nav.report, match: (p: string) => p.startsWith("/report") },
    { href: "/learn", label: t.nav.learn, match: (p: string) => p.startsWith("/learn") },
    { href: "/about", label: t.nav.about, match: (p: string) => p.startsWith("/about") },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        {t.skipToMain}
      </a>

      <div className="border-b border-border-muted bg-primary px-4 py-1.5 text-center text-xs font-medium text-primary-foreground">
        {t.protoBanner}
      </div>

      <header className="sticky top-0 z-40 border-b border-border-muted bg-surface/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-bold tracking-tight text-primary"
          >
            <SajagLogoMark className="h-7 w-7 text-primary" />
            <span className="text-base sm:text-lg">{t.brandName}</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-11 items-center rounded-md px-3.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-surface-muted font-semibold text-primary"
                      : "text-text-secondary hover:bg-surface-muted hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={locale === "bn" ? "ভাষা নির্বাচন" : "Language selector"}
              className="inline-flex h-11 items-center rounded-lg border border-border bg-surface-muted p-1"
            >
              <button
                type="button"
                onClick={() => setLocale("bn")}
                aria-pressed={locale === "bn"}
                className={cn(
                  "inline-flex h-9 items-center rounded-md px-2.5 text-xs font-semibold transition-colors",
                  locale === "bn"
                    ? "bg-surface text-primary shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={cn(
                  "inline-flex h-9 items-center rounded-md px-2.5 text-xs font-semibold transition-colors",
                  locale === "en"
                    ? "bg-surface text-primary shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-label={locale === "bn" ? "মেনু খুলুন" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-surface-muted md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={locale === "bn" ? "মোবাইল নেভিগেশন" : "Mobile navigation"}
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="flex h-full w-72 flex-col bg-surface p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b border-border-muted pb-3">
              <span className="font-bold text-primary">{t.brandName}</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={locale === "bn" ? "মেনু বন্ধ করুন" : "Close navigation menu"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-muted"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile Primary" className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={cn(
                    "inline-flex h-11 items-center rounded-lg px-3 text-base font-medium",
                    item.match(pathname)
                      ? "bg-surface-muted font-semibold text-primary"
                      : "text-text-secondary hover:bg-surface-muted",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/privacy"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-11 items-center rounded-lg px-3 text-base font-medium text-text-secondary hover:bg-surface-muted"
              >
                {t.nav.privacy}
              </Link>
              <Link
                href="/admin"
                onClick={() => setDrawerOpen(false)}
                className="mt-2 inline-flex h-11 items-center rounded-lg border border-border px-3 text-sm font-medium text-muted-foreground hover:bg-surface-muted"
              >
                {t.nav.admin}
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
