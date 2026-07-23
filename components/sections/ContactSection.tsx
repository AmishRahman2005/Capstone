"use client";

import { useState } from "react";
import { Mail, Phone, Calendar, Download, Copy, Check, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon, LeetcodeIcon } from "@/components/SocialIcons";
import { PERSONAL_INFO } from "@/lib/data";

interface ContactSectionProps {
  onOpenBooking: () => void;
}

export default function ContactSection({ onOpenBooking }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-28 bg-[#FAF8F3] dark:bg-[#101312] border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Large Editorial Headline */}
        <div className="max-w-4xl space-y-6 text-left">
          <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#CC6A32] font-semibold">
            <span>Direct Outreach</span>
          </div>
          <h2 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold font-heading text-[#103C2F] dark:text-[#FAF8F3] tracking-tight leading-[1.05]">
            Let's build something <span className="text-[#CC6A32] italic font-serif">extraordinary</span> together.
          </h2>
          <p className="text-lg sm:text-xl text-[#66635E] dark:text-[#A3A09A] font-body max-w-2xl font-light">
            Whether you are looking for an AI Product Engineer, seeking technical collaboration, or exploring software projects.
          </p>
        </div>

        {/* Contact Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Email & Phone Card */}
          <div className="md:col-span-7 p-8 rounded-3xl bg-[#103C2F] text-[#FAF8F3] shadow-2xl flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#CC6A32] uppercase tracking-widest font-bold">
                  Contact Coordinates
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <div className="text-xl sm:text-3xl font-extrabold font-mono text-[#FAF8F3] break-all">
                {PERSONAL_INFO.email}
              </div>
              <div className="text-sm font-mono text-[#E9E2D0]/80 flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#CC6A32]" />
                <span>{PERSONAL_INFO.phone}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={handleCopyEmail}
                className="px-6 py-3.5 rounded-xl bg-[#CC6A32] hover:bg-[#B85822] text-white font-mono text-xs font-bold transition-colors flex items-center space-x-2 shadow-sm"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
                <span>{copiedEmail ? "Email Copied!" : "Copy Email Address"}</span>
              </button>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#FAF8F3] font-mono text-xs font-bold transition-colors flex items-center space-x-2"
              >
                <Mail className="w-4 h-4" />
                <span>Open Mail Client</span>
              </a>
            </div>
          </div>

          {/* Calendar & Resume Download Card */}
          <div className="md:col-span-5 p-8 rounded-3xl bg-white dark:bg-[#161A18] border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-xs text-[#CC6A32] uppercase tracking-widest font-bold">
                Instant Scheduling & Credentials
              </span>
              <h3 className="text-2xl font-bold font-heading text-[#103C2F] dark:text-[#FAF8F3]">
                Schedule 30-min Technical Sync
              </h3>
              <p className="text-xs sm:text-sm text-[#66635E] dark:text-[#A3A09A]">
                Pick an available slot directly on Amish Rahman's calendar or download his official resume.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full py-3.5 rounded-xl bg-[#103C2F] text-white font-heading font-semibold text-sm hover:bg-[#0A281F] transition-colors flex items-center justify-center space-x-2 shadow-sm"
              >
                <Calendar className="w-4 h-4 text-[#CC6A32]" />
                <span>Book Calendar Slot</span>
              </button>

              <a
                href="/resume.pdf"
                download="Amish_Rahman_Resume.pdf"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Amish Rahman's Resume PDF download initiated!");
                }}
                className="w-full py-3.5 rounded-xl bg-white dark:bg-black/30 border border-[#103C2F]/20 dark:border-[#E9E2D0]/20 text-[#103C2F] dark:text-[#E9E2D0] font-mono text-xs font-semibold hover:border-[#CC6A32] transition-colors flex items-center justify-center space-x-2"
              >
                <Download className="w-4 h-4 text-[#CC6A32]" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Social & Professional Links Row */}
        <div className="pt-8 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs font-mono text-[#66635E] dark:text-[#A3A09A]">
            LOCATION: {PERSONAL_INFO.location}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 text-xs font-mono font-bold text-[#103C2F] dark:text-[#E9E2D0] hover:text-[#CC6A32] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 text-xs font-mono font-bold text-[#103C2F] dark:text-[#E9E2D0] hover:text-[#CC6A32] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={PERSONAL_INFO.leetcode}
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 text-xs font-mono font-bold text-[#103C2F] dark:text-[#E9E2D0] hover:text-[#CC6A32] transition-colors"
            >
              <LeetcodeIcon className="w-4 h-4" />
              <span>LeetCode (100+)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
