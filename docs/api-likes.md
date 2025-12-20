# API Reference: Likes

Base path: `/api/v1/likes`

> Note: Actual mount path depends on your main V1 router; this document assumes `/api/v1/likes`.

---

## POST /blog/:blogId

Like a blog post.

- **URL:** `POST /api/v1/likes/blog/:blogId`
- **Auth:** `user` or `admin`
- **Headers:**
  - `Authorization: Bearer <access_token>`
- **Params:**
  - `blogId` (MongoDB ObjectId, required)
- **Body (JSON):**
  - `userId` (MongoDB ObjectId, required)

**Responses (example):**

- `201 Created` – Like created.
- `400 Bad Request` – Validation failed.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Role not allowed.
- `404 Not Found` – Blog or user not found.

---

## DELETE /blog/:blogId

Unlike a blog post.

- **URL:** `DELETE /api/v1/likes/blog/:blogId`
- **Auth:** `user` or `admin`
- **Headers:**
  - `Authorization: Bearer <access_token>`
- **Params:**
  - `blogId` (MongoDB ObjectId, required)
- **Body (JSON):**
  - `userId` (MongoDB ObjectId, required)

**Responses (example):**

- `204 No Content` – Like removed.
- `400 Bad Request` – Validation failed.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Role not allowed.
- `404 Not Found` – Blog or user not found.
