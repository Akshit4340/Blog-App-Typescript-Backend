# Table of contents

* [README](README.md)
* [API Reference: Auth](docs/api-auth.md)
* [API Reference: Blogs](docs/api-blogs.md)
* [API Reference: Comments](docs/api-comments.md)
* [API Reference: Likes](docs/api-likes.md)
* [API Reference: Users](docs/api-users.md)
* [Authentication](docs/authentication.md)
* [Guide: Error Handling](docs/guides-error-handling.md)
* [Guide: Rate Limiting](docs/guides-rate-limiting.md)
* ```yaml
  type: builtin:openapi
  props:
    models: true
    downloadLink: true
  dependencies:
    spec:
      ref:
        kind: openapi
        spec: xyq-api
  ```
