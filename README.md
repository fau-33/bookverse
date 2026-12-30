# Bookverse

A full-stack digital bookshelf and live book discovery web application built as a TypeScript `pnpm` monorepo with end-to-end Zod schema validation, Next.js App Router, Fastify, Drizzle ORM, and Neon PostgreSQL.

## Live Demo

- **Frontend (Vercel):** https://bookverse-umber.vercel.app
- **Featured Book Page:** https://bookverse-umber.vercel.app/books/a-era-artificial
- **Backend API (Render):** https://bookverse-api-y3l0.onrender.com

> **Note:** The backend runs on Render's free tier and hibernates after inactivity. The first request after an idle period may take ~30–50 seconds while the service wakes up.

## Tech Stack & Architecture

Bookverse is organized as a `pnpm` workspaces monorepo with three packages:

```text
bookverse/
├── frontend/   # @bookverse/frontend — Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript
├── backend/    # @bookverse/backend  — Fastify 5, Drizzle ORM, node-postgres (pg), Neon PostgreSQL
├── shared/     # @bookverse/shared   — Shared Zod v4 schemas and inferred TypeScript types
├── render.yaml # Render Blueprint for automated backend deployment
└── pnpm-workspace.yaml
```

### Highlights

- **Shared Contract (`@bookverse/shared`):** `AuthorSchema`, `BookSchema`, `BookWithAuthorSchema`, and `ExternalBookSchema` validate data consistently across both the Fastify API and the Next.js API client.
- **Persistent Catalog (`@bookverse/backend` + Neon):** Authors and books are stored in Neon PostgreSQL using Drizzle ORM, seeded idempotently with *A Era Artificial* by Diego Souza.
- **Resilient External Book Search:** `GET /books/search?q=...` queries the **Google Books API** (`langRestrict=pt`, optional `GOOGLE_BOOKS_API_KEY`) and automatically falls back to the **Open Library Search API** if Google Books is rate-limited (`429`) or unavailable.
- **Editorial Dark UI (`@bookverse/frontend`):** Next.js 16 App Router with Partial Prerendering (`cacheComponents`), `next/image` optimization, Playfair Display + Inter typography, reusable showcase components, and a live search bar on `/`.

## API Endpoints

Base URL (production): `https://bookverse-api-y3l0.onrender.com`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Service health check returning `{ "status": "ok" }` |
| `GET` | `/books` | Lists all books stored in Neon PostgreSQL |
| `GET` | `/books/:slug` | Returns a single book with embedded `author` details, or `404` |
| `GET` | `/books/search?q=<term>` | Searches external books via Google Books API (with automatic fallback to Open Library API), validated with `ExternalBookSchema`; returns `400` on empty/invalid queries |
| `GET` | `/authors` | Lists all authors stored in Neon PostgreSQL |
| `GET` | `/authors/:id` | Returns a single author by UUID, or `404` |

## Environment Variables

Copy the example files before running locally (never commit `.env` or `.env.local` files):

### Backend (`backend/.env` — see `backend/.env.example`)

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string (`sslmode=require`) |
| `PORT` | No | Server port (defaults to `3001`) |
| `HOST` | No | Bind host (defaults to `0.0.0.0`) |
| `GOOGLE_BOOKS_API_KEY` | No | Optional Google Books API key; when omitted or rate-limited, search falls back to Open Library |

### Frontend (`frontend/.env.local` — see `frontend/.env.example`)

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Yes | Backend API base URL (`http://localhost:3001` locally or the Render URL in production) |

## Running Locally

### Prerequisites

- Node.js 22+ (tested on Node 24)
- `pnpm` 10+
- A PostgreSQL database (e.g., [Neon](https://neon.tech))

### Setup Steps

1. **Install all workspace dependencies:**

   ```bash
   pnpm install
   ```

2. **Build the shared package (`@bookverse/shared`):**

   ```bash
   pnpm --filter @bookverse/shared build
   ```

3. **Configure environment files:**

   - Create `backend/.env` from `backend/.env.example` and set `DATABASE_URL`.
   - Create `frontend/.env.local` from `frontend/.env.example` (`NEXT_PUBLIC_API_URL=http://localhost:3001`).

4. **Push the Drizzle schema and run the idempotent seed:**

   ```bash
   pnpm --filter @bookverse/backend db:push
   pnpm --filter @bookverse/backend db:seed
   ```

5. **Start the backend and frontend dev servers (in separate terminals):**

   ```bash
   # Terminal 1 — Fastify API (http://localhost:3001)
   pnpm --filter @bookverse/backend dev

   # Terminal 2 — Next.js App (http://localhost:3000)
   pnpm --filter @bookverse/frontend dev
   ```

### Verification Commands

```bash
pnpm --filter @bookverse/shared build
pnpm --filter @bookverse/backend typecheck && pnpm --filter @bookverse/backend build
pnpm --filter @bookverse/frontend typecheck && pnpm --filter @bookverse/frontend build
```

## Automated Deployment

Both services automatically redeploy on every push to the `main` branch:

- **Backend (Render):** Defined via the root [`render.yaml`](./render.yaml) Blueprint (`bookverse-api`, Node runtime, free plan, `/health` health check). `DATABASE_URL` is configured directly in the Render dashboard (`sync: false`).
- **Frontend (Vercel):** Connected to `fau-33/bookverse` (`main`) with Root Directory set to `frontend`, monorepo source files enabled, build command `pnpm --filter @bookverse/shared build && pnpm build`, and `NEXT_PUBLIC_API_URL` pointing to the live Render API.
