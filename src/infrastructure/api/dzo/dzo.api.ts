"use server";

import { authHttpClient } from "@/shared/api/http-client";
import { auth } from "@/shared/auth/auth";

export type DzoOption = {
  id: string;
  name: string;
};

type ListDZOResponse = {
  dzos: Array<{
    id: string;
    name: string;
    short_name?: string;
    bin?: string;
    is_active: boolean;
  }>;
  total: number;
};

async function getToken(): Promise<string> {
  const session = await auth();
  return session?.accessToken ?? "";
}

export async function listDZO(): Promise<DzoOption[]> {
  const token = await getToken();
  const res = await authHttpClient.get<ListDZOResponse>("/dzo", token);
  return res.dzos.map((d) => ({ id: d.id, name: d.name }));
}
