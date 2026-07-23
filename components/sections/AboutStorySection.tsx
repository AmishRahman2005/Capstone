"use client";

import { Compass, BookOpen, Rocket, Flame, Code, Layers, Sparkles } from "lucide-react";

export default function AboutStorySection() {
  const chapters = [
    {
      number: "01",
      title: "The Spark of System Curiosity",
      period: "2021 — 2023",
      icon: Compass,
      tagline: "From writing first Python loops to understanding software architecture.",
      story:
        "My journey began not with code templates, but with an intense curiosity about how complex systems process information. I immersed myself in data structures, algorithms, and full-stack software development, realizing early on that great software requires both engineering discipline and thoughtful design.",
      keyTakeaway: "Curiosity drives technical mastery.",
    },
    {
      number: "02",
      title: "The Deep Dive into Machine Learning & Web Engineering",
      period: "2023 — 2024",
      icon: BookOpen,
      tagline: "Combining predictive algorithms with modern web frameworks.",
      story:
        "I started building production predictive models (like FIFA Predictor) while mastering React, FastAPI, and TypeScript. I realized that ML models are only as valuable as the user experience surrounding them—leading me to blend high-craft frontend interfaces with statistical backends.",
      keyTakeaway: "Algorithms are useless without exceptional UX.",
    },
    {
      number: "03",
      title: "The AI Frontier & Autonomous Systems",
      period: "2024 — PRESENT",
      icon: Rocket,
      tagline: "Architecting RAG pipelines, multi-agent workflows, and personal products.",
      story:
        "Today, I build end-to-end AI products like Startup Forge, HealthHub AI, and ArXiv Research Copilot. My focus is on sub-second latency RAG, multimodal Gemini/OpenAI integrations, zero-hallucination guardrails, and handcrafted editorial UI design systems.",
      keyTakeaway: "AI-First products that solve real problems.",
    },
  ];

  const values = [
    {
      title: "Learning Mindset",
      desc: "Relentless curiosity to master emerging frameworks, paper benchmarks, and architectural shifts daily.",
      icon: Flame,
      color: "#CC6A32",
    },
    {
      title: "Building in Public",
      desc: "Sharing technical breakdowns, open source repositories, and case studies to help the global AI community.",
      icon: Code,
      color: "#103C2F",
    },
    {
      title: "Systems Architecture",
      desc: "Prioritizing strong typing, async performance, low latency, and maintainable modular components.",
      icon: Layers,
      color: "#B88C3B",
    },
    {
      title: "High Craftsmanship",
      desc: "Crafting timeless editorial designs with precise typography, custom spacing, and organic textures.",
      icon: Sparkles,
      color: "#CC6A32",
    },
  ];

  return (
    <section id="about" className="py-24 border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10 bg-[#FAF8F3] dark:bg-[#101312]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#CC6A32] font-semibold">
            <span>Story & Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#103C2F] dark:text-[#FAF8F3] tracking-tight">
            Not just a bio — a story of <span className="italic font-serif text-[#CC6A32]">relentless craft.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#66635E] dark:text-[#A3A09A] font-body leading-relaxed">
            How a passion for system design and visual elegance transformed into building production-grade AI applications.
          </p>
        </div>

        {/* Editorial Story Chapters Timeline */}
        <div className="space-y-12 relative">
          <div className="hidden md:block absolute left-8 top-6 bottom-6 w-0.5 bg-[#103C2F]/15 dark:bg-[#E9E2D0]/15"></div>

          {chapters.map((ch, idx) => {
            const Icon = ch.icon;
            return (
              <div key={idx} className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Number / Node */}
                <div className="md:col-span-2 flex items-center space-x-4 md:flex-col md:items-start md:space-x-0 md:space-y-2">
                  <div className="w-12 h-12 rounded-xl bg-[#103C2F] text-[#FAF8F3] flex items-center justify-center font-mono font-bold text-sm shadow-md shrink-0">
                    {ch.number}
                  </div>
                  <span className="font-mono text-xs text-[#CC6A32] font-semibold">
                    {ch.period}
                  </span>
                </div>

                {/* Story Card */}
                <div className="md:col-span-10 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#161A18] border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 shadow-sm space-y-4 hover:border-[#CC6A32] transition-colors">
                  <div className="flex items-center space-x-3">
                    <Icon className="w-5 h-5 text-[#CC6A32]" />
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
                      {ch.title}
                    </h3>
                  </div>

                  <p className="text-sm font-mono text-[#CC6A32]">
                    "{ch.tagline}"
                  </p>

                  <p className="text-sm sm:text-base text-[#66635E] dark:text-[#A3A09A] leading-relaxed">
                    {ch.story}
                  </p>

                  <div className="pt-2 flex items-center space-x-2 text-xs font-mono text-[#103C2F] dark:text-[#E9E2D0] font-semibold border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10">
                    <span className="text-[#CC6A32]">KEY TAKEAWAY:</span>
                    <span>{ch.keyTakeaway}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Engineering Philosophy Cards */}
        <div className="pt-8 space-y-6">
          <h3 className="text-2xl font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
            Core Engineering Values
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white/70 dark:bg-[#161A18] border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 space-y-3 shadow-xs hover:-translate-y-1 transition-transform"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: v.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
                    {v.title}
                  </h4>
                  <p className="text-xs text-[#66635E] dark:text-[#A3A09A] leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
