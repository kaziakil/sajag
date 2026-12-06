# Reviewer Assignment and Workload

## Capabilities (`assignReportToReviewer`)
Enforces `reports:assign` permission, records `assignedReviewerId`, appends `assignmentHistory` with `assignedBy` + `reason` + UTC timestamp, logs `report.assigned` audit event, and dispatches role-based notification.
