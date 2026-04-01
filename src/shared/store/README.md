# Zustand Usage

Use Zustand for client state such as:

- auth UI/session shape
- shell navigation state
- locale selection
- notification panel visibility
- lightweight filters such as course filters
- local drafts when a feature genuinely needs them

Do not use Zustand as:

- a backend cache replacement
- a place for DTOs straight from the server
- a dumping ground for unrelated global state

When in doubt, prefer local component state or a dedicated API call over a global store.

In this repo, the active store examples are intentionally small so the team sees one store per responsibility.
