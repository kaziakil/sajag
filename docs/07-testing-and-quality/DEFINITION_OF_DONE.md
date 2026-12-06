# SAJAG (সজাগ) — Definition of Done (DoD)

A work package may be marked `Completed` **only** when all applicable criteria below are satisfied and verified. For criteria that do not apply to a given task (e.g., documentation-only or research tasks), explicitly mark them **N/A** in the completion report rather than claiming unexecuted checks passed.

---

## 1. Code Quality
- Implementation follows [DEVELOPMENT_GUIDELINES.md](../06-development/DEVELOPMENT_GUIDELINES.md) and approved architecture.
- No unnecessary duplicate logic or premature abstractions.
- TypeScript strict-mode checks (`tsc --noEmit`) pass with zero errors.
- Linting and formatting checks pass.
- Error handling is structured and non-leaking.
- No secrets, tokens, or hardcoded production credentials exist in code or client bundles.

## 2. Functionality
- All required behaviours and acceptance criteria work as specified.
- Relevant edge cases (empty inputs, malformed URLs, mixed Bangla/Banglish/English) are handled.
- Existing functionality is not unintentionally broken.

## 3. Testing
- Relevant automated tests (Vitest, React Testing Library, Playwright) are written or updated.
- Applicable tests have been executed after the final edit.
- All failures are resolved or explicitly documented (critical defects must be resolved).

## 4. UX & Accessibility
- Mobile-first responsive behaviour verified across mobile, tablet, and desktop where applicable.
- Interactive elements work via keyboard and screen readers (`axe-core` / WCAG 2.2 AA).
- Loading, empty, error, rate-limit, and all 4 verdict states are handled.
- Visual changes align with the approved design system and Bangla/Latin typography rules.

## 5. Security & Privacy
- External inputs are validated with Zod at boundaries.
- Role-based access controls (RBAC) are enforced for admin/moderation routes.
- No OTPs, PINs, or passwords are requested; PII is redacted before secondary use.
- Application logs never contain raw user-submitted messages or sensitive identifiers.
- SSRF and abuse/rate-limiting protections are enforced where applicable.

## 6. Documentation
- Affected architecture, API, schema, UI, or security docs are updated.
- New environment variables or setup requirements are documented.
- Significant decisions are recorded in [DECISION_LOG.md](../01-governance/DECISION_LOG.md) and risks in [RISK_REGISTER.md](../01-governance/RISK_REGISTER.md).
- [PROJECT_STATUS.md](../01-governance/PROJECT_STATUS.md) and [PROJECT_CONTEXT_HANDOVER.md](../01-governance/PROJECT_CONTEXT_HANDOVER.md) are updated.

## 7. Deployment
- Production/Next.js build checks pass cleanly.
- Vercel Preview deployment is verified when applicable.
- Environment-specific configuration is isolated across Development, Preview, and Production.
