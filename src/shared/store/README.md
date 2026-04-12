# Zustand Usage

Use Zustand for client state such as:

- locale selection
- shell navigation state when that appears
- lightweight shared UI state
- local drafts when a feature genuinely needs them

Do not use Zustand as:

- a backend cache replacement
- a place for DTOs straight from the server
- a dumping ground for unrelated global state

When in doubt, prefer local component state or a dedicated API call over a global store.

In this repo, the active store example is `i18n-store.ts`. Server-state belongs in React Query, not in Zustand.
