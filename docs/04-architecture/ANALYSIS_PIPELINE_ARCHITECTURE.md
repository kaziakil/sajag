# SAJAG (সজাগ) — Analysis Pipeline Architecture

**Date:** 2026-12-06

---

## 1. Message Analysis Sequence

```mermaid
sequenceDiagram
    participant U as "User Browser"
    participant API as "/api/v1/analyze/message"
    participant RL as "Upstash Redis"
    participant Pre as "Normaliser & PII Redactor"
    participant Det as "Rules + Allowlist (+ Stage B ML)"
    participant Vrd as "Verdict & Explanation Engine"

    U->>API: POST { text, lang_hint }
    API->>RL: Check rate limit
    RL-->>API: OK
    API->>Pre: Zod validate -> NFC -> Detect script -> Mask OTP/PIN/Phone
    Pre->>Det: Redacted features (no raw logging)
    Det-->>Vrd: DetectionSignal[]
    Vrd-->>API: Verdict (1 of 4) + reason_codes + limitations + actions
    API-->>U: 200 OK (Cache-Control: no-store)
```

## 2. URL Analysis Sequence (Reputation-First MVP)

```mermaid
sequenceDiagram
    participant U as "User Browser"
    participant API as "/api/v1/analyze/url"
    participant Norm as "URL Parser & SSRF Guard"
    participant Intel as "BD Allowlist + Cached PhishTank"
    participant Vrd as "Verdict & Explanation Engine"

    U->>API: POST { url }
    API->>Norm: Validate http(s), Punycode, block RFC1918/metadata IPs
    Norm->>Intel: Check official allowlists + lookalike + PhishTank cache
    Intel-->>Vrd: Signals (or feed_unavailable)
    Vrd-->>API: Verdict (Can't tell if feed unavailable & no rule hit)
    API-->>U: 200 OK (Cache-Control: no-store)
```

## 3. Sync vs. Async & Failure Rules
- **Synchronous (MVP):** Validation, redaction, Stage A rules, allowlist/cached PhishTank lookups, verdict & template explanation.
- **Asynchronous (Stage 5+ / Cron):** Scheduled PhishTank cache refresh, 90-day indicator expiration, and moderation alerts (via Vercel Cron or Inngest/Trigger.dev only when needed).
- **Failure Rule:** Any timeout or unavailable provider **never** defaults to `No red flags found`; it degrades to `Can't tell` (or `Suspicious` if local rules fired) with an explicit limitation notice.
