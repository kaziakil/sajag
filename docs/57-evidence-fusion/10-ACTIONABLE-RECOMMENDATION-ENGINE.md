# 10 — Actionable Recommendation Engine

**Work Package:** `ST06-PH23-WP01`

`buildVerdictExplanation()` tailors `recommendedActions` to the verdict and input type (`message` vs. `url`): warning against OTP/PIN/money sharing, advising independent verification via official channels (never trusting phone numbers/links inside suspicious messages), and noting limitations on `no_red_flags_found` and `cant_tell`.
