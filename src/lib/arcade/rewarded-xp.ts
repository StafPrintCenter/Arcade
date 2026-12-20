import { BADGES, LEVELS, levelFromXP } from "@/lib/arcade/data";
import type { ArcadeProfile, GameId } from "@/lib/arcade/types";

export const REWARDED_AD_XP = 25;

export function applyRewardedXp(
  profile: ArcadeProfile,
  gameId: GameId,
  amount = REWARDED_AD_XP,
  timestamp = new Date().toISOString(),
) {
  const xp = Math.max(0, Math.round(amount));
  const totalXP = profile.totalXP + xp;
  const level = levelFromXP(totalXP);
  const freshBadges =
    level.level >= LEVELS[LEVELS.length - 1]!.level &&
      !profile.unlockedBadges.includes("legende-staf")
      ? ["legende-staf"]
      : [];

  return {
    freshBadges: freshBadges.filter((id) => BADGES.some((badge) => badge.id === id)),
    profile: {
      ...profile,
      totalXP,
      level: level.level,
      unlockedTitle: level.title,
      unlockedBadges: [...profile.unlockedBadges, ...freshBadges],
      history: [
        { gameId, xpEarned: xp, timestamp, label: `Bonus publicité récompensée +${xp} XP` },
        ...profile.history,
      ].slice(0, 30),
    } satisfies ArcadeProfile,
  };
}
