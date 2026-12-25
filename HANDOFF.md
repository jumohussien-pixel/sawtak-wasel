# Handoff — Sawtak Wasel («صوتك واصل»)

## Goal
Free, zero-dependency, mobile-first bilingual PWA (`en-US` default + `ar-EG` toggle) for deaf, hard-of-hearing, and non-speaking communication anywhere. Current task (`v10`, Dec 25, 2026) fixed the static Smart Quick Replies bug, built a 12-intent 6-turn local context engine, and added a server-side Cloudflare Worker Gemini proxy with instant fallback.

## Decisions
- **Bug Fix (Fixed/Stuck Suggestions):** Added debounced live interim Smart Quick Replies updates (`550ms`) so replies refresh during continuous speech, and replaced the coarse 5-bucket matcher with a 12-intent weighted scorer + sub-intents (`pain_location`/`pain_duration`/`pain_severity`/`pain_medication`, `price_with_number`/`price_payment`/`price_ask`, etc.) + number/unit extraction + 6-turn conversation memory.
- **Server-Side Gemini Proxy (`_worker.js` + `_routes.json`):** Same-origin Cloudflare Pages Worker serving `/api/smart-replies` and `/api/health` (static assets bypass Worker via `_routes.json`). Reads ONLY `env.GEMINI_API_KEY` (never in code/browser/logs), returns clean `{ ok: false, configured: false, fallback: true, reason: "not_configured" }` when unset, enforces per-IP rate limits (15/min, 120/hr), 4KB max body, `3.2s` upstream timeout, and strict 4-reply JSON validation using `gemini-2.5-flash-lite` (auto-fallback `gemini-2.5-flash`).
- **Privacy & Safety:** Sends only heard text + up to 6 recent turns (never saved phrases/personal info). Updated bilingual privacy note under mic button. Emergency intents highlight urgent help reply #1; medical replies never diagnose.
- **Benchmark:** Local 6-turn engine scored **80/80 (100% — 40/40 EN, 40/40 AR)** across 12 intents, dialect, numbers, and compound queries. Live Gemini accuracy is **untested** until the user adds `GEMINI_API_KEY` in Cloudflare Pages settings.

## Modified Files
- `_worker.js` — new Cloudflare Pages Worker Gemini proxy (`/api/smart-replies`, `/api/health`).
- `_routes.json` — routes only `/api/*` to `_worker.js`.
- `app.js` — 12-intent 6-turn local engine, live interim trigger, non-blocking proxy fetch with `3.5s` timeout & instant local fallback, bilingual privacy note, Clear/Undo memory sync.
- `index.html` — added `#smart-replies-status` badge and updated `#mic-privacy-note`.
- `style.css` — added `.smart-replies-head`, `.smart-replies-status`, `.smart-reply-btn.is-emergency`, compact `.helper-note`.
- `sw.js` — bumped cache to `sawtak-wasel-v10` and bypassed `/api/*`.
- `README.md` — updated dated 25/12/2026 with architecture, accuracy, privacy, and limitations.
- `HANDOFF.md` — updated to `v10`.

## Latest Commit / Version
- App version: `v10` (`sw.js` cache `sawtak-wasel-v10`), pushed to `origin/main` and deployed to Cloudflare Pages `https://sawtak-wasel.pages.dev`.

## Risks
- `GEMINI_API_KEY` is not yet configured in Cloudflare Pages (`configured: false`); once added in **Settings > Variables and Secrets**, trigger **Retry deployment** on the latest deployment (or redeploy) so Cloudflare Pages binds the new secret to `_worker.js`.
- Built-in `chrome_devtools` MCP lacks `DevToolsActivePort`; headless Chrome CDP verified all scenarios on `360x740` and `390x844`.

## Next Step
User adds `GEMINI_API_KEY` secret in Cloudflare Pages dashboard, retries latest deployment, and verifies `/api/health` returns `configured: true` + live Gemini replies in English and Egyptian Arabic.
