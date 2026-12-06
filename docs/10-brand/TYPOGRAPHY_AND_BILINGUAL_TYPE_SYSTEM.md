# SAJAG (সজাগ) — Typography & Bilingual Type System

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-05` |
| **Status** | Proposed Specification (Pending Owner Approval — `DEC-007` / `DEC-031`) |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |
| **Alignment** | [TYPOGRAPHY_AND_LANGUAGE_FOUNDATION.md](file:///Users/kazi/Projects/SAJAG/docs/05-brand-and-design/TYPOGRAPHY_AND_LANGUAGE_FOUNDATION.md) |

---

## 1. Font Evaluation & Recommendation

### 1.1 Bangla Font: `Noto Sans Bengali` vs `Hind Siliguri`
- **Noto Sans Bengali (Recommended):** Superior coverage of complex Bengali conjuncts (*যুক্তবর্ণ*), clean open counters at `16px` on low-DPI Android screens, weights `400/500/600/700`, OFL license, built-in `next/font/google` variable/subsetting support.
- **Hind Siliguri:** Slightly more condensed geometric aesthetic, good for display headlines, but slightly tighter vowel-sign clearance at `14px–16px` body sizes.

### 1.2 English Font: `Inter` vs `Geist Sans`
- **Inter (Recommended):** High x-height (`0.54`) pairs naturally with `Noto Sans Bengali`'s visual weight; tabular numerals (`tabular-nums`) keep mixed Bangla-English numbers (`16247`, `999`) crisp.
- **Geist Sans:** Clean modern alternative, slightly narrower proportions; viable fallback if preferred.

### 1.3 Monospace Font: `Geist Mono`
- Used exclusively for **defanged URLs** (`bkash-verify[.]xyz`), report reference IDs, and moderation IOC codes so characters (`0`/`O`, `1`/`l`/`I`) are unmistakable.

---

## 2. Typography Scale Tokens

| Token | Desktop Size | Mobile Size | Weight | Line Height | Letter Spacing | Usage |
| --- | --- | --- | :---: | :---: | :---: | --- |
| `type.display` | `36px` (`2.25rem`) | `28px` (`1.75rem`) | `700` | `1.30` | `-0.01em` (`en`) / `0` (`bn`) | Homepage promise headline |
| `type.h1` | `30px` (`1.875rem`) | `24px` (`1.5rem`) | `700` | `1.35` | `0` | Page titles, Verdict headline |
| `type.h2` | `24px` (`1.5rem`) | `20px` (`1.25rem`) | `600` | `1.40` | `0` | Section headers (`কেন এই ফলাফল?`) |
| `type.h3` | `20px` (`1.25rem`) | `18px` (`1.125rem`) | `600` | `1.45` | `0` | Card titles, Next Steps header |
| `type.h4` | `18px` (`1.125rem`) | `16px` (`1rem`) | `600` | `1.50` | `0` | Sub-panel headers |
| `type.bodyLarge` | `18px` (`1.125rem`) | `17px` (`1.0625rem`) | `400` | `1.65` | `0` | Verdict summary, lead copy |
| `type.body` | `16px` (`1rem`) | `16px` (`1rem`) | `400` | `1.65` | `0` | Primary reading & evidence bullets |
| `type.bodySmall` | `14px` (`0.875rem`) | `14px` (`0.875rem`) | `400` | `1.55` | `0` | Secondary metadata (never long Bangla prose) |
| `type.caption` | `13px` (`0.8125rem`) | `13px` (`0.8125rem`) | `500` | `1.45` | `0` | Privacy micro-notice, timestamps |
| `type.label` | `14px` (`0.875rem`) | `14px` (`0.875rem`) | `600` | `1.40` | `0` | Form labels, verdict badges |
| `type.button` | `16px` (`1rem`) | `16px` (`1rem`) | `600` | `1.25` | `0` | Primary/secondary CTA text |
| `type.code` | `14px` (`0.875rem`) | `14px` (`0.875rem`) | `500` | `1.50` | `0` | Defanged URLs, IDs (`Geist Mono`) |

---

## 3. Bangla-Specific Typographic Rules

1. **No `italic` on Bengali:** Never apply `font-style: italic` to Bangla text; italic slanting distorts *matra* and conjuncts.
2. **No Negative Letter-Spacing on Bengali:** Keep `letter-spacing: 0` on all `bn` text so connected glyphs do not break apart.
3. **Generous Line Height (`1.65`):** Prevents vertical collision between upper vowel marks (*ই-কার*, *উ-কার*, *চন্দ্রবিন্দু*) and lower *ফলা* conjuncts.
4. **Mixed-Script & URL Wrapping:** Apply `overflow-wrap: anywhere` / `break-words` on containers holding pasted Banglish/URL strings so long links never trigger horizontal scrolling on `360px` screens.
5. **Hierarchy Distinction:** Main verdict uses `type.h1` + coloured badge; Evidence uses `type.body` bullets; Next Actions use numbered list inside a distinct surface; Privacy/Limits use `type.caption` / `type.bodySmall` with info icon.
