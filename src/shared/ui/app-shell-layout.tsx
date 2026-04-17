"use client";

import {
  ActionIcon,
  AppShell,
  Avatar,
  Box,
  Burger,
  Divider,
  Group,
  NavLink,
  rem,
  Stack,
  Text,
  ThemeIcon,
  UnstyledButton,
} from "@mantine/core";
import {
  IconBell,
  IconBuilding,
  IconCertificate,
  IconChartBar,
  IconChevronRight,
  IconClipboardList,
  IconClock,
  IconExternalLink,
  IconFileDescription,
  IconLayoutDashboard,
  IconLogout,
  IconPackage,
  IconSettings,
  IconTruck,
  IconUsers,
} from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useState } from "react";

import { ACCESS_POLICY } from "@/shared/lib/access-policy";
import { hasAnyRole, getPrimaryRole } from "@/shared/lib/rbac";
import { LocaleSwitcher } from "./locale-switcher";
import { signOut, useSession } from "next-auth/react";

const ALL_NAV_ITEMS = [
  {
    href: "/dashboard",
    icon: IconLayoutDashboard,
    label: "Дашборд",
    mock: true,
    allowedRoles: ACCESS_POLICY.navigation.dashboard,
  },
  {
    href: "/organizations",
    icon: IconBuilding,
    label: "ДЗО",
    mock: false,
    allowedRoles: ACCESS_POLICY.navigation.organizations,
  },
  {
    href: "/employees",
    icon: IconUsers,
    label: "Сотрудники",
    mock: false,
    allowedRoles: ACCESS_POLICY.navigation.employees,
  },
  {
    href: "/suppliers",
    icon: IconTruck,
    label: "Поставщики",
    mock: true,
    allowedRoles: ACCESS_POLICY.navigation.suppliers,
  },
  {
    href: "/contracts",
    icon: IconFileDescription,
    label: "Договора",
    mock: true,
    allowedRoles: ACCESS_POLICY.navigation.contracts,
  },
  {
    href: "/analytics",
    icon: IconChartBar,
    label: "Аналитика и отчет",
    mock: true,
    allowedRoles: ACCESS_POLICY.navigation.analytics,
  },
  {
    href: "/external-courses",
    icon: IconExternalLink,
    label: "Внешние курсы",
    mock: true,
    allowedRoles: ACCESS_POLICY.navigation.externalCourses,
  },
  {
    href: "/scorm",
    icon: IconPackage,
    label: "Scorm курсы",
    mock: true,
    allowedRoles: ACCESS_POLICY.navigation.scorm,
  },
  {
    href: "/events",
    icon: IconClock,
    label: "Мероприятия",
    mock: true,
    allowedRoles: ACCESS_POLICY.navigation.events,
  },
  {
    href: "/training-requests",
    icon: IconClipboardList,
    label: "Заявки на обучение",
    mock: true,
    allowedRoles: ACCESS_POLICY.navigation.trainingRequests,
  },
  {
    href: "/order-requests",
    icon: IconClipboardList,
    label: "Запросы на заявку",
    mock: true,
    allowedRoles: ACCESS_POLICY.navigation.orderRequests,
  },
  {
    href: "/certificates",
    icon: IconCertificate,
    label: "Сертификаты",
    mock: true,
    allowedRoles: ACCESS_POLICY.navigation.certificates,
  },
] as const;

const BOTTOM_NAV_ITEMS = [
  {
    href: "/notifications",
    icon: IconBell,
    label: "Уведомления",
    allowedRoles: ACCESS_POLICY.navigation.notifications,
  },
  {
    href: "/settings",
    icon: IconSettings,
    label: "Настройки",
    allowedRoles: ACCESS_POLICY.navigation.settings,
  },
] as const;

const ROLE_LABELS: Record<string, string> = {
  SA: "Super Admin",
  ADM: "Admin",
  HR: "HR",
  EMP: "Employee",
};

type AppShellLayoutProps = {
  children: ReactNode;
};

