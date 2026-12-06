# SAJAG (সজাগ) — Registration & Login Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-04` |
| **Route** | `/admin/login` (`src/app/admin/login/page.tsx`) |

---

## Staff Login & Registration Scope

- **Public Registration:** Intentionally omitted for MVP (`DEC-015` anonymous-first). Staff accounts are provisioned administratively.
- **Staff Sign-In (`/admin/login`):** Bilingual (`bn`/`en`) form using `authClient.signIn.email()`, `minLength={12}`, generic non-enumerating error copy, safe relative redirect validation (`isSafeRelativeRedirect`), and explicit reminder that public users need no login.
