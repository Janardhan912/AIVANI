import "./globals.css";
import "../styles/gradients.css";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { ToastProvider } from "@/components/ui/toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata = {
  title: "AI Exam Generator & Career Roadmap System",
  description:
    "Generate exam papers, career roadmaps, and get AI guidance for your academic journey."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="min-h-screen bg-mesh font-sans text-slate-50">
        <ToastProvider>
          <div className="relative min-h-screen overflow-hidden">
            {/* Subtle animated gradient orbs */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-brand-600/20 blur-[120px] animate-float" />
              <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-purple-600/15 blur-[120px] animate-float [animation-delay:1.5s]" />
            </div>
            <div className="relative z-10">{children}</div>
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
