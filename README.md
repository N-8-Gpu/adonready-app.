# Adonready App

A Next.js 14 App Router prototype that demonstrates community safety coordination with PWA assets, Tailwind CSS styling, and a suite of reusable data-entry components.

## Getting started

```bash
pnpm install
pnpm dev
```

The app is served at http://localhost:3000 with all routes under `src/app/`.

### Available scripts

- `pnpm dev` – Start the development server.
- `pnpm build` – Create an optimized production build.
- `pnpm start` – Start the production server.
- `pnpm lint` – Run Next.js linting.
- `pnpm test` – Execute the Vitest suite for shared utilities.

## Project structure

- `src/app/` – App Router pages, layouts, and providers.
- `src/components/` – Accessible, i18n-aware UI components.
- `src/lib/` – In-memory data layer, analytics stubs, and seeds.
- `src/stores/` – Zustand stores for feature flags, notifications, locale, and session data.
- `src/i18n/` – English and French translation dictionaries.
- `public/` – PWA manifest and service worker placeholders.

## Seeding data

Mock data is stored in a process-wide in-memory database. The seed runs automatically when the layout is rendered. To reset the data while developing:

1. Stop the dev server (if running).
2. Run `pnpm test` to clear caches and verify utilities.
3. Restart `pnpm dev`; the seed script will repopulate the in-memory store on boot.

## Testing

Vitest is configured to cover the geospatial helpers:

```bash
pnpm test
```

Coverage output is stored in the `coverage/` directory.

## Progressive Web App assets

The manifest lives at `public/manifest.webmanifest` and a basic service worker is available at `public/service-worker.js`. Update these files with branded icons before deploying to production.

After clone:
npm i
npm run gen:icons
npm run dev
