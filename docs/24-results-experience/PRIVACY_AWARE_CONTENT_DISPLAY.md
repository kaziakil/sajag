# Privacy-Aware Content Display

## Controls
- Evidence items display non-sensitive category explanations rather than echoing raw submitted OTPs/PINs or secret URL tokens.
- Untrusted text is rendered through React JSX escaping (never `dangerouslySetInnerHTML`).
- Analytics events (`trackResultEvent`) omit all submitted content.
