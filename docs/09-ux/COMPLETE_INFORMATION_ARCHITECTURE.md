# SAJAG — Complete Information Architecture (IA)

| Field | Value |
| --- | --- |
| **Document ID** | `UX-03` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Alignment** | PRD `F-01`–`F-08`, System Architecture Routes, `DEC-015` (Anonymous Public / Auth Admin) |

---

## 1. IA Principles

1. **Flat, Shallow Public Hierarchy:** A first-time user must reach checking, reporting, or scam guides in **1 click/tap** from the top bar or homepage.
2. **Task-Centric Navigation:** Navigation labels describe user actions (*"চেক করুন / Check"*, *"রিপোর্ট করুন / Report"*, *"সচেতনতা / Learn"*), not internal system modules.
3. **Public vs. Internal Separation:** Public routes require zero authentication; administrative moderation routes live under `/admin` behind strict RBAC authentication and are never linked in public primary navigation.

---

## 2. Public & Internal Site Map

```mermaid
flowchart TD
    Root["/ (Home: Instant Check Workspace)"]
    Root --> CheckMsg["/?mode=message (Default Tab: Check Message)"]
    Root --> CheckUrl["/?mode=url (Tab: Check Link / URL)"]
    Root --> Result["/check/[id] or Inline Result State"]
    Root --> Report["/report (Submit Scam Report)"]
    Root --> Learn["/learn (Scam Awareness & Safety Guides)"]
    Learn --> GuideDetail["/learn/[slug] (Pattern Guide: MFS, OTP, Job, Courier)"]
    Root --> Intel["/alerts (Phase 3 MVP Should-Have: Verified Alerts & Domains*)"]
    Root --> About["/about & /privacy (How SAJAG Works, Limitations, Privacy)"]
    Admin["/admin/login (Authenticated Staff Only)"] --> Queue["/admin/moderation (Report & IOC Queue)"]
    Queue --> Audit["/admin/audit (Audit & Accuracy Review)"]
```

*\*Note: `/alerts` (`F-08`) is scoped as Phase 3 MVP `Should Have`, pending final owner confirmation (`DISC-01` / `DEC-021`). All navigation templates keep a clean slot without breaking MVP Phase 1–2 flows.*

---

## 3. Primary Navigation Model

### 3.1 Top Header (Desktop `≥ 768px` & Mobile `< 768px`)
- **Left:** SAJAG Wordmark + subtle shield/eye emblem (links to `/`).
- **Center/Right Primary Links (max 3–4 items):**
  1. **চেক করুন / Check** (`/`) — active indicator on homepage.
  2. **রিপোর্ট করুন / Report** (`/report`) — direct access to report a scam.
  3. **সচেতনতা / Scam Guides** (`/learn`) — curated Bangla awareness library.
  4. **গোপনীয়তা / Privacy** (`/privacy`) — concise link or footer + compact header utility.
- **Far Right Utility:** **বাংলা | EN** segmented language toggle (`min-width: 44px`, `min-height: 44px`, persists preference in `localStorage`/cookie without tracking PII).
- **Mobile Navigation:** At `< 768px`, keep the **Logo + Language Toggle** visible in the header and use a clean hamburger drawer *or* 3-item compact bottom/header nav so the check box remains above the fold.

### 3.2 Footer Structure (Compact)
- **About & Methodology:** How verdicts work, What "No red flags found" means, Limitations.
- **Trust & Legal:** Privacy Policy, Terms of Use, Data Protection Notice (PDPA 2026 alignment).
- **Emergency Help:** Bangladesh National Emergency `999`, Cyber Police / CID Cyber Support Center official contact guidance, MFS official helpline reminders (never fake numbers).

---

## 4. Content Taxonomy

| Category | Bangla Label | English Label | Used In |
| --- | --- | --- | --- |
| **MFS Impersonation** | বিকাশ/নগদ/রকেট প্রতারণা | MFS / Mobile Wallet Scam | Verdict tags, `/report`, `/learn` |
| **OTP / PIN Theft** | ওটিপি বা পিন চুরি | OTP / PIN Phishing | Verdict tags, `/report`, `/learn` |
| **Fake Job / Task** | ভুয়া চাকরি বা অনলাইন কাজ | Fake Job / Task Scam | Verdict tags, `/report`, `/learn` |
| **Courier / Parcel** | কুরিয়ার বা পার্সেল প্রতারণা | Delivery / Customs Scam | Verdict tags, `/report`, `/learn` |
| **Lottery / Prize** | লটারি বা পুরস্কার প্রতারণা | Prize / Lottery Scam | Verdict tags, `/report`, `/learn` |
| **Phishing / Lookalike** | ভুয়া ওয়েবসাইট বা লিংক | Lookalike / Phishing Link | URL verdict tags, `/report`, `/learn` |
| **Other / Unknown** | অন্যান্য সন্দেহজনক বার্তা | Other Suspicious Contact | `/report` fallback |

---

## 5. URL & State Persistence Rules

- **Check Results:** Submitting a check displays the result inline in the active workspace (or at a non-enumerable ephemeral view state) with zero exposure of other users' submissions.
- **Language State:** Switching `বাংলা <-> EN` updates all UI labels immediately without wiping text already typed into the check box.
- **No Dead Ends:** Every screen provides a clear path back to **Check a message or link** (`/`).
