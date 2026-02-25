"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { cn } from "./cn";

type Toast = {
  id: number;
  title: string;
  description?: string;
  variant?: "success" | "error" | "info";
};

type ToastContextValue = {
  toast: (data: Omit<Toast, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);

  const toast = useCallback((data: Omit<Toast, "id">) => {
    const id = Date.now();
    setItems((prev) => [...prev, { id, ...data }]);
    setTimeout(
      () => setItems((prev) => prev.filter((t) => t.id !== id)),
      4000
    );
  }, []);

  const colorByVariant: Record<string, string> = {
    success: "border-emerald-500 bg-emerald-500/10 text-emerald-100",
    error: "border-rose-500 bg-rose-500/10 text-rose-100",
    info: "border-brand-500 bg-brand-500/10 text-brand-100"
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-50 flex flex-col gap-2">
        {items.map((t) => (
          <div
            key={t.id}
            className={cn(
              "pointer-events-auto w-80 rounded-2xl border px-4 py-3 shadow-xl shadow-black/40 backdrop-blur-md bg-slate-900/90",
              colorByVariant[t.variant ?? "info"]
            )}
          >
            <p className="text-sm font-semibold">{t.title}</p>
            {t.description && (
              <p className="mt-1 text-xs text-slate-200">{t.description}</p>
            )}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

