# Abuse Prevention and Security

- `POST /api/v1/reports` enforces rate limiting, Zod validation, and non-guessable UUID report references.
- `GET /api/v1/reports/[id]/status` exposes only minimal status metadata without raw descriptions or internal moderator notes.
- File attachments remain disabled in MVP (`v1.0.0-rc.1`) to avoid insecure upload surfaces.
