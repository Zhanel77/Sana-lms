import Client from "@/infrastructure/api/encore/generated/client";

const localEncoreApiUrl = "http://127.0.0.1:4000";

let encoreClient: Client | null = null;

export function getEncoreClient(): Client {
  encoreClient ??= new Client(localEncoreApiUrl);

  return encoreClient;
}
