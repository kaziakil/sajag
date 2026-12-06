# Intelligence Sharing Governance — SAJAG

## 1. Classification & Sharing Rules
| Category | Shareable With Partners? | Conditions |
| :--- | :---: | :--- |
| **Public Verified Intelligence** | Yes | Provenance, verification timestamp, expiry, and revocation metadata included |
| **Restricted Partner Intelligence** | Conditionally | Under signed data-sharing agreement; zero PII |
| **Intelligence Candidates** | No | Internal verification queue only (`status: "candidate"`) |
| **Unverified User Reports / Raw Allegations** | No | Never distributed via partner feeds |
| **Confidential Source / PII** | No | Strictly internal & redacted |

## 2. Interoperability Standards
- **Source of Truth:** Canonical SAJAG PostgreSQL intelligence schema (`src/db/schema/intelligence.ts`).
- **Export Mapping (Future):** STIX 2.1 / TAXII 2.1 export adapters may be layered on top of verified indicators only when a specific partner integration requires them (not adopted merely for branding).
