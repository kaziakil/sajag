# SAJAG (সজাগ) — Cybersecurity Threat Model (STRIDE / OWASP)

**Date:** 2026-12-06

| Asset | Threat (STRIDE) | Attack Scenario | L | I | Recommended Mitigation | Residual Risk |
| :--- | :--- | :--- | :---: | :---: | :--- | :---: |
| **Vercel / Internal Infra** | Elevation / SSRF | Attacker submits `http://169.254.169.254` or internal IP to URL checker | 4 | 5 | Reputation-first static MVP; isolate any live fetcher outside Vercel/Neon with IP blocklist & DNS revalidation | Low |
| **User Submissions / Logs** | Info Disclosure | Raw SMS containing OTP/PIN logged to Sentry/Vercel logs | 4 | 5 | In-memory OTP/PIN redaction before processing; zero raw input logging; Sentry PII scrubbing | Low |
| **Admin / Moderator Portal** | Spoofing / Elevation | Credential stuffing or session hijack on admin dashboard | 3 | 5 | Better Auth + mandatory MFA for admins, strict RBAC, short sessions, immutable audit log | Low–Med |
| **Threat-Intel Database** | Tampering / Poisoning | Coordinated bot flood submits false reports against a legitimate business | 4 | 4 | Upstash Redis rate limits; never auto-verify by report count; human moderation + appeal workflow | Low–Med |
| **Public API (`/api/v1/`)** | Denial of Service | Botnet floods `/api/v1/analyze` exhausting Neon/Upstash/ML quotas | 4 | 3 | Upstash Redis rate limiting, payload size caps, Vercel WAF/throttling | Low–Med |
| **Detection Pipeline** | Tampering / Prompt Injection | Scammer embeds instructions in SMS to force `"No red flags found"` | 3 | 3 | Deterministic rules + template explanations; untrusted text never treated as instructions | Low |
| **Dependencies / CI** | Tampering (Supply Chain) | Compromised npm package or unreviewed PR modifies auth/logging | 2 | 5 | `pnpm-lock.yaml` frozen install, `pnpm audit`, branch protection & PR reviews | Low |
