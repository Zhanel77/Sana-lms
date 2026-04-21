import { useQuery } from "@tanstack/react-query";
import { listDZO, listDZOForCurrentUser } from "@/infrastructure/api/dzo/dzo.api";

export const dzoQueryKeys = {
  all: ["dzo"] as const,
  list: () => [...dzoQueryKeys.all, "list"] as const,
  forUser: () => [...dzoQueryKeys.all, "for-user"] as const,
};

// Все ДЗО (для ADM/SA — фильтр на странице сотрудников)
export function useDZO() {
  return useQuery({
    queryKey: dzoQueryKeys.list(),
    queryFn: listDZO,
    staleTime: 2 * 60 * 1000,
  });
}

// ДЗО для формы создания/редактирования — HR видит только своё
export function useDZOForCurrentUser() {
  return useQuery({
    queryKey: dzoQueryKeys.forUser(),
    queryFn: listDZOForCurrentUser,
    staleTime: 2 * 60 * 1000, // 5 minutes
  });
}