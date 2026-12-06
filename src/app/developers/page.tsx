import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SAJAG Partner Sandbox & Developer Portal",
  description:
    "Developer documentation for SAJAG institutional sandbox APIs (/api/partner/v1/*), verdict contracts, quotas, and privacy boundaries.",
};

export default function DevelopersPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
        <strong>Sandbox Only:</strong> All endpoints under{" "}
        <code>/api/partner/v1/*</code> operate exclusively in isolated{" "}
        <code>sandbox</code> mode. Sandbox credentials cannot access production
        participant data, public scam reports, or live intelligence.
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        SAJAG Partner Sandbox &amp; Developer Portal
      </h1>
      <p className="mt-3 text-base text-slate-700">
        Integrate Bangla-first scam message and URL verification into approved
        sandbox workflows using SAJAG&apos;s four-verdict assessment contract (
        <code>likely_scam</code>, <code>suspicious</code>,{" "}
        <code>no_red_flags</code>, <code>cant_tell</code>).
      </p>

      <section className="mt-10 space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">
          Partner Sandbox Endpoints (v1)
        </h2>
        <ul className="space-y-3 text-sm text-slate-800">
          <li className="rounded-md border border-slate-200 p-3">
            <code>POST /api/partner/v1/analyze/message</code> — Scope:{" "}
            <code>check:message</code>. Supports <code>Idempotency-Key</code>.
          </li>
          <li className="rounded-md border border-slate-200 p-3">
            <code>POST /api/partner/v1/analyze/url</code> — Scope:{" "}
            <code>check:url</code>. Supports <code>Idempotency-Key</code>.
          </li>
          <li className="rounded-md border border-slate-200 p-3">
            <code>GET /api/partner/v1/results/[id]</code> — Scope:{" "}
            <code>check:message</code>. Enforces strict partner ownership
            isolation.
          </li>
          <li className="rounded-md border border-slate-200 p-3">
            <code>GET /api/partner/v1/usage</code> — Returns aggregate request
            counts and daily quota (never logs raw messages or URLs).
          </li>
          <li className="rounded-md border border-slate-200 p-3">
            <code>GET /api/partner/v1/intelligence/feed</code> — Scope:{" "}
            <code>intel:read</code>. Returns synthetic sandbox indicators
            labeled <code>synthetic: true</code>.
          </li>
        </ul>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-semibold text-slate-900">
          Authentication &amp; Error Contract
        </h2>
        <p className="text-sm text-slate-700">
          Pass <code>Authorization: Bearer &lt;sandbox_token&gt;</code>. Errors
          return <code>Cache-Control: no-store</code> with codes{" "}
          <code>AUTHENTICATION_ERROR</code> (401),{" "}
          <code>AUTHORISATION_ERROR</code> (403/404),{" "}
          <code>VALIDATION_ERROR</code> (400),{" "}
          <code>UNSUPPORTED_MEDIA_TYPE</code> (415), and{" "}
          <code>RATE_LIMITED</code> (429).
        </p>
      </section>
    </main>
  );
}
