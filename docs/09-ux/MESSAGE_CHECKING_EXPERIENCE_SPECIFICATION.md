# SAJAG — Message Checking Experience Specification

| Field | Value |
| --- | --- |
| **Document ID** | `UX-06` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **PRD Mapping** | `FR-01`, `FR-02`, `FR-05` |

---

## 1. Supported Input Characteristics

Bangladesh digital communications are messy. The message checker must gracefully handle:
- **Bangla Unicode (`bn`):** Standard and informal SMS/WhatsApp text.
- **Banglish / Romanised Bangla:** e.g., *"Vai apnar bkash account verify korte ei link e click koren"*.
- **English:** Bank/courier/job phishing templates.
- **Code-Mixed:** Bangla sentences containing English terms (`OTP`, `PIN`, `Parcel`, `Tk 5000`, `Agent`) and embedded URLs or phone numbers.
- **Forwarded Noise:** Extra timestamps, WhatsApp `"Forwarded"` headers, emojis, and line breaks.

---

## 2. Input Constraints & Validation

| Rule | Specification | UX Feedback |
| --- | --- | --- |
| **Minimum Length** | `5` non-whitespace characters | Inline gentle prompt: *"অনুগ্রহ করে পুরো মেসেজটি পেস্ট করুন (অন্তত কয়েকটি শব্দ)।"* |
| **Maximum Length** | `4,000` characters | Live character counter appears only after `3,200` chars; truncates/blocks gracefully above `4,000` with clear notice. |
| **Empty Submit** | Disabled or gentle focus + inline hint | Never shows a harsh red error page. |
| **URL-Only Paste** | If input is a single valid URL with no surrounding text | Automatically runs URL-aware pipeline or prompts *"এটি একটি লিংক—লিংক হিসেবে চেক করা হচ্ছে"*. |

---

## 3. Client-Side Privacy Guardrail (Pre-Submit)

Before sending text to the backend:
- Lightweight client-side regex checks for obvious sensitive user secrets *only when phrased as personal credentials* (e.g., 10/13/17-digit NID patterns, 4–6 digit standalone OTP/PIN phrases like `"my pin is 1234"`).
- **Non-Blocking Warning Banner:** *"আপনার ব্যক্তিগত PIN, OTP বা জাতীয় পরিচয়পত্র নম্বর থাকলে তা মুছে চেক করুন।"*
- Server-side ingestion (`docs/08-security-and-privacy/`) performs authoritative PII scrubbing/masking regardless of user action.

---

## 4. Interaction & Submission Flow

1. **Paste Action:** Tapping **পেস্ট করুন (Paste)** reads clipboard via `navigator.clipboard.readText()` (with graceful fallback instruction if browser denies clipboard permission).
2. **Submit Action:** Clicking **যাচাই করুন (Check Now)** disables duplicate clicks, keeps the input visible (or collapsible above the result), and transitions into the progressive loading state.
3. **Result Display:** Renders the Verdict Card directly below or smoothly scrolled into view with focus moved to the Verdict heading (`aria-live="polite"` / managed focus) for screen-reader and mobile clarity.
4. **Repeat Check:** Prominent **"আরেকটি মেসেজ চেক করুন (Check another)"** button clears/focuses the input cleanly.
