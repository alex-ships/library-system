# Library Management System

This repository is a JavaScript monorepo with separate backend and frontend applications:

```text
backend/   NestJS API and Prisma database schema
frontend/  React + Vite web application
```

## Getting started

Install dependencies for both applications from the repository root:

```sh
npm install
```

Start either application:

```sh
npm run dev:backend
npm run dev:frontend
```

The backend has its own setup and database instructions in [backend/README.md](backend/README.md). The frontend runs on Vite's local development server.

## Workspace commands

```sh
npm run build          # build both apps
npm run build:backend  # build the NestJS API
npm run build:frontend # build the web app
```

## Deploying on Vercel

This repository is configured in [vercel.json](vercel.json) as a multi-service Vercel project:

- `backend` (`backend/`, NestJS) serves all `/api` and `/api/*` routes.
- `frontend` (`frontend/`, Vite) serves the web application with an SPA fallback to `index.html`.

Before deploying, set `DATABASE_URL` (PostgreSQL connection string) in your Vercel project's **Environment Variables** (used by `prisma generate` during the backend build and by Prisma Client at runtime). If using NestJS Observe, also set `OBSERVE_APP_KEY` and `OBSERVE_APP_SECRET`.

For local development with unified routing, you can run `vercel dev` or start both workspace servers (`npm run dev:backend` and `npm run dev:frontend`), where Vite proxies `/api` requests to `http://localhost:3000`.
