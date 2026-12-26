# Handoff — Sawtak Wasel («صوتك واصل»)

## Goal
Free, zero-dependency, mobile-first bilingual PWA (`en-US` default + `ar-EG` toggle) for deaf, hard-of-hearing, and non-speaking communication anywhere. Final Stage 5 (`v14`, Dec 25, 2026) completed full senior code review & polish, comprehensive automated UI + Worker security tests, 80-sentence local + 20-sentence live Gemini + 30-sentence correction benchmarks, dedicated judge evidence page (`evidence.html`), upgraded `README.md` with AI disclosure, and new 2:07 1080p real-screen demo video (`sawtak-wasel-demo-v13.mp4`).

## Decisions
- **Senior Code Review & Polish Fixes:** Fixed `.speak-display` 931px top-line flexbox clipping bug (`align-items: flex-start` + `margin: auto 0`); increased `.captions-panel` height & tightened mobile header/mic dock so full 2-line 40px captions never clip while `#btn-mic` (`669px`) and `#mic-privacy-note` (`725px`) stay above the `740px` fold on `360×740`; replaced generic Sample Demo sentences with clinic/shop price turns; added Tab Focus Trap on `#card-editor-overlay`; cleared stale `"Speaking..."` toast on `stopSpeakingVoice()`; fixed `"emergency contact"`/`"رقم طوارئ"` & `"bag?"`/`"كيس؟"` local intent false positives; added `:focus-visible` on Manage buttons & case-insensitive `My Phrases` dedup; removed dead code.
- **Worker Security & Reliability (`_worker.js`):** Added `403 forbidden_origin` check before spending Gemini quota, `415 unsupported_media_type` JSON check, `405` method guard on `/api/health`, `32 KB` bounded upstream response reads, `500/502/503` failover to `gemini-3.1-flash-lite`, and explicit prompt rule forbidding invented personal details.
- **Verified Benchmarks (25/12/2026):** `12/12` UI/offline E2E + `8/8` Worker security (`20/20`); `80/80 (100%)` local Smart Quick Replies (`0.024 ms` avg, `2/2` multi-turn); `17/20 (85%)` live Gemini (`1,933 ms` mean, `1,742 ms` median, `0` timeouts) + `3/20` transient upstream errors saved by local fallback; `20/20` Stage 3 corrections fixed (`10/10` controls untouched, `0` wrong changes); `0` vibration/flash alerts; `0` personal data leaks.
- **Evidence & Demo Video:** Added `evidence.html` (EN + Arabic RTL summary + inline SVG architecture diagram + honest limitations), upgraded `README.md` & `demo.html`, and produced `sawtak-wasel-demo-v13.mp4` (`126.74s` / `2:07`, `4,960,861 bytes` / `4.73 MB`, `1920×1080` H.264/AAC) + `sawtak-wasel-demo-v13-en.srt`.

## Modified Files
- `index.html` — wrapped `.mic-row`/`.mic-meta` for compact mobile Smart Replies dock; aligned `#custom-phrase-input` placeholder.
- `style.css` — fixed `.speak-display` top clipping, expanded `.captions-panel` under Smart Replies with `1.2` line-height, compact mobile pills/tabs, horizontal `.mic-row` dock, `:focus-visible` on Manage buttons, and larger touch targets.
- `app.js` — fixed `"emergency contact"`/`"رقم طوارئ"` and `"bag?"`/`"كيس؟"` intent scoring, upgraded Sample Demo sentences, added `#card-editor-overlay` Focus Trap, cleared speaking toast on stop, case-insensitive `My Phrases` dedup, monotonic place-phrase IDs, Undo proxy refresh, dead code cleanup, and merged PR #1 (`fix/mic-error-messages`) bilingual microphone/speech-recognition error handling (`serviceBlocked`, `captureFailed`, `langUnsupported`, `interrupted`, `showSpeechAlertByKey`, `getFriendlySpeechErrorKey`, no raw `{err}` codes, silent auto-restart fix, language-switch persistence, `Stopped` status preservation).
- `_worker.js` — added `403` origin guard, `415` JSON check, `/api/health` method guard, `32KB` bounded upstream reads, `5xx` model failover, anti-fake-PII prompt guard.
- `sw.js` — bumped cache to `sawtak-wasel-v15` (precaches `./evidence.html`).
- `evidence.html` — new judge/reviewer engineering evidence & benchmarks page (EN + Arabic RTL summary).
- `demo.html`, `docs/video-thumbnail.png`, `sawtak-wasel-demo-v13.mp4`, `sawtak-wasel-demo-v13-en.srt` — new 2:07 1080p live-screen walkthrough video & streaming player.
- `README.md`, `HANDOFF.md` — full competition-ready documentation dated `25/12/2026`.

## Latest Commit / Version
- Production (`main`): `v15` (`sw.js` cache `sawtak-wasel-v15`), PR #1 merged at `9ec07d6`, `sw.js` bump at `bedae2c`, deployed to Cloudflare Pages Production (`bed980d3-0ae5-4596-a0c1-1449477c7a82` → `https://sawtak-wasel.pages.dev`, `/api/health` `configured: true`, mic error messages verified live).
- Latest `main` tests: `16/16` mic-error simulations, `11/12` Stage 5 script checks (`12/12` behavioral — sole mismatch was literal assertion on old `sawtak-wasel-v14` string while active cache is `sawtak-wasel-v15`), `80/80` local Smart Quick Replies, `20/20` Stage 3 corrections (`0` wrong changes), secret/policy scan **CLEAN**.

## Risks
- Physical phone microphone acoustic testing and external real-user studies have not been run yet (explicitly documented as honest limitations in `evidence.html` and `README.md`).
- `AGENTS.md` has an external modification left untouched and unstaged.

## Next Step
`v15` is merged, pushed, and verified live on `https://sawtak-wasel.pages.dev`. Ready for optional owner-side YouTube upload of `sawtak-wasel-demo-v13.mp4`, physical phone microphone testing, and competition submission.
