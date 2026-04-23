export const KEYCLOAK_ROLES = ["SA", "ADM", "HR", "EMP"] as const;

export type KeycloakRole = (typeof KEYCLOAK_ROLES)[number];

const ROLE_PRIORITY: KeycloakRole[] = ["SA", "ADM", "HR", "EMP"];

export function hasRole(roles: readonly string[], role: KeycloakRole): boolean {
  return roles.includes(role);
}

export function hasAnyRole(
  roles: readonly string[],
  allowed: readonly KeycloakRole[] | undefined,
): boolean {
  return allowed ? allowed?.some((role) => roles.includes(role)) : true;
}

export function getPrimaryRole(roles: readonly string[]): KeycloakRole | null {
  for (const role of ROLE_PRIORITY) {
    if (roles.includes(role)) {
      return role;
    }
  }
  return null;
}
