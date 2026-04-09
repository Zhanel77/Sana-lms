export const organizationsQueryKeys = {
  all: ["organizations"] as const,
  detail: (id: string) => ["organizations", "detail", id] as const,
  list: () => ["organizations", "list"] as const,
};
