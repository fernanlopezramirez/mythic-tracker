import type { Game, Profile } from "../types/xbox";

import avatar from "../assets/avatar.png";
import crashCover from "../assets/games/crash-cover.jpg";
import starfieldCover from "../assets/games/starfield-cover.jpg";
import denshattackCover from "../assets/games/denshattack-cover.jpg";
import resonanceCover from "../assets/games/resonance-cover.jpg";
import groundedCover from "../assets/games/grounded-cover.jpg";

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
