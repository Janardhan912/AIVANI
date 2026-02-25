"use client";

import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { LogOut, User } from "lucide-react";

export function Topbar({ name }: { name?: string }) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/login", { method: "DELETE" });
    router.push("/auth/login");
  };

  const initials = name
    ? name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
    : "ST";

  return (
    <header className="mb-6 flex items-center justify-between">
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
          Welcome back
        </p>
        <h1 className="text-xl font-semibold text-slate-50">
          {name || "Student"}{" "}
          <span className="text-sm font-normal text-slate-500">/ Dashboard</span>
        </h1>
      </div>
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-purple-500 text-xs font-bold text-white shadow-lg shadow-brand-600/20">
          {initials}
        </div>
        <Button variant="ghost" size="sm" onClick={handleLogout}>
          <LogOut className="mr-1.5 h-3.5 w-3.5" />
          Logout
        </Button>
      </div>
    </header>
  );
}
