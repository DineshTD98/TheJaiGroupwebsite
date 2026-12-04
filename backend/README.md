# The Jai Group API

The Express API stores blog posts, contact inquiries, and newsletter subscriptions in MongoDB. Every route is mounted under `/tjg`.

## Setup

1. Run `cp backend/.env.example backend/.env` from the repository root.
2. Set `MONGODB_URI` and a strong `ADMIN_PASSWORD` in `.env`.
3. Keep `.env` private; never put these values in frontend environment variables or commit them.
4. From the repository root, run `npm run install:all`, then `npm run dev:backend`.

The server listens on port `5001` by default. `FRONTEND_URL` is a comma-separated allowlist of browser origins and defaults to `http://localhost:5173`.

## Routes

- `GET /tjg/health` — API and MongoDB readiness
- `GET /tjg/blogs` — list blog posts
- `POST /tjg/blogs/admin-login` — exchange the admin password for a session token
- `GET /tjg/blogs/admin-verify` — validate an `x-admin-token`
- `POST /tjg/blogs` — create a blog post (admin token required)
- `DELETE /tjg/blogs/:id` — delete a blog post (admin token required)
- `POST /tjg/contact` / `GET /tjg/contact` — submit/list contact inquiries
- `POST /tjg/newsletter` / `GET /tjg/newsletter` — subscribe/list newsletter addresses

The frontend's Vite development server proxies `/tjg` to this server.
