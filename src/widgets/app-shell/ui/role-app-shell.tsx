"use client";

import {
  ActionIcon,
  AppShell,
  Avatar,
  Burger,
  Divider,
  Group,
  NavLink,
  Paper,
  ScrollArea,
  Stack,
  Text,
  ThemeIcon,
} from "@mantine/core";
import { IconBell, IconLogout } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

import { roleNavigationConfig } from "@/shared/config/navigation/navigation.config";
import { useTranslation } from "@/shared/i18n/hooks/use-translation";
import { createMockUser, useAuthStore } from "@/shared/store/auth-store";
import { useAppShellStore } from "@/shared/store/app-shell-store";
import { useNotificationUiStore } from "@/shared/store/notification-ui-store";
import type { Role } from "@/shared/types/common";
import { AppDrawer } from "@/shared/ui/app-drawer";
import { LocaleSwitcher } from "@/shared/ui/locale-switcher";

type RoleAppShellProps = {
  children: ReactNode;
  role: Role;
};

export function RoleAppShell({ children, role }: RoleAppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { closeMobile, desktopOpened, mobileOpened, toggleDesktop, toggleMobile } =
    useAppShellStore();
  const { close, isOpen, open } = useNotificationUiStore();
  const { signOut, user } = useAuthStore();
  const { t } = useTranslation();

  const currentUser = user?.role === role ? user : createMockUser(role);

  return (
    <>
      <AppShell
        header={{ height: 72 }}
        navbar={{
          breakpoint: "sm",
          collapsed: {
            desktop: !desktopOpened,
            mobile: !mobileOpened,
          },
          width: desktopOpened ? 300 : 90,
        }}
        padding="md"
      >
        <AppShell.Header px="md">
          <Group h="100%" justify="space-between">
            <Group>
              <Burger hiddenFrom="sm" opened={mobileOpened} onClick={toggleMobile} size="sm" />
              <Burger visibleFrom="sm" opened={desktopOpened} onClick={toggleDesktop} size="sm" />
              <Stack gap={0}>
                <Text fw={700}>Sana Platform</Text>
                <Text c="dimmed" size="sm">
                  {t(`common.shell.roleTitles.${role}`)}
                </Text>
              </Stack>
            </Group>
            <Group>
              <LocaleSwitcher />
              <ActionIcon onClick={open} size="lg" variant="light">
                <IconBell size={18} />
              </ActionIcon>
              <Group gap="sm">
                <Avatar color="brand" radius="xl">
                  {currentUser.fullName
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </Avatar>
                <Stack gap={0} visibleFrom="sm">
                  <Text fw={600} size="sm">
                    {currentUser.fullName}
                  </Text>
                  <Text c="dimmed" size="xs">
                    {currentUser.title}
                  </Text>
                </Stack>
              </Group>
              <ActionIcon
                onClick={() => {
                  signOut();
                  router.push("/login");
                }}
                size="lg"
                variant="subtle"
              >
                <IconLogout size={18} />
              </ActionIcon>
            </Group>
          </Group>
        </AppShell.Header>

        <AppShell.Navbar p="md">
          <Stack h="100%" justify="space-between">
            <ScrollArea>
              <Stack gap="xs">
                {roleNavigationConfig[role].map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;

                  return (
                    <NavLink
                      active={active}
                      component={Link}
                      href={item.href}
                      key={item.href}
                      label={desktopOpened ? t(item.labelKey) : undefined}
                      leftSection={
                        <ThemeIcon
                          color={active ? "brand" : "gray"}
                          radius="xl"
                          size={38}
                          variant={active ? "light" : "transparent"}
                        >
                          <Icon size={18} />
                        </ThemeIcon>
                      }
                      onClick={closeMobile}
                    />
                  );
                })}
              </Stack>
            </ScrollArea>
          </Stack>
        </AppShell.Navbar>

        <AppShell.Main>
          <Stack gap="lg">{children}</Stack>
        </AppShell.Main>
      </AppShell>

      <AppDrawer
        onClose={close}
        opened={isOpen}
        position="right"
        title={t("common.shell.notifications")}
      >
        <Paper>
          <Stack gap={4}>
            <Text fw={600}>{t("common.shell.notifications")}</Text>
            <Text c="dimmed" size="sm">
              {t("common.placeholders.noNotifications")}
            </Text>
            <Divider />
            <Text c="dimmed" size="xs">
              `notification-ui-store` keeps drawer state local to the shell.
            </Text>
          </Stack>
        </Paper>
      </AppDrawer>
    </>
  );
}
