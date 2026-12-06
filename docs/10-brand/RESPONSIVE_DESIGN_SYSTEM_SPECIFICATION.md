# SAJAG (সজাগ) — Responsive Design System Specification

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-11` |
| **Status** | Proposed Specification (Pending Owner Approval) |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |
| **Alignment** | [RESPONSIVE_AND_MOBILE_FIRST_UX_SPECIFICATION.md](file:///Users/kazi/Projects/SAJAG/docs/09-ux/RESPONSIVE_AND_MOBILE_FIRST_UX_SPECIFICATION.md) |

---

## 1. Breakpoints & Container Behaviour

| Tier | Min Width | Container Max Width | Horizontal Padding | Grid Columns |
| --- | :---: | :---: | :---: | :---: |
| **Small Mobile** | `320px – 359px` | `100%` | `12px` | `1` |
| **Standard Mobile (Baseline)** | `360px` | `100%` | `16px` | `1` |
| **Large Mobile** | `480px` | `100%` | `20px` | `1` (2-col chips) |
| **Tablet** | `768px` | `720px` | `24px` | `2` (`/learn` cards) |
| **Desktop** | `1024px` | `960px` (`768px` checker) | `32px` | `3` (`/learn` cards) |
| **Wide Desktop** | `1280px` | `1120px` (`1280px` `/admin`) | `32px` | `3` / Admin split |

---

## 2. Component & Layout Adaptation Rules

- **Zero Horizontal Overflow:** All pasted URLs/Banglish strings use `overflow-wrap: anywhere`. Admin tables use explicit `overflow-x: auto` wrappers.
- **Navigation:** Drawer menu below `768px`; inline horizontal links at `≥ 768px`. Language toggle (`বাংলা | EN`) remains visible in the header at **every** breakpoint.
- **Modals & Drawers:** Render as full-width bottom sheets on mobile (`< 640px`) and centred dialogs (`max-width: 520px`) on tablet/desktop.
- **Typography Scaling:** Body copy stays `16px` across all breakpoints (`Noto Sans Bengali` legibility floor); only `Display` (`28px → 36px`) and `H1` (`24px → 30px`) scale up on desktop.
