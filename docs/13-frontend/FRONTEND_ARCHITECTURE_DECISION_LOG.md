# SAJAG (সজাগ) — Frontend Architecture Decision Log

| Field | Value |
| --- | --- |
| **Document ID** | `FE-19` |

---

## Decisions Recorded (`DEC-039`–`DEC-041`)

| ID | Topic | Decision | Rationale | Status |
| :--- | :--- | :--- | :--- | :--- |
| **`DEC-039`** | Prototype Mock Isolation | Keep `src/lib/mock-services/` isolated alongside `src/lib/api/client.ts` (`apiRequest`) until Stage 5 APIs are built. | Avoids dead UI while keeping production API boundary clean and typed. | **Proposed** |
| **`DEC-040`** | Dependency Discipline | Zero new npm packages added beyond existing `package.json`; built accessible `Dialog`, `Input`, `Textarea`, `EmptyState`, `ErrorState` cleanly. | Minimises bundle weight and supply-chain surface. | **Proposed** |
| **`DEC-041`** | SEO & Indexing Guardrails | Added `src/app/robots.ts` (disallow `/admin`, `/api/`) & `src/app/sitemap.ts` (public static routes only). | Prevents indexing of private/admin endpoints. | **Proposed** |
