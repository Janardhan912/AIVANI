"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { MarkdownRenderer } from "@/utils/markdown";
import { useToast } from "../ui/toast";
import { Skeleton } from "../ui/skeleton";

type Message = {
  _id?: string;
  role: "user" | "assistant";
  content: string;
};

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const { toast } = useToast();
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const res = await fetch("/api/chat");
        if (!res.ok) throw new Error("Failed to load history");
        const data = await res.json();
        setMessages(data.messages ?? []);
      } catch {
        toast({
          title: "Could not load history",
          variant: "error"
        });
      } finally {
        setInitialLoading(false);
      }
    };
    void loadHistory();
  }, [toast]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async () => {
    if (!input.trim()) return;
    const content = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content }]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content })
      });
      if (!res.ok) {
        throw new Error(await res.text());
      }
      const data = await res.json();
      setMessages((prev) => [...prev, data.reply]);
    } catch (err) {
      console.error(err);
      toast({
        title: "Chat error",
        description: "The assistant could not respond right now.",
        variant: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-700/70 bg-slate-900/80 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            AI Assistant
          </p>
          <p className="text-sm text-slate-300">
            Ask about exams, careers, or skills.
          </p>
        </div>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto rounded-xl bg-slate-950/60 p-3">
        {initialLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        ) : messages.length === 0 ? (
          <p className="text-sm text-slate-400">
            Start the conversation by asking about exam prep or your dream role.
          </p>
        ) : (
          messages.map((m, idx) => (
            <div
              key={idx}
              className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                m.role === "user"
                  ? "ml-auto bg-brand-600 text-white"
                  : "mr-auto bg-slate-800/80 text-slate-50 border border-slate-700/80"
              }`}
            >
              {m.role === "assistant" ? (
                <MarkdownRenderer content={m.content} className="prose-sm" />
              ) : (
                <span>{m.content}</span>
              )}
            </div>
          ))
        )}
        {loading && (
          <div className="mr-auto flex items-center gap-1 rounded-2xl bg-slate-800/80 px-3 py-2 text-xs text-slate-300">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400"></span>
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 delay-150"></span>
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 delay-300"></span>
            <span className="ml-2">Thinking...</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div className="mt-3 flex gap-2">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about exams, placements, or your roadmap..."
          className="flex-1 resize-none"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
        />
        <Button
          onClick={send}
          disabled={loading || !input.trim()}
          className="self-end"
        >
          Send
        </Button>
      </div>
    </div>
  );
}

