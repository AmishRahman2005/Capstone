"use client";

import { useState } from "react";
import { Layout, Server, Brain, Workflow, Cloud, Check, Code2, Sparkles, ChevronRight } from "lucide-react";
import { AI_STACK } from "@/lib/data";
import { AIStackItem } from "@/lib/types";

export default function AIStackSection() {
  const [selectedCatId, setSelectedCatId] = useState<string>("ai-models");
  const [activeItem, setActiveItem] = useState<AIStackItem | null>(
    AI_STACK[2]?.items[0] || null
  );

  const iconsMap: Record<string, any> = {
    Layout,
    Server,
    Brain,
    Workflow,
    Cloud,
  };

  const currentCategory = AI_STACK.find((c) => c.id === selectedCatId) || AI_STACK[0];

  return (
    <section id="stack" className="py-24 border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10 bg-[#FAF8F3] dark:bg-[#101312]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#CC6A32] font-semibold">
            <span>Ecosystem Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#103C2F] dark:text-[#FAF8F3] tracking-tight">
            The Modern <span className="text-[#CC6A32] italic font-serif">AI Tech Stack.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#66635E] dark:text-[#A3A09A] font-body leading-relaxed">
            Visualized as a connected, production-ready system diagram — not generic percentage bar charts.
          </p>
        </div>

        {/* System Diagram Category Selector Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10 no-scrollbar">
          {AI_STACK.map((cat) => {
            const Icon = iconsMap[cat.iconName] || Brain;
            const isSelected = selectedCatId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCatId(cat.id);
                  setActiveItem(cat.items[0]);
                }}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-heading text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? "bg-[#103C2F] text-white shadow-md scale-102"
                    : "bg-white/60 dark:bg-black/20 text-[#66635E] dark:text-[#A3A09A] hover:bg-[#103C2F]/10"
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-[#CC6A32]" : ""}`} />
                <span>{cat.title}</span>
                <span className="font-mono text-[10px] opacity-75">({cat.items.length})</span>
              </button>
            );
          })}
        </div>

        {/* Connected System Canvas Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Category Items List */}
          <div className="lg:col-span-6 space-y-3">
            <div className="text-xs font-mono text-[#66635E] dark:text-[#A3A09A] uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>{currentCategory.title} Components</span>
              <span>Click node to inspect</span>
            </div>

            {currentCategory.items.map((item, idx) => {
              const isSelected = activeItem?.name === item.name;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveItem(item)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                    isSelected
                      ? "bg-white dark:bg-[#161A18] border-[#CC6A32] shadow-md -translate-x-1"
                      : "bg-white/60 dark:bg-black/20 border-[#103C2F]/10 dark:border-[#E9E2D0]/10 hover:border-[#103C2F]/30"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-base font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3] group-hover:text-[#CC6A32]">
                        {item.name}
                      </h4>
                      {item.highlight && (
                        <span className="px-2 py-0.5 rounded-full bg-[#CC6A32]/10 text-[#CC6A32] text-[10px] font-mono font-bold">
                          FEATURED
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-mono text-[#66635E] dark:text-[#A3A09A]">
                      {item.role}
                    </p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="px-2.5 py-1 rounded bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 font-mono text-xs font-semibold text-[#103C2F] dark:text-[#E9E2D0]">
                      {item.proficiency}
                    </span>
                    <ChevronRight className={`w-4 h-4 text-[#66635E] transition-transform ${isSelected ? "translate-x-1 text-[#CC6A32]" : ""}`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Component Inspector & Live Code Canvas */}
          <div className="lg:col-span-6 sticky top-28">
            {activeItem ? (
              <div className="p-6 rounded-2xl bg-[#101312] text-[#FAF8F3] border border-[#103C2F] shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-[#103C2F]/50 pb-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase text-[#CC6A32] tracking-widest">
                      SYSTEM INSPECTOR
                    </span>
                    <h3 className="text-2xl font-bold font-heading text-white">
                      {activeItem.name}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#CC6A32] text-white font-mono text-xs font-semibold">
                    {activeItem.proficiency}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-mono uppercase text-[#A3A09A] mb-1">
                    Role & Description
                  </div>
                  <p className="text-sm text-[#E9E2D0]/90 leading-relaxed font-body">
                    {activeItem.details}
                  </p>
                </div>

                {/* Integration Code Snippet */}
                {activeItem.codeSnippet && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-[#B88C3B]">
                      <span className="flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5" />
                        Sample Integration Snippet
                      </span>
                      <span>Production Pattern</span>
                    </div>
                    <pre className="p-4 rounded-xl bg-black/60 border border-[#103C2F]/50 text-xs font-mono text-[#E9E2D0] overflow-x-auto selection:bg-[#CC6A32]">
                      <code>{activeItem.codeSnippet}</code>
                    </pre>
                  </div>
                )}

                <div className="pt-2 flex items-center space-x-2 text-xs font-mono text-[#E9E2D0]/70">
                  <Sparkles className="w-3.5 h-3.5 text-[#CC6A32]" />
                  <span>Production-tested in Amish's deployed applications.</span>
                </div>
              </div>
            ) : (
              <div className="p-12 rounded-2xl border border-dashed border-[#103C2F]/20 text-center text-xs font-mono text-[#66635E]">
                Select a technology node to inspect details.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
