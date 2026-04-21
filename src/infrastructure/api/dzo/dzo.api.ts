"use server";

import { authHttpClient } from "@/shared/api/http-client";
import { auth } from "@/shared/auth/auth";

export type DzoOption = {
  id: string;
  name: string;
};

type RawDzo = {
  id: string;
  client_id: string;
  name: string;
  short_name?: string | null;
  bin?: string | null;
  is_active: boolean;
};

type ListDZOResponse = {
  dzos: RawDzo[];
  total: number;
};

async function getToken(): Promise<string> {
  const session = await auth();
  return session?.accessToken ?? "";
}

// Возвращает все активные ДЗО (для ADM/SA)
export async function listDZO(): Promise<DzoOption[]> {
  const token = await getToken();
  const res = await authHttpClient.get<ListDZOResponse>("/dzo", token);
  return res.dzos
    .filter((d) => d.is_active)
    .map((d) => ({ id: d.id, name: d.name }));
}

// Возвращает только ДЗО текущего HR из его токена (dzoId claim)
// Если dzoId пустой — возвращает все (fallback для ADM)
export async function listDZOForCurrentUser(): Promise<DzoOption[]> {
  const session = await auth();
  const token = session?.accessToken ?? "";

  // Декодируем JWT чтобы достать dzoId
  let dzoIdFromToken: string | null = null;
  try {
    const base64 = token.split(".")[1];
    const payload = JSON.parse(Buffer.from(base64, "base64").toString("utf-8"));
    dzoIdFromToken = payload.dzoId ?? null;
  } catch {
    dzoIdFromToken = null;
  }

  const res = await authHttpClient.get<ListDZOResponse>("/dzo", token);
  const active = res.dzos.filter((d) => d.is_active);

  // Если HR — фильтруем только его ДЗО
  if (dzoIdFromToken) {
    const hrDzo = active.find((d) => d.id === dzoIdFromToken);
    return hrDzo ? [{ id: hrDzo.id, name: hrDzo.name }] : [];
  }

  // ADM/SA — все ДЗО
  return active.map((d) => ({ id: d.id, name: d.name }));
}