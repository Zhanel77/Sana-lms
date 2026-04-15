# Encore Client Generation

This project uses an Encore-generated TypeScript client for backend API calls.
The generated file is committed to the frontend repository so the team has one
stable client shape in git and does not need to regenerate it on every install.

## Where the generated client lives

src/infrastructure/api/encore/generated/client.ts

Important rules:

- Do not edit `generated/client.ts` by hand.
- Regenerate it when the backend contract changes.
- UI components should not import the generated client directly.

## Current frontend usage flow

The generated client is wrapped before it reaches widgets and features:

```
generated Encore client
-> src/infrastructure/api/encore/client.ts
-> src/infrastructure/api/<module>/<module>.api.ts
-> src/entities/<module>/lib/*.mapper.ts
-> src/features / src/widgets
```

Current example:

```
src/infrastructure/api/encore/generated/client.ts
src/infrastructure/api/encore/client.ts
src/infrastructure/api/organizations/organizations.api.ts
src/entities/organization/lib/organization.mapper.ts
```

## How to generate the client

Run generation from the backend repository, not from this frontend repository.

Current local example:

```bash
cd "C:\Users\Predator\VS Code Projects\sana_backend\sana-platform"
encore gen client --env=local --services=organizations --output="C:\Users\Predator\VS Code Projects\sana_frontend\src\infrastructure\api\encore\generated\client.ts"
```

What this command does:

- reads the current Encore API contract
- limits generation to the `organizations` service
- writes the TypeScript client into the frontend repo

If the backend later adds more services, you can:

- keep generating a single-service client for focused work, or
- regenerate a broader client by removing or expanding `--services`

## What the generated client looks like

The file starts with a generated header and exposes:

- a default `Client` class
- environment helpers such as `Local`, `Environment`, `PreviewEnv`
- service clients under `client.<serviceName>`

With the current backend, usage looks like:

```ts
import Client from "@/infrastructure/api/encore/generated/client";

const client = new Client("http://127.0.0.1:4000");

await client.organizations.ListOrgs();
```

In this project we do not instantiate the generated client in UI code directly.
Instead we use the local wrapper:

```ts
import { getEncoreClient } from "@/infrastructure/api/encore/client";

await getEncoreClient().organizations.ListOrgs();
```

## Why we wrap the generated client

The wrapper in `src/infrastructure/api/encore/client.ts` centralizes:

- backend base URL
- auth token injection
- request customization

This keeps generated code isolated and prevents widgets or route files from
depending on raw backend transport details.

## Module-level API usage

After the wrapper, each module should expose its own API functions.

Current example:

```ts
export async function listOrganizations() {
  const response = await getEncoreClient().organizations.ListOrgs();

  return response.organizations.map(mapOrganizationDto);
}
```

This keeps the frontend architecture clean:

- transport stays in `infrastructure`
- backend DTO mapping stays in `entities`
- features/widgets consume frontend-shaped data

## When to regenerate

Regenerate the client when:

- an Encore endpoint is added or removed
- request or response shapes change
- a service is renamed
- auth requirements change in a way that affects the client contract

After regeneration, always run:

```bash
npm run lint
npm run build
```

## Team workflow

Recommended flow:

1. Update backend contract.
2. Regenerate the Encore client from the backend repo.
3. Review the generated diff.
4. Update module-level API wrappers if needed.
5. Update DTO-to-model mapping if needed.
6. Run `lint` and `build`.

