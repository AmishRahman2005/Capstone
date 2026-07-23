"use client";

import { useState } from "react";
import { GraduationCap, Trophy, Briefcase, Award, Rocket, CheckCircle2 } from "lucide-react";
import { TIMELINE } from "@/lib/data";

export default function TimelineSection() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const iconsMap: Record<string, any> = {
    education: GraduationCap,
    hackathon: Trophy,
    internship: Briefcase,
    certification: Award,
    milestone: Rocket,
    project: Rocket,
  };

  const filteredTimeline =
    activeFilter === "all"
      ? TIMELINE
      : TIMELINE.filter((item) => item.type === activeFilter);

  return (
    <section id="timeline" className="py-24 border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10 bg-[#FAF8F3] dark:bg-[#101312]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#CC6A32] font-semibold">
            <span>Milestones & Growth</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#103C2F] dark:text-[#FAF8F3] tracking-tight">
            Experience & <span className="text-[#CC6A32] italic font-serif">Milestone Timeline.</span>
          </h2>
          <p className="text-base text-[#66635E] dark:text-[#A3A09A] font-body leading-relaxed">
            Education, engineering internships, hackathons, and personal milestones mapping Amish's career evolution.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
          {["all", "milestone", "internship", "hackathon", "education", "certification"].map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono capitalize transition-colors ${
                activeFilter === f
                  ? "bg-[#103C2F] text-white font-semibold"
                  : "bg-white/60 dark:bg-black/20 text-[#66635E] dark:text-[#A3A09A] hover:bg-[#103C2F]/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Timeline Items Grid */}
        <div className="relative space-y-8 before:absolute before:inset-0 before:left-6 md:before:left-1/2 before:-translate-x-px before:h-full before:w-0.5 before:bg-[#103C2F]/15 dark:before:bg-[#E9E2D0]/15">
          {filteredTimeline.map((item, idx) => {
            const Icon = iconsMap[item.type] || Rocket;
            const isEven = idx % 2 === 0;

            return (
              <div
                key={item.id}
                className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Node Icon */}
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#103C2F] text-[#FAF8F3] border-4 border-[#FAF8F3] dark:border-[#101312] shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Icon className="w-5 h-5 text-[#CC6A32]" />
                </div>

                {/* Card Container */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 rounded-2xl bg-white dark:bg-[#161A18] border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 shadow-xs space-y-3 hover:border-[#CC6A32] transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#CC6A32]">
                      {item.period}
                    </span>
                    {item.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#103C2F]/10 dark:bg-[#E9E2D0]/10 text-[11px] font-mono font-bold text-[#103C2F] dark:text-[#E9E2D0]">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
                    {item.title}
                  </h3>

                  <p className="text-xs font-mono text-[#66635E] dark:text-[#A3A09A]">
                    {item.organization} {item.location ? `• ${item.location}` : ""}
                  </p>

                  <p className="text-xs sm:text-sm text-[#66635E] dark:text-[#A3A09A] leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="space-y-1.5 pt-2 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 text-xs text-[#103C2F] dark:text-[#E9E2D0]">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-center space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#CC6A32] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
