import { auth } from "@/shared/auth/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();

  if (session?.idToken) {
    const issuer = process.env.AUTH_KEYCLOAK_ISSUER;
    const clientId = process.env.AUTH_KEYCLOAK_ID;
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const keycloakLogoutUrl = `${issuer}/protocol/openid-connect/logout?client_id=${clientId}&post_logout_redirect_uri=${encodeURIComponent(baseUrl)}&id_token_hint=${session.idToken}`;

    return NextResponse.json({ url: keycloakLogoutUrl });
  }

  return NextResponse.json({ url: null });
}
