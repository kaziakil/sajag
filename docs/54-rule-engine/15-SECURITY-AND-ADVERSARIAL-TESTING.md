# 15 — Security and Adversarial Testing

**Work Package:** `ST06-PH20-WP01`

Verified against Unicode manipulation, mixed-script IDNs, whitespace/zero-width normalization, embedded URLs, excessive lengths, and unauthorised rule-toggle attempts (`setRuleActivation` throws for non-admin/unreviewed rules). Zero external `fetch` calls occur during rule evaluation.
