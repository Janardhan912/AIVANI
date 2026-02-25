import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { getCurrentUser } from "@/lib/auth";
import { Topbar } from "@/components/layout/Topbar";

export default async function DashboardLayout({
  children
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl px-4 py-6 md:px-6">
      <Sidebar />
      <main className="flex-1">
        <Topbar name={user?.name} />
        <div className="min-h-[70vh]">{children}</div>
      </main>
    </div>
  );
}

