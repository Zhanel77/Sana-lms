import type { TablerIcon } from "@tabler/icons-react";

import type { Role } from "@/shared/types/common";

export type NavigationItem = {
  href: string;
  icon: TablerIcon;
  labelKey: string;
  descriptionKey?: string;
  badge?: string;
};

export type RoleNavigationMap = Record<Role, NavigationItem[]>;
