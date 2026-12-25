# Handoff — Sawtak Wasel («صوتك واصل»)

## Goal
Free, zero-dependency, mobile-first bilingual PWA (`en-US` default + `ar-EG` toggle) for deaf, hard-of-hearing, and non-speaking communication anywhere. Current task (`v11`, Dec 25, 2026) diagnosed and fixed live Gemini `upstream_error` (`404 NOT_FOUND` on `gemini-2.5-*`), switched `_worker.js` to `gemini-3.5-flash-lite` → `gemini-3.1-flash-lite`, added safe error-status diagnostics, sharpened the prompt (intent enum + no-echo rule), and tuned timeouts so all 4 live E2E sentences succeed from Gemini with instant local fallback intact.

## Decisions
- **Bug Fix (Fixed/Stuck Suggestions):** Added debounced live interim Smart Quick Replies updates (`550ms`) so replies refresh during continuous speech, and replaced the coarse 5-bucket matcher with a 12-intent weighted scorer + sub-intents (`pain_location`/`pain_duration`/`pain_severity`/`pain_medication`, `price_with_number`/`price_payment`/`price_ask`, etc.) + number/unit extraction + 6-turn conversation memory.
- **Server-Side Gemini Proxy (`_worker.js` + `_routes.json`):** Same-origin Cloudflare Pages Worker serving `/api/smart-replies` and `/api/health` (`configured: true` in Production). Reads ONLY `env.GEMINI_API_KEY` (never in code/browser/logs), returns clean `not_configured` fallback when unset, logs/returns only sanitized HTTP status + uppercase Google `error.status` / `details[].reason` codes + model name on failure, enforces per-IP rate limits (15/min, 120/hr), 4KB max body, `6.5s` upstream timeout (`7s` client timeout in `app.js`), `maxOutputTokens: 512`, no-echo prompt rule + explicit intent enum, and strict 4-reply JSON validation using `gemini-3.5-flash-lite` (auto-fallback `gemini-3.1-flash-lite`).
- **Live Diagnosis & Fix (Dec 25, 2026):** Diagnostic deploy (`29cb1728`) revealed Google returned `404 NOT_FOUND` on `gemini-2.5-flash-lite` / `gemini-2.5-flash` for this key; `v1beta/models` confirmed `gemini-3.5-flash-lite` and `gemini-3.1-flash-lite` are active. After switching models, removing unsupported `temperature`, clarifying prompt intent enum / no-echo rule, and raising timeout `3.2s` → `6.5s` (`3.5s` → `7s` client), all 4 live E2E sentences returned `source: "gemini"` in `638–3292 ms` with `0` UI errors.
- **Privacy & Safety:** Sends only heard text + up to 6 recent turns (never saved phrases/personal info). Bilingual privacy note under mic button. Emergency intents highlight urgent help reply #1; medical replies never diagnose.
- **Benchmark:** Local 6-turn engine scored **80/80 (100% — 40/40 EN, 40/40 AR)**. Live Gemini verified on 4/4 E2E smoke-test sentences (`gemini-3.5-flash-lite`, `638–3292 ms`). Full 80-sentence Gemini benchmark pending.

## Modified Files
- `_worker.js` — switched to `gemini-3.5-flash-lite` → `gemini-3.1-flash-lite`, removed unsupported `temperature`, bumped `maxOutputTokens` to `512` and `UPSTREAM_TIMEOUT_MS` to `6500`, added sanitized upstream error status/code/model diagnostics, and added explicit intent enum + no-echo reply rule.
- `_routes.json` — routes only `/api/*` to `_worker.js`.
- `app.js` — raised `SMART_REPLIES_TIMEOUT_MS` from `3500` to `7000` (local replies still appear at `0ms`).
- `index.html` — `#smart-replies-status` badge and `#mic-privacy-note` (unchanged in v11).
- `style.css` — Smart Quick Replies styles (unchanged in v11).
- `sw.js` — bumped cache to `sawtak-wasel-v11`.
- `README.md` — updated dated 25/12/2026 with `gemini-3.5-flash-lite`, `6.5s`/`7s` timeouts, safe diagnostics, and live 4/4 smoke-test result.
- `HANDOFF.md` — updated to `v11`.

## Latest Commit / Version
- App version: `v11` (`sw.js` cache `sawtak-wasel-v11`), Cloudflare Pages Production deployment `82c848e6-bc13-4312-9c38-47084f17649e` (`https://sawtak-wasel.pages.dev`, `/api/health` returns `configured: true`).

## Risks
- Gemini free-tier latency can spike above `3s` (observed `3292 ms` on one Arabic request), so `6.5s` server / `7s` client timeouts are kept with instant `0ms` local fallback on any timeout, quota `429`, or error.
- Built-in `chrome_devtools` MCP lacks `DevToolsActivePort`; headless Chrome CDP verified live Production on `390x844`.
- Note: `AGENTS.md` had an external modification left untouched and unstaged.

## Next Step
Optionally run the full 80-sentence accuracy benchmark against the live Gemini proxy (respecting 15 req/min rate limit) or move to the next product feature.
