import type { ReactNode } from "react";
import Link from "next/link";
import { Shield } from "lucide-react";
import { hasAdminPermission } from "@/server/admin/permissions";
import type { SajagRole } from "@/server/security/auth-boundary";

interface AdminShellProps {
  title: string;
  roleLabel?: string;
  role?: SajagRole;
  children: ReactNode;
}

export function AdminShell({
  title,
  roleLabel = "Staff",
  role = "moderator",
  children,
}: AdminShellProps) {
  const navItems = [
    { href: "/admin", label: "Dashboard Overview", show: true },
    {
      href: "/admin/reports",
      label: "Report Moderation",
      show: hasAdminPermission(role, "reports:read"),
    },
    {
      href: "/admin/intelligence",
      label: "Intelligence & Publications",
      show: hasAdminPermission(role, "intelligence:read"),
    },
    {
      href: "/admin/corrections",
      label: "Corrections & Appeals",
      show: hasAdminPermission(role, "corrections:review"),
    },
    {
      href: "/admin/audit-logs",
      label: "Audit Logs",
      show: hasAdminPermission(role, "audit:read"),
    },
    {
      href: "/admin/system-health",
      label: "System Health",
      show: hasAdminPermission(role, "health:read"),
    },
  ];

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
          <nav
            aria-label="Admin Navigation"
            className="flex flex-col gap-1 text-sm"
          >
            {navItems
              .filter((item) => item.show)
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-10 items-center rounded-md px-3 font-medium text-foreground hover:bg-surface-muted"
                >
                  {item.label}
                </Link>
              ))}
            <Link
              href="/"
              className="mt-2 inline-flex min-h-10 items-center rounded-md border-t border-border-muted px-3 pt-2 text-text-secondary hover:bg-surface-muted"
            >
              Return to Public Site
            </Link>
          </nav>
        </aside>

        <section className="space-y-4 lg:col-span-9">
          <h1 className="text-xl font-bold text-primary sm:text-2xl">
            {title}
          </h1>
          {children}
        </section>
      </div>
    </div>
  );
}
