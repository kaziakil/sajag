# SAJAG (সজাগ) — Risk Register

Central risk register covering product, technical, security, privacy, AI/ML, data, operational, and business/legal domains.

---

## Risk Scoring & Classification

- **Likelihood (L):** `1` (Rare) to `5` (Almost Certain)
- **Impact (I):** `1` (Negligible) to `5` (Catastrophic)
- **Risk Score:** `L × I` (`1–25`)
- **Classification:** `Low` (`1–4`) | `Moderate` (`5–9`) | `High` (`10–15`) | `Critical` (`16–25`)

---

## Active Risk Register

| Risk ID | Category | Description & Potential Consequences | L | I | Score | Class | Mitigation Strategy | Contingency Plan | Owner / Stage | Status |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| **RSK-001** | **Security** | **SSRF / Internal Probing via URL Checker:** Malicious URLs target internal services, cloud metadata, or private IPs, risking data/credential compromise. | 4 | 5 | **20** | **Critical** | Isolate URL fetching outside core Vercel/DB infrastructure; enforce DNS/IP validation blocking private/loopback/link-local ranges, strict timeouts, redirect limits, and response-size caps. | Immediately disable URL fetching via Upstash Redis kill switch and fall back to offline domain/lexical checks. | Architecture / Stage 3 & 5 | **Open** |
| **RSK-002** | **Privacy** | **PII / Credential Leakage in Submissions or Logs:** Users paste OTPs, PINs, phone numbers, or account IDs, risking privacy breach or regulatory violation. | 4 | 5 | **20** | **Critical** | Never request OTP/PIN/passwords; never log raw submissions; do not retain raw content by default; run automated PII redaction before secondary storage. | Purge affected logs/records immediately, rotate exposed tokens if any, and follow Incident Handling SOP. | Security & Privacy / Stage 3–6 | **Open** |
| **RSK-003** | **Product / Legal** | **False Accusations / Defamation Risk:** Publishing unverified numbers, URLs, or entity names as scams causes legal liability and reputational harm. | 3 | 4 | **12** | **High** | Keep user submissions separate from public threat intelligence; require human moderation before any public listing; provide correction and appeal mechanisms. | Unpublish disputed record immediately, log audit trail, and escalate to Project Owner / legal review. | Governance & Ops / Stage 3 & 5 | **Open** |
| **RSK-004** | **Product** | **False Sense of Security:** Users interpret a clean result as guaranteed legitimacy and lose money. | 3 | 4 | **12** | **High** | Never use `"Safe"` as a verdict; use `"No red flags found"` with explicit limitations and verification guidance; prefer `"Can't tell"` when evidence is insufficient. | Strengthen UI warning prominence and pause/adjust verdict thresholds if confusion is observed in pilot. | Product / Stage 3–5 | **Open** |
| **RSK-005** | **AI / ML** | **Banglish & Code-Mixed Scarcity:** Standard multilingual models underperform on informal romanised Bangla (Banglish) and local MFS slang, causing missed scams or false positives. | 4 | 3 | **12** | **High** | Prioritise deterministic rules and curated local threat intelligence first; build a validated local evaluation corpus in Stage 2 before relying on ML classifiers. | Route low-confidence Banglish inputs to `"Can't tell"` and expand deterministic rule coverage. | Research & ML / Stage 2 & 5 | **Open** |
| **RSK-006** | **AI / ML** | **LLM Hallucination:** Language model invents non-existent scam indicators or overrides deterministic evidence, misleading users. | 3 | 4 | **12** | **High** | Prohibit LLMs from independently determining verdicts or inventing evidence; restrict optional LLM usage to structured explanation/translation grounded strictly in verified signals. | Disable optional LLM explanation layer and fall back to deterministic template explanations. | Architecture / Stage 3 & 5 | **Open** |
| **RSK-007** | **Technical** | **Vercel Function Limits for ML / URL Analysis:** Heavy Python ML models or slow external URL fetches exceed Vercel serverless timeouts or bundle limits. | 4 | 3 | **12** | **High** | Offload heavy ML inference and isolated URL inspection to dedicated external services (FastAPI container) and async workflows (Inngest/Trigger.dev). | Degrade gracefully to fast deterministic + Redis-cached threat-intel checks when external worker is unavailable. | Architecture / Stage 3 & 4 | **Open** |
| **RSK-008** | **Data / Compliance** | **Bangladesh Legal & Regulatory Non-Compliance:** Data handling, retention, or threat-intel sharing conflicts with local laws or third-party API terms. | 3 | 4 | **12** | **High** | Scope regulatory requirements in Stage 2; obtain qualified local counsel review before production launch (Gate G4/G5); treat third-party API terms as binding constraints. | Restrict data retention/sharing features or delay public launch until counsel sign-off is obtained. | Project Owner / Stage 2 & 6 | **Open** |
| **RSK-009** | **Operational** | **Abuse, Scraping & Rate-Limit Exhaustion:** Bots abuse the public unauthenticated check endpoint, exhausting Neon/Upstash/ML quotas. | 4 | 3 | **12** | **High** | Implement Upstash Redis rate limiting, payload size limits, abuse detection, and graceful throttling states. | Tighten rate limits dynamically and temporarily require challenge/turnstile or restrict expensive ML/URL paths. | Engineering / Stage 4 & 5 | **Open** |
| **RSK-010** | **UX / Accessibility** | **Bangla Conjunct & Mobile Rendering Defects:** Broken Bengali ligatures, poor contrast, or slow load on low-end mobile networks in Bangladesh. | 3 | 3 | **9** | **Moderate** | Test `Noto Sans Bengali` / `Hind Siliguri` across Android/iOS/desktop; enforce mobile-first design, LCP ≤ 2.5s, and WCAG 2.2 AA via Lighthouse CI and axe-core. | Switch font pairing or simplify heavy client animations if mobile rendering/LCP targets fail. | Design & QA / Stage 4 & 6 | **Open** |
| **RSK-011** | **Data / Licensing** | **Non-Commercial Dataset & Threat-Intel Contamination:** Using `CC BY-NC` datasets, OpenPhish community, or Google Safe Browsing in a commercial H3 service. | 4 | 4 | **16** | **Critical** | Maintain strict license ledger (`DATA_SOURCE_INVENTORY.md`); isolate non-commercial feeds to R&D; migrate to commercial APIs (Web Risk / Spamhaus) before H3. | Strip non-commercially licensed artifacts before any commercial release. | Data & Architecture / Stage 2–7 | **Open** |
| **RSK-012** | **AI / Licensing** | **Non-Commercial Transformer Restriction (`BanglaBERT`):** `csebuetnlp/banglabert` carries `CC BY-NC-SA 4.0`, prohibiting commercial H3 deployment. | 3 | 4 | **12** | **High** | Restrict `BanglaBERT` to non-commercial R&D benchmarking only; use MIT-licensed `xlm-roberta-base` or `IndicBERTv2` if commercial transformers are needed. | Swap to MIT-licensed model before any commercial rollout. | Architecture / Stage 5–8 | **Open** |
| **RSK-013** | **Legal / Compliance** | ***Personal Data Protection Act, 2026* (Act No. 63 of 2026) & BB Framework v1.0:** Cross-border hosting, consent rules, and H3 bank/MFS vendor audit requirements (Dec 31, 2026 deadline). | 3 | 5 | **15** | **High** | Enforce zero raw retention + in-memory PII redaction; obtain local legal counsel sign-off before Gate B (Closed Pilot) and VAPT before Gate C. | Restrict processing to synthetic/non-personal data until counsel review completes. | Project Owner / Stage 2–7 | **Open** |

---

## Blocker Escalation Protocol

Immediately halt affected work and report to the Project Owner upon encountering:
- Security vulnerabilities or active exploit paths
- Potential personal-data (PII/OTP/PIN) exposure or logging leaks
- Data loss or corrupted migrations
- Broken production deployments
- Unauthorised changes to critical configuration
- Potential legal, regulatory, or licensing violations
- Detection behaviour that could materially mislead users

---

## Incident Handling Procedure

For any significant security, privacy, or operational incident:
1. **Describe:** Record what happened, when it was detected, and observed symptoms.
2. **Scope:** Identify affected systems, endpoints, logs, and data.
3. **Contain:** Apply safe, authorised containment (e.g., disable affected feature flag/route).
4. **Preserve:** Retain relevant audit logs and evidence without exposing PII.
5. **Notify:** Alert the Project Owner promptly.
6. **Recover:** Recommend concrete remediation and recovery steps.
7. **Post-Mortem:** Document root cause and preventive actions in `docs/12-project-reports/`.

> **Constraint:** Never independently make external notifications, public disclosures, or legal representations.
