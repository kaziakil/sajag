# SAJAG (সজাগ) — System Architecture Overview

**Date:** 2026-12-06  
**Architecture Style:** Modular Monolith (Next.js App Router on Vercel) + Managed Data (Neon PostgreSQL, Upstash Redis) + Deferred/Optional External Python Inference & Isolated URL Worker.

---

## 1. Architectural Principles

1. **Modular Monolith First:** Clean internal module boundaries inside Next.js before extracting external services.
2. **Privacy by Design:** Zero login for consumer checks, in-memory OTP/PIN redaction, `Cache-Control: no-store`, zero raw logging.
3. **Explainable & Evidence-Based:** Strict 4-verdict policy (`Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`); never `"Safe"`, never LLM-invented verdicts.
4. **Bangla-First Engineering:** Unicode `NFC`, Banglish/code-mixed normalisation, `Noto Sans Bengali` + `Inter`.
5. **Managed & Stateless Infrastructure:** Zero local disk state; Vercel + Neon + Upstash.

---

## 2. System Context Diagram

```mermaid
flowchart LR
    Consumer["Consumer User (Mobile / Desktop Web)"] -->|Checks SMS/URL, Reports, Views Help| SAJAG["SAJAG Platform (Next.js PWA on Vercel)"]
    Moderator["Moderator / Admin (MFA + RBAC)"] -->|Reviews Queue, Publishes/Disputes Intel| SAJAG
    SAJAG -->|Reads/Writes| Neon["Neon PostgreSQL (Drizzle ORM)"]
    SAJAG -->|Rate Limits & Safe Cache| Upstash["Upstash Redis"]
    SAJAG -->|Reputation Lookup| ThreatIntel["External Threat Intel (PhishTank / Cached Feeds)"]
    SAJAG -.->|Stage B+ Optional ML / Isolated URL| Worker["External Python FastAPI Worker"]
    SAJAG -->|Out-of-Band Referral| Official["Official Channels (16247, 16167, scamcheck.gov.bd, 999)"]
```
