"use client";

import { X, Clock, Calendar, Tag, ArrowLeft } from "lucide-react";
import { BlogPost } from "@/lib/types";

interface ArticleReaderModalProps {
  article: BlogPost | null;
  onClose: () => void;
}

export default function ArticleReaderModal({ article, onClose }: ArticleReaderModalProps) {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/75 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#FAF8F3] dark:bg-[#161A18] rounded-2xl shadow-2xl border border-[#103C2F]/20 dark:border-[#E9E2D0]/20 overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="p-6 bg-[#103C2F] text-white flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center space-x-2 text-xs font-mono text-[#E9E2D0] hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>
          <button onClick={onClose} className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Article Body Container */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-6 text-[#1B1B1B] dark:text-[#FAF8F3]">
          {/* Article Title & Metadata */}
          <div className="space-y-3 pb-6 border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10">
            <div className="flex items-center space-x-3 text-xs font-mono text-[#CC6A32]">
              <span className="px-2.5 py-0.5 rounded bg-[#CC6A32]/10 font-bold">
                {article.category}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-[#66635E] dark:text-[#A3A09A]">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
              <span>•</span>
              <span className="text-[#66635E] dark:text-[#A3A09A]">{article.date}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold font-heading leading-tight text-[#103C2F] dark:text-[#FAF8F3]">
              {article.title}
            </h1>

            <p className="text-base text-[#66635E] dark:text-[#A3A09A] font-body italic">
              "{article.summary}"
            </p>
          </div>

          {/* Rendered Markdown Body */}
          <div className="prose dark:prose-invert prose-emerald max-w-none text-sm sm:text-base leading-relaxed space-y-4 font-body whitespace-pre-line selection:bg-[#CC6A32]">
            {article.content}
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 flex flex-wrap gap-2">
            {article.tags.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 font-mono text-xs text-[#103C2F] dark:text-[#E9E2D0]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
