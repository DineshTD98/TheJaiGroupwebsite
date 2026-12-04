# Thejai Group Website

React/Vite frontend and Express/MongoDB backend for Thejai Group's website.

## Project Structure

```
thejaigroupwebsite/
├── frontend/     # React + Vite website
├── backend/      # Express + MongoDB API
└── package.json  # Root scripts
```

## Getting Started

### Install dependencies

```bash
npm run install:all
```

### Run development servers

**Frontend** (http://localhost:5173):
```bash
npm run dev:frontend
```

**Backend** (http://localhost:5001):
```bash
npm run dev:backend
```

### Build for production

```bash
npm run build:frontend
npm run build:backend
```

Run `cp backend/.env.example backend/.env`, then set `MONGODB_URI` and `ADMIN_PASSWORD` in `backend/.env`. Keep those values server-side; never put the MongoDB URI or admin password in frontend environment variables. Start both development servers with `npm run dev:frontend` and `npm run dev:backend`.

The backend exposes its routes under `/TJG` (for example, `GET /TJG/blogs` and `POST /TJG/contact`). The Vite development server proxies `/TJG` to the backend. In production, set `VITE_API_URL` to the API origin or route `/TJG` requests to the backend through your hosting platform.
