# Frontend Architecture

This repository is an architecture showcase for a role-based educational platform, not a full starter kit. It keeps a few concrete examples in code and leaves the rest as lightweight mock routes so the team can learn the structure without inheriting unnecessary implementation.

## Core Layers

### `src/app`
- Use for routing, layouts, route handlers, loading states, and entry-point pages only.
- Keep `page.tsx` thin. A page should usually compose one widget and pass route params.
- Do not place business logic, form state, DTO mapping, or raw data fetching details here.

### `src/shared`
- Use for cross-project foundations: theme, UI primitives, config, i18n, base HTTP client, helpers, and client stores.
- Shared code must be generic and safe to reuse across business domains.
- Do not import from `entities`, `features`, `widgets`, or `processes`.

### `src/entities`
- Use for domain models, DTOs, mappers, and small domain-focused UI building blocks.
- This is the place to separate backend response shape from frontend model shape.
- Do not place page composition, workflows, or shell-level concerns here.
- Example kept in repo: `entities/course`.

### `src/features`
- Use for user actions: forms, filters, toggles, and focused mutations.
- A feature should solve one interaction clearly.
- Do not turn features into page-sized modules.
- Examples kept in repo: `auth/login-form`, `auth/forgot-password-form`, `filters/course-filters`.

### `src\widgets`
- Use for page sections and page composition blocks.
- Widgets combine entities, features, and shared UI into screens the router can render.
- Do not put transport-layer code or DTO mapping here.
- Examples kept in repo: dashboards, auth pages, course catalog, placeholder modules.

### `src/processes`
- Use for multi-step or cross-feature flows such as SSO callback handling or learning assignment journeys.
- Keep processes orchestrational rather than low-level.
- Do not duplicate entity or feature logic here.
- Example kept in repo: `processes/learning-assignment`.

### `src/infrastructure`
- Use for API modules, mock repositories, and external integration adapters.
- UI code should call infrastructure functions, not `fetch` directly.
- Do not render React UI from this layer.
- Examples kept in repo: `shared/api/http-client.ts`, `infrastructure/http/auth-api.ts`, `infrastructure/http/courses-api.ts`.

## Routing Rules

- App Router lives in `src/app`.
- Role zones are explicit: `/employee/*`, `/hr/*`, `/admin/*`.
- Route groups organize layouts without changing URLs.
- Root `/` redirects to `/login`.

## Scope of This Repo

- Auth, role-based shells, dashboards, i18n, and the course catalog are the main living examples.
- Most other routes are deliberate placeholders that demonstrate navigation, layout boundaries, and where future code should go.
- The goal is to show structure and conventions first, not to prebuild every business module.

## Data Rules

- Route handlers under `src/app/api` are used sparingly to illustrate the pattern.
- `infrastructure/http/*` is the only place UI-facing code should call the HTTP client.
- DTOs are mapped to frontend models before widgets or features consume them.

## State Rules

- Zustand is used for client state only: auth UI state, shell state, locale selection, notification panel state, and lightweight filters.
- Do not use Zustand as a backend cache replacement.
- Server data should stay in API modules and widget-level loading flows.

## Practical Extension Path

When adding a new real module:

1. Define DTOs and model types in `entities/<module>`.
2. Add mapper functions in `entities/<module>/lib`.
3. Add API functions in `infrastructure/http/<module>-api.ts`.
4. Add user actions in `features/<module>/*`.
5. Add page composition widgets in `widgets/<module>/*`.
6. Keep App Router pages as thin wrappers in `src/app`.
