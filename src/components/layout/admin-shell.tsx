import type { ReactNode } from "react";
import Link from "next/link";
import { Shield } from "lucide-react";

interface AdminShellProps {
  title: string;
  roleLabel?: string;
  children: ReactNode;
}

/**
 * Reusable administrative layout shell placeholder.
 * Production RBAC + Better Auth MFA middleware will guard /admin routes in Stage 5.
 */
export function AdminShell({
  title,
  roleLabel = "Moderator (Placeholder)",
  children,
}: AdminShellProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="rounded-xl border border-border-muted bg-surface p-4 lg:col-span-3">
          <div className="mb-4 flex items-center gap-2 border-b border-border-muted pb-3">
            <Shield className="h-5 w-5 text-primary" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-primary">SAJAG Staff</p>
              <p className="text-xs text-muted-foreground">{roleLabel}</p>
            </div>
          </div>
          <nav aria-label="Admin Navigation" className="flex flex-col gap-1 text-sm">
            <Link
              href="/admin"
              className="inline-flex min-h-10 items-center rounded-md bg-surface-muted px-3 font-semibold text-primary"
            >
              Moderation Queue
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-10 items-center rounded-md px-3 text-text-secondary hover:bg-surface-muted"
            >
              Return to Public Site
            </Link>
          </nav>
        </aside>

        <section className="space-y-4 lg:col-span-9">
          <h1 className="text-xl font-bold text-primary sm:text-2xl">{title}</h1>
          {children}
        </section>
      </div>
    </div>
  );
}
