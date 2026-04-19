import type { KeycloakRole } from "./rbac";
import { hasAnyRole } from "./rbac";

type AccessSection = Record<string, readonly KeycloakRole[]>;

type AccessPolicy = {
  actions: AccessSection;
  navigation: AccessSection;
  pages: AccessSection;
};

export const ACCESS_POLICY = {
  actions: {
    employeesImport: ["SA", "ADM", "HR"],
    organizationsManage: ["SA", "ADM"],
  },
  navigation: {
    employees: ["SA", "ADM", "HR"],
    organizations: ["SA", "ADM", "HR"],
  },
  pages: {
    employees: ["SA", "ADM", "HR"],
    employeesImport: ["SA", "ADM"],
    organizations: ["SA", "ADM", "HR"],
  },
} as const satisfies AccessPolicy;

export const DEFAULT_PRIVATE_ROUTES = [
  {
    allowedRoles: ACCESS_POLICY.pages.organizations,
    href: "/organizations",
  },
  {
    allowedRoles: ACCESS_POLICY.pages.employeesImport,
    href: "/employees/import",
  },
] as const;

export function getDefaultPrivateRoute(roles: readonly string[]): string | null {
  const route = DEFAULT_PRIVATE_ROUTES.find((item) =>
    hasAnyRole(roles, item.allowedRoles),
  );

  return route?.href ?? null;
}
