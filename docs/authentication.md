# Authentication

The Blog API uses **JWT-based authentication** with **access** and **refresh tokens**.

- **Access token**: short-lived token used to access protected resources.
- **Refresh token**: longer-lived token, typically stored in an HTTP-only cookie, used to obtain new access tokens.

Most protected endpoints require sending the access token in the `Authorization` header:

```http
Authorization: Bearer <access_token>
```

## Auth Endpoints

Auth routes are mounted under `/api/v1/auth`.

### Register

- **URL:** `POST /api/v1/auth/register`
- **Description:** Create a new user account.
- **Auth:** Public
- **Body (JSON):**
  - `email` (string, required, max 50, must be unique)
  - `password` (string, required, min 8)
  - `role` (string, optional, one of `user`, `admin`)

**Validation rules (simplified):**

- Email is required, must be valid format, and not already in use.
- Password is required and must be at least 8 characters.
- Role, if provided, must be `user` or `admin`.

### Login

- **URL:** `POST /api/v1/auth/login`
- **Description:** Authenticate a user and obtain tokens.
- **Auth:** Public
- **Body (JSON):**
  - `email` (string, required)
  - `password` (string, required)

**Validation rules (simplified):**

- Email must exist in the database.
- Password must match the stored hash for the email.

On success, the server issues an access token (and typically a refresh token, depending on your controller implementation).

### Refresh Token

- **URL:** `POST /api/v1/auth/refresh-token`
- **Description:** Exchange a valid refresh token for a new access token.
- **Auth:** Public, but requires a valid refresh token cookie.
- **Cookies:**
  - `refreshToken` (required, must be a valid JWT)

**Validation rules (simplified):**

- `refreshToken` cookie must be present and must be a valid JWT format.

### Logout

- **URL:** `POST /api/v1/auth/logout`
- **Description:** Log out the current user and invalidate tokens.
- **Auth:** Requires authentication.
- **Headers:**
  - `Authorization: Bearer <access_token>`

The controller may clear the refresh token cookie and/or mark the token as invalid (see your token model implementation).

## Roles and Authorization

The system uses role-based authorization via the `authorize` middleware.

- `user`: regular end-user.
- `admin`: elevated privileges; can manage users and blogs more broadly.

Each protected route specifies which roles are allowed. See the API Reference pages for detailed requirements per endpoint.
