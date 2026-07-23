"use client";

import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import TerminalOverlay from "@/components/TerminalOverlay";
import AchievementToast from "@/components/AchievementToast";
import CaseStudyModal from "@/components/CaseStudyModal";
import ArticleReaderModal from "@/components/ArticleReaderModal";
import CalendlyModal from "@/components/CalendlyModal";

import HeroSection from "@/components/sections/HeroSection";
import AboutStorySection from "@/components/sections/AboutStorySection";
import AIStackSection from "@/components/sections/AIStackSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AIAgentSection from "@/components/sections/AIAgentSection";
import PersonalBrandSection from "@/components/sections/PersonalBrandSection";
import TimelineSection from "@/components/sections/TimelineSection";
import BlogSection from "@/components/sections/BlogSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";

import { Project, BlogPost, Achievement } from "@/lib/types";
import { PROJECTS, BLOG_POSTS } from "@/lib/data";
import { unlockAchievement } from "@/lib/achievements";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [unlockedAchievement, setUnlockedAchievement] = useState<Achievement | null>(null);

  // Synchronize Dark Mode Class on Root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Konami Code Sequence Listener (Up Up Down Down Left Right Left Right B A)
  useEffect(() => {
    const konamiSequence = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let konamiIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiSequence[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiSequence.length) {
          unlockAchievement("konami-master", (ach) => setUnlockedAchievement(ach));
          confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }

      // Terminal shortcut: Ctrl+`
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSelectProjectById = (id: string) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) setSelectedProject(found);
  };

  const handleSelectArticleById = (id: string) => {
    const found = BLOG_POSTS.find((b) => b.id === id);
    if (found) setSelectedArticle(found);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-body bg-[#FAF8F3] dark:bg-[#101312] text-[#1B1B1B] dark:text-[#FAF8F3] selection:bg-[#CC6A32] selection:text-white transition-colors duration-300">
      {/* Fixed Navigation Header */}
      <Navbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
        onOpenAgent={() => scrollToSection("agent")}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <HeroSection
          onExploreWork={() => scrollToSection("projects")}
          onMeetAI={() => scrollToSection("agent")}
        />

        <AboutStorySection />

        <AIStackSection />

        <ProjectsSection
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <AIAgentSection
          onUnlockAchievement={(ach) => setUnlockedAchievement(ach)}
        />

        <PersonalBrandSection />

        <TimelineSection />

        <BlogSection
          onSelectArticle={(article) => setSelectedArticle(article)}
        />

        <ContactSection
          onOpenBooking={() => setBookingModalOpen(true)}
        />
      </main>

      {/* Minimal Editorial Footer */}
      <Footer onToggleTerminal={() => setTerminalOpen((prev) => !prev)} />

      {/* Overlays & Modals */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectProject={handleSelectProjectById}
        onSelectArticle={handleSelectArticleById}
        onOpenAgent={() => scrollToSection("agent")}
        onToggleTerminal={() => setTerminalOpen(true)}
      />

      <TerminalOverlay
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenAgent={() => scrollToSection("agent")}
        onUnlockAchievement={(ach) => setUnlockedAchievement(ach)}
      />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onUnlockAchievement={(ach) => setUnlockedAchievement(ach)}
      />

      <ArticleReaderModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <CalendlyModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />

      <AchievementToast
        achievement={unlockedAchievement}
        onClose={() => setUnlockedAchievement(null)}
      />
    </div>
  );
}