export function AppShellLayout({ children }: AppShellLayoutProps) {
  const pathname = usePathname();
  const [mobileOpened, setMobileOpened] = useState(false);
  const { data: session } = useSession();
  const roles = session?.roles ?? [];

  const visibleNavItems = ALL_NAV_ITEMS.filter((item) =>
    hasAnyRole(roles, item.allowedRoles),
  );

  const visibleBottomItems = BOTTOM_NAV_ITEMS.filter((item) =>
    hasAnyRole(roles, item.allowedRoles),
  );

  const userName = session?.user?.name ?? "Пользователь";
  const primaryRole = getPrimaryRole(roles);
  const roleLabel = primaryRole ? (ROLE_LABELS[primaryRole] ?? primaryRole) : "";

  const userInitials = userName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout");
      const data = await res.json();
      await signOut({ redirect: false });
      window.location.href = data.url ?? "/";
    } catch {
      await signOut({ redirect: false });
      window.location.href = "/";
    }
  };

  const navLinkStyles = (active: boolean) => ({
    root: {
      borderRadius: rem(8),
      backgroundColor: active ? "#EDF2FF" : "transparent",
    },
    label: {
      color: active ? "#364FC7" : "#1A1A1A",
      fontSize: rem(14),
      fontWeight: active ? 500 : 400,
    },
  });

  const renderNavLink = (item: {
    href: string;
    icon: React.FC<{ size?: number }>;
    label: string;
    mock: boolean;
  }) => {
    const Icon = item.icon;
    const active = isActive(item.href);
    const shared = {
      active,
      color: "indigo" as const,
      key: item.href,
      label: item.label,
      leftSection: (
        <ThemeIcon color={active ? "indigo" : "gray"} size={28} variant="transparent">
          <Icon size={18} />
        </ThemeIcon>
      ),
      onClick: () => setMobileOpened(false),
      styles: navLinkStyles(active),
    };

    return item.mock ? (
      <NavLink {...shared} component="button" />
    ) : (
      <NavLink {...shared} component={Link} href={item.href} />
    );
  };

  return (
    <AppShell
      header={{ height: 92 }}
      navbar={{
        breakpoint: "sm",
        collapsed: { mobile: !mobileOpened },
        width: { base: "100%", sm: "16%", lg: rem(230) },
      }}
      padding={0}
    >
      {/* HEADER */}
      <AppShell.Header
        style={{
          background: "#fff",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
          zIndex: 102,
          display: "flex",
          alignItems: "center",
          paddingLeft: rem(24),
          paddingRight: rem(24),
        }}
      >
        <Group h="100%" justify="space-between" w="100%" wrap="nowrap">
          <Group gap="sm" wrap="nowrap">
            <Burger
              hiddenFrom="sm"
              onClick={() => setMobileOpened((open) => !open)}
              opened={mobileOpened}
              size="sm"
            />
            <Text
              style={{
                color: "#364FC7",
                fontFamily: "var(--font-roboto), sans-serif",
                fontSize: rem(20),
                fontWeight: 700,
              }}
            >
              Sana LMS
            </Text>
          </Group>

          <Group gap="sm">
            <LocaleSwitcher />
            <ActionIcon
              color="gray"
              onClick={handleLogout}
              size="lg"
              title="Выйти"
              variant="subtle"
            >
              <IconLogout size={20} />
            </ActionIcon>
            {session?.user && (
              <Group gap="sm" visibleFrom="xs">
                <Avatar color="primary" radius="xl" size="sm">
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

      {/* SIDEBAR */}
      <AppShell.Navbar
        style={{
          background: "#F8FAFC",
          borderRight: "1px solid #DEE1FF",
          display: "flex",
          flexDirection: "column",
          padding: `${rem(16)} ${rem(12)}`,
        }}
      >
        {/* Основные пункты */}
        <Stack gap={2} style={{ flex: 1, overflowY: "auto" }}>
          {visibleNavItems.map(renderNavLink)}
        </Stack>

        {/* Нижняя секция */}
        <Stack gap={2} mt="md">
          <Divider color="#DEE1FF" mb={rem(8)} />
          {visibleBottomItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <NavLink
                active={active}
                color="indigo"
                component="button"
                key={item.href}
                label={item.label}
                leftSection={
                  <ThemeIcon
                    color={active ? "primary" : "gray"}
                    radius="md"
                    size={36}
                    variant={active ? "light" : "transparent"}
                  >
                    <Icon size={18} />
                  </ThemeIcon>
                }
                styles={navLinkStyles(active)}
              />
            );
          })}

          {/* Профиль */}
          <Divider color="#DEE1FF" mt={rem(8)} mb={rem(8)} />
          <UnstyledButton
            style={{ padding: `${rem(8)} ${rem(8)}`, borderRadius: rem(8) }}
          >
            <Group justify="space-between" wrap="nowrap">
              <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
                <Avatar color="indigo" radius="xl" size="md" style={{ flexShrink: 0 }}>
                  {userInitials}
                </Avatar>
                <Box style={{ minWidth: 0 }}>
                  <Text
                    lineClamp={2}
                    style={{
                      fontSize: rem(13),
                      fontWeight: 600,
                      color: "#1A1A1A",
                      lineHeight: 1.3,
                      wordBreak: "break-word",
                    }}
                  >
                    {userName}
                  </Text>
                  <Text style={{ fontSize: rem(12), color: "#868E96" }}>{roleLabel}</Text>
                </Box>
              </Group>
              <IconChevronRight color="#868E96" size={16} style={{ flexShrink: 0 }} />
            </Group>
          </UnstyledButton>
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main style={{ background: "#fff" }}>{children}</AppShell.Main>
    </AppShell>
  );
}
