# Anonymous and Authenticated Access

## Core Checking Principle
SAJAG does not force anonymous users to register or sign in before checking suspicious messages or URLs.

## Access Model
- `POST /api/v1/analyze/message` and `POST /api/v1/analyze/url` accept anonymous requests, using a privacy-preserving `clientIdentifier` derived from request IP/headers for rate limiting only.
- `GET /api/v1/analysis/[id]/status` and `GET /api/v1/results/[id]` use unguessable UUID v4 identifiers (`122` bits of entropy) so anonymous callers can poll or retrieve their own analysis status without exposing enumerable sequential IDs.
- Future authenticated user history and analyst triage views will layer on top of `session.userId` without breaking anonymous checking.
