## Current Architecture

The real structure of the repository today is:

```text
app/
src/
  entities/
  features/
  infrastructure/
  shared/
  widgets/
```

## Core Layers

### `app`

- Use for App Router pages, route groups, layouts, loading states, and route handlers.
- Keep `page.tsx` thin and composition-focused.
- Do not place business logic, DTO mapping, query orchestration, or transport details here.

### `src/shared`

- Use for cross-project foundations: theme, providers, i18n, shared UI, config, helpers, and small client stores.
- Shared code must stay domain-agnostic.
- Do not import from route files.

### `src/entities`

- Use for frontend domain models and mapping from backend DTO shape to frontend shape.
- Do not compose pages here.

### `src/features`

- Use for focused user interactions and module-specific data hooks.
- Good examples: form modals, destructive confirmation flows, detail drawers, query hooks.
- A feature should stay smaller than a whole page.

### `src/widgets`

- Use for page composition and large screen-level sections.
- A route file should usually render a single widget.

### `src/infrastructure`

- Use for backend integration code and external adapters.
- Put generated clients, client factories, and module API wrappers here.
- UI must not call raw `fetch` directly.

## Routing Structure

The app now uses route groups to separate public and private areas without changing URLs:

```text
app/
  layout.tsx
  loading.tsx
  (public)/
    layout.tsx
    page.tsx
  (private)/
    layout.tsx
    organizations/
      page.tsx
```

### Root layout responsibilities

`app/layout.tsx` is the global entry point only. It should contain:

- global CSS imports
- fonts
- top-level metadata
- Mantine providers
- React Query provider
- i18n provider

It should not contain a private shell.

### Public layout

`app/(public)/layout.tsx` is for pages that should render without the application shell.

### Private layout

`app/(private)/layout.tsx` wraps protected pages with the shared application shell. At the moment the project has one private layout for all authenticated pages. Separate role-based layouts are intentionally postponed until the route map grows enough to justify them.

## Backend Integration Rules

- Generated Encore clients live in `src/infrastructure/api/encore/generated`.
- Do not import generated clients directly into route files or UI components.
- Wrap generated clients with module-level API functions in `src/infrastructure/api/<module>`.
- Map backend DTOs to frontend models before the data reaches widgets and features.

## Adding A New Module

1. Add or extend the backend contract.
2. Generate or update the Encore client if the backend contract changed.
3. Add frontend model types in `src/entities/<module>/model`.
4. Add mapping helpers in `src/entities/<module>/lib`.
5. Add infrastructure API functions in `src/infrastructure/api/<module>`.
6. Add feature-level hooks or actions in `src/features/<module>`.
7. Add a page composition widget in `src/widgets/<module>`.
8. Keep `app/.../page.tsx` thin and focused on rendering the widget.

