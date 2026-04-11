export const KEYCLOAK_ROLES = ["SA", "ADM", "HR", "EMP"] as const;

export type KeycloakRole = (typeof KEYCLOAK_ROLES)[number];

const ROLE_TO_ZONE: Record<KeycloakRole, "admin" | "hr" | "employee"> = {
    SA: "admin",
    ADM: "admin",
    HR: "hr",
    EMP: "employee",
};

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

export function mapRoleToRouteZone(role: KeycloakRole): "admin" | "hr" | "employee" {
    return ROLE_TO_ZONE[role];
}
