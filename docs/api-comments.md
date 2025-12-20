# API Reference: Comments

Base path: `/api/v1/comments`

> Note: Actual mount path depends on your main V1 router; this document assumes `/api/v1/comments`.

---

## POST /blog/:blogId

Create a new comment on a blog post.

- **URL:** `POST /api/v1/comments/blog/:blogId`
- **Auth:** `user` or `admin`
- **Headers:**
  - `Authorization: Bearer <access_token>`
- **Params:**
  - `blogId` (MongoDB ObjectId, required)
- **Body (JSON):**
  - `content` (string, required)

**Responses (example):**

- `201 Created` – Comment created.
- `400 Bad Request` – Validation failed.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Role not allowed.
- `404 Not Found` – Blog not found.

---

## GET /blog/:blogId

Get comments for a blog post.

- **URL:** `GET /api/v1/comments/blog/:blogId`
- **Auth:** `user` or `admin`
- **Params:**
  - `blogId` (MongoDB ObjectId, required)

**Responses (example):**

- `200 OK` – Returns list of comments.
- `400 Bad Request` – Invalid blog ID.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Role not allowed.

---

## DELETE /:commentId

Delete a comment.

- **URL:** `DELETE /api/v1/comments/:commentId`
- **Auth:** `user` or `admin`
- **Params:**
  - `commentId` (MongoDB ObjectId, required)

**Responses (example):**

- `204 No Content` – Comment deleted.
- `400 Bad Request` – Invalid comment ID.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Role not allowed.
- `404 Not Found` – Comment not found.
