# Cordial

A people-skills practice app set in a painted grand hotel with felt guests. New here? Start with
[PROJECT.md](PROJECT.md). Not affiliated with or endorsed by Dale Carnegie & Associates.

React + TypeScript + Tailwind. Three tabs: Handbook, Guests, Missions.

    npm install
    npm run dev       # local preview
    npm run import -- path/to/cordial-content   # convert a Gemini content pack
    npm run check     # checks every content file, explains problems in plain English
    npm run build     # check + typecheck + production files in dist/

`inbox/` is where finished work arrives, and `handoffs/` holds the briefs for each AI.

To put it on a home screen, host `dist/` on any static host (Netlify, Vercel,
GitHub Pages), open it in Safari, then Share > Add to Home Screen.

## Where things live

| Path | What it is |
| --- | --- |
| `src/types/content.ts` | The content contract. Every JSON file follows it. |
| `src/content/episodes/*.json` | One file per episode. New files are picked up automatically. |
| `src/content/handbookLessons.json` | Lessons and their checks |
| `src/content/missions.json` | Daily and weekly missions |
| `src/content/guests.json` | Guests, starting mood, assigned principles |
| `src/content/principles.json` | The 30 principles and their ids |
| `src/content/barnaby.json` | Barnaby's interface lines |
| `src/engine/` | Dialogue engine. No React, no art, no storage. |
| `src/engine/responder.ts` | The AI plug-in point |
| `src/art/custom/` | Drop art here to replace the placeholders |
| `src/config.ts` | Check-In rule, standing thresholds, missions shown |

See `CONTENT_GUIDE.md` for the script format (made to paste into Gemini).

## Swapping in final art

Drop files into `src/art/custom/`. They take over with no code changes, and a
`.png` beats a `.webp` of the same name.

| File | Used for |
| --- | --- |
| `guests/<guest>-<mood>.png` | Scenes and the Guest Ledger. Moods: `neutral`, `annoyed`, `surprised`, `warm`. |
| `guests/<guest>-idle.png` | Animated idle: a 1848 x 726 strip of four equal cells. Plays in full for `neutral` and `warm`; other moods without their own art use a plain blink. |
| `guests/<guest>-<mood>-idle.png` | The same strip format for one mood, such as `arthur-annoyed-idle` |
| `guests/<guest>-guarded.png` | Optional, Guest Ledger only |
| `guests/barnaby-<pose>.png` | `neutral`, `surprised`, `warm`, `delighted`, `hero`, `clipboard` |
| `backdrops/<room>.png` | `lobby`, `breakfast`, `hallway`, `ballroom`, `kitchen`, 4:3 |

Guests: `arthur`, `evelyn`, `maya`, `julian`, `leo`. Use a transparent background,
a 420 x 660 canvas (or 840 x 1320 for sharper results) and feet on the bottom edge.
A missing mood falls back to `neutral`. Anyone without art shows a stitched badge.
Barnaby's `hero` and `clipboard` are full body; his other poses are head and shoulders.
