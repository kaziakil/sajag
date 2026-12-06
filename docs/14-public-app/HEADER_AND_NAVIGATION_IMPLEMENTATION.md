# SAJAG (সজাগ) — Header & Navigation Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `PUB-APP-03` |
| **Component** | `src/components/layout/site-header.tsx` |

---

## Header & Mobile Drawer Behaviour

- **Brand Anchor:** `SajagLogoMark` (*Watchful Lens*) + `সজাগ | SAJAG` linking to `/`.
- **Primary Links (`lg:flex`):** `Home` (`/`), `Check Message` (`/check/message`), `Check Link` (`/check/url`), `Report` (`/report`), `Awareness` (`/learn`), `About` (`/about`) with `aria-current="page"` active styling.
- **Language Toggle:** `বাংলা | EN` segmented button (`44×44px`) visible at all viewports.
- **Mobile Drawer (`< 1024px`):** `role="dialog"`, `aria-modal="true"`, focuses close button on open, dismisses via `Esc` or backdrop click, and restores focus to the menu trigger button.
