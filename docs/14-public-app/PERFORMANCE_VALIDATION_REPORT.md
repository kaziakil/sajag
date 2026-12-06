# SAJAG (সজাগ) — Performance Validation Report

| Field | Value |
| --- | --- |
| **Document ID** | `PUB-APP-10` |

---

## Observed Build & Performance Baseline

- **`next build`:** Compiled in `720ms`, generating `12/12` static/prerendered pages across `13` total App Router routes.
- **Optimisations Applied:** Self-hosted `next/font/google` (`display: "swap"`), zero raster hero images (inline SVG *Watchful Lens* mark), and zero heavy third-party analytics/chart scripts.
- **Pending Measurement:** Real-device 3G/4G Lighthouse LCP/INP audit against a deployed preview URL (`DEC-012`).
