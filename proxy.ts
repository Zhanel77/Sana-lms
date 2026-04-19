import { auth } from "@/shared/auth/auth";
import { ACCESS_POLICY, getDefaultPrivateRoute } from "@/shared/lib/access-policy";
import { hasAnyRole } from "@/shared/lib/rbac";

const PROTECTED_ZONES = [
  {
    allowedRoles: ACCESS_POLICY.pages.employeesImport,
    href: "/employees/import",
  },
  {
    allowedRoles: ACCESS_POLICY.pages.organizations,
    href: "/organizations",
  },
  {
    allowedRoles: ACCESS_POLICY.pages.employees,
    href: "/employees",
  },
] as const;

export default auth((req) => {
  const { nextUrl } = req;
  const pathname = nextUrl.pathname;
  const isAuthenticated = !!req.auth?.user;
  const roles = req.auth?.roles ?? [];

  const protectedZone = PROTECTED_ZONES.find((zone) =>
    pathname.startsWith(zone.href),
  );

  if (protectedZone) {
    if (!isAuthenticated) {
      return Response.redirect(new URL("/", nextUrl));
    }

    if (!hasAnyRole(roles, protectedZone.allowedRoles)) {
      return Response.redirect(new URL("/", nextUrl));
    }
  }

  if (pathname === "/" && isAuthenticated) {
    const defaultRoute = getDefaultPrivateRoute(roles);

    if (defaultRoute) {
      return Response.redirect(new URL(defaultRoute, nextUrl));
    }
  }

  return undefined;
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
