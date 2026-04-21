import type { ReactNode } from "react";

import { AppShellLayout } from "@/shared/ui/app-shell-layout";

export default function PrivateLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <AppShellLayout>{children}</AppShellLayout>;
}
