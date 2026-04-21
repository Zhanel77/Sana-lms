# `infrastructure`

- Put backend integration code and external adapters here.
- This layer talks to APIs and external systems for the rest of the frontend.
- Do not render React UI here.

Current examples:

- `api/encore/generated/client.ts` - generated Encore TypeScript client, do not edit manually
- `api/encore/client.ts` - local client factory used by the frontend
- `api/organizations/organizations.api.ts` - module-level API wrapper used by features
- `ENCORE_CLIENT.md` - how client generation works and how the generated client should be used

Rules:

- UI components should not import generated clients directly.
- Wrap generated clients with module-level API functions first.
- Keep backend URL and auth wiring centralized in client factories when possible.
