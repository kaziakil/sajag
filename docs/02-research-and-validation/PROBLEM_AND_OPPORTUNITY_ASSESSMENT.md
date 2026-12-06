# SAJAG (সজাগ) — Problem and Opportunity Assessment

**Date:** 2026-12-06  
**Work Package:** `ST02-PH01-WP02`

---

## 1. Core User Problem & Recommended Problem Statement

> **Problem Statement:** Everyday digital-finance users in Bangladesh face high-velocity social-engineering scams (MFS impersonation, OTP harvesting, fake job/task traps, and phishing links) in Bangla and Banglish. Because post-scam fund recovery fails over 91% of the time and ~88% of victims avoid formal reporting, users urgently need a fast, trustworthy, privacy-preserving pre-action check that explains *why* a message or link is risky and *what to do next* before money or codes are shared.

---

## 2. Opportunity Gap Analysis

### Table D — Opportunity Gap Assessment

| Potential Gap | Supporting Evidence | Existing Alternatives | User Impact | SAJAG Feasibility | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Pre-Action MFS & Banglish Pattern Recognition** | BB MFS fraud (>91% unrecovered); CCAF rise in fraud; Banglish/MFS lures | `scamcheck.gov.bd` (general), Google Safe Browsing (URLs only) | High — stops loss before irreversible cash-out | **High** (deterministic BD rules + intel) | **Critical** |
| **2. Plain-Language Evidence & Safe Verdict Discipline** | Educated young adults still fall victim (CCAF: 40.9% HSC, 21.2% grads) | Technical warnings; binary blocks | High — builds real user comprehension | **High** (4-verdict model, no `"Safe"`) | **Critical** |
| **3. Low-Friction Privacy-First Checking** | Only 12% of victims seek legal recourse (CCAF); stigma & distrust | Govt portals (`scamcheck.gov.bd`), police hotlines | High — encourages checking without fear | **High** (no login, no raw retention) | **High** |
| **4. Guided Post-Check Action & Official Routing** | Delayed reporting causes <9% MFS recovery (BB) | Fragmented helplines (`16247`, `16167`, `16236`, `999`) | High — speeds freeze requests & PCSW routing | **High** (curated action cards) | **High** |
| **5. Moderated, Tiered Threat Intelligence** | Crowdsourced caller tags can be stale/abused | Truecaller, ScamCheck DB | Medium–High (prevents false accusations) | **Moderate** (requires human moderation) | **Medium** |

---

## 3. Critical Assessment of Proposed SAJAG Capabilities

| Proposed Capability | Evidence of Need | Existing Alternative | Feasibility & Data Risk | MVP / Later / Exclude |
| :--- | :--- | :--- | :--- | :--- |
| **1. Bangla-first scam checking** | Strong | `scamcheck.gov.bd` (partially) | High; requires authentic Bangla/MFS corpus | **MVP** |
| **2. Banglish & English support** | Strong (SMS/chat mixed scripts) | Weak in global tools | High for rules; moderate for ML | **MVP** |
| **3. Suspicious message analysis** | Strong | `scamcheck.gov.bd` | High (deterministic + intel + baseline ML) | **MVP** |
| **4. Suspicious URL analysis** | Strong (CID phishing/APK arrests) | Google Safe Browsing, `scamcheck.gov.bd` | Moderate — requires SSRF-isolated fetcher | **MVP (Isolated)** |
| **5. Plain-language explanations & actions** | Strong | Weak across ecosystem | High | **MVP** |
| **6. User-submitted scam reporting** | Moderate–Strong | `scamcheck.gov.bd`, Police | Moderate — must separate suspected vs verified & redact PII | **MVP (Moderated)** |
| **7. Awareness & educational resources** | Strong | BGD e-GOV CIRT, ScamCheck, MFS | High | **MVP (Lightweight)** |
| **8. Screenshot checking & OCR** | Moderate–High (chat screenshots) | `scamcheck.gov.bd` already has OCR | High PII-leak risk + heavy compute; defer until core text/URL MVP proves value | **Later Release (Horizon 2)** |
| **9. Phone-number & sender intel** | High (impersonation calls) | Truecaller | High defamation/false-positive risk without verified data | **Later Release (Horizon 2, Verified Only)** |
| **10. Verified scam-indicator directory** | Moderate | ScamCheck DB | High moderation & legal defamation burden | **Later Release (Horizon 2)** |
| **11. Institutional API & threat-intel integration** | Strong (BFIU/BB/MFS need) | Internal bank/BFIU feeds | Requires proven accuracy, SLA & legal MoUs | **Later Release (Horizon 3)** |

> **Data Integrity Rule:** SAJAG must strictly distinguish **Suspected** → **Reported** → **Reviewed** → **Verified** indicators. Neither report volume nor an ML score alone constitutes proof of fraud.
