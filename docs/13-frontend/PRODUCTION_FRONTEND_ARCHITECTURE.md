# SAJAG (সজাগ) — Production Frontend Architecture

| Field | Value |
| --- | --- |
| **Document ID** | `FE-02` |
| **Core Stack** | Next.js `16.5.0` • React `19.3.1` • TypeScript `5.9.3` (strict) • Tailwind CSS `4.3.5` • Zod `4.6.7` • `lucide-react` `1.88.0` • `motion` `15.0.1` |

---

## Architectural Boundaries

1. **Server vs. Client Separation:** Server-only modules (`src/db/`, `parseServerEnv`) remain strictly isolated from `"use client"` components.
2. **Presentation vs. Domain/API:** UI primitives (`src/components/ui/`) accept typed props and contain zero business logic or network calls.
3. **Typed API Boundary (`src/lib/api/client.ts`):** All future backend communication routes through `apiRequest<T>()` with `Cache-Control: no-store`, `AbortSignal` support, and `apiErrorSchema` Zod parsing.
4. **Zero Unapproved Dependencies:** Uses existing installed packages (`@radix-ui/react-slot`, `class-variance-authority`, `clsx`, `tailwind-merge`, `zod`, `lucide-react`, `motion`) with zero new runtime dependencies added.
