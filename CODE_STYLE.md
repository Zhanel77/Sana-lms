# Code Style Guide

## Naming

- Files and folders: `kebab-case`
- React components: `PascalCase`
- Hooks: `useSomething`
- Stores: `something-store.ts`
- API modules: `entity-api.ts`
- DTO files: `entity.dto.ts`

## Layering

- Keep `page.tsx` thin and route-focused.
- Do not place business logic in `page.tsx`.
- Do not call raw `fetch` inside UI components.
- One Zustand store = one responsibility.
- DTOs must be mapped before UI usage.
- `shared` must not depend on `entities`, `features`, `widgets`, or `processes`.
- `entities` must not depend on `widgets` or route files.
- Prefer placeholders over premature implementation when a module is not being built yet.

## TypeScript

- Prefer explicit types for public function boundaries.
- Avoid `any`.
- Model backend data with DTOs and frontend data with separate model types.
- Export small reusable types near the owning module.

## Components

- Prefer small focused components over giant files.
- Use widgets for page sections, features for actions, and entities for domain blocks.
- Extract repeated shell or page framing into shared UI or widgets.

## Example Scope

- Keep only a few rich examples in the repo at a time.
- Use lightweight mock pages for the rest of the route map.
- Add deeper implementation only when the team is ready to build that module for real.
- Keep validation close to the feature form.

## Imports and Strings

- Keep imports ordered and grouped cleanly.
- Use absolute `@/` imports inside `src`.
- Do not hardcode user-facing strings when avoidable; place them in i18n dictionaries.

## Adding a New Module

1. Add `entities/<module>` types and mappers.
2. Add `infrastructure/http/<module>-api.ts`.
3. Add features for filters/forms/actions.
4. Add widgets for pages or large sections.
5. Add App Router pages that only compose widgets.
