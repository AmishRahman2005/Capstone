"use client";

import { PERSONAL_INFO } from "@/lib/data";
import { Sparkles, Terminal } from "lucide-react";

export default function Footer({ onToggleTerminal }: { onToggleTerminal: () => void }) {
  return (
    <footer className="bg-[#FAF8F3] dark:bg-[#101312] border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 py-12 text-[#66635E] dark:text-[#A3A09A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Quote & Brand */}
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center space-x-2 text-xl font-extrabold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
              <span className="w-7 h-7 rounded-md bg-[#103C2F] text-[#E9E2D0] flex items-center justify-center font-mono text-xs">
                A
              </span>
              <span>{PERSONAL_INFO.name}</span>
            </div>
            <p className="text-xs sm:text-sm font-body italic text-[#66635E] dark:text-[#A3A09A]">
              "{PERSONAL_INFO.quote}"
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4 text-xs font-mono">
            <button
              onClick={onToggleTerminal}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 hover:bg-[#103C2F]/10 text-[#103C2F] dark:text-[#E9E2D0] border border-[#103C2F]/10 transition-colors"
            >
              <Terminal className="w-3.5 h-3.5 text-[#CC6A32]" />
              <span>Console Mode</span>
            </button>

            <span className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
              Next.js 15 • React 19 • Gemini 3.6
            </span>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved. Modern Editorial Design.
          </div>
          <div className="text-[#CC6A32] font-semibold">
            Handcrafted with precision & technical depth.
          </div>
        </div>
      </div>
    </footer>
  );
}
