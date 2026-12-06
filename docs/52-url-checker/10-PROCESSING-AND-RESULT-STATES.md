# 10 — Processing and Result States

**Work Package:** `ST06-PH18-WP01`

Supports idle, validating, submitting, completed (4 approved verdicts via `VerdictResultCard`), failed, rate-limited (`429`), and unavailable (`503`) states. Network/API failures never degrade into `"No red flags found"`.
