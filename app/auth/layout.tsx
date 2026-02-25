"use client";

import type { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { FileText, Map, MessageCircle, Sparkles } from "lucide-react";

const highlights = [
  { icon: FileText, text: "AI-powered exam paper generation" },
  { icon: Map, text: "Personalized career roadmaps" },
  { icon: MessageCircle, text: "24/7 intelligent mentorship" },
  { icon: Sparkles, text: "Smart skill gap analysis" }
];

export default function AuthLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";

  return (
    <div className="flex min-h-screen w-full">
      {/* ── LEFT: Branding (fixed 50%) ── */}
      <div className="relative hidden w-1/2 shrink-0 items-center justify-center overflow-hidden bg-slate-950 lg:flex">
        {/* Gradient orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-brand-600/25 blur-[120px] animate-float" />
          <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-purple-600/20 blur-[120px] animate-float [animation-delay:1.5s]" />
        </div>
        {/* Content */}
        <div className="relative z-10 max-w-md px-12 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-purple-500 shadow-glow-lg">
            <span className="text-2xl font-bold text-white">AI</span>
          </div>
          <h2 className="text-2xl font-semibold text-slate-100">
            AI Exam &amp; Career OS
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Generate exam papers, design career roadmaps, and get AI
            mentorship — all in one platform built for ambitious students.
          </p>

          {/* Feature highlights */}
          <ul className="mt-8 space-y-3 text-left">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <li
                  key={h.text}
                  className="flex items-center gap-3 rounded-xl border border-slate-800/50 bg-slate-900/40 px-4 py-2.5 text-sm text-slate-300"
                >
                  <Icon className="h-4 w-4 shrink-0 text-brand-400" />
                  {h.text}
                </li>
              );
            })}
          </ul>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-lg font-bold text-brand-400">10x</p>
              <p className="text-[10px] text-slate-500">Faster exams</p>
            </div>
            <div>
              <p className="text-lg font-bold text-purple-400">100%</p>
              <p className="text-[10px] text-slate-500">AI powered</p>
            </div>
            <div>
              <p className="text-lg font-bold text-emerald-400">24/7</p>
              <p className="text-[10px] text-slate-500">AI mentor</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT: Form (fixed 50%) ── */}
      <div className="flex w-full shrink-0 items-center justify-center px-4 py-8 lg:w-1/2">
        <div className="glass-panel w-full max-w-md p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
