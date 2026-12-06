# SAJAG (সজাগ) — Frontend Performance Standards

| Field | Value |
| --- | --- |
| **Document ID** | `FE-13` |

---

## Optimisation Controls & Observed Build

- **Font Loading:** `Noto Sans Bengali`, `Inter`, and `Geist Mono` self-hosted via `next/font/google` (`display: "swap"`).
- **Bundle Restraint:** Zero heavy charting/UI bloatware added; SVG *Watchful Lens* mark replaces raster hero assets; static routes prerendered via `next build` (`10/10` static/prerendered pages).
- **Private Data Cache Policy:** `apiRequest` enforces `cache: "no-store"` so private/ephemeral analysis responses are never cached.
- **Pending Verification:** Real-device 3G/4G Lighthouse LCP (`≤ 2.5s`) and INP (`≤ 200ms`) measurements remain to be run against a deployed preview.
