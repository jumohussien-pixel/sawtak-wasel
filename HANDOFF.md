# Handoff — Sawtak Wasel («صوتك واصل»)

## Goal
Free, zero-dependency, mobile-first bilingual PWA (`en-US` default + `ar-EG` toggle) for deaf, hard-of-hearing, and non-speaking communication anywhere. Current task (`v12`, Stage 3, Dec 25, 2026) upgraded hearing (conservative misrecognition correction + Undo, final-only punctuation, low-confidence/garbled noise warnings) and speaking (Egyptian-first voice ranking, localized voice labels, persistent Slow/Normal/Fast speed control, token-guarded non-overlapping TTS) without touching Stage 2's Gemini proxy or local fallback.

## Decisions
- **Misrecognition Correction + Undo (`app.js`, `index.html`, `style.css`):** 21 EN + 22 Egyptian AR context-anchored rules with numeric-signature guard (never alters numbers/prices) and name guard. Runs on final captions only (never interim/demo), shows compact `#correction-bar` with one-tap Undo restoring original punctuated text & refreshing Smart Quick Replies.
- **Final-Only Punctuation (`applySentencePunctuation`):** Appends `?` (EN), `؟` (AR), or `.` on final captions only; interim text stays untouched while speaking.
- **Noise Handling (`assessTranscriptQuality`):** Rejects garbled noise bursts (`repeated_chars`, `repeated_fragments`, `symbol_noise`, `broken_fragments`) with non-blocking `#noise-warning`; softens `0 < confidence < 0.55` lines (`.is-low-confidence` + `unclear`/`غير واضح` tag) and auto-clears warning on next clear sentence.
- **Voices, Speed & Non-Overlapping TTS:** Upgraded `scoreVoice` (`ar-EG` +80, Salma/Shakir +50, natural/neural +120, eSpeak -60), added localized `formatVoiceLabel`, persistent `SPEECH_SPEED_STORAGE_KEY` (`slow`/`normal`/`fast`), and `activeSpeakToken` guarding all TTS timers/events so rapid taps never overlap.
- **Stage 2 Preserved:** `_worker.js` (`gemini-3.5-flash-lite` → `gemini-3.1-flash-lite`, `6.5s` server / `7s` client timeout, `/api/health` `configured: true`) untouched; no new data sent to any server.
- **Benchmarks:** Local 6-turn Smart Quick Replies **80/80 (100%)**; Stage 3 misrecognition proof **20/20 fixed, 10/10 controls kept, 0 wrong changes**; 12 mobile screenshots (`360×740` & `390×844`) clean with `#btn-mic` always above the fold (`micBottom <= 688px`).

## Modified Files
- `index.html` — added `#noise-warning`, `#correction-bar`, and `.speed-row` (`Slow` / `Normal` / `Fast`).
- `style.css` — added `.speech-notice`, `.caption-final.is-low-confidence`, `.caption-unclear-tag`, `.speed-row`/`.speed-toggle`/`.speed-btn`, and compact mobile layout when notice + Smart Quick Replies appear together.
- `app.js` — added `correctMisrecognitions`, `applySentencePunctuation`, `assessTranscriptQuality`, `#correction-bar` Undo + `#noise-warning` wiring, upgraded `scoreVoice`/`formatVoiceLabel`, persistent `speechSpeed`, and `activeSpeakToken` TTS guard.
- `sw.js` — bumped cache to `sawtak-wasel-v12`.
- `README.md` — documented Stage 3 features and 30-case proof dated 25/12/2026.
- `HANDOFF.md` — updated to `v12`.

## Latest Commit / Version
- App version: `v12` (`sw.js` cache `sawtak-wasel-v12`), pushed to `origin/main` and deployed to Cloudflare Pages Production `https://sawtak-wasel.pages.dev` (`/api/health` `configured: true`).

## Risks
- Web Speech API `confidence` is `0` on some Android/Chrome builds when confidence isn't reported; `assessTranscriptQuality` intentionally treats only `0 < confidence < 0.55` as low confidence so valid `confidence === 0` transcripts aren't falsely flagged.
- Built-in `chrome_devtools` MCP lacks `DevToolsActivePort`; headless Chrome CDP verified all scenarios on `360x740` and `390x844`.
- `AGENTS.md` has an external modification left untouched and unstaged.

## Next Step
Ready for Stage 4 or user's next requested feature/polish (or optional full 80-sentence paced live Gemini benchmark).
