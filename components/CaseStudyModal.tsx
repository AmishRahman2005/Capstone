"use client";

import { useEffect } from "react";
import { X, ExternalLink, CheckCircle2, AlertTriangle, Lightbulb, Cpu, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { Project } from "@/lib/types";
import { unlockAchievement } from "@/lib/achievements";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onUnlockAchievement: (ach: any) => void;
}

export default function CaseStudyModal({
  project,
  onClose,
  onUnlockAchievement,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (project) {
      unlockAchievement("case-study-diver", onUnlockAchievement);
    }
  }, [project, onUnlockAchievement]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#FAF8F3] dark:bg-[#161A18] rounded-2xl shadow-2xl border border-[#103C2F]/20 dark:border-[#E9E2D0]/20 overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div
          className="p-6 sm:p-8 text-white relative flex flex-col justify-between"
          style={{ backgroundColor: project.accentColor || "#103C2F" }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full backdrop-blur-xs">
              {project.category} • {project.year}
            </span>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading tracking-tight">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-white/90 font-medium mt-1">
              {project.subtitle}
            </p>
            <p className="text-xs sm:text-sm text-white/80 font-mono mt-3 max-w-2xl">
              "{project.tagline}"
            </p>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 text-[#1B1B1B] dark:text-[#FAF8F3]">
          {/* Key Metrics Banner */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#103C2F]/5 dark:bg-[#E9E2D0]/5 border border-[#103C2F]/10 dark:border-[#E9E2D0]/10">
              {project.metrics.map((metric, idx) => (
                <div key={idx} className="text-center sm:text-left">
                  <div className="text-xs font-mono uppercase text-[#66635E] dark:text-[#A3A09A]">
                    {metric.label}
                  </div>
                  <div className="text-xl sm:text-2xl font-bold font-heading text-[#CC6A32]">
                    {metric.value}
                  </div>
                  {metric.change && (
                    <div className="text-[11px] text-[#103C2F] dark:text-[#E9E2D0] font-mono font-medium">
                      {metric.change}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Problem & Approach Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-white dark:bg-black/30 border border-[#103C2F]/10 dark:border-[#E9E2D0]/10 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#CC6A32] font-semibold">
                <AlertTriangle className="w-4 h-4" />
                <span>The Problem</span>
              </div>
              <p className="text-sm leading-relaxed text-[#66635E] dark:text-[#A3A09A]">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-black/30 border border-[#103C2F]/10 dark:border-[#E9E2D0]/10 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#103C2F] dark:text-[#E9E2D0] font-semibold">
                <Cpu className="w-4 h-4 text-[#CC6A32]" />
                <span>Technical Approach</span>
              </div>
              <p className="text-sm leading-relaxed text-[#66635E] dark:text-[#A3A09A]">
                {project.approach}
              </p>
            </div>
          </div>

          {/* Detailed Tech Stack Breakdown */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
              System Architecture & Tech Stack
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 rounded-lg bg-white/70 dark:bg-black/20 border border-[#103C2F]/10 dark:border-[#E9E2D0]/10">
                <div className="text-xs font-mono uppercase text-[#CC6A32] font-semibold mb-1">
                  Frontend
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.frontend.map((t, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 rounded bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white/70 dark:bg-black/20 border border-[#103C2F]/10 dark:border-[#E9E2D0]/10">
                <div className="text-xs font-mono uppercase text-[#103C2F] dark:text-[#E9E2D0] font-semibold mb-1">
                  Backend
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.backend.map((t, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 rounded bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white/70 dark:bg-black/20 border border-[#103C2F]/10 dark:border-[#E9E2D0]/10">
                <div className="text-xs font-mono uppercase text-[#B88C3B] font-semibold mb-1">
                  AI & RAG Layer
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.ai.map((t, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 rounded bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white/70 dark:bg-black/20 border border-[#103C2F]/10 dark:border-[#E9E2D0]/10">
                <div className="text-xs font-mono uppercase text-[#66635E] dark:text-[#A3A09A] font-semibold mb-1">
                  Infra & Cloud
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.infra.map((t, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 rounded bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Challenges & Key Lessons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="text-sm font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3] uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#CC6A32]" /> Key Engineering Challenges
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#66635E] dark:text-[#A3A09A]">
                {project.challenges.map((c, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-[#CC6A32] font-bold">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3] uppercase tracking-wider flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-[#B88C3B]" /> Lessons Learned
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#66635E] dark:text-[#A3A09A]">
                {project.lessonsLearned.map((l, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#103C2F] dark:text-[#E9E2D0] shrink-0 mt-0.5" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-6 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 bg-white/50 dark:bg-black/30 flex items-center justify-between">
          <div className="text-xs font-mono text-[#66635E]">
            Amish Product Engineering Case Study
          </div>
          <div className="flex items-center space-x-3">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 hover:bg-[#103C2F]/10 text-xs font-mono text-[#103C2F] dark:text-[#E9E2D0] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Repo</span>
              </a>
            )}
            {project.links.liveDemo && (
              <a
                href={project.links.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#CC6A32] hover:bg-[#B85822] text-xs font-mono text-white font-semibold shadow-xs transition-colors"
              >
                <span>Live Launch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
