import { CheckCircle2, Globe2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APP_NAME, APP_NAME_BN, APP_TAGLINE } from "@/lib/constants/app";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-xl border border-border bg-surface p-6 shadow-xs sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          Engineering Foundation Shell
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {APP_NAME} ({APP_NAME_BN})
        </h1>

        <p className="mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
          {APP_TAGLINE}
        </p>

        <p className="mt-2 max-w-2xl text-base text-foreground/90" lang="bn">
          টাকা পাঠানোর আগে বা কোনো কোড শেয়ার করার আগে সন্দেহজনক বার্তা ও লিংক যাচাই করুন।
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="button" disabled aria-disabled="true">
            Scam Checker (Coming in Core Implementation)
          </Button>
          <Button variant="outline" asChild>
            <a href="/api/v1/health">Verify API Health</a>
          </Button>
        </div>

        <div className="mt-10 grid gap-4 border-t border-border pt-8 sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-surface-muted/50 p-4">
            <Globe2 className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 className="mt-2 text-sm font-semibold text-foreground">
              Bangla, Banglish & English
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Typography configured with Inter, Noto Sans Bengali, and Geist Mono.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface-muted/50 p-4">
            <ShieldAlert className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 className="mt-2 text-sm font-semibold text-foreground">
              Privacy & Verdict Guardrails
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Four-verdict model foundation; never requests OTPs, PINs, or passwords.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface-muted/50 p-4">
            <CheckCircle2 className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 className="mt-2 text-sm font-semibold text-foreground">
              Vercel-Ready Architecture
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Next.js App Router, strict TypeScript, Zod validation, and Drizzle/Neon setup.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
