# SAJAG (সজাগ) — Form Validation & Input Standards

| Field | Value |
| --- | --- |
| **Document ID** | `FE-10` |
| **Files** | `src/lib/validation/forms.ts`, `src/components/ui/input.tsx`, `textarea.tsx`, `label.tsx` |

---

## Validation & Privacy Rules

- **Zod Schemas (`src/lib/validation/forms.ts`):**
  - `messageInputSchema`: `10..2,000` characters (`MESSAGE_MIN_LENGTH`, `MESSAGE_MAX_LENGTH`).
  - `urlInputSchema`: `1..2,048` chars, blocks `javascript:`/`file:`/`ftp:`/`data:`, normalises missing `https://`, and rejects `localhost`/`127.*`/`10.*`/`192.168.*`/`172.16-31.*`.
  - `reportFormSchema`: enforces `consentModeration: z.literal(true)`.
- **Privacy Guardrails:** Never log submitted message text, never persist sensitive inputs in `localStorage` or URL query parameters, and never ask for OTPs/PINs.
