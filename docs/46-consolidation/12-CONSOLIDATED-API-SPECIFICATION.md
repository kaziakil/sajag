# 12 — Consolidated API Specification (`/api/v1/*`)

- **Envelope Standard (`src/lib/validation/api.ts`):** `{ ok: true, data }` / `{ ok: false, error: { code, message } }` with `Cache-Control: no-store`.
- **Public Endpoints:** `POST /api/v1/analyze/{message,url}`, `GET /api/v1/results/[id]`, `POST /api/v1/reports`, `POST /api/v1/feedback`, `GET /api/v1/intelligence`, `GET /api/v1/awareness`, `GET /api/v1/health*`, `GET /api/v1/status`.
- **Protected Endpoints (`401`/`403`):** `/api/v1/dashboard/{overview,saved,notifications,settings,data/export,data/delete}`, `/api/v1/admin/{overview,audit-logs,system-health}`, `/api/internal/ml/classify`.
