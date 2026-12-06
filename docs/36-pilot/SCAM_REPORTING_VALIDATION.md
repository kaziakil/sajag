# Scam Reporting Validation

- **Workflows:** Both standalone (`/report`) and result-linked (`/report?analysisRefId=...`) reporting tested, with mandatory moderation consent and PII redaction.
- **Moderation Safeguards:** Reports enter unverified queue (`user_reported`), duplicate reports do not auto-publish or inflate public confidence, and high-impact publications require separate-duty approval.
