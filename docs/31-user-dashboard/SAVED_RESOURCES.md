# Saved Resources

## 1. Published-Only Enforcement
`saveEducationalResource` in `src/server/dashboard/service.ts` verifies that the referenced awareness article exists and has `status === "published"`. Attempting to save a draft or non-existent slug throws `AppError(404, "NOT_FOUND")`.

## 2. Duplicate Prevention
Saving an already-saved slug updates or returns the existing `SavedResourceItem` cleanly without creating duplicate entries in the user's saved list.
