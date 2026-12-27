# Brandillion

*A little town. A lot to discover.*

A daily brand-guessing game set in Brandillion, an original storybook shopping town. Six rounds, six shops, one brand name per shop — the rarer your answer, the more points you earn, and your total determines your final **Town Standing**.

## The game

- **6 rounds per day**, each at a different location: Beauty Boulevard, Gadget Corner, Fashion Avenue, The Food Court, Sports Square, The Grand Boutique. Each location has a pool of categories and picks one per day (seeded by date — same for everyone, rotates daily, nothing hardcoded to a fixed sequence).
- **5s to read the category, 25s to answer.**
- Each answer is judged for validity and rarity (0–100) by the existing rarity engine (`js/judge.js`) — live via Claude's `sample` capability when available, or a small offline keyword fallback otherwise. **This is not real player-frequency data** and the game never presents it as such.
- That rarity score is classified into one of **6 fixed-point tiers** (`js/scoring.js`): Common Find (10) → Familiar Favourite (20) → Hidden Gem (35) → Local Secret (50) → Collector's Find (75) → Once-in-a-Town (100).
- Your **cumulative score across all 6 rounds** (max 600) maps to one of **6 Town Standings** — Town Visitor → Market Regular → Street Explorer → Local Insider → Town Favourite → Brandillion Legend — each with its own in-world destination. This is a separate system from per-answer rarity; don't confuse the two.
- Finishing a day generates a **shareable postcard** (`js/postcard.js`, rendered to canvas from your actual results) that you can save as a PNG.
- A simple **streak** is tracked in `localStorage` — per-browser, since there's no backend or account system in this build.

## Project structure

No build step, no framework, no dependencies — native ES modules served as static files.

```
index.html              entry point (markup only)
css/
  tokens.css             design tokens: palette, type, shared button/input styles
  environment.css        the town backdrop: sky, skyline storefronts, clouds, birds
  layout.css              HUD, viewport-bounded gameplay area
  components.css          the question card, countdown ring, rarity reveal, results/postcard
js/
  data.js                 icon catalog + the daily seeded RNG
  locations.js             the 6 round locations and their rotating category pools
  scoring.js               configurable rarity-tier and Town-Standing threshold tables
  state.js                 score/progress/streak persistence (pure logic, no DOM)
  judge.js                 answer judging (live Claude capability + offline fallback)
  utils.js                 escapeHtml, animateNumber
  countdown.js             reusable countdown ring — mutates in place, never remounts
  card.js                  generic enter/exit transition for whatever's in the gameplay area
  effects.js               one-shot rarity-tier celebration effects
  environment.js           builds the town + spotlights the current round's storefront
  hud.js                   builds/updates the header (round pips, round label, score)
  postcard.js              canvas-rendered shareable results postcard + PNG download
  game.js                  the phase state machine: Home -> 6 rounds -> Results
  main.js                  boots the game
```

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 — module scripts need to be served over http(s), not opened as a `file://` path.

## About the AI judging

On the [Claude Artifacts version](https://claude.ai/code/artifact/757de3f7-c6cc-489c-91a4-93f8c1202305) of this game, every guess is judged live by Claude. That uses a capability (`window.claude.use("sample")`) that only exists inside the Artifacts runtime — **not available** when served from a plain local server like this one, so this local build falls back to a small built-in brand list (`FALLBACK_COMMON` in `js/judge.js`).

## What this build doesn't have (by design, not by oversight)

- No backend, database, or user accounts — the streak and "already played today" state are per-browser `localStorage`, not global.
- No leaderboard.
- No real player-frequency statistics backing rarity — it's an LLM judgment (or offline heuristic), always presented as such.
