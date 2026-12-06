# SAJAG — Scam Reporting Experience Specification

| Field | Value |
| --- | --- |
| **Document ID** | `UX-09` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Route** | `/report` |
| **PRD Mapping** | `FR-04` |

---

## 1. Purpose

Enable any user (anonymously, without login) to submit a suspected or experienced scam message, URL, or scammer contact so moderators can verify indicators and protect the community.

---

## 2. UX Principles for Reporting

- **Low Effort, High Dignity:** A victim who just lost money is stressed; keep the form short (under 60 seconds), non-judgmental, and clear.
- **No Victim PII Collection:** Never ask for the reporter's name, NID, own phone number, or bank/MFS account number.
- **Moderation Transparency:** Clearly state that reports are **reviewed before any indicator is published** (never auto-published immediately).

---

## 3. Form Structure (Single-Page Progressive Form)

1. **What Happened? / Scam Type (Required):** Chip/radio selector using the 7 approved categories (`MFS`, `OTP/PIN`, `Fake Job`, `Courier`, `Lottery`, `Phishing Link`, `Other`).
2. **Where Did You Receive It? / Channel (Required):** `SMS`, `WhatsApp`, `Facebook / Messenger`, `Phone Call`, `Telegram / Other`.
3. **Suspicious Message or Link (Required, at least one):**
   - Textarea (pre-filled if user came from a Verdict Card).
   - Optional dedicated field for suspicious URL or scammer-claimed phone number.
   - Inline reminder: *"আপনার নিজের নাম, PIN, OTP বা ব্যক্তিগত তথ্য মুছে দিন।"*
4. **Did You Already Share a Code or Send Money? (Optional Toggle):**
   - Default: Unselected / No.
   - If **Yes**: Immediately reveals a calm **Emergency Action Box** above/at submission confirmation (call official helpline, change PIN, report to `999` / Cyber Police) without blocking form submission.
5. **Privacy Consent Notice + Submit CTA:**
   - Clear checkbox/notice: *"আমি বুঝতে পেরেছি যে রিপোর্টটি যাচাইয়ের পর গোপনীয়তা রক্ষা করে ব্যবহার করা হবে এবং এতে আমার ব্যক্তিগত তথ্য প্রকাশ করা হবে না।"*
   - Submit button: **রিপোর্ট জমা দিন (Submit Report)**

---

## 4. Confirmation & Post-Submit Experience

- Displays a calm confirmation card with a non-identifying reference ID (for session clarity, not public lookup).
- Explains what happens next: *"আমাদের টিম রিপোর্টটি যাচাই করবে।"*
- Offers two clear exits: **আরেকটি মেসেজ চেক করুন (`/`)** or **প্রতারণা থেকে বাঁচার গাইড দেখুন (`/learn`)**.
