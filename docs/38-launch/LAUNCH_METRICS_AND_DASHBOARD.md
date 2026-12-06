# Launch Metrics and Dashboard

- **Adoption:** Visitors, active users, repeat usage, Android installs (once published).
- **Usage:** Message vs URL checks, language distribution (`bn`/`bl`/`en`/`mixed`), verdict distribution, reports submitted.
- **Quality & Trust:** Incorrect-verdict reports, benchmark precision/recall/FP rate, user-reported decision changes (`decisionOutcome: "changed" | "confirmed"`), privacy complaints.
- **Operations:** Uptime, API latency, 5xx rate, DB/Redis errors, ML fallback rate, cost per check.
- **Privacy Rule:** Zero raw message bodies, sensitive URLs, OTPs, or session tokens in analytics.
