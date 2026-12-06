# Result Experience Architecture — SAJAG

## Overview
SAJAG's production results experience (`src/components/results/` + `src/app/results/[id]/page.tsx`) renders authoritative `VerdictAssessment` payloads from the backend verdict engine (`policy-1.0.0`) without duplicating verdict logic in the browser.

## Shared Modular Architecture
Both inline check flows (`/check/message`, `/check/url`) and persisted lookups (`/results/[id]`) render the same `ResultDashboard` component composed of:
- `VerdictSummary`: 4-tier verdict badge, icon, headline, status, and non-guarantee reminder.
- `AssessmentExplanation`: 3-part plain-language reasoning + limitations.
- `RecommendedActions`: Prioritised Bangla/English next steps.
- `EvidenceList`: Category-grouped warning signs with severity, reliability, and limitations.
- `ResultFeedbackSection`: Optional `POST /api/v1/feedback` widget.
