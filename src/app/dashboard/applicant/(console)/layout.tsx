import type { ReactNode } from "react";

import { ApplicantSidebar, ApplicantTopBar } from "@/components/shared/applicant-sidebar";
import { requireRole } from "@/lib/auth/require-role";

export default async function ApplicantConsoleLayout({ children }: { children: ReactNode }) {
  await requireRole("applicant");

  return (
    <div className="flex min-h-screen bg-page">
      <ApplicantSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <ApplicantTopBar />
        <main className="console-container flex-1">{children}</main>
      </div>
    </div>
  );
}
