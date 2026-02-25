"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Map,
  MessageCircle,
  Settings
} from "lucide-react";
import { cn } from "../ui/cn";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/exams", label: "Exam Generator", icon: FileText },
  { href: "/dashboard/roadmap", label: "Career Roadmap", icon: Map },
  { href: "/dashboard/chat", label: "AI Assistant", icon: MessageCircle },
  { href: "/dashboard/settings", label: "Settings", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="glass-sidebar mr-4 hidden h-full w-64 flex-col rounded-2xl p-4 md:flex">
      {/* Logo */}
      <div className="mb-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-purple-500 shadow-lg shadow-brand-600/40">
            <span className="text-sm font-bold text-white">AI</span>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
              Exam & Career
            </p>
            <p className="text-sm font-semibold text-slate-100">Command Center</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1 text-sm">
        {links.map((link) => {
          const isExact = pathname === link.href;
          const isNested = (pathname ?? "").startsWith(link.href + "/");
          const active = link.href === "/dashboard" ? isExact : isExact || isNested;
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "group relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 transition-all duration-200",
                active
                  ? "bg-brand-600/90 text-white shadow-lg shadow-brand-600/30"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              )}
            >
              {/* Active indicator pill */}
              {active && (
                <div className="absolute -left-1 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-brand-400 shadow-glow" />
              )}
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-4 rounded-xl border border-slate-800/50 bg-slate-900/40 p-3">
        <p className="text-[10px] text-slate-500">
          Built for universities & ambitious students.
        </p>
      </div>
    </aside>
  );
}
