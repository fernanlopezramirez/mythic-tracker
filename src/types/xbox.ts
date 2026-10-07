import type { ImageMetadata } from "astro";

export interface Profile {
    gamertag: string;
    gamerscore: number;
    avatar: ImageMetadata;
    milestones: Milestones;
}

// Summary figures shown in the home milestone cards
export interface Milestones {
    mythicAchievements: number;
    completionRate: number;
    rareAchievements: number;
    achievementsWon: number;
    gamesPlayed: number;
}

export interface Game {
    id: string;
    name: string;
    cover: ImageMetadata;
    hoursPlayed: number;
    gamerscoreWon: number;
    gamerscoreTotal: number;
    achievementsWon: number;
    achievementsTotal: number;
    // Percentage of players who completed the game (0-100)
    completedByPercent: number;
    // Date the mythic was earned ("YYYY-MM-DD"), or null if not completed
    completedAt: string | null;
}

export type Period = "month" | "year" | "all";
