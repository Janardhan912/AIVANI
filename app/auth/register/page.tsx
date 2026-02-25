"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast";
import { UserPlus } from "lucide-react";

/* ─── Password strength helpers ─── */
type Strength = "weak" | "medium" | "strong";

function getPasswordStrength(pw: string): { level: Strength; pct: number; tips: string[] } {
  const tips: string[] = [];
  if (pw.length < 8) tips.push("At least 8 characters");
  if (!/[A-Z]/.test(pw)) tips.push("Add an uppercase letter");
  if (!/[a-z]/.test(pw)) tips.push("Add a lowercase letter");
  if (!/[0-9]/.test(pw)) tips.push("Add a digit");
  if (!/[^A-Za-z0-9]/.test(pw)) tips.push("Add a special character");

  const passed = 5 - tips.length;
  if (passed <= 2) return { level: "weak", pct: 25, tips };
  if (passed <= 4) return { level: "medium", pct: 60, tips };
  return { level: "strong", pct: 100, tips };
}

const strengthColors: Record<Strength, string> = {
  weak: "bg-rose-500",
  medium: "bg-amber-400",
  strong: "bg-emerald-500"
};

const strengthLabels: Record<Strength, string> = {
  weak: "Weak",
  medium: "Medium",
  strong: "Strong"
};

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const strength = useMemo(
    () => getPasswordStrength(form.password),
    [form.password]
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        const msg = data?.error || "Registration failed. Please try again.";
        setError(msg);
        toast({ title: "Registration failed", description: msg, variant: "error" });
        return;
      }

      toast({
        title: "Account created 🎉",
        description: "Welcome to the AI Exam & Career system.",
        variant: "success"
      });
      router.push("/dashboard");
    } catch (err) {
      console.error("[Register UI]", err);
      const msg = "Network error — please check your connection.";
      setError(msg);
      toast({ title: "Registration failed", description: msg, variant: "error" });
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
        <h1 className="text-xl font-semibold text-slate-50">Create your workspace</h1>
        <p className="mt-1 text-sm text-slate-400">
          One dashboard for exams, skills, and career decisions.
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
          <label htmlFor="register-name" className="mb-1 block text-xs font-medium text-slate-300">
            Full name
          </label>
          <Input
            id="register-name"
            required
            disabled={loading}
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="e.g. Ananya Singh"
          />
        </div>
        <div>
          <label htmlFor="register-email" className="mb-1 block text-xs font-medium text-slate-300">
            Email
          </label>
          <Input
            id="register-email"
            required
            type="email"
            disabled={loading}
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="you@college.edu"
          />
        </div>
        <div>
          <label htmlFor="register-password" className="mb-1 block text-xs font-medium text-slate-300">
            Password
          </label>
          <Input
            id="register-password"
            required
            type="password"
            minLength={8}
            disabled={loading}
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            placeholder="Minimum 8 characters"
          />

          {/* Password strength indicator */}
          {form.password.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-2 space-y-1.5 overflow-hidden"
            >
              <div className="flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-700">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${strengthColors[strength.level]}`}
                    style={{ width: `${strength.pct}%` }}
                  />
                </div>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider ${strength.level === "weak"
                      ? "text-rose-400"
                      : strength.level === "medium"
                        ? "text-amber-400"
                        : "text-emerald-400"
                    }`}
                >
                  {strengthLabels[strength.level]}
                </span>
              </div>
              {strength.tips.length > 0 && (
                <ul className="space-y-0.5 text-[11px] text-slate-400">
                  {strength.tips.map((tip) => (
                    <li key={tip}>• {tip}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          )}
        </div>

        <Button
          id="register-submit"
          type="submit"
          className="w-full"
          disabled={loading}
          loading={loading}
        >
          <UserPlus className="mr-2 h-4 w-4" />
          {loading ? "Creating account…" : "Create workspace"}
        </Button>
      </form>

      {/* Footer link */}
      <p className="mt-6 text-center text-xs text-slate-400">
        Already have an account?{" "}
        <Link
          href="/auth/login"
          className="font-medium text-brand-400 transition-colors hover:text-brand-300"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}
