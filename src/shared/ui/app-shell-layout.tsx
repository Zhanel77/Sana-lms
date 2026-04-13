"use client";

import {
  ActionIcon,
  AppShell,
  Avatar,
  Burger,
  Group,
  NavLink,
  Stack,
  Text,
  ThemeIcon,
} from "@mantine/core";
import { IconBuilding, IconHome, IconLogout } from "@tabler/icons-react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useState } from "react";

import { getFederatedLogoutUrl } from "@/shared/auth/actions";
import { appConfig } from "@/shared/config/app-config";

import { LocaleSwitcher } from "./locale-switcher";

const navItems = [
  { href: "/", icon: IconHome, label: "Главная" },
  { href: "/organizations", icon: IconBuilding, label: "Организации" },
] as const;

type AppShellLayoutProps = {
  children: ReactNode;
};

export function AppShellLayout({ children }: AppShellLayoutProps) {
  const pathname = usePathname();
  const [mobileOpened, setMobileOpened] = useState(false);
  const { data: session } = useSession();

  const userInitials =
    session?.user?.name
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "?";

  const handleLogout = async () => {
    const url = await getFederatedLogoutUrl();

    await signOut({ redirect: false });

    if (url) {
      window.location.href = url;
    } else {
      window.location.href = "/";
    }
  };

  return (
    <AppShell
      header={{ height: 56 }}
      navbar={{
        breakpoint: "sm",
        collapsed: { mobile: !mobileOpened },
        width: 280,
      }}
      padding="md"
    >
      <AppShell.Header px="md">
        <Group h="100%" justify="space-between" wrap="nowrap">
          <Group gap="sm" wrap="nowrap">
            <Burger
              hiddenFrom="sm"
              onClick={() => setMobileOpened((open) => !open)}
              opened={mobileOpened}
              size="sm"
            />
            <Text fw={700} size="lg">
              {appConfig.shortName}
            </Text>
          </Group>
          <Group>
            <LocaleSwitcher />

            {session?.user && (
              <Group gap="sm" visibleFrom="xs">
                <Avatar color="brand" radius="xl" size="sm">
                  {userInitials}
                </Avatar>
                <Text fw={500} size="sm">
                  {session.user.name}
                </Text>
                <ActionIcon
                  color="red"
                  onClick={handleLogout}
                  title="Выйти"
                  variant="subtle"
                >
                  <IconLogout size={18} />
                </ActionIcon>
              </Group>
            )}
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Stack gap={4}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <NavLink
                active={active}
                component={Link}
                href={item.href}
                key={item.href}
                label={item.label}
                leftSection={
                  <ThemeIcon
                    color={active ? "brand" : "gray"}
                    radius="md"
                    size={36}
                    variant={active ? "light" : "transparent"}
                  >
                    <Icon size={18} />
                  </ThemeIcon>
                }
                onClick={() => setMobileOpened(false)}
              />
            );
          })}
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
