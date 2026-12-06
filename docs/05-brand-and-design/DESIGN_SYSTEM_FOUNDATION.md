# SAJAG (সজাগ) — Design System Foundation

Documents the provisional design-system infrastructure established in `src/app/globals.css` and `src/components/ui/`. **Final brand identity and visual palette remain deferred to Stage 4 (Gate G2).**

---

## 1. Theme Tokens & Color Scheme

- **Color Scheme Support:** `color-scheme: light dark` on `:root` paired with `viewport.colorScheme = "light dark"` in `src/app/layout.tsx` prevents flash of unthemed content and adapts native scrollbars/controls.
- **Provisional Palette:** Deep navy (`#0f2942`), teal accent (`#0d9488` / `#2dd4bf`), and neutral slate backgrounds/borders defined via CSS custom properties (`--background`, `--foreground`, `--surface`, `--surface-muted`, `--border`, `--primary`, `--accent`).
- **Centralised Customisation:** All tokens map through `@theme inline` in `src/app/globals.css`, allowing a single-file brand update in Stage 4.

---

## 2. Accessibility & Component Primitives

- **Focus Indicators:** Global `:focus-visible` outline (`2px solid var(--accent)`, `2px` offset).
- **Reduced Motion:** `MotionConfig reducedMotion="user"` wraps the app root in `src/app/layout.tsx`.
- **Component Foundation:** `shadcn/ui` (`components.json`, New York style, RSC-enabled) with `lucide-react` icons and `@radix-ui/react-slot` (`src/components/ui/button.tsx`). Additional components will be added only as features require them.
