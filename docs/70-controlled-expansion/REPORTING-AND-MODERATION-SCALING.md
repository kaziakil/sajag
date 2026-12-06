# Reporting and Moderation Scaling — SAJAG

- **Verified Safeguards (`reporting.test.ts`, `admin-workspace.test.ts`):** Reports enter `pending_review`; duplicate detection and `moderator`/`admin` role separation prevent report-volume auto-publication or coordinated abuse from polluting public threat intelligence.
- **Scaling Gap:** Real reviewer turnaround time and queue backlog behavior under Cohort 2 (`200–300`) or Cohort 3 (`500–1,000`) load cannot be measured until `DEC-012` staging and Stage B/C moderation run.
