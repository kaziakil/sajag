# User Feedback Integration

## Separation
`user_feedback` (`POST /api/v1/feedback`) and `scam_reports` (`POST /api/v1/reports`) remain distinct tables and APIs. Feedback never alters automated verdicts, and reports can optionally link `analysisRefId` (`?ref=`) without copying raw secrets.
