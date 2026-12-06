# SAJAG (সজাগ) — Authentication API Reference

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-11` |
| **Handler** | `src/app/api/auth/[...all]/route.ts` |

---

## Endpoints

- Handled via Better Auth `toNextJsHandler(getAuth())` under `/api/auth/*` (`/api/auth/sign-in/email`, `/api/auth/sign-out`, `/api/auth/get-session`, `/api/auth/two-factor/*`).
- Returns `503 SERVICE_UNAVAILABLE` when `DATABASE_URL` or `BETTER_AUTH_SECRET` is unconfigured, and `429 RATE_LIMITED` when rate limits trigger.
