# Sawtak Wasel («صوتك واصل» — "Your Voice Reaches")

**Effortless bilingual two-way communication anywhere — right in your mobile browser.**  
Sawtak Wasel is a free, zero-dependency, mobile-first **Progressive Web App (PWA)** designed to help deaf, hard-of-hearing, and non-speaking people communicate clearly in everyday situations — at a hospital, shop, school, or during an emergency. **English (`LTR`) is the default language**, with a one-tap instant switch to **Arabic (`RTL` — Egyptian Arabic `ar-EG`)**.

🌐 **Live HTTPS App (24/7):** [https://sawtak-wasel.pages.dev](https://sawtak-wasel.pages.dev)  
▶️ **Watch 1080p English Demo (Browser Stream):** [https://sawtak-wasel.pages.dev/demo.html](https://sawtak-wasel.pages.dev/demo.html)

---

## 🎬 English Demo Video (1080p · English Voice-Over & Captions)

Click the thumbnail below to stream the full 1080p walkthrough directly in your browser (no download required):

[![Watch Sawtak Wasel 1080p English Demo Video](./docs/video-thumbnail.png)](https://sawtak-wasel.pages.dev/demo.html)

- **Watch Online (Streaming Player):** [https://sawtak-wasel.pages.dev/demo.html](https://sawtak-wasel.pages.dev/demo.html)
- **Direct MP4 Stream / Download (`3.3 MB`):** [sawtak-wasel-demo.mp4 (CDN)](https://cdn.jsdelivr.net/gh/jumohussien-pixel/sawtak-wasel@main/sawtak-wasel-demo.mp4)
- **English Subtitles (`.srt`):** [`sawtak-wasel-demo-en.srt`](./sawtak-wasel-demo-en.srt)

---

## 📱 Screenshots (Mobile-First · English & Arabic)

| Listen & Write (EN) | Type & Speak (EN) | Type & Speak (AR · RTL) | Fullscreen Card |
| :---: | :---: | :---: | :---: |
| <img src="./docs/en-listen-mobile.png" alt="Listen and Write screen in English" width="190"> | <img src="./docs/en-speak-mobile.png" alt="Type and Speak screen in English" width="190"> | <img src="./docs/ar-speak-mobile.png" alt="Type and Speak screen in Arabic RTL" width="190"> | <img src="./docs/fullscreen-card-mobile.png" alt="Fullscreen Communication Card" width="190"> |

---

## 📲 Scan to Open on Your Phone

<p align="center">
  <img src="./docs/qr-code.png" alt="QR Code to open Sawtak Wasel live at https://sawtak-wasel.pages.dev" width="210">
</p>

<p align="center">
  Point any phone camera at the QR code to launch <strong>https://sawtak-wasel.pages.dev</strong> immediately — no download or login required.
</p>

---

## Key Features

### 1. Bilingual Interface (`English` Default + Instant `العربية` Toggle)
- Opens in **English (`en-US`, `LTR`)** by default for international accessibility.
- One-tap header button switches the entire UI, live captions, quick phrases, demo sentences, and ARIA labels to **Arabic (`ar-EG`, `RTL`)** and remembers your preference locally.
- Automatic `dir="auto"` text handling keeps punctuation correct when mixing English and Arabic phrases.

### 2. Listen & Write (`اسمع واكتب` — Live Speech-to-Text Captions)
- **Real-time live transcription** (`en-US` / `ar-EG`) via Web Speech API with automatic fallback (`en` / `ar`).
- **Huge, high-contrast live captions** with persistent font-size controls from `24px` to `72px` (`A-` / `A+`).
- **Clear distinction** between lighter live interim words and bold locked final lines with auto-scroll.
- **Screen Wake Lock** keeps the phone screen awake during conversations, paired with a lightweight animated listening wave.
- **Smart Microphone Diagnostics** detects HTTPS context, browser support, and permissions with clear instructions and a one-tap link copy button for Google Chrome.
- **Built-in Demo Mode** streams sample sentences word-by-word so anyone can test live captions without a microphone.
- **Smart Quick Replies (Added December 24, 2026; Upgraded December 25, 2026):** Context-aware suggestions in English and Egyptian Arabic (`ar-EG`) powered by a **Cloudflare Worker Gemini proxy** (`/api/smart-replies`) with an instant **12-intent, 6-turn local fallback engine** — tapping any reply switches to **Type & Speak** and speaks it aloud immediately.
- **One-tap Copy Chat & Clear with Confirmation + Undo**, plus an inline microphone & AI privacy note.

### 3. Type & Speak (`اكتب وانطق` — Text-to-Speech & Fullscreen Card)
- **Smart Voice Ranking & Selector:** Automatically ranks natural/neural/Google voices above older robotic engines, lets users choose any installed voice, and remembers the preferred voice per language.
- **Auto Script Detection:** Detects whether the typed or saved text is Arabic or English and selects a matching voice automatically — even if the UI is switched to the other language.
- **One-Tap Categorized Quick Phrases** for everyday places: **Hospital**, **Shop**, **School**, **Emergency**, and **Everyday** (with Arabic masculine/feminine phrasing toggle, automatic most-used-first ranking + **Reset Order**, personal phrases under every place, **Manage** mode to reorder/hide/restore presets, and an emergency communication notice).
- **My Card (`بطاقتي`):** Device-only personal profile (name, blood type, allergies, medical notes, close contact name & phone) with a one-tap **Fullscreen Card** in the active language and **Speak Card Aloud**, plus confirmed delete — stored exclusively in `localStorage` and never sent to any server.
- **My Phrases (`جُملي`):** Save frequent personal phrases privately on your device via `localStorage` — safe wrapping for long text and works offline.
- **Fullscreen Communication Card:** Displays the active phrase or **My Card** in massive high-contrast text readable across a noisy room, with Speak Aloud and keyboard Focus Trap.

### 4. Installable Offline-First PWA & Accessibility
- **Installable on Mobile:** Includes `manifest.json`, vector `icon.svg`, and crisp `192×192` + `512×512` PNG icons (`icon-192.png`, `icon-512.png`).
- **Offline Support (`sw.js` — `sawtak-wasel-v13`):** Service Worker caches all core assets (`./`, `./index.html`, `./style.css`, `./app.js`, manifest, icons) so **Type & Speak**, **Quick Phrases**, **My Card**, **My Phrases**, **Settings**, and **local Smart Quick Replies** work fully offline after first load, paired with a live offline banner and honest bilingual note explaining what still needs internet (live speech-to-text & Gemini AI replies).
- **Accessible & Private:** WCAG 2.1 AA high-contrast palette (`#0d2b33`, `#0e7c86`, `#f2a541`), localized ARIA labels, zero tracking, zero login, and zero vibration/flash alerts.

---

## Smart Quick Replies Architecture & Evaluation (Updated 25/12/2026)

### What Changed (25/12/2026)
- Fixed the static-suggestions issue where medical/price follow-ups (such as `"الوجع من إمتى؟"` vs `"فين الوجع؟"` or prices with numbers) returned the same 4 fixed strings, and where live interim speech did not refresh suggestions until Chrome finalized the line.
- Upgraded the local fallback engine to a **6-turn conversation memory** + **12-intent weighted scorer** (`emergency`, `pain` with location/duration/severity/medication sub-intents, `price` with number/currency/payment awareness, `yesno`, `name`, `address`, `phone`, `time`, `quantity`, `greeting`, `thanks`, `general`/`unclear`). Emergency phrases always place an urgent help reply first; medical replies never diagnose.
- Added a **Cloudflare Worker proxy** (`_worker.js` + `_routes.json`) at `/api/smart-replies` calling Google Gemini (`gemini-3.5-flash-lite`, falling back to `gemini-3.1-flash-lite` if needed) with strict JSON schema validation, safe uppercase error-status diagnostics (never exposes the key or raw error body), per-IP rate limiting (15 req/min, 120 req/hour), bounded input checks, and a `6.5s` upstream timeout (`7s` client timeout).

### Architecture & Security
```text
Browser PWA (app.js)
  ├─ 0ms instant local 6-turn context engine (always available offline & on fallback)
  └─ POST /api/smart-replies (heard sentence + up to 6 recent turns ONLY)
        ↓
Cloudflare Pages Worker (_worker.js + _routes.json)
  ├─ Reads server-side secret env.GEMINI_API_KEY (never in code, GitHub, logs, or browser)
  ├─ Per-IP rate limit + payload validation + strict 4-reply JSON validation
  ├─ Clean { fallback: true, reason: "not_configured" } when secret is not yet set
  └─ x-goog-api-key header → Google Gemini REST API (gemini-3.5-flash-lite → gemini-3.1-flash-lite)
```

### Privacy Note
- Microphone audio is processed by your browser and never saved by Sawtak Wasel.
- When the server-side Gemini proxy is configured, **only the heard sentence and up to 6 recent conversation turns** are sent to Google Gemini to generate suggestions. Your saved phrases (`My Phrases`), personal profile data, names, and phone numbers are **never** sent.

### Accuracy Numbers & Honest Limitations
- **Local 6-turn context engine benchmark (80 sentences — 40 Egyptian Arabic, 40 English across all 12 intents, dialect phrases, compound intents, and extracted numbers):** **80 / 80 (100%)** (`40/40` EN, `40/40` AR), plus verified two-turn pain duration and two-turn price follow-ups.
- **Gemini AI live smoke test (25/12/2026):** **4/4 live production requests succeeded** on `gemini-3.5-flash-lite` (`638–3292 ms` proxy time, `0` UI errors) across EN pain, EN price (`$45`), Egyptian AR price (`بكام دي؟`), and Egyptian AR pain duration (`الوجع ده من إمتى؟`); full 80-sentence Gemini benchmark not yet run. *(Note: `gemini-2.5-flash` / `gemini-2.5-flash-lite` returned `404 NOT_FOUND` for this key, so the proxy was upgraded to `gemini-3.5-flash-lite` → `gemini-3.1-flash-lite`.)*
- **Honest limitations:**
  - Without `GEMINI_API_KEY` configured (or when offline / over Gemini free-tier RPM/RPD quota), open-ended topics outside the 12 everyday intents fall back to general/clarifying local replies rather than free-form LLM answers.
  - Per-IP Worker rate limits run per Cloudflare edge isolate (zero external paid database), providing modest abuse protection rather than strict global synchronization.
  - Live browser speech recognition accuracy depends on Chrome's built-in `SpeechRecognition` engine and microphone quality.

### Stage 3 — Hearing & Speaking Quality Upgrade (25/12/2026)
- **Conservative misrecognition correction + one-tap Undo:** Local, zero-server correction layer for frequent English and Egyptian Arabic speech-recognition mistakes in medical, price, and everyday phrases (`"Where does it heard"` → `"Where does it hurt"`, `"بكلام دي"` → `"بكام دي"`, `"الوجع ده من أنتي"` → `"الوجع ده من إمتى"`, etc.) with strict numeric-signature and name guards so numbers, prices, and personal names are never altered. Shows a compact inline note with one-tap **Undo** (`تراجع`).
- **Final-only sentence punctuation:** Adds `?` / `؟` for English/Arabic questions and `.` for statements on final captions only — interim captions remain completely untouched while the speaker is talking.
- **Noise & low-confidence handling:** Detects low recognition confidence (`0 < confidence < 0.55`) and garbled audio bursts; blocks pure noise from appearing as factual captions, softens low-confidence lines with an `unclear` / `غير واضح` tag, and displays a friendly, non-blocking warning asking the speaker to repeat closer to the microphone (auto-clears on the next clear sentence).
- **Upgraded voices, persistent speed control & zero-overlap TTS:** Prioritizes natural/neural Egyptian Arabic (`ar-EG`, e.g., Salma/Shakir) and English voices, formats voice labels cleanly in the current UI language, remembers chosen voice per language, adds a persistent **Slow / Normal / Fast** (`بطيء / عادي / سريع`) speed selector, and guards utterance callbacks with a monotonic token so rapid taps or `Stop Voice` never overlap or corrupt state.
- **Stage 3 Proof (30-sentence benchmark):** **20 / 20 (100%)** misrecognized sentences (10 EN + 10 Egyptian AR) fixed accurately; **10 / 10 (100%)** must-not-change controls (numbers, prices, names, valid everyday phrases) untouched (**0 wrong changes**).

### Stage 4 — Personalization & Offline Readiness (25/12/2026)
- **My Card (`بطاقتي`):** On-device personal communication card (name, blood type, allergies, important medical notes, close contact name & phone) with simple editing, inline confirmed deletion, one-tap **Show My Card** fullscreen view in English (LTR) or Arabic (RTL), and **Speak Card Aloud** via the user's chosen voice & speed. Persists exclusively in `localStorage` (`sawtak_wasel_my_card_v1`) and is **never** sent to Gemini or any server.
- **Frequent Phrases First:** Tracks per-phrase tap counts on device (`sawtak_wasel_phrase_usage_v1`), automatically floats the most-used phrases to the top with a subtle `×N` badge, and provides a clear one-tap **Reset Order** (`إعادة الترتيب`) button.
- **Personal Place Phrases + Everyday Category + Manage Mode:** Added the **Everyday** (`يومي`) category alongside Hospital, Shop, School, Emergency, and My Phrases; owners can add their own personal phrases under **every place**, reorder phrases (`↑`/`↓`), hide unused presets, and restore hidden presets anytime (`Restore Hidden (N)` / `إظهار المخفي (N)`). All personal phrases, ordering, and hidden presets persist on device.
- **Verified Offline Support & Honest Note (`sw.js` `sawtak-wasel-v13`):** Tested in headless Chrome with Service Worker active and network disabled — full offline reload succeeds, **My Card**, **Quick Phrases**, personal phrases, and settings work completely offline, and **Smart Quick Replies** falls back instantly to the local engine with zero error screen. Includes a live offline banner (`#offline-banner`) and a permanent bilingual note clearly stating what works offline vs. what still needs internet (live speech recognition and Gemini AI suggestions).
- **Hard Privacy & Comfort Limits Verified:** **0 vibration alerts**, **0 flash alerts**, and **0 personal data leaks** confirmed by intercepting live `/api/smart-replies` payloads while My Card and personal phrases were populated.

---

## Tech Stack

- **Pure HTML5 + CSS3 + Vanilla JavaScript** — zero external libraries, zero build step, instant load.
- **Web Speech API** (`SpeechRecognition` & `SpeechSynthesis`).
- **Screen Wake Lock API**, **Service Worker API**, **Web App Manifest**, and **LocalStorage**.
- **Cloudflare Pages + Pages Worker (`_worker.js`)** for global 24/7 HTTPS hosting and server-side Gemini proxying.

---

## Project Structure

```text
sawtak-wasel/
├── index.html                  # Main bilingual app (English default + Arabic RTL toggle)
├── demo.html                   # 1080p browser video streaming page
├── style.css                   # Mobile-first high-contrast responsive styles
├── app.js                      # i18n, Speech-to-Text, smart TTS, 6-turn Smart Replies, Wake Lock
├── _worker.js                  # Cloudflare Worker proxy (/api/smart-replies, /api/health)
├── _routes.json                # Routes only /api/* to Worker; static assets bypass Worker
├── manifest.json               # PWA Web App Manifest (SVG + 192px & 512px PNG icons)
├── sw.js                       # Offline-first Service Worker
├── icon.svg                    # Vector app icon
├── icon-192.png                # PWA PNG icon (192x192)
├── icon-512.png                # PWA PNG icon (512x512, maskable)
├── docs/                       # README screenshots, QR code & video thumbnail
├── sawtak-wasel-demo.mp4       # 1080p English demo video (voice-over + captions)
├── sawtak-wasel-demo-en.srt    # Synced English subtitles
└── README.md                   # Documentation
```

---

## Run Locally

Because microphone access (`Web Speech API`) requires a secure context (`HTTPS` or `localhost`), serve the folder locally and open it in **Google Chrome**:

```bash
# Using Python
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open `http://localhost:8080`.

---

## نبذة بالعربية — صوتك واصل

**«صوتك واصل»** تطبيق ويب تقدمي (PWA) مجاني وسريع ثنائي اللغة (**الإنجليزي** هو الواجهة الرئيسية مع زر تبديل فوري لـ **العربية** باللهجة المصرية)، بيساعد الصم وضعاف السمع وغير الناطقين على التواصل اليومي في أي مكان (مستشفى، محل، مدرسة، طوارئ) بدون تسجيل دخول أو خوادم خارجية.

- **التطبيق المباشر:** [https://sawtak-wasel.pages.dev](https://sawtak-wasel.pages.dev)
- **مشاهدة فيديو العرض (1080p إنجليزي):** [https://sawtak-wasel.pages.dev/demo.html](https://sawtak-wasel.pages.dev/demo.html)
- **شاشة «اسمع واكتب»:** تحويل مباشر للصوت لنص كبير (`24px`–`72px`) محفوظ في الجهاز مع منع قفل الشاشة ونسخ المحادثة والمثال الجاهز، بالإضافة إلى **ميزة الردود الذكية السريعة** (أُضيفت يوم 24/12/2026 وطُوّرت يوم 25/12/2026) بذاكرة آخر 6 أدوار ودعم Google Gemini عبر Cloudflare Worker Proxy آمن مع بديل محلي فوري يعمل حتى بدون إنترنت.
- **شاشة «اكتب وانطق»:** نطق عربي وإنجليزي ذكي مع اختيار أفضل صوت طبيعي وكشف تلقائي للغة الجملة، وجمل جاهزة مصنفة حسب المكان، وقسم «جُملي»، وبطاقة «شاشة كاملة» — وتعمل بالكامل بدون إنترنت بعد أول فتح.
