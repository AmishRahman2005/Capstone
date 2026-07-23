"use client";

import { useState } from "react";
import { FolderGit2, ExternalLink, ArrowUpRight, Sparkles, Filter } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { PROJECTS } from "@/lib/data";
import { Project } from "@/lib/types";

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "AI SaaS & Product Engineering", "Healthcare & AI Systems", "Machine Learning & Predictive Modeling", "Sports Analytics & AI Simulation", "AI Infrastructure & Vector Search"];

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10 bg-[#FAF8F3] dark:bg-[#101312]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4 text-left">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#CC6A32] font-semibold">
              <span>Featured Product Launches</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#103C2F] dark:text-[#FAF8F3] tracking-tight">
              Case Studies & <span className="text-[#CC6A32] italic font-serif">AI Innovations.</span>
            </h2>
            <p className="text-base text-[#66635E] dark:text-[#A3A09A] font-body leading-relaxed">
              Every project is engineered as an investor-ready product launch with detailed problem statements, empirical results, and technical codebases.
            </p>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
            <Filter className="w-4 h-4 text-[#66635E] shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                  filter === cat
                    ? "bg-[#CC6A32] text-white font-semibold"
                    : "bg-white/60 dark:bg-black/20 text-[#66635E] dark:text-[#A3A09A] hover:bg-[#103C2F]/10"
                }`}
              >
                {cat === "All" ? "All Projects" : cat.split("&")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetrical Product Launch Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="group relative rounded-2xl bg-white dark:bg-[#161A18] border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Accent Color Header Line */}
              <div
                className="h-2 w-full"
                style={{ backgroundColor: project.accentColor || "#103C2F" }}
              />

              <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#CC6A32] font-semibold">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-[#66635E] dark:text-[#A3A09A]">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3] group-hover:text-[#CC6A32] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs font-semibold text-[#103C2F] dark:text-[#E9E2D0] line-clamp-1">
                    {project.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-[#66635E] dark:text-[#A3A09A] leading-relaxed line-clamp-3">
                    {project.tagline}
                  </p>
                </div>

                {/* Key Metrics Chips */}
                {project.metrics && project.metrics.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10">
                    {project.metrics.slice(0, 2).map((m, i) => (
                      <div key={i} className="p-2 rounded-lg bg-[#FAF8F3] dark:bg-black/30 text-center">
                        <div className="text-[10px] font-mono text-[#66635E] dark:text-[#A3A09A]">
                          {m.label}
                        </div>
                        <div className="text-sm font-bold font-heading text-[#CC6A32]">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack.frontend.slice(0, 2).concat(project.techStack.ai.slice(0, 2)).map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 text-[11px] font-mono text-[#103C2F] dark:text-[#E9E2D0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 py-4 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 bg-white/50 dark:bg-black/20 flex items-center justify-between">
                <button
                  onClick={() => onSelectProject(project)}
                  className="flex items-center space-x-1.5 text-xs font-mono font-bold text-[#103C2F] dark:text-[#E9E2D0] group-hover:text-[#CC6A32] transition-colors"
                >
                  <span>Explore Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="flex items-center space-x-2">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-md text-[#66635E] hover:text-[#103C2F] dark:hover:text-[#FAF8F3]"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                  {project.links.liveDemo && (
                    <a
                      href={project.links.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-md text-[#CC6A32] hover:text-[#B85822]"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
