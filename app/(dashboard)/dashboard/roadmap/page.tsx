"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toast";
import { MarkdownRenderer } from "@/utils/markdown";
import { SkillRadarChart } from "@/components/charts/SkillRadarChart";
import { Download, Map, AlertCircle } from "lucide-react";
import jsPDF from "jspdf";

export default function RoadmapPage() {
  const [cgpa, setCgpa] = useState("");
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const parsedSkills = skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const nCgpa = parseFloat(cgpa);
    if (Number.isNaN(nCgpa) || nCgpa < 0 || nCgpa > 10) {
      toast({
        title: "Invalid CGPA",
        description: "Enter a value between 0 and 10.",
        variant: "error"
      });
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const body = {
        cgpa: nCgpa,
        skills: parsedSkills,
        interests: interests
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        targetRole: role
      };
      const res = await fetch("/api/roadmaps/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        const msg =
          data?.message || data?.error || "Generation failed. Please try again.";
        setError(msg);
        toast({ title: "Generation failed", description: msg, variant: "error" });
        return;
      }

      setResult(data.roadmap);
      toast({ title: "Roadmap generated", variant: "success" });
    } catch (err) {
      console.error("[Roadmap UI]", err);
      const msg = "Network error — please check your connection.";
      setError(msg);
      toast({
        title: "Generation failed",
        description: msg,
        variant: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  const exportPdf = () => {
    if (!result) return;
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const margin = 40;
    const maxWidth = 515;
    const lines = doc.splitTextToSize(result.replace(/\*/g, ""), maxWidth);
    doc.text(lines, margin, margin);
    doc.save(`career-roadmap-${role || "student"}.pdf`);
  };

  return (
    <div className="grid gap-4 md:grid-cols-[1.4fr,1.6fr]">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="p-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Map className="h-4 w-4 text-brand-400" />
              Career Roadmap Generator
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-3 text-sm" onSubmit={submit}>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  CGPA (0 - 10)
                </label>
                <Input
                  required
                  disabled={loading}
                  value={cgpa}
                  onChange={(e) => setCgpa(e.target.value)}
                  placeholder="e.g. 8.3"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Current skills (comma separated)
                </label>
                <Textarea
                  disabled={loading}
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="e.g. C++, DSA, React, SQL"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Interests (comma separated)
                </label>
                <Textarea
                  disabled={loading}
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  placeholder="e.g. backend, fintech, machine learning"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Target job role
                </label>
                <Input
                  required
                  disabled={loading}
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. SDE @ Product Company"
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={loading}
                loading={loading}
              >
                {loading ? "Designing roadmap…" : "Generate roadmap"}
              </Button>
            </form>

            {/* Inline error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-3 overflow-hidden rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        >
          <Card className="p-4">
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Roadmap</CardTitle>
              <Button
                size="sm"
                variant="outline"
                onClick={exportPdf}
                disabled={!result}
              >
                <Download className="mr-1.5 h-3.5 w-3.5" />
                Export PDF
              </Button>
            </CardHeader>
            <CardContent>
              {!result && !loading && (
                <p className="text-sm text-slate-400">
                  A structured, month-by-month plan will appear here once
                  generated.
                </p>
              )}
              {loading && (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
              )}
              {result && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-h-[360px] overflow-y-auto rounded-xl bg-slate-950/70 p-3 text-sm"
                >
                  <MarkdownRenderer content={result} />
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card className="p-4">
            <CardHeader>
              <CardTitle>Skill distribution preview</CardTitle>
            </CardHeader>
            <CardContent>
              <SkillRadarChart skills={parsedSkills} />
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
