# API Reference: Users

Base path: `/api/v1/users`

---

## GET /current

Get the profile of the currently authenticated user.

- **URL:** `GET /api/v1/users/current`
- **Auth:** `user` or `admin`
- **Headers:**
  - `Authorization: Bearer <access_token>`

**Responses (example):**

- `200 OK` – Returns current user profile.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – User does not have the required role.

---

## PUT /current

Update the profile of the currently authenticated user.

- **URL:** `PUT /api/v1/users/current`
- **Auth:** `user` or `admin`
- **Headers:**
  - `Authorization: Bearer <access_token>`
- **Body (JSON):** (all optional)
  - `username` (string, max 20, must be unique)
  - `email` (string, max 50, valid email, must be unique)
  - `password` (string, min 6)
  - `firstname` (string, at least 20 characters — see validation)
  - `lastname` (string, at least 20 characters — see validation)
  - Social links: `facebook`, `x`, `linkedin`, `instagram`, `website`, `youtube` (string, URL, max 1000 chars)

**Responses (example):**

- `200 OK` – Returns updated user profile.
- `400 Bad Request` – Validation failed (e.g., username already in use).
- `401 Unauthorized` – Missing/invalid token.

---

## DELETE /current

Delete the currently authenticated user.

- **URL:** `DELETE /api/v1/users/current`
- **Auth:** `user` or `admin`

**Responses (example):**

- `204 No Content` – User successfully deleted.
- `401 Unauthorized` – Missing/invalid token.

---

## GET /

List all users (admin-only).

- **URL:** `GET /api/v1/users`
- **Auth:** `admin`
- **Query params:**
  - `limit` (integer, optional, 1–50)
  - `offset` (integer, optional, ≥ 0)

**Responses (example):**

- `200 OK` – Returns paginated list of users.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Authenticated but not an admin.

---

## GET /:userId

Get a single user by ID (admin-only).

- **URL:** `GET /api/v1/users/:userId`
- **Auth:** `admin`
- **Params:**
  - `userId` (MongoDB ObjectId)

**Responses (example):**

- `200 OK` – Returns the user.
- `400 Bad Request` – Invalid user ID format.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Not an admin.
- `404 Not Found` – User not found.

---

## DELETE /:userId

Delete a user by ID (admin-only).

- **URL:** `DELETE /api/v1/users/:userId`
- **Auth:** `admin`
- **Params:**
  - `userId` (MongoDB ObjectId)

**Responses (example):**

- `204 No Content` – User deleted.
- `400 Bad Request` – Invalid user ID format.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Not an admin.
- `404 Not Found` – User not found.
