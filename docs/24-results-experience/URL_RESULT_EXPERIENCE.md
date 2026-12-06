# URL Result Experience

## Safety & Flow
Submitting a URL on `/check/url` calls `POST /api/v1/analyze/url` and renders `ResultDashboard` inline. The browser never navigates to, previews, or fetches the submitted URL, and never exposes sensitive query parameters.
