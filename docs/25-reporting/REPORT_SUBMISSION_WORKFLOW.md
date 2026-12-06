# Report Submission Workflow

## Entry Points
- Standalone: `/report`
- From result dashboard: `/report?ref=<analysisId>` (carries reference ID only, never auto-copying raw sensitive text)
- From URL context: `/report?url=<...>`

## Stages
Category selection -> Channel selection -> Optional claimed organisation -> Plain-language description with live PII hint -> Optional URL & incident date -> Impact/help guidance -> Explicit moderation consent -> `POST /api/v1/reports` -> Honest confirmation card.
