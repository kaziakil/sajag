# Result Interface Integration

## Component (`src/components/check/VerdictResultCard.tsx`)
- Integrated into `MessageCheckerForm` and `UrlCheckerForm`.
- Renders distinct accessible icons (`ShieldAlert`, `AlertTriangle`, `CheckCircle2`, `HelpCircle`) alongside bilingual verdict badges so meaning is never conveyed by colour alone.
- Displays main reason, detected warning signs (`explanation`, `whyItMatters`, `limitation`), recommended actions, limitations banner, and link to `/report`.
