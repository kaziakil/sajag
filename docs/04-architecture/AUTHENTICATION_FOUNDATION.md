# SAJAG (সজাগ) — Authentication Foundation

Documents the planned authentication architecture, compatibility considerations, and RBAC boundaries.

---

## 1. Approved Direction & Compatibility

- **Library:** **Better Auth** (subject to Stage 2/3 compatibility verification `DEC-006` against Next.js `16.x`, React `19.x`, and Drizzle ORM + Neon PostgreSQL).
- **Email Provider:** **Resend** for transactional verification/admin emails when needed.

---

## 2. Access & Privacy Principles

1. **Unauthenticated Public Checking:** Everyday users must **not** be forced to create an account or sign in to perform basic scam checks.
2. **Scoped Authentication:** Authentication is primarily required for:
   - Moderators and Administrators (human moderation queue, threat-intel publishing, audit logs, appeals).
   - Optional future registered user or institutional partner accounts.

---

## 3. Planned Integration Architecture

- **Server/Client Separation:** Auth configuration, session verification, and RBAC checks live strictly on the server (`src/server/security/`, Next.js Route Handlers, Server Components).
- **RBAC Roles (Planned):** `user`, `moderator`, `admin` — enforced at every privileged API and Server Action boundary.
- **Required Environment Variables:**
  - `BETTER_AUTH_SECRET` (≥ 32-character cryptographic secret, server-only)
  - `BETTER_AUTH_URL` (canonical app URL per environment)
  - `RESEND_API_KEY` (when email flows are enabled)

> **Current Status:** Prerequisites documented. Full registration, login, and admin auth implementation is deferred to Stage 4/5 after `DEC-006` verification.
