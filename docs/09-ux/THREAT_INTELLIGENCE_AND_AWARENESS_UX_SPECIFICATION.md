# SAJAG — Threat Intelligence & Awareness UX Specification

| Field | Value |
| --- | --- |
| **Document ID** | `UX-10` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Routes** | `/learn`, `/learn/[slug]`, and `/alerts` (Phase 3 MVP `Should Have`) |

---

## 1. Scam Awareness Library (`/learn` & `/learn/[slug]`)

### 1.1 Purpose
Build practical scam recognition skills for ordinary Bangladeshis so they spot manipulation tactics before they even need to paste a message.

### 1.2 Guide Card & Detail Structure
- **Category Filter Chips:** All | MFS/বিকাশ-নগদ | ওটিপি/পিন | চাকরি | কুরিয়ার | ভুয়া লিংক.
- **Each Guide (`/learn/[slug]`) Contains:**
  1. **Real-World Hook:** *"কেউ ফোন করে বলছে আপনার বিকাশ অ্যাকাউন্ট বন্ধ হয়ে যাবে?"*
  2. **How the Tactic Works (3–4 short bullets):** Plain-Bangla breakdown of urgency, authority impersonation, and credential harvesting.
  3. **Redacted Example Box:** Realistic SMS/WhatsApp mockup with visual callouts highlighting the red flags (fake domain, urgent deadline, personal number).
  4. **Golden Rules ("মনে রাখবেন"):** 3 short memorable rules (e.g., *"বিকাশ/নগদ/ব্যাংক কখনোই আপনার PIN বা OTP চায় না"*).
  5. **Direct CTA:** *"এমন কোনো মেসেজ পেয়েছেন? এখনই চেক করুন"* → `/`

---

## 2. Verified Scam Alerts & Domain Intelligence (`/alerts` — Phase 3 MVP `Should Have`)

*Aligned with `F-08` and `DEC-021` (scoped as `Should Have` pending owner confirmation `DISC-01`):*

### 2.1 Responsible Disclosure UX Rules
- **No Unverified Phone Directories:** Never publish raw, unverified individual phone numbers (defamation & PDPA 2026 risk).
- **What `/alerts` May Show (Moderator-Verified Only):**
  1. Active verified phishing/lookalike **domains** (displayed defanged, e.g., `bkash-bonus-2026[.]xyz`) with first-seen date and scam category.
  2. Curated **scam pattern alerts** (e.g., *"সতর্কতা: ভুয়া কুরিয়ার পার্সেল এসএমএস বাড়ছে"*) with anonymised template examples.
- **Search / Filter:** Simple keyword/category filter so users can check if a tactic or domain pattern is a known active campaign.
- **Graceful Scope Toggle:** If `F-08` is deferred post-MVP, `/alerts` is omitted from navigation cleanly and awareness guides live solely under `/learn`.
