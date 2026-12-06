# SAJAG (সজাগ) — Global Interaction Patterns

| Field | Value |
| --- | --- |
| **Document ID** | `WF-15` |
| **Applies To** | All public & admin wireframes |

---

## Reusable Interaction Matrix

| Pattern | Trigger & Active/Focus | Success / Error / Dismissal | Keyboard, Screen Reader & Mobile |
| --- | --- | --- | --- |
| **Buttons** | Click/Tap; `2px #0F766E` focus ring | `aria-busy` on submit; inline error below | `Enter`/`Space`; `≥ 44×44px` tap target |
| **Inputs / Textarea** | Focus highlights `#0F766E`; `Paste`/`Clear` helpers | `aria-invalid="true"` + `aria-describedby` error | Labelled `<label>`; `16px` prevents iOS auto-zoom |
| **Tabs (`ModeTabs`)** | Click/Arrow keys swap mode | Preserves non-conflicting draft text | `role="tablist"` / `role="tab"`, `aria-selected` |
| **Modals / Drawers** | Trigger button opens overlay | `Esc`, Close `[✕]`, or backdrop dismisses | Focus trap + restore focus to trigger; bottom-sheet mobile |
| **Accordions (`<details>`)** | Click header toggles panel | Smooth `180ms` reveal (`0ms` reduced motion) | `Enter`/`Space`; `aria-expanded` |
| **Toasts / Alerts** | Action result (`Copy ✓`) or validation error | Auto-dismiss `2.5s` (toast); persistent (error alert) | `aria-live="polite"` (toast) / `role="alert"` (error) |
| **Dropdowns / Pagination / Search** | Click or type (`300ms` debounce in `/admin`) | Empty state message on 0 matches | Arrow keys + `Esc`; `44px` mobile items |
| **Language Switch (`বাংলা \| EN`)** | Tap header toggle | Updates `<html lang>` & UI copy immediately; preserves draft | `aria-pressed` / clear `aria-label` |

*Note: File/screenshot upload is **out of MVP scope** (`DEC-015`) and therefore omitted from MVP interaction patterns.*
