# 29 — Service Status and Communication

`GET /api/v1/status` reports `operational` status and non-secret dependency configuration (`database`, `redis`, `auth`) with `Cache-Control: no-store`. Public incident notices require owner approval and never imply detection infallibility.
