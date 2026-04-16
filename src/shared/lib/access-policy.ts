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
    organizationsManage: ["SA", "ADM"],
    suppliersManage: ["SA", "ADM"],
  },
  navigation: {
    organizations: ["SA", "ADM", "HR"],
    suppliers: ["SA", "ADM"],
  },
  pages: {
    organizations: ["SA", "ADM", "HR"],
    suppliers: ["SA", "ADM"],
  },
} as const satisfies AccessPolicy;

export const DEFAULT_PRIVATE_ROUTES = [
  {
    allowedRoles: ACCESS_POLICY.pages.organizations,
    href: "/organizations",
  },
] as const;

export function getDefaultPrivateRoute(roles: readonly string[]): string | null {
  const route = DEFAULT_PRIVATE_ROUTES.find((item) =>
    hasAnyRole(roles, item.allowedRoles),
  );

  return route?.href ?? null;
}
