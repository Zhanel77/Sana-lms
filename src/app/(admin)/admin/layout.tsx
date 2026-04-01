import type { ReactNode } from "react";

import { RoleAppShell } from "@/widgets/app-shell/ui/role-app-shell";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <RoleAppShell role="admin">{children}</RoleAppShell>;
}
