# SAJAG (সজাগ) — Responsive Wireframe Specification

| Field | Value |
| --- | --- |
| **Document ID** | `WF-16` |
| **Baseline** | `360px` Android Mobile (`3G/4G`) → `768px` Tablet → `1024px+` Desktop |

---

## Screen-by-Screen Responsive Matrix

| Screen Group | Mobile (`320px–767px`) | Tablet (`768px–1023px`) | Desktop (`≥ 1024px`) |
| --- | --- | --- | --- |
| **Shell (`PUB-SHELL`)** | Hamburger drawer (`[☰]`), visible `বাংলা \| EN` | Inline top nav links | `1120px` max container, inline nav |
| **Checker (`PUB-001`, `CHK-001/002`)** | Single col, `16px` padding, full-width `48px` CTA | `720px` centred card | `768px` centred workspace |
| **Verdicts (`RES-001`–`004`)** | Stacked: Badge → Evidence → Actions → Limits | Stacked `720px` card | Optional 2-col Evidence + Actions inside `768px` card |
| **Report (`RPT-001`)** | Stacked chips, full-width submit | `640px` centred form | `640px` centred form |
| **Awareness (`LRN-001/002`)** | 1-col guide cards | 2-col guide cards | 3-col cards (`LRN-001`), `65ch` prose (`LRN-002`) |
| **Admin (`ADM-001`–`008`)** | Not primary target; drawer nav + scrollable tables | Drawer sidebar + stacked `ADM-004` | Fixed sidebar + split-pane `ADM-004` |

**Device & Network Safeguards:** `16px` minimum Bangla body text (prevents mobile zoom & aids large-text settings), `overflow-wrap: anywhere` for long URLs, `LCP ≤ 2.5s`, and zero heavy images on critical path.
