"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toast";
import { MarkdownRenderer } from "@/utils/markdown";
import jsPDF from "jspdf";

export default function ExamsPage() {
  const [college, setCollege] = useState("");
  const [subject, setSubject] = useState("");
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">(
    "medium"
  );
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const formData = new FormData();
      formData.set("college", college);
      formData.set("subject", subject);
      formData.set("difficulty", difficulty);
      if (file) {
        formData.set("file", file);
      }
      const res = await fetch("/api/exams/generate", {
        method: "POST",
        body: formData
      });
      if (!res.ok) {
        throw new Error(await res.text());
      }
      const data = await res.json();
      setResult(data.paper);
      toast({
        title: "Exam paper generated",
        variant: "success"
      });
    } catch (err) {
      console.error(err);
      toast({
        title: "Generation failed",
        description: "Please try again or refine the inputs.",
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
    doc.save(`exam-paper-${subject || "subject"}.pdf`);
  };

  return (
    <div className="grid gap-4 md:grid-cols-[1.3fr,1.7fr]">
      <Card className="border-slate-700/80 bg-slate-900/80 p-4">
        <CardHeader>
          <CardTitle>Question Paper Generator</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-3 text-sm" onSubmit={submit}>
            <div>
              <label className="text-xs text-slate-300">
                College / University
              </label>
              <Input
                required
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="e.g. IIT Delhi"
              />
            </div>
            <div>
              <label className="text-xs text-slate-300">Subject</label>
              <Input
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Data Structures & Algorithms"
              />
            </div>
            <div>
              <label className="text-xs text-slate-300">Difficulty</label>
              <div className="mt-1 flex gap-2">
                {["easy", "medium", "hard"].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d as any)}
                    className={`rounded-full px-3 py-1 text-xs capitalize ${
                      difficulty === d
                        ? "bg-brand-600 text-white"
                        : "bg-slate-800/80 text-slate-300"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-300">
                Upload previous year paper (PDF, optional)
              </label>
              <Input
                type="file"
                accept="application/pdf"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f && f.size > 5 * 1024 * 1024) {
                    toast({
                      title: "File too large",
                      description: "Max size is 5MB.",
                      variant: "error"
                    });
                    return;
                  }
                  setFile(f ?? null);
                }}
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Analyzing & generating..." : "Generate paper"}
            </Button>
          </form>
        </CardContent>
      </Card>
      <Card className="border-slate-700/80 bg-slate-900/80 p-4">
        <CardHeader className="flex items-center justify-between">
          <CardTitle>Generated paper</CardTitle>
          <Button
            size="sm"
            variant="outline"
            onClick={exportPdf}
            disabled={!result}
          >
            Export PDF
          </Button>
        </CardHeader>
        <CardContent>
          {!result && !loading && (
            <p className="text-sm text-slate-400">
              Your AI-generated paper will appear here with sections, marks, and
              instructions.
            </p>
          )}
          {loading && (
            <div className="space-y-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          )}
          {result && !loading && (
            <div className="max-h-[420px] overflow-y-auto rounded-xl bg-slate-950/70 p-3 text-sm">
              <MarkdownRenderer content={result} />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

