export const employeesQueryKeys = {
  all: ["employees"] as const,
  detail: (id: string) => ["employees", "detail", id] as const,
  list: (params?: { search?: string; dzoId?: string }) =>
    ["employees", "list", params] as const,
};