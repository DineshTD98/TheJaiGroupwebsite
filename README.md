# Thejai Group Website

Full-stack web application with a React/Vite frontend and a Node.js/Express backend using MongoDB.

## Project Structure

```
thejaigroupwebsite/
├── frontend/     # React + Vite
├── backend/      # Node.js + Express + MongoDB API
└── package.json  # Root scripts
```

## Getting Started

### Install all dependencies

```bash
npm run install:all
```

### Run development servers

**Frontend** (http://localhost:5173):
```bash
npm run dev:frontend
```

**Backend** (http://localhost:5000):
```bash
npm run dev:backend
```

### Build for production

```bash
npm run build:frontend
npm run build:backend
```

## Backend configuration

```bash
cp backend/.env.example backend/.env
# Set MONGODB_URI in backend/.env, then start MongoDB
npm run dev:backend
```

The database is not seeded. Contact inquiries and newsletter subscriptions are stored only after submitted through the website. See [backend/README.md](backend/README.md) for API details.

For a separately hosted API, set `VITE_API_URL` in the frontend environment to the API origin and include the frontend origin in `FRONTEND_URL` in the backend environment.
