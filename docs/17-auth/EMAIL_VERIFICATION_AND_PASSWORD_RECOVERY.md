# SAJAG (সজাগ) — Email Verification & Password Recovery

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-05` |

---

## Policy & Delivery Status

- `requireEmailVerification: true` and `minPasswordLength: 12` are configured in `src/server/auth/index.ts`.
- **Email Provider (`RESEND_API_KEY`):** Slot defined in `.env.example` and `src/config/env.ts`; live Resend delivery adapter is blocked until sender domain and `RESEND_API_KEY` are provisioned (`DEC-012`).
- **No Unverified Sender Addresses:** Zero hardcoded personal/unverified emails exist in code.
