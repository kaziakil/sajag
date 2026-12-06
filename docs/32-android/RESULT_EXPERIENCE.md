# Result Experience (SAJAG Android)

## 1. Four-Verdict Model (`app/results/[id].tsx`)
Displays the exact four-verdict taxonomy from SAJAG's backend:
- `likely_scam` (প্রতারণার উচ্চ সম্ভাবনা)
- `suspicious` (সন্দেহজনক)
- `no_red_flags_found` (কোনো সতর্ক সংকেত পাওয়া যায়নি)
- `cant_tell` (নিশ্চিত হওয়া যায়নি)

## 2. Presentation Rules
- Never displays unsupported numerical scam percentages.
- Never implies `no_red_flags_found` guarantees safety.
- Renders backend-supplied short explanation, evidence cards, recommended protective actions, and a direct link to report (`app/report.tsx`).
