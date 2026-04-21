# Sana Frontend Foundation

This repository is a lightweight frontend foundation for the Sana platform. It is intentionally smaller than a full enterprise starter: the goal is to give the team one clean working example of the architecture, one real backend integration flow, and enough conventions to start parallel feature work without inheriting a huge template.

## Current Scope

- `Next.js App Router` with route groups for `public` and `private` areas
- `Mantine` as the UI system
- `Zustand` for small client-side state
- `TanStack React Query` for server-state
- `Encore` generated TypeScript client for the organizations demo backend
- `i18n` foundation with `ru` and `kk`

Today the main working business example is the private `/organizations` module. The public `/` route is a simple landing page that keeps the shell out of public pages.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Running The Organizations Demo End-To-End

The organizations page expects a local Encore backend.

Frontend:

```bash
npm run dev
```

Backend:

```bash
encore run
```

Current routes:

- `/` - public landing page
- `/organizations` - private demo page with a CRUD spike backed by Encore

## Architecture Summary

- `app/` - App Router routes, route groups, layouts, loading states
- `src/shared` - theme, providers, i18n, shared UI, small client stores
- `src/infrastructure` - Encore client wrapper and module API adapters
- `src/entities` - frontend models and DTO-to-model mapping
- `src/features` - focused actions and query hooks
- `src/widgets` - page composition

Read more in:

- `ARCHITECTURE.md`
- `CODE_STYLE.md`
- `app/README.md`
- `src/infrastructure/ENCORE_CLIENT.md`

## Quality Checks

```bash
npm run lint
npm run build
```

## Team Guidance

- Keep `page.tsx` thin.
- Do not call raw `fetch` from UI components.
- Use React Query for server-state and Zustand for small client/UI state.
- Put backend-shape to frontend-shape mapping in `entities`.
- Update the markdown docs when the real architecture changes.
