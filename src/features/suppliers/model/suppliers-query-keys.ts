export const suppliersQueryKeys = {
  all: ["suppliers"] as const,
  list: () => ["suppliers", "list"] as const,
};
