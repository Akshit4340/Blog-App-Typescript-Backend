# Guide: Error Handling

The Blog API uses centralized **validation** and **error handling** to keep responses consistent and predictable.

## Validation Layer

The API uses `express-validator` in combination with a custom `validationErrors` middleware.

- Route handlers declare validation rules using `body`, `param`, `query`, or `cookie`.
- If any rule fails, `validationErrors` formats the errors and returns an HTTP 400 response (or similar) before reaching your business logic.

### Typical Validation Flow

1. Request hits the route.
2. Validation rules run (e.g., `body('email').isEmail()`).
3. `validationErrors` checks for any errors.
4. If errors exist:
   - The controller is not executed.
   - A structured error response is returned.

Although the exact response shape depends on your `validationErrors` implementation, a typical JSON structure looks like:

```json
{
  "success": false,
  "message": "Validation error",
  "errors": [{ "field": "email", "message": "Invalid email format" }]
}
```

## Business Logic Errors

Inside controllers (e.g., in `src/controllers/V1`), you should:

- Throw or forward errors when:
  - A resource is not found.
  - The user does not have permission.
  - An unexpected condition occurs.
- Make sure errors are passed to Express' error handler (e.g., using `next(err)`) if not handled inline.

A global error handler (usually wired in `server.ts`) should:

- Log the error using Winston.
- Return a JSON response with:
  - HTTP status code.
  - A human-friendly `message`.
  - Optionally a machine-readable `code`.

## Common Status Codes

- `400 Bad Request` – Validation failures, malformed input.
- `401 Unauthorized` – Missing or invalid access token.
- `403 Forbidden` – Authenticated user but lacks required role/permission.
- `404 Not Found` – Resource does not exist.
- `409 Conflict` – Duplicate key or conflicting state (e.g., email already in use).
- `429 Too Many Requests` – Hit a rate limit.
- `500 Internal Server Error` – Unexpected server error.

## Best Practices

- Always validate all external input (body, params, query, cookies).
- Avoid leaking internal details (stack traces, internal IDs) in production responses.
- Use consistent error messages and codes to make client-side handling easier.
- Log enough context with Winston to debug issues later.
