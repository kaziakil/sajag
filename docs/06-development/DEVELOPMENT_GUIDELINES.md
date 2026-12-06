# SAJAG (সজাগ) — Development Guidelines

These guidelines establish coding standards, architectural boundaries, testing expectations, and security/privacy rules for all SAJAG development.

---

## 1. Coding Standards & Conventions

- **TypeScript Strict Mode:** `"strict": true` is mandatory. Avoid `any`; model domain types and API contracts explicitly.
- **Input Validation:** Validate all external inputs (API requests, query params, webhooks, environment variables) at the boundary using **Zod**.
- **Server-First Next.js:**
  - Default to **React Server Components (RSC)**.
  - Add `'use client'` only at leaf/interactive components that require browser state, event handlers, or animations.
  - Mark server-only modules with `import 'server-only'` where appropriate to prevent accidental client bundling.
- **Error Handling:** Return structured, predictable API error responses without leaking stack traces, internal URLs, or database details.

---

## 2. Planned Workspace & Module Organisation

*(To be scaffolded in Stage 4 — do not create premature placeholder code in Stage 1.)*

```text
SAJAG/
├── docs/                  # Governance, architecture, research, and reports
├── src/                   # (Stage 4+) Next.js App Router application
│   ├── app/               # Routes, layouts, Route Handlers (API)
│   ├── components/        # Reusable UI components (ui/ for shadcn, domain/ for SAJAG)
│   ├── lib/               # Shared utilities, env validation, db/redis clients
│   ├── server/            # Modular monolith domain services (detection, intel, moderation)
│   └── types/             # Shared TypeScript interfaces & Zod schemas
├── ml/                    # (Stage 5+) Python ML evaluation & FastAPI inference service
└── tests/                 # Unit, integration, and Playwright E2E tests
```

---

## 3. Security, Privacy & Responsible Coding Rules

1. **Zero Secret/PII Logging:** Never log raw user-submitted messages, phone numbers, URLs containing tokens, OTPs, PINs, or passwords.
2. **Never Request Credentials:** UI and APIs must never ask users for OTPs, PINs, or passwords.
3. **Data Minimisation & Redaction:** Do not persist raw user submissions by default. Any data retained for approved moderation or intelligence workflows must undergo PII redaction first.
4. **Separation of Concerns:** User submission records must remain logically and structurally separated from published threat-intelligence records.
5. **SSRF-Safe URL Handling:** Never fetch user-supplied URLs directly from Next.js Route Handlers without passing through the isolated, SSRF-hardened inspection boundary.
6. **Auditability:** Administrative and moderation actions (publish, reject, correct, appeal) must produce immutable audit log entries.

---

## 4. Testing & Quality Requirements

### Test Pyramid
- **Unit & Service Tests (Vitest):** Required for all deterministic detection rules, PII redaction, URL validation, and domain services.
- **Component Tests (React Testing Library):** Required for interactive forms, verdict displays, and error/loading states.
- **End-to-End Tests (Playwright):** Required for critical user journeys (message/link check, all 4 verdicts, reporting flow, error/rate-limit states).
- **Accessibility & Performance (axe-core & Lighthouse CI):** Automated checks in CI.

### Quality Targets (Non-Negotiable Pre-Launch Goals)
- **LCP:** ≤ 2.5 seconds
- **INP:** ≤ 200 milliseconds
- **CLS:** ≤ 0.1
- **Accessibility:** WCAG 2.2 AA
- **Lighthouse Performance:** ≥ 90
- **Lighthouse Accessibility:** ≥ 95

---

## 5. Documentation & Change Discipline

- Update [DECISION_LOG.md](../01-governance/DECISION_LOG.md) when making or proposing architectural choices.
- Update [PROJECT_STATUS.md](../01-governance/PROJECT_STATUS.md) at the end of every work package.
- Keep comments concise and focused on *why*, not *what*.
- Write clear docstrings for public functions, domain services, and complex heuristics.
