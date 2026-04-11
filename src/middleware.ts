import { auth } from "@/shared/auth/auth";
import { getPrimaryRole, mapRoleToRouteZone } from "@/shared/lib/rbac";

const PROTECTED_ZONES = ["/admin", "/hr", "/employee"];

const AUTH_PAGES = ["/login", "/forgot-password"];

export default auth((req) => {
    const { nextUrl } = req;
    const pathname = nextUrl.pathname;
    const isAuthenticated = !!req.auth;
    const roles = (req.auth?.roles as string[]) ?? [];

    const isProtected = PROTECTED_ZONES.some((zone) => pathname.startsWith(zone));
    const isAuthPage = AUTH_PAGES.some((page) => pathname.startsWith(page));

    if (isProtected && !isAuthenticated) {
        return Response.redirect(new URL("/login", nextUrl));
    }
    if (isAuthPage && isAuthenticated) {
        const primaryRole = getPrimaryRole(roles);
        if (!primaryRole) {
            return undefined;
        }

        const zone = mapRoleToRouteZone(primaryRole);
        return Response.redirect(new URL(`/${zone}/dashboard`, nextUrl));
    }

    if (isProtected && isAuthenticated) {
        const primaryRole = getPrimaryRole(roles);

        if (!primaryRole) {
            return Response.redirect(new URL("/login", nextUrl));
        }

        const allowedZone = mapRoleToRouteZone(primaryRole);

        const isWrongZone = PROTECTED_ZONES.some(
            (zone) => pathname.startsWith(zone) && zone !== `/${allowedZone}`,
        );

        if (isWrongZone) {
            return Response.redirect(new URL(`/${allowedZone}/dashboard`, nextUrl));
        }
    }

    return undefined;
});

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
