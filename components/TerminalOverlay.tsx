"use client";

import { useState, useEffect, useRef } from "react";
import { X, Terminal as TerminalIcon, CornerDownLeft } from "lucide-react";
import confetti from "canvas-confetti";
import { PROJECTS, AI_STACK, PERSONAL_INFO } from "@/lib/data";
import { unlockAchievement } from "@/lib/achievements";

interface TerminalOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAgent: () => void;
  onUnlockAchievement: (ach: any) => void;
}

export default function TerminalOverlay({
  isOpen,
  onClose,
  onOpenAgent,
  onUnlockAchievement,
}: TerminalOverlayProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "AMISH ARCHITECTURE CONSOLE [v3.6.0-prod]",
    "Type 'help' to inspect available system commands or 'projects' to view case studies.",
    "----------------------------------------------------------------------------------",
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      unlockAchievement("terminal-hacker", onUnlockAchievement);
    }
  }, [isOpen, onUnlockAchievement]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory = [...history, `amish@terminal:~$ ${cmd}`];

    switch (trimmed) {
      case "help":
        newHistory.push(
          "AVAILABLE COMMANDS:",
          "  help           - Show command menu",
          "  projects       - List all product case studies",
          "  skills         - Inspect AI Ecosystem technical stack",
          "  agent          - Launch Digital Twin AI Agent workspace",
          "  contact        - Display direct email and socials",
          "  matrix         - Initiate green binary matrix sequence",
          "  konami         - Trigger Retro Konami Code achievement",
          "  sudo hire      - Executive priority engineering request",
          "  clear          - Clear terminal logs"
        );
        break;

      case "projects":
        newHistory.push("PROJECT CASE STUDIES:");
        PROJECTS.forEach((p, idx) => {
          newHistory.push(`  [${idx + 1}] ${p.title.padEnd(20)} | ${p.category} | ${p.metrics[0]?.value || ""}`);
        });
        break;

      case "skills":
        newHistory.push("AI ECOSYSTEM ARCHITECTURE STACK:");
        AI_STACK.forEach((cat) => {
          newHistory.push(`  > ${cat.title}:`);
          cat.items.forEach((item) => {
            newHistory.push(`      - ${item.name.padEnd(16)} [${item.proficiency}] : ${item.role}`);
          });
        });
        break;

      case "agent":
        newHistory.push("Launching Digital Twin AI Agent...");
        setTimeout(() => {
          onClose();
          onOpenAgent();
        }, 400);
        break;

      case "contact":
        newHistory.push(
          `EMAIL:    ${PERSONAL_INFO.email}`,
          `GITHUB:   ${PERSONAL_INFO.github}`,
          `LINKEDIN: ${PERSONAL_INFO.linkedin}`,
          `TWITTER:  ${PERSONAL_INFO.twitter}`
        );
        break;

      case "matrix":
        newHistory.push(
          "01000001 01001101 01001001 01010011 01001000",
          "SYSTEM ONLINE. AI COGNITION ENGINE ACTIVE.",
          "01000110 01010101 01001100 01001100 01010011 01010100 01000001 01000011 01001011",
          "01000001 01001001 00100000 01000101 01001110 01000111 01001001 01001110 01000101 01000101 01010010"
        );
        break;

      case "konami":
        unlockAchievement("konami-master", onUnlockAchievement);
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        newHistory.push("★ KONAMI CODE UNLOCKED! RETRO EASTER EGG ACTIVATED ★");
        break;

      case "sudo hire":
      case "sudo hiring-amish":
        confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } });
        newHistory.push(
          "--------------------------------------------------",
          "OFFER CONFIRMED: High Priority hiring signal sent!",
          "Amish's email copied/ready: amish.builds@gmail.com",
          "--------------------------------------------------"
        );
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        if (trimmed !== "") {
          newHistory.push(`Command not recognized: '${cmd}'. Type 'help' for command list.`);
        }
        break;
    }

    setHistory(newHistory);
    setInput("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-3xl bg-[#101312] border border-[#103C2F]/50 text-[#E9E2D0] font-mono rounded-xl shadow-2xl overflow-hidden flex flex-col h-[520px]">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#171B19] border-b border-[#103C2F]/30">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-[#CC6A32]/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#B88C3B]/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#103C2F] border border-[#E9E2D0]/30 inline-block"></span>
            <span className="text-xs font-semibold text-[#E9E2D0] ml-2 flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-[#CC6A32]" />
              amish@system-architecture:~
            </span>
          </div>
          <button onClick={onClose} className="text-[#A3A09A] hover:text-white text-xs">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Console Log Window */}
        <div className="flex-1 p-4 overflow-y-auto space-y-1 text-xs sm:text-sm selection:bg-[#CC6A32] selection:text-white">
          {history.map((line, idx) => (
            <div
              key={idx}
              className={
                line.startsWith("amish@terminal")
                  ? "text-[#CC6A32] font-semibold"
                  : line.includes("★")
                  ? "text-[#B88C3B] font-bold"
                  : "text-[#E9E2D0]/90"
              }
            >
              {line}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Prompt */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(input);
          }}
          className="flex items-center px-4 py-3 bg-[#171B19] border-t border-[#103C2F]/30"
        >
          <span className="text-[#CC6A32] font-bold text-xs sm:text-sm mr-2 shrink-0">
            amish@terminal:~$
          </span>
          <input
            type="text"
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help'..."
            className="w-full bg-transparent text-xs sm:text-sm text-[#FAF8F3] focus:outline-none font-mono"
          />
          <button type="submit" className="text-[#66635E] hover:text-[#CC6A32] ml-2">
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
