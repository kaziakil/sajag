# Performance and Reliability

## Characteristics
- Server-rendered admin pages use `force-dynamic` with zero stale caching.
- Bounded pagination (`<= 50`) prevents loading unlimited moderation or audit datasets into the browser.
