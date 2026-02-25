"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileText,
  Map,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Zap,
  Globe
} from "lucide-react";

const featureCards = [
  {
    title: "AI Exam Paper Generator",
    desc: "Upload previous papers and generate fresh, syllabus-aligned question papers in seconds.",
    icon: FileText,
    gradient: "from-brand-500/20 to-blue-500/20"
  },
  {
    title: "Personalized Career Roadmaps",
    desc: "Turn your CGPA, skills, and interests into an actionable, step-by-step career plan.",
    icon: Map,
    gradient: "from-purple-500/20 to-pink-500/20"
  },
  {
    title: "Always-On AI Mentor",
    desc: "Chat with a mentor trained on exams, interviews, internships, and placements.",
    icon: MessageCircle,
    gradient: "from-emerald-500/20 to-teal-500/20"
  },
  {
    title: "Enterprise-Grade Security",
    desc: "JWT auth, encrypted storage, and strict rate-limits keep your data safe.",
    icon: ShieldCheck,
    gradient: "from-amber-500/20 to-orange-500/20"
  }
];

const stats = [
  { label: "Papers Generated", value: "10,000+", icon: Zap },
  { label: "Students Helped", value: "5,000+", icon: Sparkles },
  { label: "Universities", value: "50+", icon: Globe }
];

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-20 pt-8 md:px-6">
      {/* Nav */}
      <header className="mb-12 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-purple-500 shadow-lg shadow-brand-600/40">
            <span className="text-sm font-bold text-white">AI</span>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
              Exam & Career OS
            </p>
            <p className="text-sm font-semibold">AI Exam Generator</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/auth/login">
            <Button variant="ghost" size="sm">Login</Button>
          </Link>
          <Link href="/auth/register">
            <Button size="sm">
              Get Started
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="grid gap-12 md:grid-cols-[3fr,2fr] md:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center rounded-full border border-slate-700/60 bg-slate-900/60 px-3 py-1 text-[11px] font-medium text-slate-200 shadow-lg backdrop-blur-md">
              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
              Production-ready SaaS for universities
            </span>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
              AI that designs{" "}
              <span className="bg-gradient-to-r from-brand-400 via-sky-400 to-purple-400 bg-clip-text text-transparent">
                exam papers
              </span>{" "}
              and your{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                entire career roadmap.
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 md:text-base">
              Upload past papers, generate new question sets, plan skills, and
              get real-time mentorship — all in one secure, AI-native platform
              designed for modern institutes and ambitious students.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/auth/register">
                <Button size="lg">
                  Launch Dashboard
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button size="lg" variant="outline">
                  View Demo Workspace
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Preview card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="glass-panel p-5"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
            Live preview
          </p>
          <div className="mb-4 grid gap-3 md:grid-cols-2">
            <Card className="p-3">
              <p className="text-xs font-medium text-slate-300">Exam Blueprint</p>
              <p className="mt-1 text-[11px] text-slate-500">
                Section-wise questions, difficulty balance, and topic coverage.
              </p>
              <div className="mt-3 h-16 rounded-xl bg-slate-950/60 shimmer" />
            </Card>
            <Card className="p-3">
              <p className="text-xs font-medium text-slate-300">Career Milestones</p>
              <p className="mt-1 text-[11px] text-slate-500">
                6–24 month roadmap with courses, projects, and internships.
              </p>
              <div className="mt-3 h-16 rounded-xl bg-slate-950/60 shimmer" />
            </Card>
          </div>
          <div className="rounded-xl border border-brand-500/40 bg-gradient-to-br from-brand-600/30 via-slate-900 to-purple-600/30 p-3 text-xs shadow-lg shadow-brand-600/20">
            <p className="mb-1 text-[11px] font-semibold text-slate-50">
              Ready for production
            </p>
            <ul className="space-y-1 text-[11px] text-slate-200/80">
              <li>✓ JWT auth & secure file uploads</li>
              <li>✓ SQLite + Prisma local database</li>
              <li>✓ OpenAI + Gemini AI orchestration</li>
              <li>✓ Modern Next.js architecture</li>
            </ul>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mt-16 grid grid-cols-3 gap-4"
      >
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="glass-card flex items-center gap-3 rounded-xl p-4"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10">
                <Icon className="h-5 w-5 text-brand-400" />
              </div>
              <div>
                <p className="text-lg font-bold text-slate-100">{s.value}</p>
                <p className="text-[11px] text-slate-500">{s.label}</p>
              </div>
            </div>
          );
        })}
      </motion.section>

      {/* Features */}
      <section className="mt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
          Features
        </p>
        <h2 className="mt-2 text-xl font-semibold text-slate-100">
          Everything you need, nothing you don&apos;t
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {featureCards.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                <Card className="group h-full p-5">
                  <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${f.gradient}`}>
                    <Icon className="h-5 w-5 text-slate-200" />
                  </div>
                  <p className="text-sm font-semibold text-slate-100">{f.title}</p>
                  <CardContent className="mt-2 text-xs text-slate-400">
                    {f.desc}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mt-20"
      >
        <div className="rounded-2xl border border-brand-500/30 bg-gradient-to-r from-brand-600/20 via-slate-900 to-purple-600/20 p-8 text-center shadow-glow-lg md:p-12">
          <h2 className="text-2xl font-semibold text-slate-100 md:text-3xl">
            Ready to transform your academic workflow?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-400">
            Join universities and students already using AI to generate smarter exams and build stronger careers.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/auth/register">
              <Button size="lg">
                Start Free
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
