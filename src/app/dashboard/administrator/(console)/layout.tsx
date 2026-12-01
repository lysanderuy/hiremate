import type { ReactNode } from "react";

import {
  AdministratorSidebar,
  AdministratorTopBar,
} from "@/components/shared/administrator-sidebar";
import { Toaster } from "@/components/shared/toaster";

export default async function AdministratorConsoleLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-page">
      <AdministratorSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdministratorTopBar />
        <main className="console-container flex-1">{children}</main>
      </div>
      <Toaster />
    </div>
  );
}
