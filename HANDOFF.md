# Handoff — Sawtak Wasel («صوتك واصل»)

## Goal
Free, zero-dependency, mobile-first bilingual PWA (`en-US` default + `ar-EG` toggle) for deaf, hard-of-hearing, and non-speaking communication anywhere. Current task added **Smart Quick Replies («الردود الذكية السريعة»)** and released `v9`.

## Decisions
- **Smart Quick Replies (`v9`, Dec 24, 2026):** Added a 100% local keyword-matching intent engine (`pain`, `price`, `identity`, `yesno`, `general`) in `app.js` with Arabic normalization and false-positive guards (zero external APIs/keys). Displays 4 large bilingual reply buttons under `#captions-panel` whenever speech is transcribed, stays hidden when empty, re-renders on language/gender/undo changes, and tapping any reply switches to `Type & Speak` and speaks it aloud immediately.
- **Layout & race-condition polish:** Added `.has-smart-replies` compact mobile rules in `style.css` so both Smart Quick Replies and the mic button stay visible above the fold on `360x740` and `390x844`; fixed async `requestWakeLock()` race when stopping quickly; scrolled captions to bottom when returning to `Listen & Write`.
- **Docs & Cache:** Documented Smart Quick Replies (added 24/12/2026) in `README.md` and bumped `sw.js` cache to `sawtak-wasel-v9`.

## Modified Files
- `index.html` — added `#smart-replies` region (`#smart-replies-title`, `#smart-replies-grid`) under `#captions-panel`.
- `style.css` — added `.smart-replies`, `.smart-reply-btn`, responsive 2-col mobile / 4-col desktop grid, and `.has-smart-replies` mobile fit rules.
- `app.js` — added EN/AR `smartReplies` dictionaries, `normalizeForMatch`, `detectSmartReplyIntent`, `updateSmartReplies`, tap-to-speak wiring, wake-lock release guard, and tab-return scroll.
- `sw.js` — bumped cache to `sawtak-wasel-v9`.
- `README.md` — added Smart Quick Replies feature note dated 24/12/2026 (EN & AR).
- `HANDOFF.md` — updated to `v9`.

## Latest Commit / Version
- App version: `v9` (`sw.js` cache `sawtak-wasel-v9`), committed and pushed to `origin/main`.
- Live deploy: Cloudflare Pages `https://sawtak-wasel.pages.dev`.

## Risks
- Built-in `chrome_devtools` MCP lacks `DevToolsActivePort`; headless Chrome CDP verified all scenarios and `360x740` / `390x844` screenshots.
- Keep `AGENTS.md` and `HANDOFF.md` concise; follow `AGENTS.md` (no Gemini Hydrogen; post completion updates to Pachat).

## Next Step
Test Smart Quick Replies live on a mobile phone at `https://sawtak-wasel.pages.dev` (refresh once for `sawtak-wasel-v9`).
