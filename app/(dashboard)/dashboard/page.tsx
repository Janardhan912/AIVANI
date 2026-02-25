"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Map, MessageCircle, ArrowRight, TrendingUp, BookOpen, Target } from "lucide-react";

const quickActions = [
  {
    title: "Generate exam",
    desc: "Upload a previous paper and create a fresh one in seconds.",
    href: "/dashboard/exams",
    icon: FileText,
    gradient: "from-brand-500/20 to-blue-500/20"
  },
  {
    title: "Map your career",
    desc: "Turn your current profile into a guided roadmap.",
    href: "/dashboard/roadmap",
    icon: Map,
    gradient: "from-purple-500/20 to-pink-500/20"
  },
  {
    title: "Ask the mentor",
    desc: "Clarify doubts about subjects, projects, and placements.",
    href: "/dashboard/chat",
    icon: MessageCircle,
    gradient: "from-emerald-500/20 to-teal-500/20"
  }
];

export default function DashboardHome() {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="border-brand-500/20 bg-gradient-to-r from-brand-600/10 via-slate-900/50 to-purple-600/10 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-100">
                Welcome to your Command Center
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Design question papers, explore career paths, and chat with your AI mentor.
              </p>
            </div>
            <div className="hidden md:flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 animate-pulse_glow">
              <Target className="h-6 w-6 text-brand-400" />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        {quickActions.map((action, i) => {
          const Icon = action.icon;
          return (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link href={action.href}>
                <Card className="group h-full cursor-pointer p-5 transition-all hover:border-brand-500/40">
                  <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${action.gradient} transition-transform group-hover:scale-110`}>
                    <Icon className="h-5 w-5 text-slate-200" />
                  </div>
                  <p className="text-sm font-semibold text-slate-100">{action.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{action.desc}</p>
                  <div className="mt-3 flex items-center text-xs text-brand-400 opacity-0 transition-opacity group-hover:opacity-100">
                    Open <ArrowRight className="ml-1 h-3 w-3" />
                  </div>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <Card className="p-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-brand-400" />
              Getting Started
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-3 text-xs">
              <div className="rounded-xl bg-slate-900/50 p-3 border border-slate-800/50">
                <p className="font-semibold text-slate-200">1. Upload papers</p>
                <p className="mt-1 text-slate-500">
                  Share previous year question papers for AI analysis.
                </p>
              </div>
              <div className="rounded-xl bg-slate-900/50 p-3 border border-slate-800/50">
                <p className="font-semibold text-slate-200">2. Generate content</p>
                <p className="mt-1 text-slate-500">
                  AI creates exam papers and roadmaps instantly.
                </p>
              </div>
              <div className="rounded-xl bg-slate-900/50 p-3 border border-slate-800/50">
                <p className="font-semibold text-slate-200">3. Iterate & export</p>
                <p className="mt-1 text-slate-500">
                  Refine results and export as PDF.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
