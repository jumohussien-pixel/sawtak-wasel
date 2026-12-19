# صوتك واصل — Sawtak Wasel

**تواصل أسهل في أي مكان**  
تطبيق ويب تقدمي (PWA) مجاني وسريع، مُصمَّم لمساعدة الصم وضعاف السمع وغير الناطقين على التواصل اليومي بسهولة وكرامة باللهجة المصرية في أي مكان — في المستشفى، المحل، المدرسة، أو حالات الطوارئ.

🌐 **جرّب التطبيق مباشرة الآن:** [https://sawtak-wasel.pages.dev](https://sawtak-wasel.pages.dev)

---

## المميزات الرئيسية

### 1. شاشة «اسمع واكتب» (تحويل الكلام لنص فوري)
- **تحويل مباشر للصوت إلى نص باللهجة المصرية (`ar-EG`)** مع تحوّل تلقائي للعربية العامة (`ar`) عند الحاجة عبر Web Speech API.
- **لوحة عرض عالية التباين وبخط ضخم** مع تحكم فوري في حجم الخط من `24px` حتى `72px` (`أ-` / `أ+`).
- **استماع مستمر وتنشيط تلقائي** مناسب لمتصفح الموبايل مع حركة موجة صوتية حية توضّح حالة المايكروفون.
- **منع قفل الشاشة (Screen Wake Lock)** أثناء المحادثة حتى لا تنطفئ الشاشة في منتصف الكلام.
- **تشخيص ذكي للمايكروفون**: يكتشف حالة HTTPS والأذونات والأجهزة ويقدّم رسائل واضحة بالعربية مع زر نسخ الرابط لفتحه في Google Chrome.
- **وضع «جرّب مثال جاهز»**: يعرض محادثة تجريبية كلمة بكلمة لتجربة التطبيق فوراً حتى بدون مايكروفون.
- **نسخ المحادثة ومسحها بضغطة واحدة**.

### 2. شاشة «اكتب وانطق» (تحويل النص لصوت + بطاقة عرض)
- **نطق عربي واضح (`SpeechSynthesis`)** يختار تلقائياً الصوت المصري (`ar-EG`) أو أقرب صوت عربي متاح، مع أزرار الإيقاف والمسح ودعم الاختصار `Ctrl + Enter`.
- **جمل جاهزة بضغطة واحدة** مقسّمة حسب الأماكن اليومية:
  - **مستشفى** (الكشف، الدواء، التحاليل، الحساسية)
  - **محل** (الأسعار، المقاسات، الدفع)
  - **مدرسة** (طلب إعادة الشرح بهدوء أو الكتابة على السبورة)
  - **طوارئ** (طلب مساعدة عاجلة، الإسعاف، التواصل مع الأهل)
- **قسم «جُملي» (جمل شخصية محفوظة)**: احفظ جملك المتكررة (مثل اسمك، عنوانك، أو رقم للطوارئ) محلياً على جهازك عبر `localStorage` لتبقى معك دائماً وتعمل بدون إنترنت.
- **شاشة عرض كاملة (Fullscreen Communication Card)**: تكبّر رسالتك بملء الشاشة بخط ضخم وتباين عالٍ لتُريها بوضوح لمن أمامك في الأماكن المزدحمة، مع زر «انطق تاني».

### 3. يعمل أوفلاين وقابل للتثبيت (PWA)
- **قابل للتثبيت على الموبايل** كأي تطبيق أصلي عبر Web App Manifest وزر «ثبّت التطبيق».
- **العمل بدون إنترنت (Service Worker)**: بعد أول فتح، تعمل شاشة «اكتب وانطق» والجمل الجاهزة و«جُملي» وبطاقة الشاشة الكاملة حتى بدون اتصال بالإنترنت.

### 4. إمكانية الوصول والخصوصية
- **واجهة عربية كاملة من اليمين لليسار (`RTL`)** بتصميم Mobile-First وأزرار كبيرة سهلة اللمس.
- **ألوان عالية التباين** مريحة للعين وواضحة في الإضاءة المختلفة.
- **دعم قارئات الشاشة ولوحة المفاتيح** باستخدام ARIA (`tablist`, `tabpanel`, `aria-live`, `role="dialog"`).
- **خصوصية 100%**: لا يوجد تسجيل دخول، ولا خوادم خارجية، ولا تتبع؛ جميع جملك المحفوظة تبقى على جهازك فقط.

---

## التقنيات المستخدمة

- **HTML5 / CSS3 / Vanilla JavaScript** — بدون أي مكتبات خارجية أو تعقيد بناء (Zero Dependencies) لتحميل فائق السرعة.
- **Web Speech API** (`SpeechRecognition` & `SpeechSynthesis`) للتحويل المباشر بين الصوت والنص العربي.
- **Screen Wake Lock API** لمنع قفل الشاشة أثناء الاستماع.
- **Progressive Web App (PWA)** — `manifest.json` + `sw.js` (استراتيجية Network-First مع Cache Fallback).
- **LocalStorage** لحفظ الجمل الشخصية محلياً.
- **Cloudflare Pages** للاستضافة السريعة والآمنة عبر HTTPS.

---

## هيكل المشروع

```text
sawtak-wasel/
├── index.html      # الهيكل الدلالي للشاشات ودعم إمكانية الوصول (RTL + ARIA)
├── style.css       # التصميم المتجاوب للموبايل والألوان عالية التباين
├── app.js          # منطق التحويل الصوتي، النطق، الجمل الجاهزة، جُملي، والشاشة الكاملة
├── manifest.json   # إعدادات تطبيق الويب التقدمي (PWA)
├── sw.js           # Service Worker للتخزين المؤقت والعمل أوفلاين
├── icon.svg        # أيقونة التطبيق المتجهية
└── README.md       # توثيق المشروع
```

---

## التشغيل المحلي

لأن واجهة المايكروفون (`Web Speech API`) تتطلب سياقاً آمناً (`HTTPS` أو `localhost`)، يُفضَّل تشغيل المشروع عبر خادم محلي بسيط وفتحه في **Google Chrome**:

```bash
# باستخدام Python
python -m http.server 8080

# أو باستخدام Node.js
npx serve .
```

ثم افتح في المتصفح:

```text
http://localhost:8080
```

> **ملاحظة:** تعمل ميزة «اسمع واكتب» بأفضل كفاءة على **Google Chrome** مع السماح بإذن المايكروفون واتصال بالإنترنت، بينما تعمل شاشة «اكتب وانطق» والجمل الجاهزة والشاشة الكاملة على جميع المتصفحات الحديثة وحتى بدون إنترنت.

---

## English Overview

**Sawtak Wasel («صوتك واصل»)** is a lightweight, zero-dependency, mobile-first Progressive Web App (PWA) built to bridge everyday communication for deaf, hard-of-hearing, and non-speaking people in **Egyptian Arabic (`ar-EG`)**.

- **Live Demo:** [https://sawtak-wasel.pages.dev](https://sawtak-wasel.pages.dev)
- **Listen & Transcribe («اسمع واكتب»):** Real-time Arabic speech-to-text with adjustable large high-contrast captions (`24px`–`72px`), Screen Wake Lock, smart microphone diagnostics, conversation copy, and an offline word-by-word Demo Mode.
- **Type & Speak («اكتب وانطق»):** Egyptian Arabic text-to-speech, categorized one-tap Quick Phrases (Hospital, Shop, School, Emergency), locally saved Custom Phrases («جُملي»), and a high-contrast Fullscreen Communication Card.
- **Offline-Ready & Private:** Installable PWA powered by a Service Worker (`sw.js`) with 100% client-side storage — no accounts, no tracking, no backend required.
