# Blog API Documentation

Welcome to the Blog API backend documentation. This project is a RESTful backend built with Node.js, TypeScript, Express, and MongoDB, designed to power a blogging platform with authentication, blog management, comments, likes, and basic admin tooling.

## What You Can Do

- Register and authenticate users with access and refresh tokens
- Manage user profiles (self-service and admin-only operations)
- Create, update, list, and delete blog posts
- Comment on blog posts
- Like and unlike blog posts
- Protect routes with role-based access control and rate limiting

## High-Level Architecture

- **Runtime:** Node.js + Express
- **Language:** TypeScript
- **Database:** MongoDB via Mongoose
- **Auth:** JWT access + refresh tokens
- **Storage:** Cloudinary for blog banner images
- **Logging:** Winston
- **Security & Stability:**
  - Input validation via express-validator
  - Centralized error handling
  - Rate limiting middleware

## API Overview

The API is versioned under the `/api/v1` prefix (see your server configuration) and is organized into the following resource groups:

- **Auth:** Registration, login, token refresh, logout
- **Users:** Manage current authenticated user and admin user management
- **Blogs:** CRUD operations for blog posts
- **Comments:** Create, list, and delete comments on blogs
- **Likes:** Like and unlike blog posts

For quick navigation, use the following sections:

- [Authentication](authentication.md)
- [Guides: Error Handling](guides-error-handling.md)
- [Guides: Rate Limiting](guides-rate-limiting.md)
- [API Reference: Auth](api-auth.md)
- [API Reference: Users](api-users.md)
- [API Reference: Blogs](api-blogs.md)
- [API Reference: Comments](api-comments.md)
- [API Reference: Likes](api-likes.md)
