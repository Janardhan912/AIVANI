"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast";
import { LogIn } from "lucide-react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        const msg = data?.error || "Login failed. Please try again.";
        setError(msg);
        toast({ title: "Login failed", description: msg, variant: "error" });
        return;
      }

      toast({ title: "Welcome back 👋", variant: "success" });
      router.push("/dashboard");
    } catch (err) {
      console.error("[Login UI]", err);
      const msg = "Network error — please check your connection.";
      setError(msg);
      toast({ title: "Login failed", description: msg, variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Header */}
      <div className="mb-6">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 lg:hidden">
          <span className="text-sm font-bold text-brand-400">AI</span>
        </div>
        <h1 className="text-xl font-semibold text-slate-50">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-400">
          Sign in to your AI-powered dashboard.
        </p>
      </div>

      {/* Error banner */}
      {error && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-4 overflow-hidden rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
          role="alert"
        >
          {error}
        </motion.div>
      )}

      {/* Form */}
      <form className="space-y-4" onSubmit={submit}>
        <div>
          <label htmlFor="login-email" className="mb-1 block text-xs font-medium text-slate-300">
            Email
          </label>
          <Input
            id="login-email"
            required
            type="email"
            disabled={loading}
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="you@college.edu"
          />
        </div>
        <div>
          <label htmlFor="login-password" className="mb-1 block text-xs font-medium text-slate-300">
            Password
          </label>
          <Input
            id="login-password"
            required
            type="password"
            disabled={loading}
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            placeholder="••••••••"
          />
        </div>
        <Button
          id="login-submit"
          type="submit"
          className="w-full"
          disabled={loading}
          loading={loading}
        >
          <LogIn className="mr-2 h-4 w-4" />
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      {/* Footer link */}
      <p className="mt-6 text-center text-xs text-slate-400">
        New here?{" "}
        <Link
          href="/auth/register"
          className="font-medium text-brand-400 transition-colors hover:text-brand-300"
        >
          Create account
        </Link>
      </p>
    </>
  );
}
