# Data Poisoning Protection

## Safeguards
`validate_dataset.py` enforces schema validation, checks for unredacted OTP/PIN/NID strings, and verifies `0` cross-split duplicates. User reports (`scam_reports`) and feedback (`user_feedback`) are never auto-ingested into training datasets.
