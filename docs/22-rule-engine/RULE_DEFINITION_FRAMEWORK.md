# Rule Definition Framework

## Schema (`src/server/detection/types.ts`)
Every `DetectionRule` specifies:
- `id` (stable identifier, e.g., `MSG-CRED-001`, `URL-LOOK-001`)
- `name`, `description`, `category`, `inputType` (`"message"` | `"url"`)
- `languages`, `requiredFeatures`
- `severity` (`informational` | `low` | `moderate` | `high` | `critical`)
- `reliability` (`low` | `moderate` | `high`)
- `version`, `active`, `reviewed`, `activatedAt`
- `falsePositiveConsiderations`
- `evaluate(ctx): RuleEvaluationMatch | null`

## Inventory Summary
- **Total Rules:** 18 (10 message rules + 8 URL rules)
- **Active & Reviewed Rules:** 17 (9 message rules + 8 URL rules)
- **Inactive / Unreviewed Rules:** 1 (`MSG-IMP-LEGACY-001`, `active: false, reviewed: false`)
