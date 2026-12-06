# SAJAG (সজাগ) — App Shell & Global Navigation Wireframes

| Field | Value |
| --- | --- |
| **Document ID** | `WF-01` |
| **Status** | Draft Wireframe Specification (Pending Gate G2 Approval) |
| **Work Package** | `ST04-PH01-WP04` (Prompt 20) |
| **Applies To** | Public Shell (`PUB-*`, `CHK-*`, `RES-*`, `RPT-*`, `LRN-*`, `INT-*`, `TRS-*`) & Admin Shell (`ADM-*`) |

---

## 1. Public Application Shell (`PUB-SHELL`)

### 1.1 Navigation Prioritisation
To keep mobile headers uncluttered:
- **Primary Header Links (Desktop `≥ 768px`):** `চেক করুন / Check` (`/`), `রিপোর্ট করুন / Report` (`/report`), `সচেতনতা / Scam Guides` (`/learn`), `আমাদের সম্পর্কে / About` (`/about`).
- **Always-Visible Utility:** `বাংলা | EN` segmented toggle (`44×44px`) in header at **all** breakpoints.
- **Footer Secondary Links:** `/privacy` (Privacy Centre), `/about#faq` (FAQ & Help), `/alerts` (conditional `F-08`), official BD emergency helplines (`999`, MFS official shortcodes).

### 1.2 Mobile Shell (`320px–767px`) & Desktop Shell (`≥ 1024px`)

```text
MOBILE HEADER (360px)                 MOBILE DRAWER (OPEN)
+----------------------------------+  +----------------------------------+
| [EyeMark সজাগ]  [বাংলা|EN] [☰]   |  | [EyeMark সজাগ]              [✕] |
+----------------------------------+  |----------------------------------|
| <main> (16px horizontal padding) |  | > চেক করুন (Check)               |
|   [Screen Content]               |  | > রিপোর্ট করুন (Report)          |
| </main>                          |  | > সচেতনতা (Scam Guides)         |
|----------------------------------|  | > আমাদের সম্পর্কে (About)         |
| Footer: Privacy • FAQ • 999      |  | > গোপনীয়তা (Privacy)             |
+----------------------------------+  +----------------------------------+

DESKTOP HEADER (1280px, max-width 1120px container)
+------------------------------------------------------------------------+
| [EyeMark সজাগ | SAJAG]    Check   Report   Scam Guides   About  [বাং|EN]|
+------------------------------------------------------------------------+
```

### 1.3 Shell Annotations
- **Skip Link:** Hidden until focused (`Skip to main content` / `মূল অংশে যান`), jumps to `<main id="main-content">`.
- **Mobile Drawer (`Dialog`):** Opens from right; traps focus; `Esc` or backdrop tap dismisses and returns focus to `[☰]` button (`aria-expanded`).
- **Global Banner Slot:** Reserved zero-CLS slot below header for critical offline/maintenance notices (`role="status"`).

---

## 2. Administrative Application Shell (`ADM-SHELL`)

Separated strictly from public routes (`RBAC + Better Auth MFA`, `DEC-015`).

```text
DESKTOP ADMIN SHELL (≥ 1024px)
+------------------+-----------------------------------------------------+
| [SAJAG Staff]    | Header: Admin Overview   [Alerts(2)]  [Mod: Name ▾] |
|------------------|-----------------------------------------------------|
| • Overview       | <main>                                              |
| • Report Queue   |   [Workspace: Table / Detail Split / Audit Log]     |
| • Indicators     |                                                     |
| • Sources        |                                                     |
| • Mod History    |                                                     |
| • Audit Log      |                                                     |
| • Users/Roles*   | *Shown only to Super-Admin / authorised RBAC roles  |
| • Rules*         |                                                     |
| [Sign Out]       |                                                     |
+------------------+-----------------------------------------------------+
```
- **Tablet/Mobile (`< 1024px`):** Sidebar collapses into a slide-over drawer triggered from the top-left admin header button.
