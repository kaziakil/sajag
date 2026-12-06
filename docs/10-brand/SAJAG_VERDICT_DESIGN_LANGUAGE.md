# SAJAG (সজাগ) — Verdict Visual Language

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-09` |
| **Status** | Proposed Specification (Pending Owner Approval — `DEC-034`) |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |
| **Alignment** | `DEC-017`, `DEC-019`, [VERDICT_AND_ANALYSIS_RESULTS_EXPERIENCE.md](file:///Users/kazi/Projects/SAJAG/docs/09-ux/VERDICT_AND_ANALYSIS_RESULTS_EXPERIENCE.md) |

---

## 1. Visual Matrix for the Four Approved Verdicts

| Attribute | `LIKELY_SCAM` (Likely scam) | `SUSPICIOUS` (Suspicious) | `NO_RED_FLAGS` (No red flags found) | `CANT_TELL` (Can't tell) |
| --- | --- | --- | --- | --- |
| **Bangla Label** | প্রতারণার উচ্চ ঝুঁকি | সন্দেহজনক | কোনো ঝুঁকির চিহ্ন পাওয়া যায়নি | নিশ্চিত হওয়া যায়নি |
| **Icon (`Lucide`)** | `ShieldAlert` | `AlertTriangle` | `Info` | `HelpCircle` |
| **Header Bg / Border** | `#FEF2F2` / `4px solid #DC2626` | `#FFFBEB` / `4px solid #D97706` | `#F0FDFA` / `4px solid #0F766E` | `#F1F5F9` / `4px dashed #64748B` |
| **Headline Text** | `#991B1B` (`7.60:1`) | `#92400E` (`6.84:1`) | `#0F766E` (`5.25:1`) | `#334155` (`9.45:1`) |
| **Supporting Copy** | Strong fraud signs detected; pause before acting. | Warning signs found; verify independently. | No known scam markers found—**not a safety guarantee**. | Not enough clear info to assess reliably. |
| **Action Panel Tone** | Firm 1–3 protective steps (do not send money/code). | Verification steps (call official helpline). | Baseline caution reminder. | Guidance on how to verify directly or paste full context. |
| **Mobile Layout** | Full-width card, sticky-free, `16px` padding. | Full-width card, `16px` padding. | Full-width card + prominent honesty box. | Full-width card + retry/paste-more hint. |

---

## 2. Source-of-Evidence Distinction (Trust Integrity)

To ensure SAJAG never implies that every warning is an independently confirmed threat:
1. **Verified Threat Indicator (`Verified`):** Solid `#0F2942` badge (`যাচাইকৃত থ্রেট ইন্ডিকেটর`) — only shown when matched against moderator-approved IOCs or official allowlists/blocklists.
2. **Automated Pattern Signal (`Pattern Detected`):** Neutral outline badge (`স্বয়ংক্রিয় বিশ্লেষণের লক্ষণ`) — shown for rule/ML urgency, impersonation, or lookalike heuristics.
3. **Unverified User Report (`Unverified`):** Muted dashed badge (`অযাচাইকৃত রিপোর্ট`) — never presented as confirmed fact on public pages.
4. **Inconclusive (`Can't tell`):** Cool-slate badge explaining missing context (e.g., too short, unreachable link).
