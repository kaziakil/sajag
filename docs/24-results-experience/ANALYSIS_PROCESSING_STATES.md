# Analysis Processing States

## Status Distinction
`ResultPageClient` (`src/components/results/ResultPageClient.tsx`) and checker forms distinguish:
- `ready` (`completed` assessment rendered via `ResultDashboard`)
- `invalid_id` (malformed UUID)
- `not_found` (expired or missing record)
- `storage_unconfigured` (missing `DATABASE_URL` in preview)
- Network / rate-limit errors with retry controls on checker forms.
