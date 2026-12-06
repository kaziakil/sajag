# SAJAG (সজাগ) — Known Limitations & Pending Decisions

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-17` |

---

## Limitations & Pending Decisions

- Live URL reputation lookups and Stage A URL risk verdicts remain pending Stage 5 detection-engine integration.
- Shortener redirect expansion is intentionally deferred to an isolated SSRF-safe worker.
- Upstash Redis live `429` enforcement awaits `DEC-012` provisioning.
