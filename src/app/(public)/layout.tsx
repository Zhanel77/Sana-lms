import type { ReactNode } from "react";

import { PublicShell } from "@/widgets/app-shell/ui/public-shell";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <PublicShell
      subtitle="Role-based education platform with scalable catalogs, workflows, analytics, and integration placeholders."
      title="Enterprise learning foundation"
    >
      {children}
    </PublicShell>
  );
}
