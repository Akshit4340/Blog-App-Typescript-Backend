# Guide: Rate Limiting

The Blog API supports **rate limiting** to protect against abuse and accidental overload.

A custom rate limiter is implemented in `src/lib/express_rate_limit.ts` and typically wired into the Express app in `server.ts` or in specific route groups.

> Note: This document describes the intended usage; check your exact middleware configuration to confirm the current limits and windows.

## How It Works

- Each client is identified (usually by IP address).
- For each configured window (e.g., 1 minute, 15 minutes), the middleware tracks the number of requests.
- Once a client exceeds the maximum allowed number of requests for a window, further requests are blocked until the window resets.

## Typical Configuration (Conceptual)

- **Window:** e.g., 15 minutes
- **Max requests per window:** e.g., 100
- **Response when limited:**
  - Status code: `429 Too Many Requests`
  - Body: a JSON response indicating that the rate limit has been exceeded.

## Client Experience

When a client exceeds the rate limit, it should expect a response similar to:

```json
{
  "success": false,
  "message": "Too many requests, please try again later."
}
```

Optionally, the middleware may send useful headers such as:

- `Retry-After` – seconds until the client may retry.
- `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` – if implemented.

## Best Practices for Clients

- Implement backoff strategies when receiving `429` responses.
- Cache results on the client when possible to reduce unnecessary calls.
- Avoid spamming endpoints in quick succession from scripts or bots.

## Best Practices for Server

- Apply global rate limiting to all routes.
- Optionally use stricter rate limits on sensitive endpoints (e.g., login, register).
- Monitor logs to adjust thresholds based on real-world usage.
