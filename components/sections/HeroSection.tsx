"use client";

import { useState } from "react";
import { Sparkles, ArrowDownRight, Terminal, Cpu, Database, Brain, Network, Zap } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

interface HeroSectionProps {
  onExploreWork: () => void;
  onMeetAI: () => void;
}

export default function HeroSection({ onExploreWork, onMeetAI }: HeroSectionProps) {
  const [activeNode, setActiveNode] = useState<string | null>("RAG Engine");

  const nodes = [
    { id: "RAG Engine", label: "Hybrid RAG Engine", x: 20, y: 30, icon: Database, color: "#CC6A32", desc: "Dense/sparse vector retrieval with BM25 fusion." },
    { id: "Gemini LLM", label: "Gemini 1.5 & 3.6", x: 70, y: 25, icon: Brain, color: "#103C2F", desc: "Multimodal 1M+ token context window execution." },
    { id: "FastAPI Backend", label: "Async FastAPI", x: 45, y: 65, icon: Cpu, color: "#B88C3B", desc: "Low-latency async Python REST microservices." },
    { id: "React 19 UI", label: "React 19 & Next 15", x: 80, y: 75, icon: Network, color: "#CC6A32", desc: "Editorial UI craft & streaming server actions." },
  ];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10">
      {/* Editorial Decorative Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-10">
        <div className="max-w-7xl mx-auto h-full border-x border-[#103C2F]/20 dark:border-[#E9E2D0]/20 grid grid-cols-4">
          <div className="border-r border-[#103C2F]/20 dark:border-[#E9E2D0]/20"></div>
          <div className="border-r border-[#103C2F]/20 dark:border-[#E9E2D0]/20"></div>
          <div className="border-r border-[#103C2F]/20 dark:border-[#E9E2D0]/20"></div>
          <div></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 border border-[#103C2F]/15 dark:border-[#E9E2D0]/20">
              <span className="w-2 h-2 rounded-full bg-[#CC6A32]"></span>
              <span className="font-mono text-xs text-[#103C2F] dark:text-[#E9E2D0] font-semibold tracking-wide uppercase">
                Modern Editorial × AI Systems Architecture
              </span>
            </div>

            {/* Massive Headline */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold font-heading text-[#103C2F] dark:text-[#FAF8F3] tracking-tight leading-[1.06]">
              Building <span className="text-[#CC6A32] italic font-serif">AI products</span> that solve real problems.
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-[#66635E] dark:text-[#A3A09A] font-body leading-relaxed max-w-2xl font-light">
              {PERSONAL_INFO.subheading}
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreWork}
                className="px-6 py-3.5 rounded-xl bg-[#103C2F] text-[#FAF8F3] hover:bg-[#0A281F] font-heading font-semibold text-sm shadow-md transition-all flex items-center space-x-2 group"
              >
                <span>Explore Work</span>
                <ArrowDownRight className="w-4 h-4 text-[#CC6A32] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={onMeetAI}
                className="px-6 py-3.5 rounded-xl bg-[#CC6A32] text-white hover:bg-[#B85822] font-heading font-semibold text-sm shadow-md transition-all flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Meet My Digital Twin</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-8 grid grid-cols-3 gap-6 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
                  6+
                </div>
                <div className="text-xs font-mono text-[#66635E] dark:text-[#A3A09A]">
                  Case Studies
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-heading text-[#CC6A32]">
                  100K+
                </div>
                <div className="text-xs font-mono text-[#66635E] dark:text-[#A3A09A]">
                  AI Inferences
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-heading text-[#B88C3B]">
                  99.8%
                </div>
                <div className="text-xs font-mono text-[#66635E] dark:text-[#A3A09A]">
                  System Accuracy
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual: Dynamic Interactive AI Neural System Graph */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-square max-w-md mx-auto rounded-3xl bg-[#FAF8F3] dark:bg-[#161A18] border border-[#103C2F]/20 dark:border-[#E9E2D0]/20 p-6 shadow-2xl flex flex-col justify-between overflow-hidden">
              {/* Background Geometric Grid Canvas */}
              <div className="absolute inset-0 bg-grain opacity-40"></div>

              {/* Title & Interactive Signal Pulse */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-[#103C2F] dark:text-[#E9E2D0] font-bold flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#CC6A32]" />
                  AI System Graph Visualizer
                </span>
                <span className="px-2 py-0.5 rounded bg-[#103C2F]/10 dark:bg-[#E9E2D0]/10 font-mono text-[10px] text-[#CC6A32]">
                  Interactive Nodes
                </span>
              </div>

              {/* Connected Nodes Area */}
              <div className="relative z-10 h-64 w-full">
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <line x1="25%" y1="35%" x2="48%" y2="68%" stroke="#CC6A32" strokeWidth="1.5" strokeDasharray="4 4" />
                  <line x1="72%" y1="30%" x2="48%" y2="68%" stroke="#103C2F" strokeWidth="1.5" />
                  <line x1="72%" y1="30%" x2="82%" y2="78%" stroke="#B88C3B" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="25%" y1="35%" x2="72%" y2="30%" stroke="#103C2F" strokeWidth="1" opacity="0.4" />
                </svg>

                {nodes.map((node) => {
                  const Icon = node.icon;
                  const isSelected = activeNode === node.id;
                  return (
                    <button
                      key={node.id}
                      onClick={() => setActiveNode(node.id)}
                      style={{ left: `${node.x}%`, top: `${node.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 p-3 rounded-2xl border transition-all duration-300 ${
                        isSelected
                          ? "bg-[#103C2F] text-white border-[#CC6A32] scale-110 shadow-lg"
                          : "bg-white dark:bg-[#101312] text-[#103C2F] dark:text-[#FAF8F3] border-[#103C2F]/20 dark:border-[#E9E2D0]/20 hover:scale-105"
                      }`}
                    >
                      <Icon className="w-5 h-5" style={{ color: isSelected ? "#CC6A32" : undefined }} />
                    </button>
                  );
                })}
              </div>

              {/* Active Node Detail Card */}
              {activeNode && (
                <div className="relative z-10 p-3.5 rounded-xl bg-white/90 dark:bg-black/60 backdrop-blur-xs border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 text-left animate-in fade-in duration-200">
                  <div className="text-xs font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3] flex items-center justify-between">
                    <span>{activeNode}</span>
                    <span className="font-mono text-[10px] text-[#CC6A32]">ACTIVE</span>
                  </div>
                  <p className="text-[11px] text-[#66635E] dark:text-[#A3A09A] mt-0.5">
                    {nodes.find((n) => n.id === activeNode)?.desc}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
