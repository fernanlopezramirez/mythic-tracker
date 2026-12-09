# 🎮 Xbox Achievement Tracker

A dashboard for my Xbox achievements, focused on **mythic achievements** (games
completed at 100%), with animated sections built with **Astro**,
**Tailwind CSS v4** and **GSAP**.

**🔗 Live demo:** [xbox-achievement-tracker.netlify.app](https://xbox-achievement-tracker.netlify.app/)

![Xbox Achievement Tracker screenshot](docs/screenshot.webp)

> 🚧 **Work in progress.** The project is still under construction: the data is
> mock data and more sections are on the way.

---

## 🎯 Goal

This project has two purposes:

1. **Showing off my Xbox profile**: gamerscore, milestones and every game I've
   completed at 100%, in an interface inspired by the Xbox design language.
2. **Learning GSAP with Astro**: page transitions, entrance timelines, animated
   counters and layout animations with Flip.

That's why the focus is on writing well-separated, easy-to-understand code
rather than code that just "works":

- **A single data file**: every number and cover on screen comes from
  `src/data/xbox.ts`, so the components never hardcode values.
- **Component-based UI** with Astro and no client-side framework (no React, no
  Svelte): just HTML, CSS and a bit of TypeScript.
- **Animations that respect the user**: every animation is skipped when the
  system asks for reduced motion.

## ✨ Features

- **Home**: profile with avatar and gamerscore, five milestones (mythic
  achievements, completion rate, rare achievements, achievements won and games
  played) and five highlighted games.
- **Mosaic**: the covers of every mythic game, filtered by **month**, **year**
  or **all time**.
- **Sliding navigation** between sections, with the header, menu and background
  staying in place.
- **Entrance animations** that run the first time each section is shown:
  counters that count up from 0, progress bars that fill and badges that pop in.
- **Animated filtering** in the mosaic: covers move to their new place, enter
  and leave with GSAP Flip, and the counter updates to the new total.
- **Self-fitting grid**: the mosaic picks the number of columns that gives the
  biggest covers while still fitting the screen.
- Accessible: tabs with `role="tab"` and arrow-key navigation, `aria-current`
  on the menu and `aria-label` on icon-only buttons.

## 🛠️ Tech stack

| Tool | Purpose |
|---|---|
| [Astro 7](https://astro.build) | Pages and components, static site generation, optimized images |
| [Tailwind CSS 4](https://tailwindcss.com) | Styling, configured from CSS with `@theme` |
| [GSAP 3](https://gsap.com) | Animations, timelines and the Flip plugin |
| TypeScript | Data types and client-side scripts |
| [Inter](https://rsms.me/inter/) | Font, loaded with Astro's Fonts API |
| [Netlify](https://www.netlify.com) | Deployment |

## 🧠 How it works

The whole app is a single page. The sections sit side by side on a horizontal
"track", and GSAP slides it to show one at a time:

```
          ┌───────────────── #track ─────────────────┐
          │                                          │
          │  ┌──────────────┐    ┌──────────────┐    │
 screen ─►│  │    Mosaic    │    │     Home     │    │
          │  │  xPercent: 0 │    │ xPercent:-100│    │
          │  └──────────────┘    └──────────────┘    │
          └──────────────────────────────────────────┘
                 ▲ nav click → gsap.to(track, { xPercent: -100 * index })
```

- **Sliding track**: each section takes the full width, so moving the track by
  `-100%` shows the next one. The app starts on Home.
- **Section events**: halfway through the slide, the page tells the section
  it is now on screen (`showSection` / `onFirstShow` in
  `src/scripts/sections.ts`). Each section keeps its intro as a paused timeline
  and plays it only the first time it is shown.
- **Flip filtering**: when you change tabs in the mosaic, `Flip.getState()`
  records where every cover is, the covers are shown or hidden instantly, and
  `Flip.from()` animates from the old layout to the new one.
- **Mock data**: `src/data/xbox.ts` holds the profile and games, plus small
  helpers (`getProgress`, `getMythicGames`, `getPeriods`). A fixed reference
  month keeps the "this month" filter from going stale.

## 📁 Project structure

```text
/
├── docs/
│   ├── reference/               # Design mockups
│   └── screenshot.webp
├── public/
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── games/               # Game covers
│   │   ├── icons/               # SVG icons (imported as components)
│   │   ├── logos/               # Xbox logo
│   │   └── avatar.png
│   ├── components/
│   │   ├── sections/
│   │   │   ├── HomeSection.astro    # Profile, milestones, game cards + intro
│   │   │   └── MosaicSection.astro  # Period tabs, cover grid + Flip
│   │   ├── GameCard.astro       # Highlighted game with progress or mythic badge
│   │   ├── Header.astro         # Xbox logo
│   │   ├── MilestoneCard.astro  # A single stat tile
│   │   └── Nav.astro            # Section menu
│   ├── data/
│   │   └── xbox.ts              # Profile, games and helpers (mock data)
│   ├── layouts/
│   │   └── Layout.astro         # <html>, <head>, font and background
│   ├── pages/
│   │   └── index.astro          # The track and the script that slides it
│   ├── scripts/
│   │   └── sections.ts          # "Section shown" events
│   ├── styles/
│   │   └── global.css           # Tailwind and the Xbox color palette
│   └── types/
│       └── xbox.ts              # Profile, Game and Period types
├── astro.config.mjs
└── package.json
```

## 🚀 Running locally

Requires **Node.js 22.12** or later.

```sh
git clone https://github.com/fernanlopezramirez/mythic-tracker.git
cd mythic-tracker
npm install
npm run dev
```

| Command | Action |
|---|---|
| `npm run dev` | Starts the dev server at `localhost:4321` |
| `npm run build` | Builds the production site to `./dist/` |
| `npm run preview` | Serves the build locally before deploying |

## 🔮 Roadmap

- A section with the games I'm playing now and their achievement lists.
- Maybe real data from an Xbox API instead of mock data.
