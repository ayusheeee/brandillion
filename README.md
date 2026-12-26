# Brandillion

A daily brand-naming puzzle. Each day gives you 8 categories (Table, Car, Headphones, etc.) — name a brand that makes each one, and the rarer your answer, the higher you climb through the atmosphere (Troposphere → Stratosphere → Mesosphere → Thermosphere → Exosphere).

## Run it locally

No build step — it's a single static page.

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

(Any static server works — `npx serve`, VS Code's Live Server, etc.)

## About the AI judging

On the [Claude Artifacts version](https://claude.ai/code/artifact/757de3f7-c6cc-489c-91a4-93f8c1202305) of this game, every guess is judged live by Claude: is it a real brand for that category, and how common/rare is it. That judging uses a capability (`window.claude.use("sample")`) that only exists inside the Artifacts runtime — it is **not available** when the page is served from a plain local server like this one.

So in this local build, guesses fall back to a small built-in list of well-known brands per category (see `FALLBACK_COMMON` in `index.html`). It's enough to play and test the game loop, but it won't correctly judge most brands outside that list.

To get real AI judging running on localhost, the next step is wiring `judge()` in `index.html` up to a backend route that calls the Anthropic API with your own API key (never put an API key directly in client-side JS). That's not built yet.

## Status

- [x] Daily deterministic category picker (seeded by date, no backend)
- [x] Score → atmosphere layer mapping, animated climb
- [x] Wordle-style shareable result grid
- [ ] Real LLM judging outside the Claude Artifacts runtime
- [ ] Shared daily puzzle / leaderboard across players (needs a backend)
- [ ] Jeopardy-style wager mechanic between layers
