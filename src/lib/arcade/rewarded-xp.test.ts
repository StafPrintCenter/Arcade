import { describe, expect, it } from "vitest";
import { DEFAULT_PROFILE } from "@/lib/arcade/data";
import { applyRewardedXp, REWARDED_AD_XP } from "@/lib/arcade/rewarded-xp";

describe("récompense publicitaire", () => {
  it("ajoute exactement 25 XP et conserve les données de jeux", () => {
    const profile = { ...DEFAULT_PROFILE, totalXP: 140, history: [] };
    const result = applyRewardedXp(profile, "pixelArt", REWARDED_AD_XP, "2026-12-16T00:00:00.000Z");

    expect(result.profile.totalXP).toBe(165);
    expect(result.profile.level).toBe(2);
    expect(result.profile.gamesData).toEqual(profile.gamesData);
    expect(result.profile.history[0]).toMatchObject({ gameId: "pixelArt", xpEarned: 25 });
  });

  it("débloque Légende STAF quand le bonus atteint 3 200 XP", () => {
    const profile = { ...DEFAULT_PROFILE, totalXP: 3175, unlockedBadges: [], history: [] };
    const result = applyRewardedXp(profile, "webQuest");

    expect(result.profile.totalXP).toBe(3200);
    expect(result.profile.level).toBe(7);
    expect(result.freshBadges).toEqual(["legende-staf"]);
  });
});
