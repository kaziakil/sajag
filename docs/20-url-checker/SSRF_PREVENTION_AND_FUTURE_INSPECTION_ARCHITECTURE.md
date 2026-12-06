# SAJAG (সজাগ) — SSRF Prevention & Future Inspection Architecture

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-11` |

---

## Current Safeguards & Future Worker Blueprint

- **MVP / Current:** Zero outbound `fetch()`, zero DNS lookup, zero redirect following, zero external website previews; `isPrivateOrLocalHostname()` blocks `localhost`, `127.*`, `10.*`, `192.168.*`, `169.254.*`, `172.16-31.*`, `::1`.
- **Future Isolated Worker (Deferred):** Must run in an isolated network sandbox with DNS-rebinding protection, IPv4/IPv6 CIDR validation on every redirect hop, strict timeouts/size limits, and zero access to DB/auth secrets.
