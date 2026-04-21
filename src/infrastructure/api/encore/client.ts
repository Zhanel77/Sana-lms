<<<<<<< HEAD
import { getSession } from "next-auth/react";

import Client from "@/infrastructure/api/encore/generated/client";

const localEncoreApiUrl =
  process.env.NEXT_PUBLIC_ENCORE_API_URL || "http://127.0.0.1:4000";

let encoreClient: Client | null = null;

const authFetcher = async (input: RequestInfo | URL, init?: RequestInit) => {
  const headers = new Headers(init?.headers);

  if (typeof window !== "undefined") {
    const session = await getSession();
    if (session?.accessToken) {
      headers.set("Authorization", `Bearer ${session.accessToken}`);
    }
  } else {
    try {
      const { auth } = await import("@/shared/auth/auth");
      const session = await auth();
      if (session?.accessToken) {
        headers.set("Authorization", `Bearer ${session.accessToken}`);
      }
    } catch {}
  }

  return fetch(input, { ...init, headers });
};

export function getEncoreClient(): Client {
  encoreClient ??= new Client(localEncoreApiUrl, {
    fetcher: authFetcher,
  });
=======
import Client from "@/infrastructure/api/encore/generated/client";

const localEncoreApiUrl = "http://127.0.0.1:4000";

let encoreClient: Client | null = null;

export function getEncoreClient(): Client {
  encoreClient ??= new Client(localEncoreApiUrl);
>>>>>>> feat/contracts-suppliers-actions

  return encoreClient;
}
