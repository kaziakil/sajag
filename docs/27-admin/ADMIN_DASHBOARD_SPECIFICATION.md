# Admin Dashboard Specification

## Real Metrics (`getAdminOverviewMetrics`)
Displays real backend counts (`verifiedPublishedIndicators`, `activeScamAlerts`, `pendingCorrections`, `auditEventCount`) and explicitly distinguishes unconfigured PostgreSQL storage (`reportsAwaitingReview: null` -> `"Unavailable"`) from zero. Never displays invented statistics.
