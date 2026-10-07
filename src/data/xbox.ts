import type { Game, Period, Profile } from "../types/xbox";

import avatar from "../assets/avatar.png";
import crashCover from "../assets/games/crash-cover.jpg";
import starfieldCover from "../assets/games/starfield-cover.jpg";
import denshattackCover from "../assets/games/denshattack-cover.jpg";
import resonanceCover from "../assets/games/resonance-cover.jpg";
import groundedCover from "../assets/games/grounded-cover.jpg";
import shelldiverCover from "../assets/games/shelldiver-cover.jpg";
import powerwash2Cover from "../assets/games/powerwash2-cover.jpg";
import echoGeneration2Cover from "../assets/games/echogeneration2-cover.jpg";
import replacedCover from "../assets/games/replaced-cover.jpg";
import ninjaGaidenCover from "../assets/games/ninjagaiden-cover.jpg";
import vampireCover from "../assets/games/vampire-cover.jpg";
import robocopCover from "../assets/games/robocop-cover.jpg";
import indianaCover from "../assets/games/indiana-cover.jpg";
import eldenRingCover from "../assets/games/eldenring-cover.jpg";

// Fixed "current month" so the mock data never goes stale ("YYYY-MM")
export const REFERENCE_MONTH = "2026-09";

export const PROFILE: Profile = {
    gamertag: "ferlopram87",
    gamerscore: 164633,
    avatar,
    milestones: {
        mythicAchievements: 50,
        completionRate: 40.3,
        rareAchievements: 2117,
        achievementsWon: 7148,
        gamesPlayed: 411,
    },
};

export const GAMES: Game[] = [
    {
        id: "crash",
        name: "Crash Bandicoot N. Sane Trilogy",
        cover: crashCover,
        hoursPlayed: 64,
        gamerscoreWon: 1000,
        gamerscoreTotal: 1000,
        achievementsWon: 54,
        achievementsTotal: 54,
        completedByPercent: 0.8,
        completedAt: "2023-11-05",
    },
    {
        id: "starfield",
        name: "Starfield",
        cover: starfieldCover,
        hoursPlayed: 87,
        gamerscoreWon: 1200,
        gamerscoreTotal: 1340,
        achievementsWon: 63,
        achievementsTotal: 73,
        completedByPercent: 2.1,
        // Mythic for the base game; the expansions are still pending
        completedAt: "2024-03-15",
    },
    {
        id: "denshattack",
        name: "Denshattack!",
        cover: denshattackCover,
        hoursPlayed: 32,
        gamerscoreWon: 1000,
        gamerscoreTotal: 1000,
        achievementsWon: 40,
        achievementsTotal: 40,
        completedByPercent: 5.6,
        completedAt: "2026-09-24",
    },
    {
        id: "resonance",
        name: "Resonance: A Plague Tale Legacy",
        cover: resonanceCover,
        hoursPlayed: 14,
        gamerscoreWon: 600,
        gamerscoreTotal: 1000,
        achievementsWon: 22,
        achievementsTotal: 36,
        completedByPercent: 9.4,
        completedAt: null,
    },
    {
        id: "grounded",
        name: "Grounded",
        cover: groundedCover,
        hoursPlayed: 120,
        gamerscoreWon: 900,
        gamerscoreTotal: 1000,
        achievementsWon: 18,
        achievementsTotal: 20,
        completedByPercent: 3.7,
        completedAt: null,
    },
    {
        id: "shelldiver",
        name: "Shelldiver",
        cover: shelldiverCover,
        hoursPlayed: 12,
        gamerscoreWon: 1000,
        gamerscoreTotal: 1000,
        achievementsWon: 12,
        achievementsTotal: 12,
        completedByPercent: 14.2,
        completedAt: "2026-09-19",
    },
    {
        id: "powerwash2",
        name: "PowerWash Simulator 2",
        cover: powerwash2Cover,
        hoursPlayed: 41,
        gamerscoreWon: 1000,
        gamerscoreTotal: 1000,
        achievementsWon: 40,
        achievementsTotal: 40,
        completedByPercent: 4.3,
        completedAt: "2026-09-12",
    },
    {
        id: "echo-generation-2",
        name: "Echo Generation 2",
        cover: echoGeneration2Cover,
        hoursPlayed: 19,
        gamerscoreWon: 1000,
        gamerscoreTotal: 1000,
        achievementsWon: 30,
        achievementsTotal: 30,
        completedByPercent: 6.9,
        completedAt: "2026-09-05",
    },
    {
        id: "replaced",
        name: "Replaced",
        cover: replacedCover,
        hoursPlayed: 9,
        gamerscoreWon: 1000,
        gamerscoreTotal: 1000,
        achievementsWon: 25,
        achievementsTotal: 25,
        completedByPercent: 8.1,
        completedAt: "2026-09-02",
    },
    {
        id: "ninja-gaiden",
        name: "Ninja Gaiden: Ragebound",
        cover: ninjaGaidenCover,
        hoursPlayed: 16,
        gamerscoreWon: 1000,
        gamerscoreTotal: 1000,
        achievementsWon: 35,
        achievementsTotal: 35,
        completedByPercent: 1.9,
        completedAt: "2026-08-10",
    },
    {
        id: "vampire-crawlers",
        name: "Vampire Crawlers",
        cover: vampireCover,
        hoursPlayed: 22,
        gamerscoreWon: 1000,
        gamerscoreTotal: 1000,
        achievementsWon: 50,
        achievementsTotal: 50,
        completedByPercent: 3.2,
        completedAt: "2026-07-22",
    },
    {
        id: "robocop",
        name: "RoboCop: Rogue City",
        cover: robocopCover,
        hoursPlayed: 27,
        gamerscoreWon: 1000,
        gamerscoreTotal: 1000,
        achievementsWon: 48,
        achievementsTotal: 48,
        completedByPercent: 5.4,
        completedAt: "2025-11-14",
    },
    {
        id: "indiana",
        name: "Indiana Jones and the Great Circle",
        cover: indianaCover,
        hoursPlayed: 38,
        gamerscoreWon: 1000,
        gamerscoreTotal: 1000,
        achievementsWon: 50,
        achievementsTotal: 50,
        completedByPercent: 7.5,
        completedAt: "2025-06-08",
    },
    {
        id: "elden-ring",
        name: "Elden Ring",
        cover: eldenRingCover,
        hoursPlayed: 132,
        gamerscoreWon: 1000,
        gamerscoreTotal: 1000,
        achievementsWon: 42,
        achievementsTotal: 42,
        completedByPercent: 4.6,
        completedAt: "2026-06-20",
    },
];

export function getGame(id: string): Game {
    const game = GAMES.find((game) => game.id === id);
    if (!game) throw new Error(`Game "${id}" not found`);
    return game;
}

// Completion progress (0-100), based on gamerscore like Xbox does
export function getProgress(game: Game): number {
    return Math.round((game.gamerscoreWon / game.gamerscoreTotal) * 100);
}

// Completed games, most recent mythic first
export function getMythicGames(): Game[] {
    return GAMES.filter((game) => game.completedAt !== null).sort((a, b) =>
        b.completedAt!.localeCompare(a.completedAt!),
    );
}

// Mosaic periods a game's mythic belongs to, relative to REFERENCE_MONTH
export function getPeriods(game: Game): Period[] {
    if (game.completedAt === null) return [];

    const periods: Period[] = ["all"];
    if (game.completedAt.startsWith(REFERENCE_MONTH.slice(0, 4))) {
        periods.push("year");
    }
    if (game.completedAt.startsWith(REFERENCE_MONTH)) {
        periods.push("month");
    }
    return periods;
}
