<div align="center">
  <img src="./frontend/src/app/icon.svg" alt="Bookverse logo" width="64" height="64" />

  <h1>Bookverse</h1>

  <p>
    <strong>Full-stack editorial digital bookshelf &amp; live book discovery platform</strong><br />
    Built as a TypeScript pnpm monorepo with end-to-end Zod validation, Next.js App Router, Fastify, Drizzle ORM, and Neon PostgreSQL.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Fastify-5-000000?style=flat-square&logo=fastify&logoColor=white" alt="Fastify" />
    <img src="https://img.shields.io/badge/Drizzle_ORM-PostgreSQL-C5F74F?style=flat-square&logo=drizzle&logoColor=09090b" alt="Drizzle ORM" />
    <img src="https://img.shields.io/badge/Neon-PostgreSQL-00E599?style=flat-square&logo=postgresql&logoColor=09090b" alt="Neon PostgreSQL" />
    <img src="https://img.shields.io/badge/Zod-v4-3E67B1?style=flat-square&logo=zod&logoColor=white" alt="Zod" />
    <img src="https://img.shields.io/badge/pnpm-Workspaces-F69220?style=flat-square&logo=pnpm&logoColor=white" alt="pnpm" />
  </p>

  <p>
    <a href="https://bookverse-umber.vercel.app"><strong>Live Demo</strong></a>
    &nbsp;·&nbsp;
    <a href="https://bookverse-umber.vercel.app/books/a-era-artificial"><strong>Featured Book</strong></a>
    &nbsp;·&nbsp;
    <a href="https://bookverse-api-y3l0.onrender.com/health"><strong>API Health</strong></a>
    &nbsp;·&nbsp;
    <a href="#architecture"><strong>Architecture</strong></a>
  </p>
</div>

> **Live API Note:** The Fastify backend runs on Render's free tier and hibernates after periods of inactivity. The first request after an idle window may take ~30–50 seconds while the container wakes up.

---

## Preview

### Interactive Walkthrough

<p align="center">
  <img src="./docs/assets/demo.gif" alt="Bookverse desktop walkthrough: catalog shelf, book detail showcase, and live book search" width="900" />
</p>

### Desktop Gallery (`1440×900`)

<table>
  <tr>
    <td align="center" width="33%">
      <a href="./docs/assets/home-desktop.png">
        <img src="./docs/assets/home-desktop.png" alt="Bookverse catalog shelf and search bar" />
      </a>
      <br />
      <sub><strong>Catalog Shelf (<code>/</code>)</strong><br />Curated Neon highlights &amp; live search bar</sub>
    </td>
    <td align="center" width="33%">
      <a href="./docs/assets/book-detail-desktop.png">
        <img src="./docs/assets/book-detail-desktop.png" alt="A Era Artificial book showcase page" />
      </a>
      <br />
      <sub><strong>Book Showcase (<code>/books/a-era-artificial</code>)</strong><br />Editorial layout, cover art &amp; author bio</sub>
    </td>
    <td align="center" width="33%">
      <a href="./docs/assets/search-desktop.png">
        <img src="./docs/assets/search-desktop.png" alt="Live book search results for Machado de Assis" />
      </a>
      <br />
      <sub><strong>Live Search Results</strong><br />Real-time external book discovery via Fastify</sub>
    </td>
  </tr>
</table>

---

## Architecture

```mermaid
flowchart LR
  User["Browser / User"] -->|HTTPS| Next["Next.js App Router (Vercel)"]
  Next -->|"REST JSON (NEXT_PUBLIC_API_URL)"| API["Fastify 5 + Zod API (Render)"]

  API -->|"Drizzle ORM (pg)"| Neon[("Neon PostgreSQL")]
  API -->|"Primary Search"| GoogleBooks["Google Books API"]
  GoogleBooks -.->|"Auto Fallback on 429 / Error"| OpenLibrary["Open Library Search API"]

  Shared["@bookverse/shared (Zod v4 Schemas & Types)"] -.->|"Runtime Validation & Types"| Next
  Shared -.->|"Runtime Validation & Types"| API
```

---

## Key Features

