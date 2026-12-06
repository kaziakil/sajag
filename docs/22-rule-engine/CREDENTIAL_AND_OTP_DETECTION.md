# Credential and OTP Detection

## Rule: `MSG-CRED-001` (`SIG-CRED-DISCLOSURE`)
- **Severity:** `high` | **Reliability:** `high`
- **Logic:** Requires BOTH a credential term (`otp`, `pin`, `password`, `passcode`, `পিন`, `ওটিপি`, `পাসওয়ার্ড`, `ভেরিফিকেশন কোড`) AND a disclosure/sharing verb (`দিন`, `পাঠান`, `শেয়ার করুন`, `din`, `pathan`, `send`, `share`, `enter`, `submit`), while **excluding** educational negation phrases (`never share`, `do not share`, `কখনো শেয়ার করবেন না`, `কাউকে দেবেন না`, `kokhono share korben na`).

## Privacy Guarantee
- Evaluates `preprocessed.redactedText` so raw numeric OTPs/PINs are already redacted before rule evaluation and never appear in `EvidenceItem.nonSensitiveContext`.
