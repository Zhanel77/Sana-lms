import type { ReactNode } from "react";

import { RoleAppShell } from "@/widgets/app-shell/ui/role-app-shell";

export default function HrLayout({ children }: { children: ReactNode }) {
  return <RoleAppShell role="hr">{children}</RoleAppShell>;
}
