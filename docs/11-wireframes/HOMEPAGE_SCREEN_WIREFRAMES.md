# SAJAG (সজাগ) — Homepage Screen Wireframes (`PUB-001`)

| Field | Value |
| --- | --- |
| **Screen ID** | `PUB-001` |
| **Route** | `/` |
| **Status** | Draft Wireframe Specification (Pending Gate G2 Approval) |

---

## 1. Layout Decision: Unified Tabbed Checker

**Recommendation:** Use a **unified checker card with selectable modes** (`মেসেজ চেক করুন` / `লিংক চেক করুন`) directly in the homepage hero workspace rather than separate landing-page CTAs that force an extra click.
- **Why:** Saves 1 navigation step for stressed `360px` mobile users (`PER-P1`).

---

## 2. Mobile (`360px`) & Desktop (`1280px`) Wireframes

```text
MOBILE (360px)                         DESKTOP (1280px, 768px checker col)
+----------------------------------+   +----------------------------------------+
| [SAJAG]            [বাংলা|EN] [☰]|   | [SAJAG | সজাগ]  Check Report Learn [বাং|EN]
+----------------------------------+   +----------------------------------------+
| সন্দেহজনক মেসেজ বা লিংক?          |         সন্দেহজনক মেসেজ বা লিংক?
| যাচাই করুন SAJAG-এ। (Draft)      |         যাচাই করুন SAJAG-এ। (Draft)
| টাকা পাঠানোর আগে বা OTP দেওয়ার   |     টাকা পাঠানোর আগে বা OTP শেয়ার করার আগে সতর্ক হোন।
| আগে সতর্ক হোন।                    |
|                                  |     +------------------------------------+
| [ মেসেজ চেক করুন ] [ লিংক চেক ]  |     | [ মেসেজ চেক করুন ]  [ লিংক চেক করুন ]|
| +------------------------------+ |     | +--------------------------------+ |
| | মেসেজ এখানে পেস্ট করুন...     | |     | | সন্দেহজনক মেসেজ এখানে পেস্ট করুন.. | |
| |              [পেস্ট] [মুছুন] | |     | |                [পেস্ট] [মুছুন] | |
| +------------------------------+ |     | +--------------------------------+ |
| 🔒 ব্যক্তিগত PIN/OTP দেবেন না।    |     | 🔒 ব্যক্তিগত PIN, OTP বা পাসওয়ার্ড দেবেন না।
| [       যাচাই করুন (Check)      ] |     | [           যাচাই করুন (Check Now)          ]
| উদাহরণ: [ভুয়া বিকাশ] [পার্সেল]     |     +------------------------------------+
+----------------------------------+
| (Below fold)                     |     (Below fold: 3-col cards)
| ১. কীভাবে কাজ করে (৩ ধাপ)        |     [How SAJAG Works] [Red Flags] [Privacy]
| ২. সাধারণ প্রতারণার লক্ষণ         |     [Scam Guides Preview]  [Report Banner]
| ৩. সচেতনতা গাইড ও গোপনীয়তা        |
+----------------------------------+
```

---

## 3. Component Annotations (`PUB-001`)

| Component | Purpose & Interaction | Accessibility & API |
| --- | --- | --- |
| **Hero Headline** | Draft Bangla promise (`type.display`); concise 2-line max. | Single `<h1>` on page. |
| **Mode Tabs** | Switches `CHK-001` (Message) ↔ `CHK-002` (URL) inline without page reload. | `role="tablist"`, arrow-key support. |
| **Unified Input Box** | Accepts Bangla, Banglish, English, mixed text (`10–2000` chars) or URL. | Visible `<label class="sr-only">` + placeholder. |
| **Sample Chips** | Populates synthetic non-PII example so first-time users can test 1-tap. | `44px` min height chip buttons. |
| **Primary CTA** | Submits to `POST /api/v1/analyze/message` or `/url`; shows `RES-001` inline. | `48px` height, `aria-busy` during submit. |
| **Conditional Intel Block** | *Only* shown below fold if `F-08` is approved for MVP Phase 3. | Clearly marked `Verified Only`. |
