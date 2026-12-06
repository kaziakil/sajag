# SAJAG (সজাগ) — Request Validation & Input Security

| Field | Value |
| --- | --- |
| **Document ID** | `BE-07` |
| **Files** | `src/lib/validation/forms.ts`, `src/lib/security/sanitize.ts` |

---

## Validation & SSRF Controls

- Centralised Zod validation enforces length bounds (`10..2,000` chars message, `<= 2,048` URL), rejects `javascript:`/`file:`/`ftp:`/`data:`, and blocks private/loopback IP ranges (`localhost`, `127.*`, `10.*`, `192.168.*`, `172.16-31.*`, `::1`).
- **URL Safety Boundary:** Application server route handlers never fetch arbitrary user-submitted URLs directly (`DEC-022`).
- **Sensitive Input Policy:** Never log raw messages, OTPs, PINs, or passwords.
