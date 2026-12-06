# Privacy-Aware Evidence Collection

## Redaction (`prepareSanitisedReport`)
- Runs `redactSensitiveTokens` on `description` prior to database persistence so raw OTPs, PINs, passwords, NIDs, emails, and phone numbers are redacted into `redactedContent`.
- Strips query strings and fragments from `suspiciousUrl` before storing `extractedUrl`.
- Preserves 90-day `purgeAfter` retention window on `scam_reports`.
