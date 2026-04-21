# Code Style Guide

## Naming

- Files and folders: `kebab-case`
- React components: `PascalCase`
- Hooks: `useSomething`
- Stores: `something-store.ts`
- API modules: `entity-api.ts`
- DTO files: `entity.dto.ts`

## Routing And Composition

- Keep `page.tsx` thin and route-focused.
- A route file should usually render one widget.
- Root `app/layout.tsx` is for global providers and metadata only.
- Put private shell composition in route-group layouts, not in the root layout.
- Public and private pages should be separated with route groups when their framing differs.

## Data And State

- Do not call raw `fetch` inside UI components.
- Put backend integration in `src/infrastructure`.
- Map DTOs before UI usage.
- Use React Query for server-state.
- Use Zustand for narrow client-state only.
- One Zustand store = one responsibility.

## TypeScript

- Prefer explicit types for public function boundaries.
- Avoid `any`.

## Components

- Prefer small focused components over giant files.
- Use widgets for page sections, features for actions, and entities for domain blocks.
- Extract repeated shell or page framing into shared UI or widgets.
- Do not let widgets take over transport concerns or DTO mapping.

## Layering

- `shared` must not depend on route files.
- `entities` must not depend on widgets or route files.
- `features` may depend on `entities`, `shared`, and `infrastructure`.
- `widgets` may compose `features`, `entities`, and `shared`.
- `infrastructure` must not render React UI.

## Adding a New Module

1. Add `entities/<module>` types and mappers.
2. Add `infrastructure/api/<module>` integration functions.
3. Add features for hooks/forms/actions.
4. Add widgets for pages or large sections.
5. Add App Router pages that only compose widgets.
