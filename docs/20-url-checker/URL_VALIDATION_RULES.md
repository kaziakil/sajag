# SAJAG (সজাগ) — URL Validation Rules

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-03` |
| **Schema** | `urlInputSchema` (`src/lib/validation/forms.ts`) |

---

## Validation Rules

- Rejects empty input, `> 2,048` chars, `javascript:`/`file:`/`ftp:`/`data:` schemes, malformed hostnames, and private/loopback/metadata IPs (`localhost`, `127.*`, `10.*`, `192.168.*`, `169.254.*`, `172.16-31.*`, `::1`).
- Missing scheme is interpreted as `https://` only with explicit inline UI notice.
