# Sawtak Wasel («صوتك واصل» — "Your Voice Reaches")

**Free, zero-dependency, bilingual two-way communication anywhere — right in your mobile browser.**  
Sawtak Wasel is a mobile-first **Progressive Web App (PWA)** designed to help any deaf, hard-of-hearing, or non-speaking person communicate smoothly in everyday life — at a hospital, shop, transit stop, workplace, school, street, or emergency. **English (`en-US`, LTR)** is the default interface, with a one-tap instant switch to **Egyptian Arabic (`ar-EG`, RTL)**.

- 🌐 **Live HTTPS App (24/7):** [https://sawtak-wasel.pages.dev](https://sawtak-wasel.pages.dev)
- 📊 **Technical Evidence & Benchmarks Page:** [https://sawtak-wasel.pages.dev/evidence.html](https://sawtak-wasel.pages.dev/evidence.html) ([`evidence.html`](./evidence.html))
- ▶️ **Watch 1080p English Demo Video (`2:07`):** [https://sawtak-wasel.pages.dev/demo.html](https://sawtak-wasel.pages.dev/demo.html)

---

## 🎬 Demo Video (`sawtak-wasel-demo-v13.mp4` · 1080p · 2:07 · 4.73 MB)

Walks through real app screens: live clinic pain conversation with conservative correction & Smart Quick Replies → tapping a reply to speak aloud + 6-turn follow-up → shop checkout reusing `$45` inside replies → instant Egyptian Arabic RTL mode → **My Card** full-screen → offline mode & evidence page → live link.

[![Watch Sawtak Wasel 1080p Demo Video](./docs/video-thumbnail.png)](https://sawtak-wasel.pages.dev/demo.html)

- **Stream in Browser:** [https://sawtak-wasel.pages.dev/demo.html](https://sawtak-wasel.pages.dev/demo.html)
- **Repository MP4 (`2:07`, `4,960,861 bytes` / `4.73 MB`):** [`sawtak-wasel-demo-v13.mp4`](./sawtak-wasel-demo-v13.mp4) ([CDN Direct Link](https://cdn.jsdelivr.net/gh/jumohussien-pixel/sawtak-wasel@main/sawtak-wasel-demo-v13.mp4))
- **Synced English Subtitles:** [`sawtak-wasel-demo-v13-en.srt`](./sawtak-wasel-demo-v13-en.srt)

---

## 📱 Mobile-First Screenshots & QR Code

| Listen & Write (EN) | Type & Speak (EN) | Type & Speak (AR · RTL) | Fullscreen Card |
| :---: | :---: | :---: | :---: |
| <img src="./docs/en-listen-mobile.png" alt="Listen and Write screen in English" width="185"> | <img src="./docs/en-speak-mobile.png" alt="Type and Speak screen in English" width="185"> | <img src="./docs/ar-speak-mobile.png" alt="Type and Speak screen in Arabic RTL" width="185"> | <img src="./docs/fullscreen-card-mobile.png" alt="Fullscreen Communication Card" width="185"> |

<p align="center">
  <img src="./docs/qr-code.png" alt="QR Code to open Sawtak Wasel at https://sawtak-wasel.pages.dev" width="190"><br>
  Scan on any phone to launch <strong>https://sawtak-wasel.pages.dev</strong> — no download, account, or login required.
</p>

---

## Features by Stage (Updated 25/12/2026)

### Core Bilingual PWA (Stage 1)
- **Listen & Write (`اسمع واكتب`):** Continuous live captions (`en-US` / `ar-EG`), huge high-contrast text (`24px`–`72px` persistent font controls), distinct interim vs. bold final lines, Screen Wake Lock, Copy Chat, Clear with inline Confirm + 12s Undo, context-rich Sample Demo, and smart Chrome/HTTPS microphone diagnostics.
- **Type & Speak (`اكتب وانطق`):** Live mirror display while typing (zero top-line clipping on long messages), auto-fitting Fullscreen Display with Focus Trap, one-tap categorized phrases (**Hospital**, **Shop**, **School**, **Emergency**, **Everyday**, **My Phrases**), Arabic masculine/feminine phrasing toggle (`مذكر / مؤنث`), and an explicit emergency communication disclaimer.

### Smart Quick Replies & Secure Gemini Proxy (Stage 2)
- **0ms Local 6-Turn Context Engine:** Weighted 12-intent classifier (`emergency`, `pain` location/duration/severity/medication, `price` with extracted numbers/payment, `yesno`, `name`, `address`, `phone`, `time`, `quantity`, `greeting`, `thanks`, `unclear`/`general`) running 100% locally in the browser. Emergency phrases always put urgent help first; medical suggestions never diagnose.
- **Cloudflare Pages Worker Proxy (`_worker.js` + `_routes.json`):** Refines suggestions via Google Gemini (`gemini-3.5-flash-lite` with automatic `400`/`404`/`5xx` failover to `gemini-3.1-flash-lite`) using a server-side secret (`env.GEMINI_API_KEY`), strict `Origin` (`403`) & `application/json` (`415`) guards, per-IP rate limiting (`15/min`, `120/hr`), bounded request (`4 KB`) & upstream (`32 KB`) reads, `6.5s` timeout, strict 4-reply JSON validation, and seamless fallback on any error or offline state.

### Hearing & Speaking Quality Upgrade (Stage 3)
- **Conservative Misrecognition Correction + Undo:** 21 EN + 22 Egyptian AR context-anchored rules with numeric-signature and name guards so numbers, prices, and personal names are never altered, with one-tap **Undo** (`تراجع`).
- **Final-Only Punctuation & Noise Handling:** Adds `?` / `؟` / `.` on final captions only (never touching live interim text); filters garbled noise bursts and flags low-confidence transcripts (`0 < confidence < 0.55`) with a non-blocking audio warning.
- **Smart Voice Ranking & Speed Control:** Prioritizes natural/neural Egyptian Arabic (`ar-EG`, e.g., Salma/Shakir) and English voices, formats labels in the active UI language, remembers chosen voice per language, persists **Slow / Normal / Fast** speed, and uses a monotonic token to prevent overlapping TTS.

### On-Device Personalization & Offline Readiness (Stage 4)
- **My Card (`بطاقتي`):** Device-only profile (name, blood type, allergies, medical notes, close contact name & phone) with Focus-Trapped editor, confirmed delete, one-tap **Full-Screen Communication Card** in EN (LTR) or AR (RTL), and **Speak Card Aloud**.
- **Frequent Phrases First & Per-Place Customization:** Tracks usage counts locally (`×N` badge) to float most-used phrases to #1 with **Reset Order**; adds the **Everyday** (`يومي`) category, personal phrases under every place, and **Manage** mode (`↑`/`↓` reorder, Hide preset, `Restore Hidden (N)`).
- **Verified Offline PWA (`sw.js` — `sawtak-wasel-v14`):** Precaches app shell and `evidence.html`, shows a live offline banner when disconnected, and states honestly what works offline vs. what requires internet.

### Full Senior Audit, Evidence Page & v13 Walkthrough Video (Stage 5 — 25/12/2026)
- Fixed long-message top clipping in `.speak-display` (`931px` flexbox centering bug) and `.captions-panel` on `360×740`, kept both mic button (`669px`) and privacy note (`725px <= 740px`) visible without scrolling when Smart Quick Replies appear, replaced generic demo lines with context-rich sentences, added Tab Focus Trap on `#card-editor-overlay`, hardened `_worker.js` (`403` origin guard, `415` Content-Type guard, `/api/health` method check, `32 KB` bounded upstream read, anti-hallucination prompt rule, `5xx` model failover), fixed `"emergency contact"`/`"رقم طوارئ"` & `"bag?"`/`"كيس؟"` intent edge cases, published [`evidence.html`](./evidence.html), and produced [`sawtak-wasel-demo-v13.mp4`](./sawtak-wasel-demo-v13.mp4).

---

## Architecture & Privacy

```text
Browser PWA (app.js · Zero External Libraries)
  ├─ Device-Only localStorage: My Card, My Phrases, Place Phrases, Usage Counts, Settings
  │  (NEVER sent to Gemini, the proxy, or any external server — verified 0 leaks)
  ├─ 0ms Local 6-Turn Context Engine (always works offline & on fallback)
  └─ POST /api/smart-replies  { text, lang, gender, history[<=6] } ONLY
        ↓
Cloudflare Pages Worker (_worker.js + _routes.json)
  ├─ Server-side secret: env.GEMINI_API_KEY (never in code, GitHub, logs, or browser)
  ├─ Origin check (403) + JSON check (415) + Per-IP rate limit (429) + 4KB/32KB bounds
  ├─ 6.5s timeout + strict 4-reply JSON validation → clean { fallback: true } on any error
  └─ x-goog-api-key → Google Gemini REST API (gemini-3.5-flash-lite → gemini-3.1-flash-lite)
```

- **Comfort & Safety Boundaries:** **0 vibration alerts**, **0 flash alerts**, **0 analytics/tracking**, **0 login**. Emergency phrases state they assist nearby communication and do not place emergency calls; medical replies never diagnose.

---

## Measured Results (25/12/2026 — Honest & Reproducible)

| Benchmark / Suite | Scope | Measured Result | Speed / Latency |
| :--- | :--- | :--- | :--- |
| **Automated UI & Offline E2E** | Headless Chrome CDP (`360×740` & `390×844`), all buttons, offline reload, zero proxy leak | **12 / 12 passed** (`0` console errors) | — |
| **Worker Security & Boundary Suite** | Origin `403`, JSON `415`, missing secret, `413`, `/api/health` `405`, timeout, `32KB` bound, `429` rate limit | **8 / 8 passed** | — |
| **Local Smart Quick Replies (EN + AR)** | 80 sentences (40 EN + 40 Egyptian AR, 12 intents, numbers, compound, 2-turn) | **80 / 80 (100%)** (`40/40` EN, `40/40` AR; up from `76/80` before audit fixes) | **0.024 ms** avg (`1.9 ms` total) |
| **Live Production Gemini Proxy** | 20 paced live HTTPS calls (10 EN + 10 AR) to `/api/smart-replies` | **17 / 20 Gemini (85%)** (`9/10` EN, `8/10` AR) · **3 / 20 transient errors saved by fallback** (`20/20` availability, `0` timeouts) | **1,933 ms** mean · **1,742 ms** median (`788–4,335 ms`) |
| **Stage 3 Misrecognition Correction** | 30 sentences (10 EN + 10 AR misrecognized + 10 must-not-change controls) | **20 / 20 fixed** · **10 / 10 controls untouched** · **0 wrong changes** | < 1 ms |

*Semantic honesty note on the 20-sentence live Gemini run:* all 17 Gemini outputs were on-topic and in the right script; 13/17 were strictly clean while 3 invented placeholder names/streets (`"Alex Smith"`, `"Main Street"`, `"أحمد محمد"`) and 1 echoed `"بكام دي لو سمحت؟"`. The v14 Worker update adds an explicit prompt rule banning invented personal details plus automatic `500`/`502`/`503` failover to `gemini-3.1-flash-lite`. Full details live at [`evidence.html`](./evidence.html).

---

## Honest Limitations

- **No physical phone microphone or external user study yet:** Automated tests ran in headless Chromium CDP (mocked `SpeechRecognition`/`SpeechSynthesis`) plus live Cloudflare HTTPS API probes. Acoustic accuracy on physical mobile microphones and real-world studies with external participants are not claimed and remain future work.
- **Browser speech dependency:** Continuous Web Speech recognition requires Google Chrome over HTTPS/localhost and an internet connection; Firefox and iOS Safari offer limited or no continuous browser STT.
- **Free-tier AI & isolate-local limits:** Live Gemini latency averages ~1.9s with occasional transient upstream errors (handled silently by the 0ms local engine). Per-IP Worker rate limits (`15/min`, `120/hr`) run per Cloudflare edge isolate without an external paid database.

---

## Run Locally

Because microphone access requires a secure context (`HTTPS` or `localhost`), serve this folder locally and open it in **Google Chrome**:

```bash
git clone https://github.com/jumohussien-pixel/sawtak-wasel.git
cd sawtak-wasel
python -m http.server 8080   # or: npx serve .
# Open http://localhost:8080 in Google Chrome
```

---

## AI Assistance Disclosure

Sawtak Wasel was built using the **Google Antigravity / Gemini coding assistant** under the project owner's product vision, constraints, review, and iterative testing. All design boundaries (including inclusive everyday scope, English default + Egyptian Arabic RTL, device-only personal data, zero vibration/flash alerts, and server-side API secret isolation) were specified and verified by the owner.

---

## نبذة بالعربية — صوتك واصل

**«صوتك واصل»** تطبيق ويب تقدمي (PWA) مجاني بدون مكتبات خارجية، بيساعد أي شخص أصم أو ضعيف السمع أو غير ناطق على التواصل اليومي في أي مكان (**مستشفى، محل، مواصلات، شغل، مدرسة، طوارئ**) باللغتين **الإنجليزية** (الافتراضية) و**العربية المصرية** (`RTL`).

- **التطبيق الحي:** [https://sawtak-wasel.pages.dev](https://sawtak-wasel.pages.dev)
- **صفحة الأدلة والأرقام:** [https://sawtak-wasel.pages.dev/evidence.html](https://sawtak-wasel.pages.dev/evidence.html)
- **فيديو العرض الجديد (`2:07` · 1080p):** [https://sawtak-wasel.pages.dev/demo.html](https://sawtak-wasel.pages.dev/demo.html)
- **ملخص النتائج المقاسة (25/12/2026):** `20/20` اختبارات آلية وأمان ناجحة، `80/80 (100%)` دقة الردود الذكية المحلية (`0.024 ms`)، `17/20` ردود Gemini حية بمتوسط `1,933 ms` مع إنقاذ `3/20` أخطاء مؤقتة بالبديل المحلي فوراً، `20/20` تصحيح أخطاء التعرّف الصوتي بدون أي تغيير خاطئ (`0`)، `0` تسريب لبيانات «بطاقتي» أو الجمل المحفوظة، والعمل الكامل أوفلاين (`sw.js v14`) لبطاقتي والجمل والإعدادات.
