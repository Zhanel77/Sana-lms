"use client";

import { Center, Loader, Stack, Text } from "@mantine/core";
import { signIn, signOut, useSession } from "next-auth/react";
import { useState } from "react";

import { getFederatedLogoutUrl } from "@/shared/auth/actions";
import { ACCESS_POLICY } from "@/shared/lib/access-policy";
import { getPrimaryRole, hasAnyRole } from "@/shared/lib/rbac";
import { AppButton } from "@/shared/ui/app-button";

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const { data: session, status } = useSession();
  const roles = session?.roles ?? [];
  const hasPrivateAccess = hasAnyRole(roles, [
    ...ACCESS_POLICY.pages.organizations,
    ...ACCESS_POLICY.pages.employees,
  ]);
  const primaryRole = getPrimaryRole(roles);

  const handleLogin = async () => {
    setLoading(true);
    await signIn("keycloak", { callbackUrl: "/employees" });
  };

  const handleLogout = async () => {
    setLoading(true);

    try {
      const url = await getFederatedLogoutUrl();

      await signOut({ redirect: false });

      window.location.href = url || "/";
    } catch {
      await signOut({ callbackUrl: "/" });
    }
  };

  return (
    <Center mih="100dvh">
      <Stack align="center" gap="md" maw={440}>
        {status === "loading" ? <Loader /> : null}

        {status !== "loading" && session?.user && !hasPrivateAccess ? (
          <>
            <Text fw={700} size="lg" ta="center">
              Access is limited for your current role
            </Text>
            <Text c="dimmed" ta="center">
              {primaryRole
                ? `You are signed in as ${primaryRole}. This role does not have access to private LMS sections yet.`
                : "Your account is signed in, but it does not have access to private LMS sections yet."}
            </Text>
            <AppButton loading={loading} onClick={handleLogout} variant="light">
              Sign out
            </AppButton>
          </>
        ) : null}

        {status !== "loading" && (!session?.user || hasPrivateAccess) ? (
          <AppButton loading={loading} onClick={handleLogin}>
            Авторизация
          </AppButton>
        ) : null}
      </Stack>
    </Center>
  );
}