- **Dynamic PostgreSQL Catalog:** Books and authors are stored in **Neon PostgreSQL** via **Drizzle ORM** with foreign-key integrity (`books.author_id -> authors.id`), served dynamically through Fastify REST endpoints.
- **Resilient External Book Search:** `GET /books/search?q=...` queries the **Google Books API** (`langRestrict=pt`, optional `GOOGLE_BOOKS_API_KEY`) and automatically falls back to the **Open Library Search API** whenever Google Books returns `429` or is unreachable—normalizing both providers into a single validated contract.
- **End-to-End Type Safety & Runtime Validation:** A dedicated `@bookverse/shared` workspace package exports **Zod v4** schemas (`AuthorSchema`, `BookSchema`, `BookWithAuthorSchema`, `ExternalBookSchema`) and inferred TypeScript types consumed by both backend and frontend.
- **Modern Next.js 16 App Router:** Uses **Partial Prerendering (`cacheComponents`)** with `<Suspense>` streaming, `next/image` optimization, Playfair Display + Inter editorial typography, and custom vector branding (`icon.svg`).
- **Idempotent Seeding & Clean Data Mapping:** `backend/src/db/seed.ts` uses `onConflictDoNothing()` for repeatable database seeding, while dedicated row mappers guarantee strict ISO-8601 timestamps and consistent JSON payloads.

---

## Monorepo Structure

```text
bookverse/
├── docs/
│   └── assets/                 # Portfolio screenshots (1440x900) and optimized demo GIF
├── frontend/                   # @bookverse/frontend (Next.js 16 App Router + Tailwind CSS v4)
│   ├── public/images/          # Static book cover & author portrait assets
│   ├── src/
│   │   ├── app/
│   │   │   ├── books/[slug]/   # Dynamic SSR/PPR book showcase route + custom 404
│   │   │   ├── globals.css     # Dark theme tokens & Tailwind v4 setup
│   │   │   ├── icon.svg        # Custom Bookverse vector favicon
│   │   │   ├── layout.tsx      # Root layout with Playfair Display + Inter fonts
│   │   │   └── page.tsx        # Catalog shelf & live search home page
│   │   ├── components/         # BookHero, BookSynopsis, AuthorSection, BookCTA, BookSearch
│   │   └── lib/api.ts          # Typed Fetch client with Zod runtime validation
│   ├── .env.example
│   └── next.config.ts
├── backend/                    # @bookverse/backend (Fastify 5 + Drizzle ORM + pg)
│   ├── src/
│   │   ├── data/seed.ts        # Validated canonical seed dataset (Diego Souza / A Era Artificial)
│   │   ├── db/
│   │   │   ├── index.ts        # pg.Pool + Drizzle client initialization
│   │   │   ├── mappers.ts      # PostgreSQL row -> @bookverse/shared DTO mappers
│   │   │   ├── schema.ts       # Drizzle PostgreSQL tables (authors, books)
│   │   │   └── seed.ts         # Idempotent CLI seed script
│   │   ├── routes/
│   │   │   ├── authors.ts      # GET /authors, GET /authors/:id
│   │   │   ├── books.ts        # GET /books, GET /books/:slug
│   │   │   └── googleBooks.ts  # GET /books/search?q=... (Google Books + Open Library fallback)
│   │   └── server.ts           # Fastify bootstrap, CORS, graceful pool shutdown
│   ├── .env.example
│   └── drizzle.config.ts
├── shared/                     # @bookverse/shared (Zod v4 schemas & inferred TS types)
│   └── src/index.ts
├── render.yaml                 # Render Blueprint for automated backend deploys
├── pnpm-workspace.yaml         # Workspace package definitions
└── package.json                # Private monorepo root
```

---

## API Reference

Production Base URL: `https://bookverse-api-y3l0.onrender.com`

