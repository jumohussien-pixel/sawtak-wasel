# Sawtak Wasel («صوتك واصل» — "Your Voice Reaches")

**Effortless two-way communication anywhere — right in your mobile browser.**  
Sawtak Wasel is a free, zero-dependency, mobile-first **Progressive Web App (PWA)** designed to help deaf, hard-of-hearing, and non-speaking people communicate clearly in everyday situations — at a hospital, shop, school, or during an emergency.

🌐 **Live HTTPS App (24/7):** [https://sawtak-wasel.pages.dev](https://sawtak-wasel.pages.dev)

---

## 🎬 English Demo Video (with English Voice-Over & Captions)

Watch or download the full 1080p English competition walkthrough with voice-over and synced English closed captions:

- **Demo Video (`1080p MP4`, English Voice-Over + Captions):** [`sawtak-wasel-demo.mp4`](./sawtak-wasel-demo.mp4)
- **English Subtitles (`.srt`):** [`sawtak-wasel-demo-en.srt`](./sawtak-wasel-demo-en.srt)

---

## Key Features

### 1. Listen & Write («اسمع واكتب» — Live Speech-to-Text Captions)
- **Real-time Egyptian Arabic transcription (`ar-EG`)** via the browser Web Speech API, with automatic fallback to general Arabic (`ar`).
- **Huge, high-contrast live captions** with instant font-size controls from `24px` to `72px` (`أ-` / `أ+`).
- **Clear visual distinction** between lighter live interim words and bold locked final lines with automatic scrolling.
- **Screen Wake Lock** keeps the phone screen awake during conversations, paired with a lightweight animated listening wave.
- **Smart Microphone Diagnostics** detects HTTPS context, browser support, and permissions with clear guidance and a one-tap link copy button for Google Chrome.
- **Built-in Demo Mode («جرّب مثال جاهز»)** streams realistic sample sentences word-by-word so anyone can test the interface without a microphone.
- **One-tap Copy Conversation & Clear**.

### 2. Type & Speak («اكتب وانطق» — Text-to-Speech & Fullscreen Card)
- **Arabic Voice Synthesis (`SpeechSynthesis`)** speaks typed or selected phrases aloud while displaying them in huge bold text (`Ctrl + Enter` shortcut supported).
- **One-Tap Categorized Quick Phrases** for everyday places:
  - **Hospital** (appointments, dosage instructions, lab tests, allergies)
  - **Shop** (prices, sizes, card payment)
  - **School** (asking to slow down or write key points clearly)
  - **Emergency** (urgent help, ambulance, family contact)
- **My Phrases («جُملي»):** Users can save their own frequently used personal phrases (name, medical notes, emergency number) privately on their device via `localStorage` — works offline.
- **Fullscreen Communication Card («شاشة كاملة»):** Expands the active phrase to full screen in massive high-contrast typography so anyone can read it from across a noisy room, with Replay Voice and keyboard Focus Trap.

### 3. Installable Offline-First PWA & Accessibility
- **Installable on Mobile:** Includes `manifest.json` and vector `icon.svg` so users can install it to their Home Screen in standalone mode.
- **Offline Support (`sw.js`):** Service Worker caches core assets so **Type & Speak**, **Quick Phrases**, **My Phrases**, and the **Fullscreen Card** work even in Airplane Mode.
- **Accessible & Private:** Full RTL interface, WCAG 2.1 AA high-contrast colors (`#0d2b33`, `#0e7c86`, `#f2a541`), ARIA landmarks, zero tracking, zero login, zero backend.

---

## Tech Stack

- **Pure HTML5 + CSS3 + Vanilla JavaScript** — zero external libraries, zero build step, instant load.
- **Web Speech API** (`SpeechRecognition` & `SpeechSynthesis`).
- **Screen Wake Lock API**, **Service Worker API**, **Web App Manifest**, and **LocalStorage**.
- **Cloudflare Pages** for global 24/7 HTTPS hosting.

---

## Project Structure

```text
sawtak-wasel/
├── index.html                  # Semantic RTL markup & ARIA accessibility
├── style.css                   # Mobile-first high-contrast responsive styles
├── app.js                      # Speech-to-text, TTS, Wake Lock, Custom Phrases, Fullscreen Card
├── manifest.json               # PWA Web App Manifest
├── sw.js                       # Offline-first Service Worker
├── icon.svg                    # Vector app icon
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

**«صوتك واصل»** تطبيق ويب تقدمي (PWA) مجاني وسريع بيساعد الصم وضعاف السمع وغير الناطقين على التواصل اليومي باللهجة المصرية في أي مكان (مستشفى، محل، مدرسة، طوارئ) بدون تسجيل دخول أو خوادم خارجية.

- **الرابط المباشر:** [https://sawtak-wasel.pages.dev](https://sawtak-wasel.pages.dev)
- **شاشة «اسمع واكتب»:** تحويل مباشر للصوت لنص كبير (`24px`–`72px`) مع منع قفل الشاشة ونسخ المحادثة والمثال الجاهز.
- **شاشة «اكتب وانطق»:** نطق عربي وجمل جاهزة مصنفة حسب المكان، وقسم «جُملي» المحفوظ على الجهاز، وبطاقة «شاشة كاملة» — وتعمل بالكامل بدون إنترنت بعد أول فتح.
