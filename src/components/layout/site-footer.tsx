import { APP_NAME, APP_NAME_BN, APP_TAGLINE } from "@/lib/constants/app";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface py-6 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          <strong className="font-medium text-foreground">
            {APP_NAME} ({APP_NAME_BN})
          </strong>{" "}
          — {APP_TAGLINE}
        </p>
        <p className="font-mono text-xs">Engineering Foundation • Non-Production Shell</p>
      </div>
    </footer>
  );
}
