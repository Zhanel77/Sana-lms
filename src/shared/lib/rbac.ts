export const KEYCLOAK_ROLES = ["SA", "ADM", "HR", "EMP"] as const;

export type KeycloakRole = (typeof KEYCLOAK_ROLES)[number];

const ROLE_PRIORITY: KeycloakRole[] = ["SA", "ADM", "HR", "EMP"];

export function hasRole(roles: string[], role: KeycloakRole): boolean {
    return roles.includes(role);
}

export function hasAnyRole(roles: string[], allowed: KeycloakRole[]): boolean {
    return allowed.some((role) => roles.includes(role));
}

export function getPrimaryRole(roles: string[]): KeycloakRole | null {
    for (const role of ROLE_PRIORITY) {
        if (roles.includes(role)) {
            return role;
        }
    }
    return null;
}
