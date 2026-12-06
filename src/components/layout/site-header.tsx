import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { APP_NAME, APP_NAME_BN } from "@/lib/constants/app";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-semibold tracking-tight text-foreground"
        >
          <ShieldCheck className="h-6 w-6 text-accent" aria-hidden="true" />
          <span className="text-lg">
            {APP_NAME} <span className="font-normal text-muted-foreground">({APP_NAME_BN})</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <Link href="/api/v1/health" className="hover:text-foreground transition-colors">
            System Status
          </Link>
        </nav>
      </div>
    </header>
  );
}
