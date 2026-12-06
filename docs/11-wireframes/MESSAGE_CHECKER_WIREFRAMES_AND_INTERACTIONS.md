# SAJAG (সজাগ) — Message Checker Wireframes & Interactions (`CHK-001`)

| Field | Value |
| --- | --- |
| **Screen ID** | `CHK-001` |
| **Route** | `/` (Default Mode) or `/?mode=message` |
| **API Dependency** | `POST /api/v1/analyze/message` (`text`: `10..2000` chars) |

---

## 1. Synthetic Sample Inputs (For Prototype & Chips)

- **Bangla:** *"আপনার বিকাশ একাউন্ট সাময়িকভাবে বন্ধ করা হয়েছে। সচল করতে এই লিংকে ক্লিক করে পিন দিন: bkash-help-bd[.]xyz"*
- **Banglish:** *"Vai apnar nagad account verify na korle ajke block hoye jabe, urgent ei link e click korun"*
- **English:** *"Congratulations! Your parcel is held at Dhaka customs. Pay Tk 350 fee via this link within 2 hours."*

---

## 2. State-by-State Wireframes (`360px` Mobile)

```text
(A) INITIAL & FOCUSED              (B) VALIDATION ERROR (< 10 chars)
+------------------------------+   +------------------------------+
| মেসেজ লিখুন বা পেস্ট করুন    |   | মেসেজ লিখুন বা পেস্ট করুন    |
| +--------------------------+ |   | +--------------------------+ |
| | (Focused 2px #0F766E)    | |   | | hi                       | |
| |                          | |   | +--------------------------+ |
| |          [পেস্ট] [মুছুন] | |   | ⚠ অনুগ্রহ করে অন্তত ১০ অক্ষরের |
| +--------------------------+ |   |   পুরো মেসেজটি পেস্ট করুন।    |
| 🔒 PIN, OTP বা NID দেবেন না। |   | [       যাচাই করুন          ] |
| [       যাচাই করুন          ] |   +------------------------------+
+------------------------------+

(C) SENSITIVE-DATA WARNING         (D) LOADING & NETWORK FAILURE
+------------------------------+   +------------------------------+
| +--------------------------+ |   | [⏳ যাচাই করা হচ্ছে...     ] |
| | Amar pin 4589 ...        | |   +------------------------------+
| +--------------------------+ |   OR (Network Error):
| ⚠ আপনার ব্যক্তিগত PIN/OTP    |   | ⚠ সংযোগ ব্যর্থ হয়েছে। আপনার |
|   থাকলে তা মুছে তারপর চেক    |   |   লেখা নিরাপদ আছে।           |
|   করুন।                      |   |   [    আবার চেষ্টা করুন    ] |
| [       যাচাই করুন          ] |   +------------------------------+
+------------------------------+
```

---

## 3. Interaction & Privacy Rules

- **Character Counter:** Appears subtly at bottom-left once input exceeds `1,600 / 2,000` characters (`API_FUNCTIONAL_SPECIFICATION.md` limit = `2000`).
- **Sensitive-Data Guardrail:** Client-side regex warning triggers if user types phrases matching personal PIN/OTP/NID (`আমার পিন`, `my otp is`). **Note:** Authoritative PII redaction occurs server-side in-memory (`DEC-025`); client does *not* claim on-device cryptographic redaction unless implemented.
- **Paste Button:** Calls `navigator.clipboard.readText()`. If permission denied, shows gentle inline hint: *"বক্সে চেপে ধরে 'Paste' নির্বাচন করুন।"*
- **Network Failure:** Preserves textarea content (`0` data loss), focuses retry button.
