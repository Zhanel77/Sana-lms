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
import { semanticColors } from "@/shared/theme/tokens";

import { ACCESS_POLICY } from "@/shared/lib/access-policy";
import { hasAnyRole, getPrimaryRole } from "@/shared/lib/rbac";
import { LocaleSwitcher } from "./locale-switcher";
import { signOut, useSession } from "next-auth/react";

// Порядок для ADM: Дашборд, Внешнее обучение, Scorm, Мероприятия,
// Заявки на обучение, Сертификаты, Поставщики, Договора, ДЗО, Сотрудники, Аналитика
// Порядок для HR: Дашборд, Сотрудники, Внешнее обучение, Scorm, Мероприятия,
// Заявки на обучение, Сертификаты
type NavItem = {
  href: string;
  icon: React.FC<{ size?: number }>;
  label: string;
  mock: boolean;
};

// ADM: Дашборд, Внешнее обучение, Scorm, Мероприятия, Заявки, Сертификаты,
//       Поставщики, Договора, ДЗО, Сотрудники, Аналитика
const ADM_NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", icon: IconLayoutDashboard, label: "Дашборд", mock: true },
  {
    href: "/external-courses",
    icon: IconExternalLink,
    label: "Внешнее обучение",
    mock: true,
  },
  { href: "/scorm", icon: IconPackage, label: "Scorm курсы", mock: true },
  { href: "/events", icon: IconClock, label: "Мероприятия", mock: true },
  {
    href: "/training-requests",
    icon: IconClipboardList,
    label: "Заявки на обучение",
    mock: true,
  },
  { href: "/certificates", icon: IconCertificate, label: "Сертификаты", mock: true },
  { href: "/suppliers", icon: IconTruck, label: "Поставщики", mock: true },
  { href: "/contracts", icon: IconFileDescription, label: "Договора", mock: true },
  { href: "/dzo", icon: IconBuilding, label: "ДЗО", mock: true },
  { href: "/employees", icon: IconUsers, label: "Сотрудники", mock: false },
  { href: "/analytics", icon: IconChartBar, label: "Аналитика и отчет", mock: true },
];

// HR: Дашборд, Сотрудники, Внешнее обучение, Scorm, Мероприятия, Заявки, Сертификаты
const HR_NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", icon: IconLayoutDashboard, label: "Дашборд", mock: true },
  { href: "/employees", icon: IconUsers, label: "Сотрудники", mock: false },
  {
    href: "/external-courses",
    icon: IconExternalLink,
    label: "Внешнее обучение",
    mock: true,
  },
  { href: "/scorm", icon: IconPackage, label: "Scorm курсы", mock: true },
  { href: "/events", icon: IconClock, label: "Мероприятия", mock: true },
  {
    href: "/training-requests",
    icon: IconClipboardList,
    label: "Заявки на обучение",
    mock: true,
  },
  { href: "/certificates", icon: IconCertificate, label: "Сертификаты", mock: true },
];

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

  // Выбираем список пунктов меню по роли
  const isAdm = hasAnyRole(roles, ["SA", "ADM"]);
  const navItems = isAdm ? ADM_NAV_ITEMS : HR_NAV_ITEMS;
  const visibleNavItems = navItems;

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
      backgroundColor: active ? semanticColors.primaryActive : "transparent",
    },
    label: {
      color: active ? semanticColors.primary : "#1A1A1A",
      fontSize: rem(14),
      fontWeight: active ? 500 : 400,
    },
  });

  const renderNavLink = (item: NavItem) => {
    const Icon = item.icon;
    const active = isActive(item.href);
    const shared = {
      active,
      color: "primary" as const,
      label: item.label,
      leftSection: (
        <ThemeIcon color={active ? "primary" : "gray"} size={28} variant="transparent">
          <Icon size={18} />
        </ThemeIcon>
      ),
      onClick: () => setMobileOpened(false),
      styles: navLinkStyles(active),
    };

    return item.mock ? (
      <NavLink key={item.href} {...shared} component="button" />
    ) : (
      <NavLink key={item.href} {...shared} component={Link} href={item.href} />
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
                color: semanticColors.primary,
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

      <AppShell.Navbar
        style={{
          background: "#F8FAFC",
          borderRight: `1px solid ${semanticColors.primaryMuted}`,
          display: "flex",
          flexDirection: "column",
          padding: `${rem(16)} ${rem(12)}`,
        }}
      >
        <Stack gap={2} style={{ flex: 1, overflowY: "auto" }}>
          {visibleNavItems.map(renderNavLink)}
        </Stack>

        <Stack gap={2} mt="md">
          <Divider color={semanticColors.primaryMuted} mb={rem(8)} />
          {visibleBottomItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <NavLink
                active={active}
                color="primary"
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
          <Divider color={semanticColors.primaryMuted} mt={rem(8)} mb={rem(8)} />
          <UnstyledButton
            style={{ padding: `${rem(8)} ${rem(8)}`, borderRadius: rem(8) }}
          >
            <Group justify="space-between" wrap="nowrap">
              <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
                <Avatar color="primary" radius="xl" size="md" style={{ flexShrink: 0 }}>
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

      <AppShell.Main style={{ background: "#F8FAFC" }}>{children}</AppShell.Main>
    </AppShell>
  );
}
