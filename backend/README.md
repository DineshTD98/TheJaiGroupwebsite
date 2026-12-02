# The Jai Group Backend API

Express + Mongoose backend connected to MongoDB Atlas.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and configure `MONGODB_URI`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/thejaigroupdb?retryWrites=true&w=majority
   FRONTEND_URL=http://localhost:5173
   ```
   If your password contains special characters like `@`, URL-encode them (e.g., `@` -> `%40`).
3. Start development server:
   ```bash
   npm run dev
   ```

## Endpoints

- `GET /api/health` — Server and MongoDB connection status
- `POST /api/contact` / `GET /api/contact` — Contact Us inquiries (`contacts` collection)
- `POST /api/newsletter` / `GET /api/newsletter` — Newsletter signups (`newsletters` collection)
- `GET /api/blogs` / `POST /api/blogs` / `DELETE /api/blogs/:id` — Blog posts (`blogs` collection)
