# SAJAG — Trust, Privacy & Transparency Experience

| Field | Value |
| --- | --- |
| **Document ID** | `UX-16` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Alignment** | `docs/08-security-and-privacy/`, Bangladesh *PDPA 2026* |

---

## 1. Making Privacy Visible Without Overwhelming

1. **Pre-Submit Micro-Notice:** Directly below the check textarea: *"ব্যক্তিগত PIN, OTP বা পাসওয়ার্ড দেবেন না।"*
2. **Anonymous-First Reassurance:** No account creation wall; explicit note that SAJAG does not ask for your name or phone number to check a message.
3. **Sensitive Token Masking:** Client warning + server redaction before persistence; explained in plain Bangla on `/privacy`.
4. **No Public Exposure of User Checks:** Explicitly reassure users that checking a message **never** publishes their message to any public feed.

---

## 2. Honest Uncertainty & Calibration UX

- **Why No `"Safe"` Verdict:** Explain cleanly on `/about` and inside `NO_RED_FLAGS` cards: scammers invent new scripts daily, so absence of red flags does not equal a guarantee.
- **No Fake Certainty:** Never display synthetic confidence percentages (`94%`). Use observable evidence bullets instead.
- **Independent Verification Habit:** Every verdict reinforces checking official MFS/bank helplines directly (e.g., calling official shortcodes from a trusted source, never from the suspicious SMS itself).
