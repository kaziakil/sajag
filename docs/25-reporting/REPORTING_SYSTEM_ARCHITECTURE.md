# Reporting System Architecture — SAJAG

## Overview
SAJAG's scam reporting system (`src/server/reporting/`, `src/server/repositories/reports.ts`, `src/app/api/v1/reports/`, `src/app/report/page.tsx`) replaces all mock submission behaviour with a privacy-first, transactionally persisted reporting pipeline.

## Separation of Concerns
User-submitted reports (`scam_reports`) are strictly separated from automated analysis results (`analysis_records`), user feedback (`user_feedback`), moderation decisions, and public threat intelligence.
