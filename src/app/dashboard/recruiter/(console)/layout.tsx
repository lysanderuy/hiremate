import type { ReactNode } from "react";

import { RecruiterSidebar, RecruiterTopBar } from "@/components/shared/recruiter-sidebar";
import { requireActiveRecruiter } from "@/lib/auth/require-role";

export default async function RecruiterConsoleLayout({ children }: { children: ReactNode }) {
  await requireActiveRecruiter();

  return (
    <div className="flex min-h-screen bg-page">
      <RecruiterSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <RecruiterTopBar />
        <main className="console-container flex-1">{children}</main>
      </div>
    </div>
  );
}
