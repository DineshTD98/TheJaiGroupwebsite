# Thejai Group Website

React/Vite frontend for Thejai Group's website.

## Project Structure

```
thejaigroupwebsite/
├── frontend/     # React + Vite website
└── package.json  # Root scripts
```

## Getting Started

### Install dependencies

```bash
npm run install:frontend
```

### Run development servers

**Frontend** (http://localhost:5173):
```bash
npm run dev:frontend
```

### Build for production

```bash
npm run build:frontend
```

The website does not include an API server. Contact inquiries, newsletter subscriptions, and remote blog/admin features require a separately hosted API. Set `VITE_API_URL` in the frontend environment to that API's origin, or configure the hosting platform to route `/api` requests to it. Blog content saved in local browser mode is stored only in that browser.
