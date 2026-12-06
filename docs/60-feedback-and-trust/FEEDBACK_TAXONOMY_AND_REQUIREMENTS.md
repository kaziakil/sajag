# Feedback Taxonomy and Requirements

Supports structured result feedback (`helpful`, `decisionOutcome`: `"changed"` | `"confirmed"` | `"unsure"`, `category`: `"correct_assessment"` | `"unclear_or_incorrect"`, optional redacted `note` max 300 chars) and separate intelligence correction appeals (`POST /api/v1/intelligence/correction`).
