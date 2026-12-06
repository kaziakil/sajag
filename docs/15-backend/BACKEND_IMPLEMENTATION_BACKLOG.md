# SAJAG (সজাগ) — Backend Implementation Backlog

| Field | Value |
| --- | --- |
| **Document ID** | `BE-17` |

---

## Stage 5 Feature Integration Backlog

| ID | Task | Dependency |
| :--- | :--- | :--- |
| `BE-B01` | Provision Neon PostgreSQL + Upstash Redis & run `pnpm db:migrate` | `DEC-012`, Owner approval |
| `BE-B02` | Implement Stage A deterministic rule engine & `POST /api/v1/analyze/message` | `BE-B01` |
| `BE-B03` | Implement static URL normaliser, allowlist & `POST /api/v1/analyze/url` | `BE-B01` |
| `BE-B04` | Implement PII redactor + `POST /api/v1/reports` & `POST /api/v1/feedback` | `BE-B01` |
| `BE-B05` | Integrate Better Auth MFA + RBAC for `/admin` moderation routes | `DEC-006`, `DEC-015` |
