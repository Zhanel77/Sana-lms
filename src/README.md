# `src` Overview

This project keeps all production code under `src/`.

- `app`: App Router entry points only.
- `shared`: project-wide foundations.
- `entities`: domain shapes and mappers.
- `features`: focused user actions.
- `widgets`: page sections and screens.
- `processes`: multi-step flows.
- `infrastructure`: transport and integration code.

If a new file does not clearly belong to one of these layers, pause and choose the narrowest layer that owns the concern.

This repository intentionally keeps only a few concrete examples alive:

- auth flow
- role-based shells and dashboards
- i18n and shared UI wrappers
- course catalog as a read-only module example

Most remaining routes are mock pages that exist to show architecture boundaries, not full business implementation.
