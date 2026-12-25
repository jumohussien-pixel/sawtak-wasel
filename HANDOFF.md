# Handoff — Sawtak Wasel («صوتك واصل»)

## Goal
Free, zero-dependency, mobile-first bilingual PWA (`en-US` default + `ar-EG` toggle) for deaf, hard-of-hearing, and non-speaking communication anywhere. Current task (`v13`, Stage 4, Dec 25, 2026) personalized the app on-device (My Card with fullscreen + Speak Aloud, frequent-phrases-first ranking + Reset Order, Everyday category + personal phrases under every place + Manage reorder/hide/restore, and hardened offline caching with honest bilingual offline notes) without breaking Stage 2 or Stage 3 and with zero vibration/flash alerts and zero personal data sent to any server.

## Decisions
- **My Card (`sawtak_wasel_my_card_v1`):** Device-only profile (name, blood type, allergies, medical notes, close contact name & phone) in `Type & Speak` (`#my-card-bar`, `#card-editor-overlay`, `#card-fullscreen-overlay`). Fullscreen view supports EN/AR RTL, `<bdi>` summary isolation, one-tap Speak Card Aloud, and inline confirmed delete. Never sent to `/api/smart-replies` or Gemini.
- **Frequent Phrases First (`sawtak_wasel_phrase_usage_v1`):** Tracks tap counts on device across presets and personal phrases, sorts most-used first with `×N` badge, persists across reload, and resets via `#btn-reset-phrase-order`.
- **Personal Place Phrases + Everyday + Manage Mode:** Added `everyday` (`Everyday` / `يومي`) EN + AR masculine/feminine presets; enabled adding personal phrases under every place (`sawtak_wasel_place_phrases_v1`); added **Manage** mode (`↑`/`↓` reorder in `sawtak_wasel_phrase_order_v1`, `Hide` preset in `sawtak_wasel_hidden_presets_v1`, `Restore Hidden (N)`, confirmed delete for personal phrases).
- **Offline Readiness (`sw.js` `sawtak-wasel-v13`):** Caches `./` + `./index.html` + core assets; added live `#offline-banner` (`online`/`offline` listeners) and permanent `#offline-info-note` stating honestly what works offline (Quick Phrases, My Card, Settings, local Smart Replies) vs. needs internet (live speech-to-text, Gemini AI).
- **Hard Limits & Verification:** Verified 0 vibration/flash code, 0 personal data leaks in intercepted `/api/smart-replies` payload, true SW offline reload (`onLine: false`), `micBottom: 591px` on `360×740`, `0` console/page errors, and 20 mobile screenshots (`360×740` & `390×844`, EN & AR).

## Modified Files
- `index.html` — added `#offline-banner`, `#my-card-bar`, `#card-editor-overlay`, `#card-fullscreen-overlay`, `everyday` tab, Manage/Reset/Restore buttons, and `#offline-info-note`.
- `style.css` — added My Card bar/modal/fullscreen styles, frequent-usage badge, Manage mode stacked mobile rows, offline banner/note, and top toast clearance on fullscreen overlays.
- `app.js` — implemented My Card CRUD/fullscreen/TTS, usage frequency sorting + Reset Order, per-place personal phrases + `everyday` presets + Manage reorder/hide/restore, and online/offline banner sync.
- `sw.js` — bumped cache to `sawtak-wasel-v13`, added `./index.html` to `CORE_ASSETS`, and hardened navigation fallback.
- `README.md` — documented Stage 4 features, offline honesty, and privacy verification dated 25/12/2026.
- `HANDOFF.md` — updated to `v13`.

## Latest Commit / Version
- App version: `v13` (`sw.js` cache `sawtak-wasel-v13`), ready to commit/push to `origin/main` and deploy to Cloudflare Pages Production `https://sawtak-wasel.pages.dev` (`/api/health` `configured: true`).

## Risks
- Built-in `chrome_devtools` MCP lacks `DevToolsActivePort`; headless Chrome CDP verified all Stage 4 flows (including true Service Worker offline reload) on `360×740` and `390×844`.
- `AGENTS.md` has an external modification left untouched and unstaged.

## Next Step
Deploy `v13` to GitHub and Cloudflare Pages Production, verify live `https://sawtak-wasel.pages.dev` and `/api/health`, post Pachat update, and await the user's next direction.
