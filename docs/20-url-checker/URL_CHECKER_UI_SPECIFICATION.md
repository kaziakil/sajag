# SAJAG (সজাগ) — URL Checker UI Specification

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-02` |
| **Component** | `src/features/url-check/url-checker-form.tsx` |

---

## UI Capabilities

- Bilingual heading, monospace `Input` (`2,048` max chars), `Paste` & `Clear` buttons (`44×44px`), explicit notice when missing `https://` is interpreted as HTTPS, `http://` caution alert, sensitive query-parameter warning banner, cross-link to `/check/message`, and `AbortController` cancellation.
