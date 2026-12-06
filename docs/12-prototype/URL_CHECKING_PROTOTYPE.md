# SAJAG (সজাগ) — URL Checking Prototype

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-05` |
| **Component** | `src/components/checker/checker-workspace.tsx` (`mode="url"`) + `runMockUrlAnalysis` |

---

## Implemented Behaviour & Safety

- **Validation:** Checks empty URL, rejects `javascript:`/`file:`/`ftp:`/`data:` schemes, blocks `localhost`/`127.*`/`192.168.*`/`10.*`, detects multi-word sentences and offers 1-tap `Switch to Message Mode`, and normalises missing `https://` for synthetic inspection.
- **Safety Guarantees:** Never opens, fetches, or embeds external URLs; renders inspected domains strictly in non-clickable defanged monospace (`example[.]com`) using reserved `.com`/`.invalid` test domains.
- **Synthetic Samples:** Covers Lookalike Sample (`likely_scam`), Unknown Shortlink (`suspicious`), Reserved Example Domain (`no_red_flags_found`), and Unreachable Sample (`cant_tell`).
