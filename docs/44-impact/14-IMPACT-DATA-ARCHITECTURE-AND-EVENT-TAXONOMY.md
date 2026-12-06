# 14 — Impact Data Architecture and Event Taxonomy (`src/server/impact/metrics.ts`)

- **Approved Event Taxonomy:** `check_initiated`, `check_completed`, `result_viewed`, `evidence_expanded`, `recommendation_viewed`, `protective_action_acknowledged`, `feedback_submitted`, `report_submitted`, `learning_activity_completed`, `follow_up_survey_completed`.
- **Privacy Separation:** Operational analytics, detection evaluation datasets, user feedback, and research datasets remain strictly separated; zero raw message or URL content enters analytics events.
