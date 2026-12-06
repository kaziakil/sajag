# SAJAG (সজাগ) — Reusable UI Component Specification

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-08` |
| **Status** | Proposed Specification (Pending Owner Approval — `DEC-033`) |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |
| **Target Stack** | React + TypeScript + Tailwind CSS v4 + shadcn/ui + Radix UI + Lucide |

---

## 1. Component Architecture & Standard States

Every interactive component implements deterministic states where applicable:
`default` | `hover` | `focus-visible` (`2px solid #0F766E`, `2px` offset) | `active` | `disabled` (`opacity-50`, `cursor-not-allowed`) | `loading` | `error` (`border-danger`, `aria-invalid="true"`) | `success`.

---

## 2. Core Component Families

### 2.1 Navigation Components
- **Header (`SiteHeader`):** `56px` mobile / `64px` desktop, `#FFFFFF` surface, `1px` bottom `#E2E8F0` border, horizontal logo lockup left, 3–4 links (`Check`, `Report`, `Scam Guides`, `Privacy`), `বাংলা | EN` pill toggle (`44×44px`), mobile slide-over drawer via Radix `Dialog`.
- **Tabs (`ModeTabs`):** Segmented pill switcher (`মেসেজ চেক করুন` / `লিংক চেক করুন`), `44px` height, `radius.md`, active state `#0F2942` text on `#FFFFFF` with `shadow.subtle`.
- **Footer & Breadcrumbs:** Compact neutral footer (`#F8FAFC`); breadcrumbs (`14px` muted text) on `/learn/[slug]` and `/admin/*`.

### 2.2 Input Components
- **Check Textarea (`MessageInput`):** `132px` min-height, `16px` Bangla body, `#FFFFFF` surface, `#CBD5E1` border (`#0F766E` on focus), bottom-right/top-right `Paste` and `Clear` ghost buttons (`44px` hit target).
- **URL Input (`UrlInput`):** `44px` height, `Geist Mono` `15px` input text, auto-trims whitespace.
- **Select, Checkbox, Radio, Toggle, Search:** Built on Radix UI primitives (`>= 44×44px` clickable label wrapper on mobile), visible `<label>` always required.

### 2.3 Action Components
- **Primary Button:** `#0F2942` fill, `#FFFFFF` text, `48px` (`lg`) / `44px` (`md`), `radius.md`, full-width on mobile `< 640px`.
- **Secondary Button:** `#FFFFFF` fill, `1px solid #CBD5E1`, `#0F172A` text.
- **Tertiary / Ghost Button:** Transparent, `#0F766E` or `#334155` text, `#F1F5F9` hover.
- **Destructive Button (Admin only):** `#991B1B` fill (reject/delete actions with confirmation modal).
- **Icon Button:** `44×44px` minimum touch target, mandatory `aria-label`.

### 2.4 Feedback & Content Components
- **Alert / Inline Validation / Toast:** `role="alert"` or `aria-live="polite"`, icon + text + optional retry.
- **Loading / Skeleton / Empty / Error States:** Calm pulse skeleton matching card geometry (`prefers-reduced-motion` static), helpful empty/error recovery CTAs.
- **Card, Badge, Tag, Accordion (`<details>` / Radix), Tooltip, Modal, Drawer, Dropdown, Pagination:** Standardised `radius.card` (`12px`), `1px solid #E2E8F0`, `shadow.card`.

---

## 3. SAJAG-Specific Domain Components

| Component | Purpose & Visual Rules |
| --- | --- |
| **`VerdictCard`** | Top verdict banner + `Why we flagged this` evidence list + `What to do next` numbered panel + secondary actions + micro-feedback. |
| **`VerdictBadge`** | Pill/header combining Icon + Bangla/English verdict label (never colour-only). |
| **`EvidenceItem` / `RiskSignalItem`** | Left bullet/icon + plain-language signal; explicitly tags source type (*Pattern detected* vs *Verified threat match* vs *Unverified report*). |
| **`RecommendedActionPanel`** | Numbered `1–3` steps in `#F8FAFC` inset card with clear typography. |
| **`PrivacyNotice` & `SensitiveDataWarning`** | Compact `Lock`/`AlertTriangle` callout reminding users not to paste PIN/OTP/NID. |
| **`DefangedUrlDisplay`** | Monospace non-clickable `example[.]xyz` box with copy-disabled or safe-text presentation. |
| **`ThreatIntelItem` (`Verified` vs `Unverified`)** | Distinct badge separating moderator-verified IOCs (`Verified Indicator`) from pending/unverified user submissions (`Unverified Report`). |
| **`ScamCategoryCard`** | Category icon + Bangla title + 1-line hook linking to `/learn/[slug]`. |
