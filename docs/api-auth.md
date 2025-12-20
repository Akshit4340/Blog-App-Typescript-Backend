# API Reference: Auth

Base path: `/api/v1/auth`

---

## POST /register

Create a new user account.

- **URL:** `POST /api/v1/auth/register`
- **Auth:** Public
- **Body (JSON):**
  - `email` (string, required, max 50, unique)
  - `password` (string, required, min 8)
  - `role` (string, optional, one of `user`, `admin`)

**Responses (example):**

- `201 Created` – User successfully registered.
- `400 Bad Request` – Validation failed (e.g., invalid email, password too short).
- `409 Conflict` – Email already in use.

---

## POST /login

Authenticate a user using email and password.

- **URL:** `POST /api/v1/auth/login`
- **Auth:** Public
- **Body (JSON):**
  - `email` (string, required)
  - `password` (string, required)

**Responses (example):**

- `200 OK` – Login successful, returns tokens and/or user info.
- `400 Bad Request` – Validation failed.
- `401 Unauthorized` – Email or password incorrect.

---

## POST /refresh-token

Use a valid refresh token to obtain a new access token.

- **URL:** `POST /api/v1/auth/refresh-token`
- **Auth:** Public (requires valid refresh token cookie)
- **Cookies:**
  - `refreshToken` (required, JWT)

**Responses (example):**

- `200 OK` – Returns a new access token (and possibly new refresh token).
- `400 Bad Request` – Missing or invalid `refreshToken` cookie.
- `401 Unauthorized` – Refresh token invalid or expired.

---

## POST /logout

Log out the current authenticated user.

- **URL:** `POST /api/v1/auth/logout`
- **Auth:** Required
- **Headers:**
  - `Authorization: Bearer <access_token>`

**Responses (example):**

- `200 OK` – Logout successful, tokens invalidated/cleared.
- `401 Unauthorized` – Missing or invalid access token.
