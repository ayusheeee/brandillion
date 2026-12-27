# Brandillion

A daily brand-naming puzzle set in **Thistlewick**, a small storybook shopping town. Each day gives you 8 shops (Table, Car, Headphones, etc.) — name a brand that belongs there, and the rarer your answer, the further into the evening the town carries you: Market Row → Cobblestone Square → Golden Row → Clocktower Hill → The Grand Boulevard.

## Project structure

No build step, no framework, no dependencies — native ES modules served as static files.

```
index.html              entry point (markup only)
css/
  tokens.css            design tokens: palette, type, shared button/input styles
  environment.css        the town backdrop: sky, sun/moon, skyline, clouds
  layout.css             HUD, town-map rail, viewport-bounded gameplay area
  components.css          the question card, countdown ring, result/summary styles
js/
  data.js                category pool, daily seeding, the 5 tier thresholds
  state.js                score/progress/localStorage (pure logic, no DOM)
  judge.js                answer judging (live Claude capability + offline fallback)
  utils.js                escapeHtml, animateNumber
  countdown.js             reusable countdown ring — mutates in place, never remounts
  card.js                  generic enter/exit transition for whatever's in the gameplay area
  environment.js           builds + updates the town backdrop
  hud.js                   builds + updates the HUD pips/pills and the town-map rail
  game.js                  the phase state machine wiring everything together
  main.js                  boots the game
```

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 — module scripts need to be served over http(s), not opened as a `file://` path.

(Any static server works — `npx serve`, VS Code's Live Server, etc.)

## About the AI judging

On the [Claude Artifacts version](https://claude.ai/code/artifact/757de3f7-c6cc-489c-91a4-93f8c1202305) of this game, every guess is judged live by Claude: is it a real brand for that category, and how common/rare is it. That judging uses a capability (`window.claude.use("sample")`) that only exists inside the Artifacts runtime — it is **not available** when the page is served from a plain local server like this one.

So in this local build, guesses fall back to a small built-in list of well-known brands per category (see `FALLBACK_COMMON` in `js/judge.js`). It's enough to play and test the game loop, but it won't correctly judge most brands outside that list.

To get real AI judging running on localhost, the next step is wiring `judge()` in `js/judge.js` up to a backend route that calls the Anthropic API with your own API key (never put an API key directly in client-side JS). That's not built yet.

## Status

- [x] Daily deterministic category picker (seeded by date, no backend)
- [x] Score → town-district mapping, animated progress (card never repositions by score — only the backdrop does)
- [x] Wordle-style shareable result grid
- [x] Modular file architecture (no logic appended to index.html)
- [ ] Real LLM judging outside the Claude Artifacts runtime
- [ ] Shared daily puzzle / leaderboard across players (needs a backend)
- [ ] Jeopardy-style wager mechanic between layers
