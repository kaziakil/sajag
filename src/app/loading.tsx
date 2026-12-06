export default function Loading() {
  return (
    <div
      className="mx-auto max-w-5xl px-4 py-12 sm:px-6"
      role="status"
      aria-live="polite"
    >
      <div className="h-48 animate-pulse rounded-xl border border-border bg-surface-muted" />
      <span className="sr-only">Loading SAJAG...</span>
    </div>
  );
}
