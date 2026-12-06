# SAJAG (সজাগ) — Text Preprocessing Architecture

| Field | Value |
| --- | --- |
| **Document ID** | `PREP-01` |
| **Work Package** | `ST05-PH05-WP01` (Prompt 28) |
| **Version** | `preproc-1.0.0` (`src/server/preprocessing/`) |

---

## Modular Pipeline

`Raw Input → Zod Validation → Unicode Normalisation (NFC) → Language/Script ID → Sensitive-Data Detection & Redaction → Structural Feature & Entity Extraction → PreprocessedMessage`

Runs synchronously in TypeScript inside SAJAG's modular monolith (`POST /api/v1/analyze/message`) with zero external NLP microservices or raw-text persistence.
