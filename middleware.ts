import { auth } from "@/shared/auth/auth";

const PROTECTED_ZONES = ["/organizations"];

export default auth((req) => {
    const { nextUrl } = req;
    const pathname = nextUrl.pathname;
    const isAuthenticated = !!req.auth;

    const isProtected = PROTECTED_ZONES.some((zone) => pathname.startsWith(zone));

    if (isProtected && !isAuthenticated) {
        return Response.redirect(new URL("/", nextUrl));
    }

    if (pathname === "/" && isAuthenticated) {
        return Response.redirect(new URL("/organizations", nextUrl));
    }

    return undefined;
});

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
