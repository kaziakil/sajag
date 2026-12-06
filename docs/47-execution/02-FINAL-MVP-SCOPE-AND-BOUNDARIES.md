# 02 — Final MVP Scope and Boundaries (Prompt 56)

**Work Package:** `ST06-PH13-WP01`  
**Locked Baseline:** `v1.0.0-rc.1`  
**Core Promise:** *"Before you send money or share a code, check it here."*

---

## 1. MVP Scope Lock Principle

The SAJAG MVP scope is **officially locked** to the capabilities implemented in `v1.0.0-rc.1` plus the minimum deployment, verification, and safety gates required for a responsible public launch in Bangladesh. No new product verticals or speculative AI features may enter the MVP before Gate G4 (Public Launch Readiness).

---

## 2. In-Scope for MVP (Locked)

1. **Bangla-First Web Checking Experience**
   - Unified check flow supporting suspicious **SMS/chat text**, **URLs/domains**, **phone numbers**, and **MFS/payment handles**.
   - **4-Verdict Output Model**: `Safe`, `Suspicious`, `High Risk`, `Insufficient Evidence` — always accompanied by plain-Bangla explanation, red-flag signals, and *"What to do next"* guidance.
   - Zero-login friction for anonymous public checks with privacy-preserving input handling.
2. **Evidence-Based Fusion Engine**
   - Deterministic rule matching (Bangladesh MFS/OTP/agent impersonation patterns, homograph/typosquatting URL heuristics), threat-intel lookup, and optional LLM-assisted contextual explanation with strict fallback behavior.
3. **Community Reporting & Verification Workflow**
   - Structured scam reporting flow with category tagging, evidence hashing/redaction, and anti-abuse rate limiting.
   - Admin moderation queue for triaging reports, promoting verified indicators to the threat-intel store, and auditing decisions.
4. **Public Awareness & Guidance Hub**
   - Bangla-first scam pattern library, verification checklists (*"before sending money or sharing an OTP"*), and emergency escalation pointers (bank/MFS helplines, national cyber helplines).
5. **User Account & Safety Dashboard (Optional Sign-In)**
   - Optional Better Auth account for viewing personal check history, submitted report statuses, and saved safety alerts.
6. **Android Companion (`android-app/` — Controlled Preview)**
   - Lightweight React Native / Expo companion focused on **Share-to-Check** intent from SMS/WhatsApp/Messenger and fast Bangla verdict cards.
7. **Operational Telemetry, Security & Impact M&E**
   - Rate limiting (Upstash Redis), security headers, PII/OTP redaction, `/api/health` readiness, SRE metrics, and privacy-safe M&E event counters.

---

## 3. Explicitly Out-of-Scope for MVP (Deferred Post-Launch)

| Deferred Capability | Target Phase (Prompt 54) | Rationale for Exclusion from MVP |
|---|---|---|
| Live bank / MFS real-time transaction blocking | Phase 2–3 (Institutional) | Requires formal institutional MoUs, regulatory clearance, and SLA infrastructure |
| Automated telecom / SMS carrier interception | Phase 3 | Requires BTRC / MNO partnership and statutory authorization |
| Voice call / deepfake audio real-time analysis | Phase 2–3 | High latency, mobile OS permission complexity, and unvalidated Bangla ASR accuracy |
| Full commercial SaaS billing & self-serve enterprise portal | Phase 2 | MVP focuses on free citizen utility and controlled pilot partner sandbox |
| Multi-country localization outside Bangladesh | Phase 3+ | Dilutes Bangla-first and Bangladesh-specific MFS/scam intelligence depth |
| Automated crowd-sourced verdict publishing without moderation | Never (Safety Boundary) | High defamation, false-positive, and harassment risk |

---

## 4. Non-Negotiable MVP Boundaries

- **Advisory, Not Adjudicative:** SAJAG provides risk signals and safety guidance, never legal accusations or financial guarantees.
- **Privacy by Default:** Raw OTPs, PINs, NID numbers, and personal phone identifiers must be redacted or hashed before persistence.
- **No Unmoderated Public Blacklists:** User reports require moderator verification or corroborated threshold rules before affecting public threat-intel verdicts.
