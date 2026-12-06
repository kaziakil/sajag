# Duplicate Detection and Correlation

## Cautious Matching (`findDuplicateReportCandidate`, `dedupFingerprint`)
- Computes a SHA-256 `dedupFingerprint` from the canonicalised URL or redacted description prefix.
- When `extractedUrl` matches an existing `scam_reports.extracted_url`, records `duplicateOfId` while preserving each report's provenance (`consentId`, `createdAt`).
- Never auto-merges reports and never treats duplicate report volume as proof of fraud.
