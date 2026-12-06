import type { ReactNode } from "react";
import Link from "next/link";
import { User } from "lucide-react";

interface DashboardShellProps {
  title: string;
  displayName: string;
  children: ReactNode;
}

export function DashboardShell({
  title,
  displayName,
  children,
}: DashboardShellProps) {
  const links = [
    { href: "/dashboard", label: "Overview" },
    { href: "/dashboard/history", label: "Check History" },
    { href: "/dashboard/reports", label: "My Reports" },
    { href: "/dashboard/saved", label: "Saved Resources" },
    { href: "/dashboard/notifications", label: "Notifications" },
    { href: "/dashboard/settings", label: "Profile & Security" },
    { href: "/dashboard/settings/privacy", label: "Privacy & Consent" },
    { href: "/dashboard/settings/data", label: "Data Export & Deletion" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="rounded-xl border border-border bg-surface p-4 lg:col-span-3">
          <div className="mb-4 flex items-center gap-2 border-b border-border pb-3">
            <User className="h-5 w-5 text-primary" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-primary">{displayName}</p>
              <p className="text-xs text-muted-foreground">Personal Account</p>
            </div>
          </div>
          <nav
            aria-label="User Dashboard Navigation"
            className="flex flex-col gap-1 text-sm"
          >
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-10 items-center rounded-md px-3 font-medium text-foreground hover:bg-muted"
              >
                {item.label}
              </Link>
            ))}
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
