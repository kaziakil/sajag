# SAJAG (সজাগ) — API Functional Specification (`/api/v1/`)

**Date:** 2026-12-06  
*(Specification only — endpoints are not implemented in this stage. All `/api/v1/analyze/*` responses set `Cache-Control: no-store`.)*

---

## 1. Consumer Endpoints (Anonymous, Rate-Limited via Upstash Redis)

### `POST /api/v1/analyze/message`
- **Request:** `{ "text": string (10..2000), "lang_hint"?: "bn" | "banglish" | "en" }`
- **Response (`200`):**
```json
{
  "ok": true,
  "data": {
    "analysis_id": "anl_01J...",
    "verdict": "likely_scam",
    "summary": "এই বার্তায় প্রতারণার শক্তিশালী লক্ষণ পাওয়া গেছে।",
    "reason_codes": ["CREDENTIAL_REQUEST", "BRAND_IMPERSONATION"],
    "evidence": [{ "code": "CREDENTIAL_REQUEST", "detail": "Requests OTP/PIN", "provenance": "rules_v1" }],
    "limitations": ["Automated pattern check; cannot verify sender identity offline."],
    "recommended_actions": ["Do not share OTP/PIN.", "Call official helpline 16247."],
    "model_version": "stage-a-rules-1.0.0",
    "timestamp": "2026-12-06T16:58:00Z"
  }
}
```
- **Errors:** `400 VALIDATION_ERROR`, `429 RATE_LIMITED`, `500 INTERNAL_ERROR` (non-leaking).

### `POST /api/v1/analyze/url`
- **Request:** `{ "url": string (http/https, max 2048) }`
- **Response (`200`):** Same envelope as message analysis, plus `normalised_domain` and `intel_status` (`verified_hit` | `no_match` | `feed_unavailable`).

### `POST /api/v1/feedback`
- **Request:** `{ "analysis_id": string, "verdict": VerdictType, "decision_outcome": "changed" | "confirmed" | "unsure", "helpful": boolean, "category"?: string, "note"?: string (<=300) }`
- **Privacy:** Rejects/masks OTP/PIN in `note`; never links to raw submitted text.

### `POST /api/v1/reports`
- **Request:** `{ "category": string, "content": string (10..2000), "url"?: string, "consent_moderation": true, "consent_research": boolean }`
- **Response (`201`):** `{ "ok": true, "data": { "report_id": "rep_01J...", "status": "user_reported" } }`

### `GET /api/v1/intelligence?q=...` *(Phase 3 / Should Have)*
- Returns **only** `verified` indicators (`normalised_value`, `type`, `category`, `last_reviewed_at`, `appeal_url`).

---

## 2. Administrative Endpoints (Better Auth RBAC + Mandatory MFA)
- `GET /api/v1/admin/moderation/queue` (`moderator`, `intel_reviewer`, `super_admin`)
- `PATCH /api/v1/admin/moderation/{id}` — Transition state (`under_review`, `corroborated`, `verified`, `rejected`, `disputed`, `expired`, `removed`) with mandatory `reason` and immutable audit log (`Idempotency-Key` supported).