| Method | Endpoint | Description | Status Codes | Example |
| --- | --- | --- | --- | --- |
| `GET` | `/health` | Service liveness check returning `{ "status": "ok" }` | `200` | `/health` |
| `GET` | `/books` | Lists all catalog books stored in Neon PostgreSQL | `200` | `/books` |
| `GET` | `/books/:slug` | Returns a book by slug with its embedded `author` object | `200`, `404` | `/books/a-era-artificial` |
| `GET` | `/books/search` | Searches external books via Google Books API (auto-fallback to Open Library), validated by `ExternalBookSchema` | `200`, `400`, `502` | `/books/search?q=machado+de+assis` |
| `GET` | `/authors` | Lists all authors stored in Neon PostgreSQL | `200` | `/authors` |
| `GET` | `/authors/:id` | Returns a single author by UUID (returns `404` for invalid or unknown UUIDs) | `200`, `404` | `/authors/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d` |

---

## Environment Variables

Copy the template files for local development. Secret files (`.env`, `.env.local`) are excluded via `.gitignore`.

### Backend (`backend/.env` — from [`backend/.env.example`](./backend/.env.example))

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | — | Neon PostgreSQL connection string (`sslmode=require`) |
| `PORT` | No | `3001` | HTTP listen port |
| `HOST` | No | `0.0.0.0` | HTTP bind address |
| `GOOGLE_BOOKS_API_KEY` | No | — | Optional Google Books API key; when unset or rate-limited (`429`), falls back to Open Library |

### Frontend (`frontend/.env.local` — from [`frontend/.env.example`](./frontend/.env.example))

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Yes | `http://localhost:3001` | Base URL for the Fastify API |

---

## Local Development

### Prerequisites

- **Node.js** 22+ (tested on Node 24)
- **pnpm** 10+
- A PostgreSQL instance (e.g., [Neon](https://neon.tech))

### Step-by-Step Setup

1. **Clone the repository and install dependencies:**

   ```bash
   git clone https://github.com/fau-33/bookverse.git
   cd bookverse
   pnpm install
   ```

2. **Build the shared schemas package:**

   ```bash
   pnpm --filter @bookverse/shared build
   ```

3. **Configure local environment variables:**

   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env.local
   ```

   Edit `backend/.env` and set your PostgreSQL `DATABASE_URL`.

4. **Push the database schema and seed initial data:**

   ```bash
   pnpm --filter @bookverse/backend db:push
   pnpm --filter @bookverse/backend db:seed
   ```

5. **Run backend and frontend dev servers (two terminals):**

   ```bash
   # Terminal 1 — Fastify API (http://localhost:3001)
   pnpm --filter @bookverse/backend dev

   # Terminal 2 — Next.js App (http://localhost:3000)
   pnpm --filter @bookverse/frontend dev
   ```

### Typecheck & Production Build

```bash
pnpm --filter @bookverse/shared build
pnpm --filter @bookverse/backend typecheck && pnpm --filter @bookverse/backend build
pnpm --filter @bookverse/frontend typecheck && pnpm --filter @bookverse/frontend build
```

---

## Deployment

Both services deploy automatically on every push to `main`:

- **Backend on Render:** Defined declaratively via [`render.yaml`](./render.yaml) (`bookverse-api`, Node runtime, free tier, `/health` health check).
  - Build command: `pnpm install --frozen-lockfile && pnpm --filter @bookverse/shared build && pnpm --filter @bookverse/backend build`
  - Start command: `pnpm --filter @bookverse/backend start`
  - `DATABASE_URL` is stored securely in Render (`sync: false`).
- **Frontend on Vercel:** Linked to `fau-33/bookverse` (`main`) with:
  - Root Directory: `frontend` (monorepo source files outside root enabled)
  - Install command: `pnpm install --frozen-lockfile`
  - Build command: `pnpm --filter @bookverse/shared build && pnpm build`
  - Environment variable: `NEXT_PUBLIC_API_URL=https://bookverse-api-y3l0.onrender.com`

---

## Roadmap

- [ ] Interactive OpenAPI / Swagger documentation at `GET /docs` (`@fastify/swagger` + `@fastify/swagger-ui`)
- [ ] Authenticated admin dashboard for creating and editing books and authors (`POST` / `PATCH` / `DELETE`)
- [ ] User reading lists and bookmarked favorites persisted in Neon PostgreSQL
- [ ] Automated integration and Playwright E2E test suite in GitHub Actions CI
