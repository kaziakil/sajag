# Participant Consent and Privacy — SAJAG

## 1. Informed Consent Principles
1. **Core vs. Optional Consent Separation:** Using the message/URL checker does **not** require consenting to threat-intelligence contribution or future model training.
2. **Proactive Secret Protection:** Client warning (`hasLikelySensitiveSecret`) and server redaction (`redactSensitiveTokens`) strip 10/13/17-digit NIDs and PIN/OTP/passwords before secondary storage or moderator review.
3. **Participant Rights:**
   - Withdraw from the pilot at any time without penalty.
   - Request data export (`/api/v1/dashboard/data/export`) or deletion (`/api/v1/dashboard/data/delete`) for account-linked records.
   - Decline optional feedback or research interviews.

## 2. Plain-Language Disclosures Required Before Stage B
- What is submitted, why it is processed, retention boundaries, who can review redacted reports (`moderator`/`admin` with MFA), and that `"No red flags found"` does **not** guarantee legitimacy.
