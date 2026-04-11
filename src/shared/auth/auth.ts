import NextAuth from "next-auth";
import Keycloak from "next-auth/providers/keycloak";

import type { JWT } from "next-auth/jwt";

async function refreshAccessToken(token: JWT): Promise<JWT> {
    try {
        const issuer = process.env.AUTH_KEYCLOAK_ISSUER!;
        const tokenUrl = `${issuer}/protocol/openid-connect/token`;

        const response = await fetch(tokenUrl, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                client_id: process.env.AUTH_KEYCLOAK_ID!,
                client_secret: process.env.AUTH_KEYCLOAK_SECRET!,
                grant_type: "refresh_token",
                refresh_token: token.refreshToken as string,
            }),
        });

        const refreshed = await response.json();

        if (!response.ok) {
            throw new Error(refreshed.error ?? "RefreshAccessTokenError");
        }

        return {
            ...token,
            accessToken: refreshed.access_token,
            refreshToken: refreshed.refresh_token ?? token.refreshToken,
            expiresAt: Math.floor(Date.now() / 1000) + (refreshed.expires_in as number),
            error: undefined,
        };
    } catch {
        return { ...token, error: "RefreshAccessTokenError" };
    }
}

export const { auth, handlers, signIn, signOut } = NextAuth({
    providers: [
        Keycloak({
            clientId: process.env.AUTH_KEYCLOAK_ID!,
            clientSecret: process.env.AUTH_KEYCLOAK_SECRET!,
            issuer: process.env.AUTH_KEYCLOAK_ISSUER!,
        }),
    ],

    callbacks: {
        async jwt({ token, account }) {
            if (account) {
                token.accessToken = account.access_token;
                token.refreshToken = account.refresh_token;
                token.idToken = account.id_token;
                token.expiresAt = account.expires_at;

                const ALLOWED_ROLES = ["SA", "ADM", "HR", "EMP"];

                try {
                    const base64Payload = (account.access_token as string).split(".")[1];
                    const jsonPayload = atob(base64Payload);
                    const payload = JSON.parse(jsonPayload);
                    const allRoles = (payload.realm_access?.roles as string[]) ?? [];
                    token.roles = allRoles.filter((r) => ALLOWED_ROLES.includes(r));
                } catch {
                    token.roles = [];
                }

                return token;
            }

            if (Date.now() < ((token.expiresAt as number) ?? 0) * 1000) {
                return token;
            }
            return refreshAccessToken(token);
        },

        async session({ session, token }) {
            session.accessToken = token.accessToken as string;
            session.roles = (token.roles as string[]) ?? [];
            session.idToken = token.idToken as string | undefined;
            session.error = token.error as string | undefined;
            return session;
        },
    },

    pages: {
        signIn: "/login",
    },
});
