"use client";

import { useEffect } from "react";
import { Trophy, Sparkles, X } from "lucide-react";
import { Achievement } from "@/lib/types";

interface AchievementToastProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export default function AchievementToast({ achievement, onClose }: AchievementToastProps) {
  useEffect(() => {
    if (achievement) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [achievement, onClose]);

  if (!achievement) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#103C2F] text-[#FAF8F3] p-4 rounded-xl shadow-2xl border border-[#B88C3B]/50 flex items-start space-x-3.5 animate-in slide-in-from-bottom-5 duration-300">
      <div className="p-2.5 rounded-lg bg-[#CC6A32] text-white shrink-0 shadow-xs">
        <Trophy className="w-5 h-5" />
      </div>
      <div className="flex-1 pr-2">
        <div className="flex items-center space-x-1.5 text-xs font-mono text-[#B88C3B] uppercase tracking-wider font-semibold">
          <Sparkles className="w-3 h-3" />
          <span>Achievement Unlocked!</span>
        </div>
        <h4 className="text-sm font-bold font-heading text-white mt-0.5">
          {achievement.title}
        </h4>
        <p className="text-xs text-[#E9E2D0]/90 mt-1 line-clamp-2">
          {achievement.description}
        </p>
      </div>
      <button onClick={onClose} className="text-[#E9E2D0]/60 hover:text-white p-1">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
