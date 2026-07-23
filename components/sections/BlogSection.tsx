"use client";

import { useState } from "react";
import { BookOpen, Clock, Tag, X, ArrowUpRight, Sparkles } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";
import { BlogPost } from "@/lib/types";

interface BlogSectionProps {
  onSelectArticle: (article: BlogPost) => void;
}

export default function BlogSection({ onSelectArticle }: BlogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "System Design", "Prompt Engineering", "AI Articles", "Career & Vision"];

  const filteredPosts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="blog" className="py-24 border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10 bg-[#FAF8F3] dark:bg-[#101312]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4 text-left">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#CC6A32] font-semibold">
              <BookOpen className="w-4 h-4 text-[#CC6A32]" />
              <span>Engineering Notes & Writing</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#103C2F] dark:text-[#FAF8F3] tracking-tight">
              AI Articles & <span className="text-[#CC6A32] italic font-serif">System Notes.</span>
            </h2>
            <p className="text-base text-[#66635E] dark:text-[#A3A09A] font-body leading-relaxed">
              Markdown-powered technical write-ups covering RAG architectures, prompt optimization, and ML design choices.
            </p>
          </div>

          {/* Category Chips */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#CC6A32] text-white font-semibold"
                    : "bg-white/60 dark:bg-black/20 text-[#66635E] dark:text-[#A3A09A] hover:bg-[#103C2F]/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => onSelectArticle(post)}
              className="group p-6 rounded-2xl bg-white dark:bg-[#161A18] border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#66635E] dark:text-[#A3A09A]">
                  <span className="px-2.5 py-0.5 rounded bg-[#103C2F]/10 dark:bg-[#E9E2D0]/10 text-[#103C2F] dark:text-[#E9E2D0] font-semibold">
                    {post.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3] group-hover:text-[#CC6A32] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#66635E] dark:text-[#A3A09A] leading-relaxed line-clamp-3">
                  {post.summary}
                </p>
              </div>

              <div className="pt-6 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 flex items-center justify-between text-xs font-mono">
                <span className="text-[#66635E]">{post.date}</span>
                <span className="text-[#CC6A32] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  Read Article <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
