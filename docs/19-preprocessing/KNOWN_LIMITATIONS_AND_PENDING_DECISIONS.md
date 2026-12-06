# SAJAG (সজাগ) — Known Limitations & Pending Decisions

| Field | Value |
| --- | --- |
| **Document ID** | `PREP-15` |

---

## Limitations & Pending Decisions

- Regex-based sensitive-data detection cannot guarantee 100% recall on arbitrary unstructured secrets.
- Short Latin messages without known Banglish vocabulary cues classify as `english` or `uncertain`.
- Detection verdicts remain deferred to Stage A rule engine integration (`Prompt 29+`).
