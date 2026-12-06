# 04 — Rule Specification Standard

**Work Package:** `ST06-PH20-WP01`

Every `DetectionRule` specifies a unique `id`, version, category, `inputType` (`"message"` | `"url"`), supported languages, `severity` (`low`/`medium`/`high`), `reliability` (`low`/`medium`/`high`), `active` flag, `reviewed` flag, and deterministic evaluator. Severity and reliability are kept distinct so weak/high-severity signals do not masquerade as high-confidence proof.
