"use client";

import { useState, useEffect } from "react";
import { Search, X, FolderGit2, Cpu, Sparkles, BookOpen, Terminal, ArrowRight } from "lucide-react";
import { PROJECTS, AI_STACK, BLOG_POSTS } from "@/lib/data";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectArticle: (articleId: string) => void;
  onOpenAgent: () => void;
  onToggleTerminal: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
  onSelectArticle,
  onOpenAgent,
  onToggleTerminal,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProjects = PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      p.tagline.toLowerCase().includes(query.toLowerCase())
  );

  const filteredStack = AI_STACK.flatMap((cat) => cat.items).filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.role.toLowerCase().includes(query.toLowerCase())
  );

  const filteredBlogs = BLOG_POSTS.filter(
    (b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.summary.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-[#FAF8F3] dark:bg-[#161A18] rounded-xl shadow-2xl border border-[#103C2F]/20 dark:border-[#E9E2D0]/20 overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10 bg-white/50 dark:bg-black/20">
          <Search className="w-5 h-5 text-[#CC6A32] mr-3 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, project, technology, or article..."
            className="w-full bg-transparent text-base font-body text-[#1B1B1B] dark:text-[#FAF8F3] placeholder-[#66635E] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-[#66635E] hover:text-[#103C2F] dark:hover:text-[#FAF8F3] font-mono text-xs"
          >
            ESC
          </button>
        </div>

        {/* Results Container */}
        <div className="overflow-y-auto p-4 space-y-5">
          {/* Global Quick Actions */}
          {query === "" && (
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#66635E] dark:text-[#A3A09A] mb-2">
                Quick Actions
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => {
                    onClose();
                    onOpenAgent();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[#103C2F]/5 dark:hover:bg-[#E9E2D0]/10 text-left transition-colors text-sm font-medium text-[#103C2F] dark:text-[#E9E2D0]"
                >
                  <div className="flex items-center space-x-3">
                    <Sparkles className="w-4 h-4 text-[#CC6A32]" />
                    <span>Launch My Digital Twin AI Agent</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#66635E]" />
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onToggleTerminal();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[#103C2F]/5 dark:hover:bg-[#E9E2D0]/10 text-left transition-colors text-sm font-medium text-[#103C2F] dark:text-[#E9E2D0]"
                >
                  <div className="flex items-center space-x-3">
                    <Terminal className="w-4 h-4 text-[#B88C3B]" />
                    <span>Open ASCII Developer Console</span>
                  </div>
                  <span className="font-mono text-xs text-[#66635E]">Ctrl+`</span>
                </button>
              </div>
            </div>
          )}

          {/* Projects Results */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#66635E] dark:text-[#A3A09A] mb-2 flex items-center space-x-2">
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>Case Studies ({filteredProjects.length})</span>
              </div>
              <div className="space-y-1">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => {
                      onClose();
                      onSelectProject(project.id);
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[#103C2F]/5 dark:hover:bg-[#E9E2D0]/10 text-left transition-colors group"
                  >
                    <div>
                      <div className="text-sm font-semibold font-heading text-[#103C2F] dark:text-[#FAF8F3] group-hover:text-[#CC6A32]">
                        {project.title}
                      </div>
                      <div className="text-xs text-[#66635E] dark:text-[#A3A09A] line-clamp-1">
                        {project.subtitle}
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#103C2F]/10 dark:bg-[#E9E2D0]/10 text-[#103C2F] dark:text-[#E9E2D0] shrink-0">
                      {project.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* AI Stack Skills Results */}
          {filteredStack.length > 0 && (
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#66635E] dark:text-[#A3A09A] mb-2 flex items-center space-x-2">
                <Cpu className="w-3.5 h-3.5" />
                <span>AI Ecosystem Tech ({filteredStack.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {filteredStack.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-white/60 dark:bg-black/20 border border-[#103C2F]/10 dark:border-[#E9E2D0]/10 text-xs"
                  >
                    <div className="font-semibold text-[#103C2F] dark:text-[#FAF8F3]">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-[#66635E] dark:text-[#A3A09A]">
                      {item.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Blog Articles Results */}
          {filteredBlogs.length > 0 && (
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#66635E] dark:text-[#A3A09A] mb-2 flex items-center space-x-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Engineering Notes ({filteredBlogs.length})</span>
              </div>
              <div className="space-y-1">
                {filteredBlogs.map((article) => (
                  <button
                    key={article.id}
                    onClick={() => {
                      onClose();
                      onSelectArticle(article.id);
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[#103C2F]/5 dark:hover:bg-[#E9E2D0]/10 text-left transition-colors group"
                  >
                    <div>
                      <div className="text-sm font-semibold font-heading text-[#103C2F] dark:text-[#FAF8F3] group-hover:text-[#CC6A32]">
                        {article.title}
                      </div>
                      <div className="text-xs text-[#66635E] dark:text-[#A3A09A] font-mono">
                        {article.readTime} • {article.category}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 bg-white/30 dark:bg-black/30 flex items-center justify-between text-[11px] font-mono text-[#66635E] dark:text-[#A3A09A]">
          <span>Use ↑ ↓ to navigate</span>
          <span>Press ESC to dismiss</span>
        </div>
      </div>
    </div>
  );
}
