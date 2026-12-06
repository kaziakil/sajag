# 17 — Growth Analytics and KPI Framework

- **North-Star Metric:** Checks where the user explicitly reports changing or confirming a decision (`decisionOutcome: "changed" | "confirmed"`).
- **Funnel & Trust KPIs:** Activation (first completed check), Day-7/Day-30 retention, `Can't tell` rate, false-positive/negative complaints, and privacy complaints.
- **Privacy Governance:** Zero raw messages, zero sensitive URLs, zero fingerprinting, and strict separation from operational security logs (`redactLogMetadata` verified in `tests/unit/growth-seo-analytics.test.ts`).
