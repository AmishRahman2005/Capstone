import { ACHIEVEMENTS } from "./data";
import { Achievement } from "./types";

const STORAGE_KEY = "amish_unlocked_achievements_v1";

export function getUnlockedAchievements(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function unlockAchievement(achievementId: string, onUnlock?: (ach: Achievement) => void): boolean {
  if (typeof window === "undefined") return false;
  const current = getUnlockedAchievements();
  if (current.includes(achievementId)) return false;

  const updated = [...current, achievementId];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    const target = ACHIEVEMENTS.find((a) => a.id === achievementId);
    if (target && onUnlock) {
      onUnlock({ ...target, unlocked: true });
    }
    return true;
  } catch {
    return false;
  }
}
