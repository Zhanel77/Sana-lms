import type { ReactNode } from "react";

import { RoleAppShell } from "@/widgets/app-shell/ui/role-app-shell";

export default function EmployeeLayout({ children }: { children: ReactNode }) {
  return <RoleAppShell role="employee">{children}</RoleAppShell>;
}
