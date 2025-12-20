# API Reference: Blogs

Base path: `/api/v1/blogs`

> Note: The exact mount path is determined in your main router (e.g., `src/routes/V1/blog.ts` and the V1 index router), but this document assumes `/api/v1/blogs`.

---

## POST /

Create a new blog post (admin-only).

- **URL:** `POST /api/v1/blogs`
- **Auth:** `admin`
- **Headers:**
  - `Authorization: Bearer <access_token>`
  - `Content-Type: multipart/form-data`
- **Body (multipart/form-data):**
  - `title` (string, required, max 180)
  - `content` (string, required)
  - `status` (string, optional, one of `draft`, `published`)
  - `banner_image` (file, optional) – handled by Multer and `uploadBlogBanner` middleware.

**Responses (example):**

- `201 Created` – Returns created blog post.
- `400 Bad Request` – Validation failed.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Authenticated but not an admin.

---

## GET /

List blogs with pagination.

- **URL:** `GET /api/v1/blogs`
- **Auth:** `user` or `admin`
- **Query params:**
  - `limit` (integer, optional, 1–50)
  - `offset` (integer, optional, ≥ 0)

**Responses (example):**

- `200 OK` – Returns paginated blogs list.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – User lacks required role.

---

## GET /user/:userId

List blogs created by a specific user (admin-only).

- **URL:** `GET /api/v1/blogs/user/:userId`
- **Auth:** `admin`
- **Params:**
  - `userId` (MongoDB ObjectId)
- **Query params:**
  - `limit` (integer, optional, 1–50)
  - `offset` (integer, optional, ≥ 0)

**Responses (example):**

- `200 OK` – Returns paginated blogs for this user.
- `400 Bad Request` – Invalid user ID.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Not an admin.

---

## GET /:slug

Get a blog post by its slug.

- **URL:** `GET /api/v1/blogs/:slug`
- **Auth:** `user` or `admin`
- **Params:**
  - `slug` (string, required)

**Responses (example):**

- `200 OK` – Returns blog post.
- `400 Bad Request` – Missing slug.
- `401 Unauthorized` – Missing/invalid token.
- `404 Not Found` – Blog not found.

---

## PUT /:blogId

Update an existing blog post (admin-only).

- **URL:** `PUT /api/v1/blogs/:blogId`
- **Auth:** `admin`
- **Headers:**
  - `Authorization: Bearer <access_token>`
  - `Content-Type: multipart/form-data`
- **Params:**
  - `blogId` (MongoDB ObjectId)
- **Body (multipart/form-data, all optional):**
  - `title` (string, max 180)
  - `content` (string)
  - `status` (string, one of `draft`, `published`)
  - `banner_image` (file) – handled by `uploadBlogBanner` middleware.

**Responses (example):**

- `200 OK` – Returns updated blog post.
- `400 Bad Request` – Validation failed.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Not an admin.
- `404 Not Found` – Blog not found.

---

## DELETE /:blogId

Delete a blog post (admin-only).

- **URL:** `DELETE /api/v1/blogs/:blogId`
- **Auth:** `admin`
- **Params:**
  - `blogId` (MongoDB ObjectId)

**Responses (example):**

- `204 No Content` – Blog deleted.
- `400 Bad Request` – Invalid blog ID.
- `401 Unauthorized` – Missing/invalid token.
- `403 Forbidden` – Not an admin.
- `404 Not Found` – Blog not found.
