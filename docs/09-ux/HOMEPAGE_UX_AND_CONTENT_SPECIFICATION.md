# SAJAG — Homepage UX & Content Specification

| Field | Value |
| --- | --- |
| **Document ID** | `UX-05` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Route** | `/` |

---

## 1. Homepage Purpose

The homepage `/` is **not** a corporate landing page. It is an **instant verification workspace** built so a stressed user can paste a suspicious message or link within 3 seconds of arrival.

---

## 2. Above-the-Fold Anatomy (Mobile `360px` & Desktop `1280px`)

1. **Compact Header (`≤ 56px` mobile):** SAJAG logo, **বাংলা | EN** toggle, compact nav menu.
2. **Concise Promise Headline:**
   - **Bangla (`bn`):** *"টাকা পাঠানোর বা কোড দেওয়ার আগে এখানে যাচাই করুন।"*
   - **English (`en`):** *"Before you send money or share a code, check it here."*
3. **Mode Switcher (2 Clear Tabs):**
   - Tab 1 (Default): **মেসেজ চেক করুন** (`Check Message`)
   - Tab 2: **লিংক / URL চেক করুন** (`Check Link`)
   - *Smart Auto-Detection:* If a user pastes only a URL while on the Message tab, SAJAG analyses it seamlessly or offers a 1-tap switch without rejecting the input.
4. **Primary Check Workspace Card:**
   - Multi-line textarea (Message mode, 4–5 rows mobile) or single-line URL input (Link mode).
   - Quick-action utility bar inside/beside input: **পেস্ট করুন (Paste)** button + **মুছুন (Clear)** button (appears when non-empty).
   - **Privacy Micro-Notice:** *"আপনার ব্যক্তিগত PIN, OTP বা পাসওয়ার্ড এখানে দেবেন না।"* (*"Do not paste your personal PIN, OTP, or password."*)
   - **Primary CTA Button (`48px` height, full-width on mobile):** **যাচাই করুন / Check Now**
5. **Quick Try-It Example Chips (Optional Collapsed/Compact):**
   - 2–3 realistic anonymised examples (e.g., *"ভুয়া বিকাশ ব্লক এসএমএস"*, *"সন্দেহজনক পার্সেল লিংক"*) so curious first-time users can see how a verdict looks in 1 tap.

---

## 3. Below-the-Fold Content (Strict Restraint)

Keep below-the-fold sections concise so mobile users never feel lost:
1. **How SAJAG Works (3 Simple Steps):** Paste → We check signals & scam patterns → Get clear reasons & next steps.
2. **What SAJAG Checks & Honest Limits:** Brief trust block explaining the 4 verdict levels and that SAJAG is a decision-support tool, not a guarantee.
3. **Common Scam Alerts Preview:** 3–4 cards linking to `/learn/[slug]` (MFS Impersonation, OTP Theft, Fake Job, Courier Scam).
4. **Report a Scam Banner:** *"নতুন কোনো প্রতারণার মেসেজ পেয়েছেন? রিপোর্ট করে অন্যদের সতর্ক করুন।"* → CTA to `/report`.

---

## 4. Content & Copy Rules

- **No Marketing Fluff:** Avoid vague slogans like *"AI-Powered Next-Gen Cyber Shield."* Use plain words: *"আমরা মেসেজের ধরন, সন্দেহজনক লিংক এবং পরিচিত প্রতারণার কৌশল মিলিয়ে দেখি।"*
- **No Scary Counters:** Do not show fake or anxiety-inducing live "Scams Blocked Today" tickers.
- **Zero Login Prompts:** Never display "Sign in to save history" on the homepage.
