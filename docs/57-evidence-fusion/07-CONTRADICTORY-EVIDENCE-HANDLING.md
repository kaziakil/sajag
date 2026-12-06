# 07 — Contradictory Evidence Handling

**Work Package:** `ST06-PH23-WP01`

When detection signals conflict or benign context contradicts weak triggers, `classifyVerdict()` preserves the contradiction and conservatively prefers `cant_tell` rather than majority-voting into a false accusation or false reassurance (`tests/unit/verdict-engine.test.ts`).
