# ML and Threat Intelligence Security — SAJAG

## 1. Threat Intelligence Governance & Poisoning Prevention
- **Moderation Separation:** Public scam reports (`/api/v1/reports`) and intelligence correction requests (`/api/v1/intelligence/correction`) **never** auto-publish into the verified threat-intelligence feed.
- **Role-Gated Publishing:** `hasPermission()` requires `moderator` for `indicators:verify` and `admin` for `indicators:publish`.
- **Provenance & Auditability:** Indicators carry explicit provenance metadata (`source`, `verificationStatus`, `confidence`) and admin actions log to `src/server/admin/audit.ts`.

## 2. ML Classification & Verdict Safety
- **Internal Boundary:** `/api/internal/ml/classify` is server-side only; untrusted clients cannot invoke or override ML confidence weights directly.
- **Conservative Evidence Fusion:** The verdict engine never elevates an unverified ML score alone to a definitive "confirmed scam" without supporting rule/intel evidence or explicit uncertainty labeling.
- **Prompt / Text Injection Resilience:** Submitted Bangla/English text is treated strictly as untrusted data for token/rule/ML scoring and never interpolated into executable prompts, HTML, or SQL.
