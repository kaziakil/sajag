# Database and API Contracts

- `POST /api/v1/feedback` (`analysisId` UUID, `decisionOutcome`, `helpful`, `category`, `note` max 300 chars) -> `201 { recorded: true }` or `503` if `DATABASE_URL` unconfigured.
- `GET`/`PATCH /api/v1/dashboard/notifications` -> notification list + preferences.
- `GET`/`PATCH /api/v1/dashboard/settings` -> profile, preferred language (`bn`/`en`), `researchContribution` consent.
- `GET /api/v1/dashboard/data/export` & `POST /api/v1/dashboard/data/delete` -> user data portability & deletion.
