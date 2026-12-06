# 10 — Threat Intelligence Interoperability

- **Comparison:** STIX 2.1 / TAXII 2.1 provide strong standard schemas for indicators and provenance; MISP fits CERT communities; structured JSON feeds are simplest for fintech/bank consumers.
- **Recommendation:** Retain SAJAG's canonical internal intelligence schema (`intel-1.0.0`) and add a lightweight STIX 2.1 JSON export/import adapter only when a concrete partner (e.g., CIRT/CERT) requires it. Never assign threat-actor attribution without verified evidence.
