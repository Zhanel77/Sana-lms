import { useQuery } from "@tanstack/react-query";

import { listDZO } from "@/infrastructure/api/dzo/dzo.api";

export const dzoQueryKeys = {
  all: ["dzo"] as const,
};

export function useDZO() {
  return useQuery({
    queryKey: dzoQueryKeys.all,
    queryFn: listDZO,
    staleTime: 5 * 60 * 1000, // 5 минут — DZO редко меняются
  });
}