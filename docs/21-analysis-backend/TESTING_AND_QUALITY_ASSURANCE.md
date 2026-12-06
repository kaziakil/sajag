# Testing and Quality Assurance

## Automated Test Coverage
1. **Unit Tests (`tests/unit/analysis-orchestrator.test.ts`)**:
   - Lifecycle state machine: valid forward transitions and rejection of invalid/skipped transitions via `canTransition` / `assertValidTransition`.
   - Unified orchestrator (`orchestrateAnalysis`): message and URL orchestration returning `awaiting_engine`, `pending_integration`, UUIDs, and asserting `globalThis.fetch` is never called.
   - Retrieval endpoints (`GET /api/v1/analysis/[id]/status` and `GET /api/v1/results/[id]`): `400 VALIDATION_ERROR` on malformed UUIDs and `503 SERVICE_UNAVAILABLE` on valid UUIDs when `DATABASE_URL` is unconfigured.
2. **Existing Regression Suites**:
   - `tests/unit/message-check.test.ts`, `tests/unit/url-check.test.ts`, `tests/unit/preprocessing.test.ts`, and full Vitest suite (`44/44` passing).
   - End-to-end Playwright suite (`tests/e2e/`) verifying `/check/message`, `/check/url`, and honest `501` UI handling.
3. **Static Checks**:
   - `pnpm typecheck` (`tsc --noEmit`), `pnpm lint` (`eslint .`), and `pnpm build` (`next build`).
