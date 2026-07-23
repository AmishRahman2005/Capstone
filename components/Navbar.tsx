"use client";

import { useState, useEffect } from "react";
import { Command, Terminal, Sun, Moon, Volume2, VolumeX, Sparkles, Menu, X } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onToggleTerminal: () => void;
  onOpenAgent: () => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function Navbar({
  onOpenCommandPalette,
  onToggleTerminal,
  onOpenAgent,
  darkMode,
  setDarkMode,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [muted, setMuted] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "AI Ecosystem", href: "#stack" },
    { label: "Case Studies", href: "#projects" },
    { label: "Digital Twin", href: "#agent" },
    { label: "Brand & Impact", href: "#brand" },
    { label: "Timeline", href: "#timeline" },
    { label: "Notes", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF8F3]/90 dark:bg-[#101312]/90 backdrop-blur-md border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10 py-3 shadow-xs"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Name & Live Badge */}
        <div className="flex items-center space-x-3">
          <a
            href="#"
            className="group flex items-center space-x-2 text-xl font-extrabold font-heading tracking-tight text-[#103C2F] dark:text-[#FAF8F3]"
          >
            <span className="w-8 h-8 rounded-lg bg-[#103C2F] text-[#E9E2D0] dark:bg-[#E9E2D0] dark:text-[#103C2F] flex items-center justify-center font-mono font-bold text-sm group-hover:scale-105 transition-transform">
              A
            </span>
            <span>{PERSONAL_INFO.name}</span>
            <span className="text-[#CC6A32] font-mono text-xs hidden sm:inline-block">.ai</span>
          </a>

          {/* Status Indicator */}
          <div className="hidden lg:flex items-center space-x-2 px-3 py-1 rounded-full bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 border border-[#103C2F]/10 dark:border-[#E9E2D0]/10 text-xs font-medium text-[#103C2F] dark:text-[#E9E2D0]">
            <span className="w-2 h-2 rounded-full bg-[#CC6A32] animate-pulse"></span>
            <span>Available for AI Projects</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-[#66635E] dark:text-[#A3A09A]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#103C2F] dark:hover:text-[#FAF8F3] transition-colors hover:underline underline-offset-4 decoration-[#CC6A32]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Quick AI Agent Trigger */}
          <button
            onClick={onOpenAgent}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-md bg-[#CC6A32] hover:bg-[#B85822] text-white text-xs font-semibold shadow-xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Meet My AI</span>
          </button>

          {/* Cmd+K Command Palette Trigger */}
          <button
            onClick={onOpenCommandPalette}
            title="Command Palette (Cmd+K)"
            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-md bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 hover:bg-[#103C2F]/10 dark:hover:bg-[#E9E2D0]/20 text-xs font-mono text-[#103C2F] dark:text-[#E9E2D0] border border-[#103C2F]/10 dark:border-[#E9E2D0]/15 transition-colors"
          >
            <Command className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-sans font-medium text-[11px] uppercase tracking-wider">Cmd+K</span>
          </button>

          {/* Developer ASCII Terminal Toggle */}
          <button
            onClick={onToggleTerminal}
            title="Toggle Developer ASCII Console"
            className="p-1.5 rounded-md bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 hover:bg-[#103C2F]/10 dark:hover:bg-[#E9E2D0]/20 text-[#103C2F] dark:text-[#E9E2D0] border border-[#103C2F]/10 dark:border-[#E9E2D0]/15 transition-colors"
          >
            <Terminal className="w-4 h-4" />
          </button>

          {/* Theme Switcher */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            title="Toggle Dark/Light Mode"
            className="p-1.5 rounded-md bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 hover:bg-[#103C2F]/10 dark:hover:bg-[#E9E2D0]/20 text-[#103C2F] dark:text-[#E9E2D0] border border-[#103C2F]/10 dark:border-[#E9E2D0]/15 transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => setMuted(!muted)}
            title={muted ? "Unmute Ambient Sound" : "Mute Sound"}
            className="p-1.5 rounded-md bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10 hover:bg-[#103C2F]/10 dark:hover:bg-[#E9E2D0]/20 text-[#103C2F] dark:text-[#E9E2D0] border border-[#103C2F]/10 dark:border-[#E9E2D0]/15 transition-colors hidden sm:block"
          >
            {muted ? <VolumeX className="w-4 h-4 opacity-60" /> : <Volume2 className="w-4 h-4 text-[#CC6A32]" />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden text-[#103C2F] dark:text-[#FAF8F3]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF8F3] dark:bg-[#101312] border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-heading font-medium text-[#103C2F] dark:text-[#E9E2D0] py-1.5"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 flex flex-col space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAgent();
              }}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-md bg-[#CC6A32] text-white text-sm font-semibold"
            >
              <Sparkles className="w-4 h-4" />
              <span>Open Digital Twin AI</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
