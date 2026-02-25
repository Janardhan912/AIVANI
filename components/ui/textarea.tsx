import { cn } from "./cn";
import React from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "w-full min-h-[120px] rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 shadow-inner shadow-slate-900/50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500",
        className
      )}
      {...props}
    />
  )
);

Textarea.displayName = "Textarea";

