# User Feedback and Corrections

## 1. Integration with Results & Threat Intelligence
From `/dashboard/history/[id]` and `/dashboard/reports/[id]`, authenticated users can navigate to `/report` or `/intelligence/correction` to submit feedback or request a correction if a verdict or indicator appears inaccurate.

## 2. Feedback Isolation
User-submitted feedback enters the existing moderation/correction pipeline (`POST /api/v1/feedback` / `POST /api/v1/intelligence/correction`) without altering live verdicts unilaterally.
