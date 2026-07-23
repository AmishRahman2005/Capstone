"use client";

import { Trophy, Award, GitCommit, Star, ExternalLink, ShieldCheck, Flame } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { ACHIEVEMENTS } from "@/lib/data";

export default function PersonalBrandSection() {
  const certifications = [
    { title: "Deep Learning & Machine Learning Specialization", issuer: "DeepLearning.AI", year: "2023" },
    { title: "Full-Stack Web & Next.js Architecture", issuer: "Meta / Coursera", year: "2024" },
    { title: "PostgreSQL & Vector Embeddings Mastery", issuer: "Supabase Academy", year: "2024" },
  ];

  const hackathonWins = [
    { event: "Global AI & Innovation Hackathon 2024", rank: "Top 3 Finalist out of 450+ Teams", project: "HealthHub AI Clinical Assistant" },
    { event: "National Open Source Product Sprint", rank: "1st Place Winner", project: "ArXiv AI Research Copilot" },
    { event: "Gemini Developer Innovation Showcase", rank: "Community Innovation Award", project: "Startup Forge Agent" },
  ];

  // Mock GitHub heatmap activity grid
  const weeks = 26;
  const daysPerWeek = 7;
  const activityData = Array.from({ length: weeks * daysPerWeek }).map((_, i) => {
    const val = Math.floor(Math.sin(i * 0.4) * 4) + (i % 3 === 0 ? 3 : 1);
    return Math.max(0, Math.min(4, val));
  });

  const levelColors = ["bg-[#103C2F]/10", "bg-[#103C2F]/30", "bg-[#103C2F]/60", "bg-[#CC6A32]/80", "bg-[#CC6A32]"];

  return (
    <section id="brand" className="py-24 border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10 bg-[#FAF8F3] dark:bg-[#101312]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#CC6A32] font-semibold">
            <span>Personal Brand & Proof of Work</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#103C2F] dark:text-[#FAF8F3] tracking-tight">
            Building in <span className="text-[#CC6A32] italic font-serif">Public & Open Source.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#66635E] dark:text-[#A3A09A] font-body leading-relaxed">
            Tangible proof of engineering consistency, open source contributions, and competitive hackathon achievements.
          </p>
        </div>

        {/* GitHub Activity Heatmap Visualizer */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#161A18] border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-[#103C2F] text-white">
                <GithubIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
                  GitHub Contribution Telemetry
                </h3>
                <p className="text-xs font-mono text-[#66635E] dark:text-[#A3A09A]">
                  1,480+ contributions across AI repos in the last 12 months
                </p>
              </div>
            </div>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#CC6A32] text-white font-mono text-xs font-semibold shadow-xs"
            >
              <span>Follow @amish-ai</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Activity Matrix Grid */}
          <div className="overflow-x-auto pb-2">
            <div className="inline-grid grid-rows-7 grid-flow-col gap-1.5 min-w-[600px]">
              {activityData.map((level, idx) => (
                <div
                  key={idx}
                  title={`Level ${level} activity`}
                  className={`w-3.5 h-3.5 rounded-xs transition-colors ${levelColors[level]}`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-[#66635E] dark:text-[#A3A09A] pt-2 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10">
            <span>Continuous Shipping & Code Reviews</span>
            <div className="flex items-center space-x-1.5">
              <span>Less</span>
              {levelColors.map((c, i) => (
                <span key={i} className={`w-3 h-3 rounded-xs ${c}`}></span>
              ))}
              <span>More</span>
            </div>
          </div>
        </div>

        {/* Hackathon Wins & Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Hackathons */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3] flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#CC6A32]" />
              <span>Hackathon Awards & Competitions</span>
            </h3>
            <div className="space-y-3">
              {hackathonWins.map((h, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-white dark:bg-[#161A18] border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 space-y-1"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#CC6A32] font-semibold">
                    <span>{h.rank}</span>
                  </div>
                  <h4 className="text-base font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
                    {h.event}
                  </h4>
                  <p className="text-xs text-[#66635E] dark:text-[#A3A09A]">
                    Project: <span className="font-semibold text-[#103C2F] dark:text-[#E9E2D0]">{h.project}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#B88C3B]" />
              <span>Industry Certifications</span>
            </h3>
            <div className="space-y-3">
              {certifications.map((c, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-white dark:bg-[#161A18] border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-sm font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
                      {c.title}
                    </h4>
                    <p className="text-xs text-[#66635E] dark:text-[#A3A09A] font-mono">
                      Issued by {c.issuer}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#CC6A32] px-2.5 py-1 rounded bg-[#CC6A32]/10 font-bold">
                    {c.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
