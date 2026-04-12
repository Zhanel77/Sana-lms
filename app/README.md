# `app`

- Put routes, layouts, loading states, redirects, and route handlers here.
- Keep route files thin and composition-focused.
- Do not place DTO mapping, complex business logic, or reusable domain UI here.

Current structure:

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

Rules:

- `app/layout.tsx` is the global entry point only.
- `app/(public)` is for routes without the app shell.
- `app/(private)` is for routes rendered inside the shared private shell.
- Route groups change layout structure without changing URLs.
- `page.tsx` should usually import a widget from `src/widgets`.
