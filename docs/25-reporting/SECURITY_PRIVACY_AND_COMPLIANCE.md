# Security, Privacy, and Compliance

## Data Minimization & Provenance
- Stores `redactedContent` (secrets removed), stripped `extractedUrl`, `consentRecords` (`moderation_review`, optional `anonymised_research`), and `purgeAfter` (+90 days).
- Public status endpoint never exposes `redactedContent` or moderation notes.
- Local Bangladesh legal compliance requires verification by qualified local counsel.
