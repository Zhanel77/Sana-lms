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
    employeesImport: ["SA", "ADM"],
    organizationsManage: ["SA", "ADM"],
    suppliersManage: ["SA", "ADM"],
    employeesManage: ["SA", "ADM"],
    employeesView: ["SA", "ADM", "HR"], 
  },
  navigation: {
    dashboard: ["SA", "ADM", "HR", "EMP"],
    dzo: ["SA", "ADM"],
    organizations: ["SA", "ADM", "HR"],
    employees: ["SA", "ADM", "HR"],
    suppliers: ["SA", "ADM"],
    contracts: ["SA", "ADM"],
    analytics: ["SA", "ADM"],
    externalCourses: ["SA", "ADM", "HR"],
    scorm: ["SA", "ADM", "HR"],
    events: ["SA", "ADM", "HR"],
    trainingRequests: ["SA", "ADM", "HR"],
    orderRequests: ["SA", "ADM", "HR"],
    certificates: ["SA", "ADM", "HR"],
    notifications: ["SA", "ADM", "HR", "EMP"],
    settings: ["SA", "ADM", "HR", "EMP"],
  },
  pages: {
    organizations: ["SA", "ADM", "HR"],
    employees: ["SA", "ADM", "HR"],
    employeesImport: ["SA", "ADM"],
    suppliers: ["SA", "ADM"],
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
  {
    allowedRoles: ACCESS_POLICY.pages.employees,
    href: "/employees",
  },
  {
    allowedRoles: ACCESS_POLICY.pages.suppliers,
    href: "/suppliers",
  },
] as const;

export function getDefaultPrivateRoute(roles: readonly string[]): string | null {
  const route = DEFAULT_PRIVATE_ROUTES.find((item) =>
    hasAnyRole(roles, item.allowedRoles),
  );

  return route?.href ?? null;
}