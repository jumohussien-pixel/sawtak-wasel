/* ================= ملف المنطق الرئيسي لتطبيق «صوتك واصل» (إنجليزي + عربي) ================= */
(function () {
  "use strict";

  /* ================= 1. الثوابت وقاموس اللغتين (الإنجليزي هو الافتراضي) ================= */
  const FONT_MIN = 24;
  const FONT_MAX = 72;
  const FONT_STEP = 4;
  const CUSTOM_STORAGE_KEY = "sawtak_wasel_custom_phrases_v1";
  const LANG_STORAGE_KEY = "sawtak_wasel_lang_v1";
  const FONT_STORAGE_KEY = "sawtak_wasel_font_size_v1";
  const TAB_STORAGE_KEY = "sawtak_wasel_tab_v1";
  const CATEGORY_STORAGE_KEY = "sawtak_wasel_category_v1";
  const GENDER_STORAGE_KEY = "sawtak_wasel_ar_gender_v1";
  const VOICE_STORAGE_PREFIX = "sawtak_wasel_voice_v1_";

  const I18N = {
    en: {
      htmlLang: "en-US",
      dir: "ltr",
      speechLang: "en-US",
      speechFallbackLang: "en",
      pageTitle: "Sawtak Wasel — Communicate Anywhere",
      brandTitle: "Sawtak Wasel",
      brandSubtitle: "Communicate easily anywhere",
      langToggleText: "العربية",
      langToggleAria: "Switch language to Arabic",
      installApp: "Install App",
      wakeLockActive: "Screen Awake",
      statusReady: "Ready",
      statusListening: "Listening now...",
      statusStartingMic: "Starting mic...",
      statusDemo: "Demo running...",
      statusStopped: "Stopped",
      modeTabsAria: "App modes",
      tabListen: "Listen & Write",
      tabSpeak: "Type & Speak",
      captionsAria: "Live captions",
      captionsEmpty: "Tap the microphone button below to see live speech captions here...",
      smartRepliesTitle: "Smart Quick Replies",
      smartRepliesAria: "Suggested smart quick replies",
      smartReplies: {
        pain: [
          "The pain is in my chest",
          "The pain is in my stomach",
          "The pain is in my head",
          "I can't tell where exactly"
        ],
        price: [
          "Too expensive for me",
          "Is there a discount?",
          "I'll take it",
          "Please write the price"
        ],
        identity: [
          "I'll write my name now",
          "I'll write my phone number",
          "I'll write my address",
          "One moment, here is my ID"
        ],
        yesno: [
          "Yes",
          "No",
          "I'm not sure",
          "Could you clarify?"
        ],
        general: [
          "Okay, I understand",
          "Could you repeat that?",
          "Please write it down",
          "Thank you"
        ]
      },
      controlsAria: "Caption controls",
      btnStop: "Stop",
      btnClear: "Clear",
      btnClearConfirm: "Clear Now",
      btnClearCancel: "Cancel",
      clearConfirmPrompt: "Clear all captions?",
      btnUndo: "Undo",
      btnCopy: "Copy Chat",
      fontControlsAria: "Font size controls",
      fontDownText: "A-",
      fontDownAria: "Decrease font size",
      fontUpText: "A+",
      fontUpAria: "Increase font size",
      micAria: "Start listening with microphone",
      micAriaListening: "Stop listening with microphone",
      micHintIdle: "Tap to start listening",
      micHintListening: "Tap again to stop",
      micHintStarting: "Starting mic...",
      micHintDemo: "Sample demo running...",
      micPrivacyNote: "Mic runs in your browser — no audio is saved.",
      emergencyNote: "Note: These phrases help you communicate with people nearby and do not place an emergency call.",
      btnDemo: "Try Sample Demo",
      btnCopyUrl: "Copy Link for Chrome",
      speakDisplayAria: "Large display message",
      speakPlaceholder: "Type your message below or tap a quick phrase to show and speak it...",
      speakInputLabel: "Type the sentence you want to speak",
      speakInputPlaceholder: "Type what you want to say here...",
      voiceLabel: "Voice:",
      voiceSelectAria: "Select English speaking voice",
      voiceAuto: "Auto",
      voiceNone: "Default Browser Voice",
      btnSpeak: "Speak",
      btnFullscreen: "Fullscreen",
      btnSpeakStop: "Stop Voice",
      quickPhrasesTitle: "One-Tap Quick Phrases",
      categoryTabsAria: "Place categories",
      categories: {
        hospital: "Hospital",
        shop: "Shop",
        school: "School",
        emergency: "Emergency",
        custom: "My Phrases"
      },
      customLabel: "Write a phrase to save on your device",
      customPlaceholder: "Write a phrase to save (your name, emergency contact)...",
      btnAddCustom: "Save Phrase",
      customEmpty: "No saved phrases yet — type a sentence above (like your name or emergency contact) and tap Save Phrase. Works offline too.",
      deletePhraseAria: "Delete phrase",
      deletePhraseConfirm: "Delete?",
      confirmDeletePhraseAria: "Tap again to confirm deleting phrase",
      fullscreenAria: "Fullscreen message display",
      btnFsSpeak: "Speak Again",
      btnFsClose: "Close",
      demoSentences: [
        "Hello and welcome! How can I help you today?",
        "Take your time — I am following every word clearly on screen.",
        "If you prefer, we can write back and forth with zero trouble."
      ],
      quickPhrases: {
        hospital: [
          "I am hard of hearing. Could you please write that down?",
          "I have pain here and need to see a doctor.",
          "Could you write down the medication schedule clearly?",
          "Where should I go for these lab tests?",
          "I have an allergy to certain medications."
        ],
        shop: [
          "Excuse me, how much does this cost?",
          "Could you write the price on my phone?",
          "Do you have this in another size or color?",
          "I would like to pay by card, please.",
          "Thank you very much! Have a great day."
        ],
        school: [
          "I am deaf — could we communicate by text or signs?",
          "Could you please repeat that slowly so I can follow?",
          "Could you write the key point on the board?",
          "I understand this part now, thank you.",
          "Excuse me, may I step out for a moment?"
        ],
        emergency: [
          "I need urgent help, please!",
          "I am deaf and cannot hear — please help me.",
          "Please call an ambulance immediately.",
          "I am lost and need directions.",
          "Please call my family using the number on my phone."
        ]
      },
      alerts: {
        unsupported: "This browser does not support live speech-to-text. Copy the link and open it in Google Chrome, allow the microphone, or try the Sample Demo.",
        insecure: "This page is open over HTTP instead of HTTPS. Browsers require HTTPS (or localhost) for microphone access. Open the secure link or try the Sample Demo.",
        denied: "Microphone permission was denied. Tap the lock/settings icon next to the URL in Google Chrome to allow the microphone, or try the Sample Demo.",
        noDevice: "No microphone was detected on this device. Check your microphone settings or try the Sample Demo.",
        busyDevice: "Your microphone is currently used by another app. Close the other app and try again, or try the Sample Demo.",
        genericAccess: "Unable to access the microphone right now. Please open this app in Google Chrome and allow the microphone, or try the Sample Demo.",
        networkOnline: "Your microphone is ready, but this browser (such as an embedded browser) is not connected to Google's speech service. Copy the link and open it in standard Google Chrome, or try the Sample Demo.",
        networkOffline: "Live speech-to-text needs an internet connection. Reconnect to the internet, or use Type & Speak which works offline.",
        startFailed: "Could not start the microphone right now. Open the link in standard Google Chrome and try again, or try the Sample Demo.",
        fallbackError: "Microphone error ({err}). Please open the app in Google Chrome and allow microphone access, or try the Sample Demo."
      },
      toasts: {
        langFallback: "Switching to general voice recognition...",
        copiedUrl: "Link copied — open it in Google Chrome ✓",
        copiedChat: "Conversation copied ✓",
        copyFailed: "Could not copy automatically — please select and copy the text",
        nothingToCopy: "No captions yet to copy",
        cleared: "Captions cleared",
        restored: "Captions restored ✓",
        demoDone: "Sample demo finished ✓",
        typeFirst: "Type a sentence first to speak it",
        speaking: "Speaking...",
        noTts: "Voice output is not supported in this browser, but your text is displayed in bold",
        fullscreenEmpty: "Type or pick a phrase first to show it fullscreen",
        customEmptyInput: "Write a phrase first to save it",
        customDuplicate: "This phrase is already saved",
        customSaved: "Phrase saved on your device ✓",
        customSaveErr: "Could not save phrase to browser storage",
        customDeleted: "Phrase deleted",
        nothingToClear: "No captions to clear",
        confirmClear: "Tap Clear again to confirm",
        confirmDeletePhrase: "Tap Delete again to confirm",
        installed: "Sawtak Wasel installed on your device ✓",
        alreadyInstalled: "Sawtak Wasel is already installed ✓",
        installUnavailable: "Install isn't available here. Open your browser menu and choose \"Install app\" or \"Add to Home Screen\".",
        langSwitched: "Switched to English"
      }
    },

    ar: {
      htmlLang: "ar-EG",
      dir: "rtl",
      speechLang: "ar-EG",
      speechFallbackLang: "ar",
      pageTitle: "صوتك واصل — تواصل أسهل في أي مكان",
      brandTitle: "صوتك واصل",
      brandSubtitle: "تواصل أسهل في أي مكان",
      langToggleText: "English",
      langToggleAria: "تغيير اللغة إلى الإنجليزية",
      installApp: "ثبّت التطبيق",
      wakeLockActive: "الشاشة مش هتقفل",
      statusReady: "جاهز",
      statusListening: "بيسمع دلوقتي...",
      statusStartingMic: "جاري تشغيل المايك...",
      statusDemo: "تجربة جاهزة شغالة...",
      statusStopped: "متوقف",
      modeTabsAria: "أوضاع التطبيق",
      tabListen: "اسمع واكتب",
      tabSpeak: "اكتب وانطق",
      captionsAria: "الكلام المكتوب مباشرة",
      captionsEmpty: "اضغط على زرار المايك تحت عشان الكلام يظهر هنا بخط كبير...",
      smartRepliesTitle: "ردود ذكية سريعة",
      smartRepliesAria: "ردود ذكية مقترحة حسب آخر جملة",
      smartReplies: {
        pain: [
          "الألم في صدري",
          "الألم في بطني",
          "الألم في راسي",
          "مش عارف أحدد"
        ],
        price: [
          "غالي عليا",
          "في خصم؟",
          "هاخده",
          "اكتب السعر لو سمحت"
        ],
        identity: [
          "هكتبلك اسمي دلوقتي",
          "هكتبلك رقم تليفوني",
          "هكتبلك العنوان",
          "لحظة هطلعلك البطاقة"
        ],
        yesno: [
          "أيوه",
          "لأ",
          "مش متأكد",
          "ممكن توضّح؟"
        ],
        general: [
          "تمام، فهمت",
          "ممكن تعيد؟",
          "اكتبها لي لو سمحت",
          "شكراً لحضرتك"
        ]
      },
      smartRepliesFem: {
        pain: [
          "الألم في صدري",
          "الألم في بطني",
          "الألم في راسي",
          "مش عارفة أحدد"
        ],
        yesno: [
          "أيوه",
          "لأ",
          "مش متأكدة",
          "ممكن توضّح؟"
        ]
      },
      controlsAria: "أدوات التحكم في الكلام",
      btnStop: "إيقاف",
      btnClear: "مسح",
      btnClearConfirm: "مسح الآن",
      btnClearCancel: "إلغاء",
      clearConfirmPrompt: "مسح كل المحادثة؟",
      btnUndo: "تراجع",
      btnCopy: "انسخ المحادثة",
      fontControlsAria: "التحكم في حجم الخط",
      fontDownText: "أ-",
      fontDownAria: "تصغير الخط",
      fontUpText: "أ+",
      fontUpAria: "تكبير الخط",
      micAria: "ابدأ الاستماع بالمايكروفون",
      micAriaListening: "إيقاف الاستماع بالمايكروفون",
      micHintIdle: "اضغط عشان يبدأ يسمع",
      micHintListening: "اضغط تاني عشان توقف",
      micHintStarting: "جاري تشغيل المايك...",
      micHintDemo: "المثال الجاهز شغّال...",
      micPrivacyNote: "الصوت يعمل عبر متصفحك ولا يتم تسجيله أو حفظه.",
      emergencyNote: "ملحوظة: جمل الطوارئ للتواصل مع اللي حواليك ومش اتصال مباشر بخدمات الإنقاذ.",
      btnDemo: "جرّب مثال جاهز",
      btnCopyUrl: "انسخ الرابط لـ Chrome",
      speakDisplayAria: "النص المعروض بخط كبير",
      speakPlaceholder: "اكتب كلامك تحت أو اختار جملة جاهزة عشان تظهر هنا وتتنطق...",
      speakInputLabel: "اكتب الجملة اللي عايز تنطقها",
      speakInputPlaceholder: "اكتب اللي عايز تقوله هنا...",
      voiceLabel: "الصوت:",
      voiceSelectAria: "اختيار صوت النطق العربي",
      voiceAuto: "تلقائي",
      voiceNone: "صوت المتصفح الافتراضي",
      btnSpeak: "انطق",
      btnFullscreen: "شاشة كاملة",
      btnSpeakStop: "إيقاف الصوت",
      quickPhrasesTitle: "جمل جاهزة بضغطة واحدة",
      categoryTabsAria: "تصنيفات الأماكن",
      categories: {
        hospital: "مستشفى",
        shop: "محل",
        school: "مدرسة",
        emergency: "طوارئ",
        custom: "جُملي"
      },
      customLabel: "اكتب جملة جديدة عشان تحفظها على جهازك",
      customPlaceholder: "اكتب جملة لحفظها (اسمك أو رقم طوارئ)...",
      btnAddCustom: "حفظ الجملة",
      customEmpty: "لسه مفيش جمل محفوظة — اكتب جملة فوق (زي اسمك أو رقم للطوارئ) واضغط «حفظ الجملة» عشان تفضل معاك حتى من غير نت.",
      deletePhraseAria: "حذف الجملة",
      deletePhraseConfirm: "حذف؟",
      confirmDeletePhraseAria: "اضغط تاني لتأكيد حذف الجملة",
      fullscreenAria: "عرض الجملة بملء الشاشة",
      btnFsSpeak: "انطق تاني",
      btnFsClose: "إغلاق",
      demoSentences: [
        "أهلاً بحضرتك، نورت المكان!",
        "ممكن توضحلي محتاج إيه بالظبط عشان أساعدك؟",
        "خد وقتك خالص، وأنا متابع معاك الكلام خطوة بخطوة."
      ],
      quickPhrases: {
        hospital: [
          "أنا مش بسمع كويس، ممكن تكتبلي الكلام من فضلك؟",
          "عندي ألم هنا وعايز أكشف عند الدكتور.",
          "ممكن تشرحلي مواعيد الدواء بالكتابة؟",
          "محتاج أعمل التحاليل دي، أروح فين؟",
          "أنا عندي حساسية من بعض الأدوية."
        ],
        shop: [
          "لو سمحت، بكام الحاجة دي؟",
          "ممكن تكتبلي السعر على الموبايل؟",
          "عندك مقاس أو لون تاني من ده؟",
          "عايز أدفع بالفيزا لو سمحت.",
          "شكراً جداً لحضرتك، يومك سعيد."
        ],
        school: [
          "أنا أصم، ممكن نكمل كلامنا بالكتابة أو الإشارة؟",
          "ممكن تعيد الشرح بهدوء عشان أتابع الكلام؟",
          "ممكن تكتب النقطة المهمة على السبورة؟",
          "أنا فهمت الجزء ده، شكراً لحضرتك.",
          "محتاج أستأذن لحظة لو سمحت."
        ],
        emergency: [
          "محتاج مساعدة ضروري لو سمحت!",
          "أنا أصم ومش بسمع، من فضلك ساعدني.",
          "اتصل بالإسعاف حالاً لو سمحت.",
          "أنا تايه ومحتاج أعرف الطريق.",
          "اتصل بأهلي على الرقم اللي على موبايلي."
        ]
      },
      quickPhrasesFem: {
        hospital: [
          "أنا مش بسمع كويس، ممكن تكتبلي الكلام من فضلك؟",
          "عندي ألم هنا وعايزة أكشف عند الدكتور.",
          "ممكن تشرحلي مواعيد الدواء بالكتابة؟",
          "محتاجة أعمل التحاليل دي، أروح فين؟",
          "أنا عندي حساسية من بعض الأدوية."
        ],
        shop: [
          "لو سمحت، بكام الحاجة دي؟",
          "ممكن تكتبلي السعر على الموبايل؟",
          "عندك مقاس أو لون تاني من ده؟",
          "عايزة أدفع بالفيزا لو سمحت.",
          "شكراً جداً لحضرتك، يومك سعيد."
        ],
        school: [
          "أنا صماء، ممكن نكمل كلامنا بالكتابة أو الإشارة؟",
          "ممكن تعيد الشرح بهدوء عشان أتابع الكلام؟",
          "ممكن تكتب النقطة المهمة على السبورة؟",
          "أنا فهمت الجزء ده، شكراً لحضرتك.",
          "محتاجة أستأذن لحظة لو سمحت."
        ],
        emergency: [
          "محتاجة مساعدة ضروري لو سمحت!",
          "أنا صماء ومش بسمع، من فضلك ساعدني.",
          "اتصل بالإسعاف حالاً لو سمحت.",
          "أنا تايهة ومحتاجة أعرف الطريق.",
          "اتصل بأهلي على الرقم اللي على موبايلي."
        ]
      },
      alerts: {
        unsupported: "المتصفح ده مش بيدعم تحويل الصوت لنص. انسخ الرابط وافتحه في متصفح Google Chrome واسمح بالمايكروفون، أو جرّب المثال الجاهز.",
        insecure: "الرابط مفتوح بـ HTTP مش HTTPS، والمتصفح بيقفل المايكروفون غير على رابط آمن (HTTPS أو localhost). افتح الرابط الآمن أو جرّب المثال الجاهز.",
        denied: "تم رفض إذن المايكروفون. اضغط على علامة القفل أو الإعدادات جنب الرابط في Google Chrome واسمح بالمايكروفون، أو جرّب المثال الجاهز.",
        noDevice: "الجهاز مش شايف مايكروفون متوصل حالياً. تأكد من توصيل المايك في إعدادات الجهاز، أو جرّب المثال الجاهز.",
        busyDevice: "المايكروفون مستخدم حالياً في برنامج تاني. اقفل البرنامج التاني وجرّب تاني، أو جرّب المثال الجاهز.",
        genericAccess: "مقدرش يوصل للمايكروفون حالياً. تأكد إنك فاتح التطبيق في Google Chrome وسمحت بالمايكروفون، أو جرّب المثال الجاهز.",
        networkOnline: "المايك متاح، لكن المتصفح ده (مثل المتصفح الداخلي أو متصفحات غير Chrome) مش متصل بخدمة Google للصوت. انسخ الرابط وافتحه في متصفح Google Chrome العادي عشان يشتغل فوراً، أو جرّب المثال الجاهز.",
        networkOffline: "تحويل الصوت لنص محتاج اتصال بالإنترنت. شغّل النت وجرّب تاني، أو استخدم شاشة «اكتب وانطق» اللي شغالة أوفلاين.",
        startFailed: "مقدرش يشغّل المايك دلوقتي. انسخ الرابط وافتحه في متصفح Google Chrome العادي وجرّب تاني، أو جرّب المثال الجاهز.",
        fallbackError: "حصلت مشكلة في تشغيل المايك ({err}). افتح التطبيق في متصفح Google Chrome وتأكد من إذن المايكروفون، أو جرّب المثال الجاهز."
      },
      toasts: {
        langFallback: "جاري التحويل للغة العربية العامة...",
        copiedUrl: "تم نسخ الرابط — افتحه في Google Chrome ✓",
        copiedChat: "تم نسخ المحادثة ✓",
        copyFailed: "مقدرش ينسخ تلقائي، جرّب تحدد النص بنفسك",
        nothingToCopy: "مفيش كلام لسه عشان يتنسخ",
        cleared: "تم مسح الكلام",
        restored: "تم استرجاع المحادثة ✓",
        demoDone: "خلص المثال الجاهز ✓",
        typeFirst: "اكتب جملة الأول عشان ينطقها",
        speaking: "جاري النطق...",
        noTts: "المتصفح مش بيدعم النطق الصوتي، بس الكلام ظاهر بخط كبير على الشاشة",
        fullscreenEmpty: "اكتب جملة أو اختار جملة جاهزة الأول عشان نعرضها بملء الشاشة",
        customEmptyInput: "اكتب جملة الأول عشان نحفظها",
        customDuplicate: "الجملة دي محفوظة بالفعل",
        customSaved: "تم حفظ الجملة على جهازك ✓",
        customSaveErr: "تعذّر حفظ الجملة في ذاكرة المتصفح",
        customDeleted: "تم حذف الجملة",
        nothingToClear: "مفيش كلام يتمسح",
        confirmClear: "اضغط مسح تاني للتأكيد",
        confirmDeletePhrase: "اضغط حذف تاني للتأكيد",
        installed: "تم تثبيت «صوتك واصل» على جهازك ✓",
        alreadyInstalled: "«صوتك واصل» متثبّت بالفعل على جهازك ✓",
        installUnavailable: "التثبيت غير متاح هنا. افتح قائمة المتصفح واختار «تثبيت التطبيق» أو «إضافة للشاشة الرئيسية».",
        langSwitched: "تم التبديل للعربية"
      }
    }
  };

  /* ================= 2. ربط عناصر الصفحة ================= */
  const brandTitle = document.getElementById("brand-title");
  const brandSubtitle = document.getElementById("brand-subtitle");
  const btnLang = document.getElementById("btn-lang");
  const btnInstall = document.getElementById("btn-install");
  const statusPill = document.getElementById("status-pill");
  const wakeLockPill = document.getElementById("wakelock-pill");
  const toastEl = document.getElementById("toast");

  const modeTabsNav = document.getElementById("mode-tabs");
  const tabListen = document.getElementById("tab-listen");
  const tabListenLabel = document.getElementById("tab-listen-label");
  const tabSpeak = document.getElementById("tab-speak");
  const tabSpeakLabel = document.getElementById("tab-speak-label");
  const panelListen = document.getElementById("panel-listen");
  const panelSpeak = document.getElementById("panel-speak");

  const speechAlert = document.getElementById("speech-alert");
  const speechAlertText = document.getElementById("speech-alert-text");
  const btnDemoAlert = document.getElementById("btn-demo-alert");
  const btnCopyUrl = document.getElementById("btn-copy-url");
  const captionsPanel = document.getElementById("captions-panel");
  const captionsEmpty = document.getElementById("captions-empty");
  const finalCaptionsEl = document.getElementById("final-captions");
  const interimCaptionEl = document.getElementById("interim-caption");
  const smartRepliesEl = document.getElementById("smart-replies");
  const smartRepliesTitleEl = document.getElementById("smart-replies-title");
  const smartRepliesGrid = document.getElementById("smart-replies-grid");
  const controlsBar = document.getElementById("controls-bar");
  const btnStop = document.getElementById("btn-stop");
  const btnClear = document.getElementById("btn-clear");
  const clearConfirmBar = document.getElementById("clear-confirm-bar");
  const clearConfirmText = document.getElementById("clear-confirm-text");
  const btnClearConfirm = document.getElementById("btn-clear-confirm");
  const btnClearCancel = document.getElementById("btn-clear-cancel");
  const clearUndoBar = document.getElementById("clear-undo-bar");
  const clearUndoText = document.getElementById("clear-undo-text");
  const btnClearUndo = document.getElementById("btn-clear-undo");
  const btnCopy = document.getElementById("btn-copy");
  const fontControls = document.getElementById("font-controls");
  const btnFontDown = document.getElementById("btn-font-down");
  const btnFontUp = document.getElementById("btn-font-up");
  const fontSizeBadge = document.getElementById("font-size-badge");
  const soundWave = document.getElementById("sound-wave");
  const btnMic = document.getElementById("btn-mic");
  const micHint = document.getElementById("mic-hint");
  const btnDemo = document.getElementById("btn-demo");
  const micPrivacyNote = document.getElementById("mic-privacy-note");
  const emergencyNote = document.getElementById("emergency-note");

  const speakDisplay = document.getElementById("speak-display");
  const speakDisplayText = document.getElementById("speak-display-text");
  const speakInputLabel = document.getElementById("speak-input-label");
  const speakInput = document.getElementById("speak-input");
  const voiceLabel = document.getElementById("voice-label");
  const voiceSelect = document.getElementById("voice-select");
  const btnSpeak = document.getElementById("btn-speak");
  const btnSpeakLabel = document.getElementById("btn-speak-label");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const btnSpeakStop = document.getElementById("btn-speak-stop");
  const btnSpeakClear = document.getElementById("btn-speak-clear");
  const quickPhrasesTitle = document.getElementById("quick-phrases-title");
  const genderToggle = document.getElementById("gender-toggle");
  const btnGenderM = document.getElementById("btn-gender-m");
  const btnGenderF = document.getElementById("btn-gender-f");
  const categoryTabsNav = document.getElementById("category-tabs");
  const categoryButtons = document.querySelectorAll(".cat-btn");
  const customPhraseBox = document.getElementById("custom-phrase-box");
  const customPhraseLabel = document.getElementById("custom-phrase-label");
  const customPhraseInput = document.getElementById("custom-phrase-input");
  const btnAddCustom = document.getElementById("btn-add-custom");
  const phrasesGrid = document.getElementById("phrases-grid");

  const fullscreenOverlay = document.getElementById("fullscreen-overlay");
  const fullscreenText = document.getElementById("fullscreen-text");
  const btnFsSpeak = document.getElementById("btn-fs-speak");
  const btnFsClose = document.getElementById("btn-fs-close");

  /* ================= 3. حالة التطبيق الحالية ================= */
  let currentLang = loadSavedLang();
  let fontSize = loadSavedFontSize();
  let finalLines = [];
  let recognition = null;
  let recognitionLang = I18N[currentLang].speechLang;
  let shouldListen = false;
  let isListening = false;
  let isStartingMic = false;
  let restartTimer = null;
  let consecutiveErrors = 0;
  let lastSessionStartAt = 0;
  let lastInterimText = "";
  let lastFinalIndex = -1;
  let isDemoRunning = false;
  let demoTimer = null;
  let wakeLockSentinel = null;
  let toastTimer = null;
  let speechCheckTimer = null;
  let speakStartTimer = null;
  let activeCategory = loadSavedCategory();
  let arGender = loadSavedGender();
  let availableLangVoices = [];
  let selectedVoiceURI = loadSavedVoice(currentLang);
  let deferredInstallPrompt = null;
  let customPhrases = loadCustomPhrases();

  function t() {
    return I18N[currentLang];
  }

  /* ================= 4. حفظ وتبديل اللغة (الإنجليزي افتراضي) ================= */
  function loadSavedLang() {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "ar" || saved === "en") {
        return saved;
      }
    } catch (_err) {
      // تجاهل
    }
    return "en";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_err) {
      // تجاهل
    }
  }

  function loadSavedFontSize() {
    try {
      const raw = parseInt(window.localStorage.getItem(FONT_STORAGE_KEY), 10);
      if (!isNaN(raw)) {
        const clamped = Math.min(FONT_MAX, Math.max(FONT_MIN, raw));
        return Math.round(clamped / FONT_STEP) * FONT_STEP;
      }
    } catch (_err) {
      // تجاهل
    }
    return 40;
  }

  function saveFontSize(size) {
    try {
      window.localStorage.setItem(FONT_STORAGE_KEY, String(size));
    } catch (_err) {
      // تجاهل
    }
  }

  function loadSavedTab() {
    try {
      const saved = window.localStorage.getItem(TAB_STORAGE_KEY);
      if (saved === "listen" || saved === "speak") {
        return saved;
      }
    } catch (_err) {
      // تجاهل
    }
    return "listen";
  }

  function saveTab(mode) {
    try {
      window.localStorage.setItem(TAB_STORAGE_KEY, mode);
    } catch (_err) {
      // تجاهل
    }
  }

  function loadSavedCategory() {
    const valid = ["hospital", "shop", "school", "emergency", "custom"];
    try {
      const saved = window.localStorage.getItem(CATEGORY_STORAGE_KEY);
      if (valid.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (_err) {
      // تجاهل
    }
    return "hospital";
  }

  function saveCategory(category) {
    try {
      window.localStorage.setItem(CATEGORY_STORAGE_KEY, category);
    } catch (_err) {
      // تجاهل
    }
  }

  function loadSavedGender() {
    try {
      const saved = window.localStorage.getItem(GENDER_STORAGE_KEY);
      if (saved === "m" || saved === "f") {
        return saved;
      }
    } catch (_err) {
      // تجاهل
    }
    return "m";
  }

  function saveGender(gender) {
    try {
      window.localStorage.setItem(GENDER_STORAGE_KEY, gender);
    } catch (_err) {
      // تجاهل
    }
  }

  function loadSavedVoice(lang) {
    try {
      const saved = window.localStorage.getItem(VOICE_STORAGE_PREFIX + lang);
      if (saved && saved.trim()) {
        return saved;
      }
    } catch (_err) {
      // تجاهل
    }
    return "auto";
  }

  function saveVoice(lang, uri) {
    try {
      window.localStorage.setItem(VOICE_STORAGE_PREFIX + lang, uri);
    } catch (_err) {
      // تجاهل
    }
  }

  function applyLanguageUI() {
    const dict = t();
    document.documentElement.lang = dict.htmlLang;
    document.documentElement.dir = dict.dir;
    document.title = dict.pageTitle;

    brandTitle.textContent = dict.brandTitle;
    brandSubtitle.textContent = dict.brandSubtitle;
    btnLang.textContent = dict.langToggleText;
    btnLang.setAttribute("aria-label", dict.langToggleAria);
    btnInstall.textContent = dict.installApp;
    wakeLockPill.textContent = dict.wakeLockActive;

    modeTabsNav.setAttribute("aria-label", dict.modeTabsAria);
    tabListenLabel.textContent = dict.tabListen;
    tabSpeakLabel.textContent = dict.tabSpeak;

    captionsPanel.setAttribute("aria-label", dict.captionsAria);
    captionsEmpty.textContent = dict.captionsEmpty;
    smartRepliesEl.setAttribute("aria-label", dict.smartRepliesAria);
    smartRepliesTitleEl.textContent = dict.smartRepliesTitle;
    controlsBar.setAttribute("aria-label", dict.controlsAria);
    btnStop.textContent = dict.btnStop;
    btnClear.textContent = dict.btnClear;
    clearConfirmText.textContent = dict.clearConfirmPrompt;
    btnClearConfirm.textContent = dict.btnClearConfirm;
    btnClearCancel.textContent = dict.btnClearCancel;
    clearUndoText.textContent = dict.toasts.cleared;
    btnClearUndo.textContent = dict.btnUndo;
    btnCopy.textContent = dict.btnCopy;

    fontControls.setAttribute("aria-label", dict.fontControlsAria);
    btnFontDown.textContent = dict.fontDownText;
    btnFontDown.setAttribute("aria-label", dict.fontDownAria);
    btnFontUp.textContent = dict.fontUpText;
    btnFontUp.setAttribute("aria-label", dict.fontUpAria);

    btnMic.setAttribute(
      "aria-label",
      btnMic.classList.contains("is-listening") ? dict.micAriaListening : dict.micAria
    );
    btnDemo.textContent = dict.btnDemo;
    btnDemoAlert.textContent = dict.btnDemo;
    micPrivacyNote.textContent = dict.micPrivacyNote;
    emergencyNote.textContent = dict.emergencyNote;
    btnCopyUrl.textContent = dict.btnCopyUrl;

    speakDisplay.setAttribute("aria-label", dict.speakDisplayAria);
    if (speakDisplayText.classList.contains("is-placeholder")) {
      speakDisplayText.textContent = dict.speakPlaceholder;
    }
    speakInputLabel.textContent = dict.speakInputLabel;
    speakInput.placeholder = dict.speakInputPlaceholder;
    voiceLabel.textContent = dict.voiceLabel;
    voiceSelect.setAttribute("aria-label", dict.voiceSelectAria);
    btnSpeakLabel.textContent = dict.btnSpeak;
    btnFullscreen.textContent = dict.btnFullscreen;
    btnSpeakStop.textContent = dict.btnSpeakStop;
    btnSpeakClear.textContent = dict.btnClear;

    quickPhrasesTitle.textContent = dict.quickPhrasesTitle;
    genderToggle.hidden = currentLang !== "ar";
    syncGenderButtonsUI();
    categoryTabsNav.setAttribute("aria-label", dict.categoryTabsAria);
    categoryButtons.forEach(function (catBtn) {
      const key = catBtn.getAttribute("data-category");
      if (dict.categories[key]) {
        catBtn.textContent = dict.categories[key];
      }
    });

    customPhraseLabel.textContent = dict.customLabel;
    customPhraseInput.placeholder = dict.customPlaceholder;
    btnAddCustom.textContent = dict.btnAddCustom;

    fullscreenOverlay.setAttribute("aria-label", dict.fullscreenAria);
    btnFsSpeak.textContent = dict.btnFsSpeak;
    btnFsClose.textContent = dict.btnFsClose;

    recognitionLang = dict.speechLang;
    selectedVoiceURI = loadSavedVoice(currentLang);
    updateListeningUI(false, dict.micHintIdle, dict.statusReady);
    syncCaptionsEmptyState();
    hideSpeechAlert();
    populateVoiceList();
    renderQuickPhrases(activeCategory);
    updateSmartReplies();

    if (!SpeechRecognitionAPI) {
      showSpeechAlert(dict.alerts.unsupported);
    }
  }

  btnLang.addEventListener("click", function () {
    stopAllListening(null, false);
    stopSpeakingVoice();
    closeFullscreenDisplay();
    hideClearConfirmBar();
    hideClearUndoBar();
    currentLang = currentLang === "en" ? "ar" : "en";
    saveLang(currentLang);
    applyLanguageUI();
    showToast(t().toasts.langSwitched);
  });

  /* ================= 5. أدوات مساعدة (رسالة سريعة ونسخ وحالة الشريط العلوي) ================= */
  function showToast(message, durationMs) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, durationMs || 2800);
  }

  function setStatus(text, isLive) {
    statusPill.textContent = text;
    statusPill.classList.toggle("is-live", Boolean(isLive));
  }

  function scrollCaptionsToBottom() {
    captionsPanel.scrollTop = captionsPanel.scrollHeight;
  }

  function copyTextFallback(text) {
    const tempArea = document.createElement("textarea");
    tempArea.value = text;
    tempArea.setAttribute("readonly", "");
    tempArea.style.position = "fixed";
    tempArea.style.opacity = "0";
    document.body.appendChild(tempArea);
    tempArea.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_err) {
      copied = false;
    }
    document.body.removeChild(tempArea);
    return copied;
  }

  async function copyString(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return true;
      } catch (_err) {
        // نجرّب الطريقة البديلة لو المتصفح منع الحافظة الحديثة
      }
    }

    if (copyTextFallback(text)) {
      showToast(successMsg);
      return true;
    }

    showToast(t().toasts.copyFailed);
    return false;
  }

  /* ================= 6. التحكم في حجم الخط (24px إلى 72px) ================= */
  function applyFontSize() {
    document.documentElement.style.setProperty("--caption-size", fontSize + "px");
    fontSizeBadge.textContent = fontSize + "px";
    btnFontDown.disabled = fontSize <= FONT_MIN;
    btnFontUp.disabled = fontSize >= FONT_MAX;
  }

  btnFontDown.addEventListener("click", function () {
    if (fontSize > FONT_MIN) {
      fontSize = Math.max(FONT_MIN, fontSize - FONT_STEP);
      saveFontSize(fontSize);
      applyFontSize();
    }
  });

  btnFontUp.addEventListener("click", function () {
    if (fontSize < FONT_MAX) {
      fontSize = Math.min(FONT_MAX, fontSize + FONT_STEP);
      saveFontSize(fontSize);
      applyFontSize();
    }
  });

  /* ================= 7. منع قفل الشاشة أثناء الاستماع (Screen Wake Lock) ================= */
  async function requestWakeLock() {
    if (!("wakeLock" in navigator) || wakeLockSentinel) {
      return;
    }
    try {
      const sentinel = await navigator.wakeLock.request("screen");
      if (!shouldListen && !isDemoRunning) {
        try {
          await sentinel.release();
        } catch (_releaseErr) {
          // تجاهل
        }
        wakeLockSentinel = null;
        wakeLockPill.hidden = true;
        return;
      }
      wakeLockSentinel = sentinel;
      wakeLockPill.hidden = false;
      wakeLockSentinel.addEventListener("release", function () {
        wakeLockSentinel = null;
        wakeLockPill.hidden = true;
      });
    } catch (_err) {
      wakeLockSentinel = null;
      wakeLockPill.hidden = true;
    }
  }

  async function releaseWakeLock() {
    if (!wakeLockSentinel) {
      wakeLockPill.hidden = true;
      return;
    }
    try {
      await wakeLockSentinel.release();
    } catch (_err) {
      // تجاهل
    } finally {
      wakeLockSentinel = null;
      wakeLockPill.hidden = true;
    }
  }

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && (shouldListen || isDemoRunning)) {
      requestWakeLock();
    }
  });

  /* ================= 8. التنقل بين الشاشتين ================= */
  function switchTab(mode) {
    const isListenTab = mode === "listen";

    tabListen.classList.toggle("is-active", isListenTab);
    tabListen.setAttribute("aria-selected", String(isListenTab));
    panelListen.hidden = !isListenTab;

    tabSpeak.classList.toggle("is-active", !isListenTab);
    tabSpeak.setAttribute("aria-selected", String(!isListenTab));
    panelSpeak.hidden = isListenTab;

    if (!isListenTab) {
      stopAllListening(t().statusReady, true);
      hideClearConfirmBar();
      hideClearUndoBar();
    } else {
      stopSpeakingVoice();
      closeFullscreenDisplay();
      scrollCaptionsToBottom();
    }
    saveTab(isListenTab ? "listen" : "speak");
  }

  tabListen.addEventListener("click", function () {
    switchTab("listen");
  });

  tabSpeak.addEventListener("click", function () {
    switchTab("speak");
  });

  /* ================= 9. عرض الجمل في لوحة «اسمع واكتب» ================= */
  function syncCaptionsEmptyState() {
    const hasInterim = interimCaptionEl.textContent.trim().length > 0;
    captionsEmpty.hidden = finalLines.length > 0 || hasInterim;
  }

  function appendFinalLine(text) {
    const cleanText = text.trim();
    if (!cleanText) {
      return;
    }
    captionsEmpty.hidden = true;
    finalLines.push(cleanText);

    const lineEl = document.createElement("p");
    lineEl.className = "caption-final";
    lineEl.setAttribute("dir", "auto");
    lineEl.textContent = cleanText;
    finalCaptionsEl.appendChild(lineEl);

    scrollCaptionsToBottom();
    updateSmartReplies();
  }

  /* ================= 9ب. الردود الذكية السريعة (تحليل محلي بالكلمات المفتاحية فقط) ================= */
  function normalizeForMatch(text) {
    return (text || "")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .trim();
  }

  function detectSmartReplyIntent(sentence) {
    const raw = (sentence || "").trim();
    const norm = normalizeForMatch(raw);
    if (!norm) {
      return null;
    }

    const padded = " " + norm.replace(/[،؟?!.,:;()[\]"'«»\-—]/g, " ") + " ";

    // 1. أسئلة الألم والصحة
    if (
      / (?:و|ف|ب)?(?:ال)?(?:الم|المك|الام|دوا|دواء|دواك|علاج|دكتور|كشف|تعب|تعبان|تعبانه|مريض|مريضه|صداع|سخونيه|حراره|حساسيه|تنفس|صدر|صدرك|صدري|بطن|بطنك|بطني|راس|راسك|راسي|ظهر|ظهرك|ضهر|ضهرك|اسنان|سنان|مستشفي|عياده|ضغط|سكر) /.test(
        padded
      ) ||
      /(وجع|بيوجع|توجع|موجوع|حاسس بايه|حاسه بايه|بتحس بايه|بتشتكي|\bpain\b|\bhurts?\b|\bach(?:e|es|ing)\b|\bsick\b|\bsymptoms?\b|\bfever\b|\bheadache\b|\bdizzy\b|\bmedicine\b|\bmedication\b|\bdoctor\b|\ballerg(?:y|ic)\b|\bchest\b|\bstomach\b|\bhead\b|\bthroat\b|\bbreath(?:e|ing)\b|\bhospital\b|\bclinic\b|\bunwell\b|where does it hurt|how do you feel)/.test(
        norm
      )
    ) {
      return "pain";
    }

    // 2. أسئلة السعر والشراء والدفع
    if (
      / (?:ب|ال)?(?:بكام|سعر|سعره|سعرها|تمن|تمنه|تمنها|جنيه|ريال|دولار|فلوس|حساب|حسابك|فاتوره|خصم|تخفيض|عرض|كاش|فيزا|كارت|ادفع|هتدفع|دفع|غالي|غاليه|رخيص|رخيصه|تكلفه|يكلف|مقاس|لون) /.test(
        padded
      ) ||
      /(\bprice\b|\bcosts?\b|how much|\bdollars?\b|\bpounds?\b|\btotal\b|\bbill\b|\breceipt\b|\bdiscount\b|\bsale\b|\bcash\b|\bcard\b|\bpay(?:ment)?\b|\bexpensive\b|\bcheap\b|\bcharge\b|\bfee\b|\bsize\b|\bcolor\b|\bbuy\b)/.test(
        norm
      )
    ) {
      return "price";
    }

    // 3. أسئلة الاسم أو العنوان أو رقم التليفون أو البطاقة
    if (
      / (?:ال)?(?:اسمك|اسمه|اسم|عنوانك|عنوان|تليفون|تليفونك|تلفون|تلفونك|موبايل|موبايلك|رقمك|بطاقه|هويه|بياناتك|مكانك) /.test(
        padded
      ) ||
      /(اسم حضرتك|ساكن فين|ساكنه فين|رقم التليفون|رقم الهاتف|الرقم القومي|your name|what(?:'s| is) your name|full name|\baddress\b|where do you live|phone number|your number|mobile number|\btelephone\b|contact number|your id|\bid card\b|\bidentity\b)/.test(
        norm
      )
    ) {
      return "identity";
    }

    // 4. أسئلة نعم أو لا
    if (
      /^(هل|هو|هي|انت|انتي|حضرتك|ممكن|ينفع|عايز|عايزه|محتاج|محتاجه|عندك|معاك|معاكي|فاهم|فاهمه|جاهز|جاهزه|موافق|موافقه|تحب|تحبي|تقدر|تقدري)(\s|$)/.test(
        norm
      ) ||
      /(ولا لا|تمام كده|متاكد|متاكده| صح\s*[؟?]?$)/.test(norm) ||
      /^(do|does|did|is|are|was|were|can|could|will|would|should|have|has|had|may|might)\b|\b(right\?|okay\?|ok\?|sure\?|ready\?|correct\?|agree\?|or not)\b/.test(
        norm
      )
    ) {
      return "yesno";
    }

    // 5. أي جملة عامة أخرى
    return "general";
  }

  function getSmartRepliesForIntent(intent) {
    const dict = t();
    if (
      currentLang === "ar" &&
      arGender === "f" &&
      dict.smartRepliesFem &&
      dict.smartRepliesFem[intent]
    ) {
      return dict.smartRepliesFem[intent];
    }
    return (dict.smartReplies && dict.smartReplies[intent]) || dict.smartReplies.general;
  }

  function hideSmartReplies() {
    smartRepliesEl.hidden = true;
    smartRepliesGrid.innerHTML = "";
    panelListen.classList.remove("has-smart-replies");
  }

  function updateSmartReplies() {
    if (finalLines.length === 0) {
      hideSmartReplies();
      return;
    }
    const latestSentence = finalLines[finalLines.length - 1];
    const intent = detectSmartReplyIntent(latestSentence);
    if (!intent) {
      hideSmartReplies();
      return;
    }

    const replies = getSmartRepliesForIntent(intent);
    smartRepliesGrid.innerHTML = "";
    smartRepliesEl.setAttribute("data-intent", intent);

    replies.forEach(function (replyText) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "smart-reply-btn";
      btn.setAttribute("dir", "auto");
      btn.textContent = replyText;
      btn.addEventListener("click", function () {
        switchTab("speak");
        speakInput.value = replyText;
        speakText(replyText);
        speakDisplay.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      smartRepliesGrid.appendChild(btn);
    });

    smartRepliesEl.hidden = false;
    panelListen.classList.add("has-smart-replies");
  }

  function setInterimText(text) {
    const cleanText = text.trim();
    lastInterimText = cleanText;
    interimCaptionEl.textContent = cleanText;
    syncCaptionsEmptyState();
    scrollCaptionsToBottom();
  }

  function commitPendingInterim() {
    const pending = lastInterimText.trim();
    if (!pending) {
      return;
    }
    if (finalLines.length === 0 || finalLines[finalLines.length - 1] !== pending) {
      appendFinalLine(pending);
    }
    setInterimText("");
  }

  function showSpeechAlert(message) {
    speechAlertText.textContent = message;
    speechAlert.hidden = false;
  }

  function hideSpeechAlert() {
    speechAlert.hidden = true;
  }

  function updateDemoButtonsState() {
    const busy = Boolean(shouldListen || isListening || isStartingMic || isDemoRunning);
    btnDemo.disabled = busy;
    btnDemoAlert.disabled = busy;
  }

  function updateListeningUI(active, hintText, statusText) {
    btnMic.classList.toggle("is-listening", active);
    btnMic.setAttribute("aria-pressed", String(active));
    btnMic.setAttribute("aria-label", active ? t().micAriaListening : t().micAria);
    captionsPanel.classList.toggle("is-listening", active);
    soundWave.classList.toggle("is-active", active);
    btnStop.hidden = !active;
    btnStop.disabled = !active;
    micHint.textContent = hintText;
    setStatus(statusText, active);
    updateDemoButtonsState();
  }

  /* ================= 10. تشغيل تحويل الصوت لنص (Web Speech API) ================= */
  const SpeechRecognitionAPI =
    window.SpeechRecognition || window.webkitSpeechRecognition || null;

  // تشخيص خطأ عتاد المايك فقط عند حدوث خطأ فعلي (بدون فتح/قفل المايك قبل البدء لتفادي تأخير العربي)
  async function diagnoseMicHardware() {
    const alerts = t().alerts;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showSpeechAlert(alerts.noDevice);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(function (track) {
        track.stop();
      });
      showSpeechAlert(alerts.noDevice);
    } catch (err) {
      const errName = err && err.name ? err.name : "";
      if (errName === "NotAllowedError" || errName === "PermissionDeniedError") {
        showSpeechAlert(alerts.denied);
      } else if (errName === "NotReadableError") {
        showSpeechAlert(alerts.busyDevice);
      } else if (errName === "NotFoundError" || errName === "DevicesNotFoundError") {
        showSpeechAlert(alerts.noDevice);
      } else {
        showSpeechAlert(alerts.genericAccess);
      }
    }
  }

  function createFreshRecognition(langCode) {
    const rec = new SpeechRecognitionAPI();
    rec.lang = langCode;
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    function markActiveListening() {
      clearTimeout(restartTimer);
      isStartingMic = false;
      isListening = true;
      consecutiveErrors = 0;
      hideSpeechAlert();
      updateListeningUI(true, t().micHintListening, t().statusListening);
      requestWakeLock();
    }

    rec.onstart = function () {
      lastSessionStartAt = Date.now();
      lastFinalIndex = -1;
      markActiveListening();
    };

    rec.onaudiostart = function () {
      if (shouldListen && !isListening) {
        markActiveListening();
      }
    };

    rec.onresult = function (event) {
      consecutiveErrors = 0;
      let interimCombined = "";
      const startIdx = Math.max(0, lastFinalIndex + 1);

      for (let i = startIdx; i < event.results.length; i += 1) {
        const result = event.results[i];
        const transcript = result && result[0] ? result[0].transcript : "";
        const cleanTranscript = transcript.trim();
        if (!cleanTranscript) {
          continue;
        }

        if (result.isFinal) {
          lastFinalIndex = i;
          if (finalLines.length === 0 || finalLines[finalLines.length - 1] !== cleanTranscript) {
            appendFinalLine(cleanTranscript);
          }
        } else {
          interimCombined += (interimCombined ? " " : "") + cleanTranscript;
        }
      }

      setInterimText(interimCombined);
    };

    rec.onerror = function (event) {
      const err = event.error;
      const dict = t();

      if (err === "no-speech") {
        return;
      }

      if (err === "aborted" && !shouldListen) {
        return;
      }

      if (err === "language-not-supported" && recognitionLang === dict.speechLang) {
        recognitionLang = dict.speechFallbackLang;
        recognition = null;
        showToast(dict.toasts.langFallback);
        return;
      }

      consecutiveErrors += 1;
      shouldListen = false;
      isListening = false;
      isStartingMic = false;
      clearTimeout(restartTimer);
      commitPendingInterim();
      updateListeningUI(false, dict.micHintIdle, dict.statusStopped);
      releaseWakeLock();

      if (err === "not-allowed" || err === "service-not-allowed") {
        showSpeechAlert(dict.alerts.denied);
      } else if (err === "audio-capture") {
        diagnoseMicHardware();
      } else if (err === "network") {
        showSpeechAlert(navigator.onLine ? dict.alerts.networkOnline : dict.alerts.networkOffline);
      } else {
        showSpeechAlert(dict.alerts.fallbackError.replace("{err}", err));
      }
    };

    rec.onend = function () {
      isListening = false;
      isStartingMic = false;
      commitPendingInterim();

      if (shouldListen && consecutiveErrors < 3) {
        clearTimeout(restartTimer);
        const elapsed = Date.now() - lastSessionStartAt;
        const restartDelay = elapsed < 400 ? 250 : 50;
        restartTimer = setTimeout(function () {
          if (!shouldListen) {
            return;
          }
          try {
            if (recognition && recognition.lang === recognitionLang) {
              recognition.start();
            } else {
              recognition = createFreshRecognition(recognitionLang);
              recognition.start();
            }
          } catch (_err) {
            try {
              recognition = createFreshRecognition(recognitionLang);
              recognition.start();
            } catch (_err2) {
              shouldListen = false;
              updateListeningUI(false, t().micHintIdle, t().statusStopped);
              releaseWakeLock();
            }
          }
        }, restartDelay);
        return;
      }

      if (!isDemoRunning) {
        updateListeningUI(false, t().micHintIdle, t().statusReady);
        releaseWakeLock();
      }
    };

    return rec;
  }

  function startListening() {
    const dict = t();

    if (!SpeechRecognitionAPI) {
      showSpeechAlert(dict.alerts.unsupported);
      speechAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    if (!window.isSecureContext) {
      showSpeechAlert(dict.alerts.insecure);
      speechAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    if (isStartingMic) {
      return;
    }

    stopDemo(false);
    hideSpeechAlert();
    hideClearConfirmBar();
    hideClearUndoBar();

    shouldListen = true;
    isStartingMic = true;
    consecutiveErrors = 0;
    lastFinalIndex = -1;
    lastInterimText = "";
    lastSessionStartAt = Date.now();

    btnStop.hidden = false;
    btnStop.disabled = false;
    micHint.textContent = dict.micHintStarting;
    setStatus(dict.statusStartingMic, true);
    updateDemoButtonsState();

    try {
      if (recognition && recognition.lang === recognitionLang) {
        recognition.start();
      } else {
        recognition = createFreshRecognition(recognitionLang);
        recognition.start();
      }
    } catch (_err) {
      try {
        recognition = createFreshRecognition(recognitionLang);
        recognition.start();
      } catch (_err2) {
        shouldListen = false;
        isStartingMic = false;
        updateListeningUI(false, t().micHintIdle, t().statusStopped);
        showSpeechAlert(t().alerts.startFailed);
      }
    }
  }

  function stopAllListening(nextStatus, commitPending) {
    shouldListen = false;
    isStartingMic = false;
    clearTimeout(restartTimer);
    stopDemo(false);

    if (commitPending) {
      commitPendingInterim();
    } else {
      setInterimText("");
    }

    if (recognition) {
      try {
        recognition.onend = null;
        recognition.onerror = null;
        recognition.onresult = null;
        if (typeof recognition.abort === "function") {
          recognition.abort();
        } else {
          recognition.stop();
        }
      } catch (_err) {
        // تجاهل
      }
      recognition = null;
    }

    isListening = false;
    updateListeningUI(false, t().micHintIdle, nextStatus || t().statusStopped);
    releaseWakeLock();
  }

  btnMic.addEventListener("click", function () {
    if (shouldListen || isListening || isStartingMic) {
      stopAllListening(t().statusStopped, true);
    } else {
      startListening();
    }
  });

  btnStop.addEventListener("click", function () {
    stopAllListening(t().statusStopped, true);
  });

  btnCopyUrl.addEventListener("click", function () {
    copyString(window.location.href, t().toasts.copiedUrl);
  });

  /* ================= 11. وضع المثال الجاهز كلمة كلمة ================= */
  function stopDemo(resetUI) {
    clearTimeout(demoTimer);
    demoTimer = null;
    const wasRunning = isDemoRunning;
    isDemoRunning = false;

    if (wasRunning && resetUI) {
      setInterimText("");
      updateListeningUI(false, t().micHintIdle, t().statusReady);
      releaseWakeLock();
    } else {
      updateDemoButtonsState();
    }
  }

  function startDemo() {
    if (isDemoRunning || shouldListen || isListening || isStartingMic) {
      return;
    }

    hideClearConfirmBar();
    hideClearUndoBar();
    const sentences = t().demoSentences;
    isDemoRunning = true;
    updateListeningUI(true, t().micHintDemo, t().statusDemo);
    requestWakeLock();

    let sentenceIdx = 0;
    let wordIdx = 0;
    let words = sentences[0].split(" ");

    function nextTick() {
      if (!isDemoRunning) {
        return;
      }

      wordIdx += 1;

      if (wordIdx < words.length) {
        setInterimText(words.slice(0, wordIdx).join(" "));
        demoTimer = setTimeout(nextTick, 220);
      } else {
        setInterimText("");
        appendFinalLine(sentences[sentenceIdx]);

        sentenceIdx += 1;
        if (sentenceIdx < sentences.length) {
          wordIdx = 0;
          words = sentences[sentenceIdx].split(" ");
          demoTimer = setTimeout(nextTick, 360);
        } else {
          stopDemo(true);
          showToast(t().toasts.demoDone);
        }
      }
    }

    demoTimer = setTimeout(nextTick, 180);
  }

  btnDemo.addEventListener("click", startDemo);
  btnDemoAlert.addEventListener("click", startDemo);

  /* ================= 12. مسح الكلام (تأكيد ثابت + إلغاء + تراجع) ونسخ المحادثة ================= */
  let clearUndoTimer = null;
  let lastClearedLines = [];
  let lastClearedInterim = "";

  function hideClearConfirmBar() {
    clearConfirmBar.hidden = true;
  }

  function hideClearUndoBar() {
    clearTimeout(clearUndoTimer);
    clearUndoTimer = null;
    clearUndoBar.hidden = true;
    lastClearedLines = [];
    lastClearedInterim = "";
  }

  function restoreClearedCaptions() {
    if (lastClearedLines.length === 0 && !lastClearedInterim) {
      hideClearUndoBar();
      return;
    }
    lastClearedLines.forEach(function (line) {
      appendFinalLine(line);
    });
    if (lastClearedInterim) {
      setInterimText(lastClearedInterim);
    }
    hideClearUndoBar();
    showToast(t().toasts.restored);
  }

  btnClear.addEventListener("click", function () {
    const hasCaptions =
      finalLines.length > 0 || interimCaptionEl.textContent.trim().length > 0;
    if (!hasCaptions && !isDemoRunning) {
      hideClearConfirmBar();
      showToast(t().toasts.nothingToClear);
      return;
    }
    hideClearUndoBar();
    clearConfirmBar.hidden = false;
    clearConfirmBar.scrollIntoView({ behavior: "auto", block: "nearest" });
    btnClearCancel.focus();
  });

  btnClearCancel.addEventListener("click", function () {
    hideClearConfirmBar();
    btnClear.focus();
  });

  btnClearConfirm.addEventListener("click", function () {
    lastClearedLines = finalLines.slice();
    lastClearedInterim = interimCaptionEl.textContent.trim();
    hideClearConfirmBar();
    stopDemo(true);
    finalLines = [];
    finalCaptionsEl.innerHTML = "";
    lastInterimText = "";
    interimCaptionEl.textContent = "";
    captionsEmpty.hidden = false;
    hideSmartReplies();
    if (lastClearedLines.length > 0 || lastClearedInterim) {
      clearUndoBar.hidden = false;
      clearTimeout(clearUndoTimer);
      clearUndoTimer = setTimeout(hideClearUndoBar, 12000);
    } else {
      showToast(t().toasts.cleared);
    }
  });

  btnClearUndo.addEventListener("click", restoreClearedCaptions);

  btnCopy.addEventListener("click", function () {
    if (finalLines.length === 0) {
      showToast(t().toasts.nothingToCopy);
      return;
    }
    copyString(finalLines.join("\n"), t().toasts.copiedChat);
  });

  /* ================= 13. ترتيب ذكي للأصوات الطبيعية (Natural / Google / Neural) ================= */
  function scoreVoice(voice, targetLang) {
    const name = (voice.name || "").toLowerCase();
    const vLang = (voice.lang || "").toLowerCase().replace("_", "-");
    let score = 0;

    // تفضيل الأصوات الطبيعية السحابية أو العصبية على الأصوات الآلية القديمة
    if (/natural|neural|online|google|wavenet|enhanced|premium/.test(name)) {
      score += 100;
    }
    if (targetLang === "ar") {
      if (vLang === "ar-eg") score += 45;
      else if (vLang.startsWith("ar-")) score += 25;
      if (/salma|shakir|hamed|zariyah|laila|maged|tarik|mariam|amira/.test(name)) {
        score += 35;
      }
    } else {
      if (vLang === "en-us") score += 45;
      else if (vLang === "en-gb") score += 30;
      else if (vLang.startsWith("en-")) score += 20;
      if (/aria|jenny|guy|samantha|google us english|zira|ava|andrew/.test(name)) {
        score += 30;
      }
    }

    // تقليل أولوية المحركات الآلية الضعيفة
    if (/espeak|festival|mbrola|compact/.test(name)) {
      score -= 40;
    }
    if (voice.localService === false) {
      score += 15;
    }
    return score;
  }

  function populateVoiceList() {
    if (!("speechSynthesis" in window)) {
      voiceSelect.innerHTML = "";
      const opt = document.createElement("option");
      opt.value = "auto";
      opt.textContent = t().voiceNone;
      voiceSelect.appendChild(opt);
      voiceSelect.disabled = true;
      return;
    }

    const allVoices = window.speechSynthesis.getVoices() || [];
    const prefix = currentLang === "ar" ? "ar" : "en";

    availableLangVoices = allVoices
      .filter(function (v) {
        return v.lang && v.lang.toLowerCase().startsWith(prefix);
      })
      .sort(function (a, b) {
        return scoreVoice(b, currentLang) - scoreVoice(a, currentLang);
      });

    voiceSelect.innerHTML = "";
    voiceSelect.disabled = false;

    const autoOpt = document.createElement("option");
    autoOpt.value = "auto";
    if (availableLangVoices.length > 0) {
      autoOpt.textContent = t().voiceAuto + ": " + availableLangVoices[0].name;
    } else {
      autoOpt.textContent = t().voiceNone;
    }
    voiceSelect.appendChild(autoOpt);

    availableLangVoices.forEach(function (voice) {
      const opt = document.createElement("option");
      opt.value = voice.voiceURI || voice.name;
      opt.textContent = voice.name + " (" + voice.lang + ")";
      voiceSelect.appendChild(opt);
    });

    voiceSelect.value = selectedVoiceURI;
    if (voiceSelect.selectedIndex === -1) {
      voiceSelect.value = "auto";
      if (availableLangVoices.length > 0) {
        selectedVoiceURI = "auto";
      }
    }
  }

  function getChosenVoice(targetLang) {
    const desiredLang = targetLang || currentLang;
    const allVoices =
      "speechSynthesis" in window ? window.speechSynthesis.getVoices() || [] : [];
    const prefix = desiredLang === "ar" ? "ar" : "en";
    const rankedVoices = allVoices
      .filter(function (v) {
        return v.lang && v.lang.toLowerCase().startsWith(prefix);
      })
      .sort(function (a, b) {
        return scoreVoice(b, desiredLang) - scoreVoice(a, desiredLang);
      });

    if (desiredLang === currentLang && selectedVoiceURI !== "auto") {
      const exact = rankedVoices.find(function (v) {
        return (v.voiceURI || v.name) === selectedVoiceURI;
      });
      if (exact) {
        return exact;
      }
    }

    const savedForLang = loadSavedVoice(desiredLang);
    if (savedForLang !== "auto") {
      const savedMatch = rankedVoices.find(function (v) {
        return (v.voiceURI || v.name) === savedForLang;
      });
      if (savedMatch) {
        return savedMatch;
      }
    }

    return rankedVoices[0] || null;
  }

  // كشف لغة النص المكتوب تلقائياً لمنع قراءة الإنجليزي بصوت عربي أو العكس
  function detectTextLang(text) {
    if (/[\u0600-\u06FF]/.test(text)) {
      return "ar";
    }
    if (/[A-Za-z]/.test(text)) {
      return "en";
    }
    return currentLang;
  }

  voiceSelect.addEventListener("change", function () {
    selectedVoiceURI = voiceSelect.value || "auto";
    saveVoice(currentLang, selectedVoiceURI);
  });

  if ("speechSynthesis" in window) {
    populateVoiceList();
    window.speechSynthesis.addEventListener("voiceschanged", populateVoiceList);
  }

  /* ================= 14. شاشة «اكتب وانطق» والنطق الصوتي ================= */
  function showLargeSpeakText(text) {
    speakDisplayText.textContent = text;
    speakDisplayText.classList.remove("is-placeholder");
  }

  function resetSpeakDisplay() {
    speakDisplayText.textContent = t().speakPlaceholder;
    speakDisplayText.classList.add("is-placeholder");
    speakDisplay.classList.remove("is-speaking");
  }

  function setSpeakingUI(speaking) {
    speakDisplay.classList.toggle("is-speaking", speaking);
    speakDisplay.setAttribute("aria-busy", String(speaking));
    btnSpeakStop.disabled = !speaking;
    if (speaking) {
      setStatus(t().toasts.speaking, true);
    } else if (!isListening && !isDemoRunning) {
      setStatus(t().statusReady, false);
    }
  }

  function stopSpeakingVoice() {
    clearTimeout(speechCheckTimer);
    clearTimeout(speakStartTimer);
    speakStartTimer = null;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingUI(false);
  }

  function getActiveSpeakText() {
    const typed = speakInput.value.trim();
    if (typed) {
      return typed;
    }
    if (!speakDisplayText.classList.contains("is-placeholder")) {
      return speakDisplayText.textContent.trim();
    }
    return "";
  }

  function speakText(rawText, fromFullscreen) {
    const cleanText = rawText.trim();
    if (!cleanText) {
      showToast(t().toasts.typeFirst);
      speakInput.focus();
      return;
    }

    showLargeSpeakText(cleanText);

    if (!("speechSynthesis" in window)) {
      showToast(t().toasts.noTts);
      return;
    }

    clearTimeout(speechCheckTimer);
    clearTimeout(speakStartTimer);
    speakStartTimer = null;
    const wasSpeaking =
      window.speechSynthesis.speaking || window.speechSynthesis.pending;
    if (wasSpeaking) {
      window.speechSynthesis.cancel();
    }

    const detectedLang = detectTextLang(cleanText);
    const chosenVoice = getChosenVoice(detectedLang);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang =
      chosenVoice && chosenVoice.lang
        ? chosenVoice.lang
        : I18N[detectedLang].speechLang;
    utterance.rate = detectedLang === "ar" ? 0.94 : 0.98;
    utterance.pitch = 1;

    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }

    let announcedSpeaking = false;
    function announceSpeakingOnce() {
      if (!announcedSpeaking) {
        announcedSpeaking = true;
        showToast(t().toasts.speaking);
      }
    }

    utterance.onstart = function () {
      clearTimeout(speechCheckTimer);
      setSpeakingUI(true);
      announceSpeakingOnce();
    };

    utterance.onend = function () {
      clearTimeout(speechCheckTimer);
      setSpeakingUI(false);
    };

    utterance.onerror = function () {
      clearTimeout(speechCheckTimer);
      setSpeakingUI(false);
    };

    function dispatchSpeak() {
      window.speechSynthesis.speak(utterance);
      speechCheckTimer = setTimeout(function () {
        if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
          setSpeakingUI(false);
        }
      }, 1500);
    }

    setSpeakingUI(true);
    announceSpeakingOnce();
    if (wasSpeaking) {
      speakStartTimer = setTimeout(function () {
        speakStartTimer = null;
        dispatchSpeak();
      }, 40);
    } else {
      dispatchSpeak();
    }
  }

  btnSpeak.addEventListener("click", function () {
    speakText(getActiveSpeakText());
  });

  btnSpeakStop.addEventListener("click", function () {
    stopSpeakingVoice();
  });

  btnSpeakClear.addEventListener("click", function () {
    stopSpeakingVoice();
    speakInput.value = "";
    resetSpeakDisplay();
    document.querySelectorAll(".phrase-btn.is-selected").forEach(function (el) {
      el.classList.remove("is-selected");
    });
  });

  speakInput.addEventListener("input", function () {
    const typed = speakInput.value.trim();
    if (typed) {
      showLargeSpeakText(typed);
    } else {
      resetSpeakDisplay();
    }
  });

  speakInput.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      speakText(speakInput.value);
    }
  });

  /* ================= 15. شاشة العرض الكاملة للي قدامك (مع Focus Trap) ================= */
  function fitFullscreenText() {
    if (fullscreenOverlay.hidden) {
      return;
    }
    const len = fullscreenText.textContent.trim().length;
    let size = len <= 25 ? 72 : len <= 60 ? 54 : len <= 120 ? 42 : 34;
    size = Math.min(size, Math.max(30, Math.round(window.innerWidth * 0.14)));
    const minSize = 18;

    fullscreenText.style.fontSize = size + "px";
    while (
      size > minSize &&
      (fullscreenText.scrollHeight > fullscreenText.clientHeight ||
        fullscreenText.scrollWidth > fullscreenText.clientWidth)
    ) {
      size -= 2;
      fullscreenText.style.fontSize = size + "px";
    }
  }

  function openFullscreenDisplay() {
    const text = getActiveSpeakText();
    if (!text) {
      showToast(t().toasts.fullscreenEmpty);
      speakInput.focus();
      return;
    }
    showLargeSpeakText(text);
    fullscreenText.textContent = text;
    fullscreenOverlay.hidden = false;
    toastEl.classList.add("is-floating");
    document.body.style.overflow = "hidden";
    fitFullscreenText();
    btnFsClose.focus();
  }

  function closeFullscreenDisplay() {
    if (fullscreenOverlay.hidden) {
      return;
    }
    fullscreenOverlay.hidden = true;
    toastEl.classList.remove("is-floating");
    document.body.style.overflow = "";
    if (!panelSpeak.hidden) {
      btnFullscreen.focus();
    }
  }

  btnFullscreen.addEventListener("click", openFullscreenDisplay);

  btnFsSpeak.addEventListener("click", function () {
    speakText(fullscreenText.textContent, true);
  });

  btnFsClose.addEventListener("click", closeFullscreenDisplay);

  window.addEventListener("resize", fitFullscreenText);

  document.addEventListener("keydown", function (event) {
    if (fullscreenOverlay.hidden) {
      return;
    }
    if (event.key === "Escape") {
      closeFullscreenDisplay();
      return;
    }
    if (event.key === "Tab") {
      const focusables = [btnFsSpeak, btnFsClose];
      const activeIdx = focusables.indexOf(document.activeElement);
      event.preventDefault();
      if (event.shiftKey) {
        focusables[(activeIdx - 1 + focusables.length) % focusables.length].focus();
      } else {
        focusables[(activeIdx + 1) % focusables.length].focus();
      }
    }
  });

  /* ================= 16. حفظ وعرض «جُملي الخاصة» في ذاكرة الجهاز ================= */
  function loadCustomPhrases() {
    try {
      const saved = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed
        .filter(function (item) {
          return typeof item === "string" && item.trim().length > 0;
        })
        .map(function (item) {
          return item.trim();
        });
    } catch (_err) {
      return [];
    }
  }

  function saveCustomPhrases() {
    try {
      window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(customPhrases));
    } catch (_err) {
      showToast(t().toasts.customSaveErr);
    }
  }

  function addCustomPhrase() {
    const text = customPhraseInput.value.trim();
    if (!text) {
      showToast(t().toasts.customEmptyInput);
      customPhraseInput.focus();
      return;
    }
    if (customPhrases.indexOf(text) !== -1) {
      showToast(t().toasts.customDuplicate);
      return;
    }
    customPhrases.unshift(text);
    saveCustomPhrases();
    customPhraseInput.value = "";
    renderQuickPhrases("custom");
    showToast(t().toasts.customSaved);
  }

  btnAddCustom.addEventListener("click", addCustomPhrase);

  customPhraseInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      addCustomPhrase();
    }
  });

  /* ================= 17. عرض الجمل الجاهزة والشخصية حسب التصنيف واللغة ================= */
  function renderQuickPhrases(category) {
    activeCategory = category;
    const isCustom = category === "custom";
    customPhraseBox.hidden = !isCustom;
    emergencyNote.hidden = category !== "emergency";
    phrasesGrid.innerHTML = "";

    const list = isCustom
      ? customPhrases
      : (currentLang === "ar" && arGender === "f" && t().quickPhrasesFem
          ? t().quickPhrasesFem[category]
          : t().quickPhrases[category]) || [];

    if (isCustom && list.length === 0) {
      const emptyEl = document.createElement("p");
      emptyEl.className = "phrases-empty";
      emptyEl.textContent = t().customEmpty;
      phrasesGrid.appendChild(emptyEl);
      return;
    }

    list.forEach(function (phrase, index) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phrase-btn";
      btn.setAttribute("dir", "auto");
      btn.textContent = phrase;

      btn.addEventListener("click", function () {
        document.querySelectorAll(".phrase-btn.is-selected").forEach(function (el) {
          el.classList.remove("is-selected");
        });
        btn.classList.add("is-selected");
        speakInput.value = phrase;
        speakText(phrase);
        speakDisplay.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });

      if (isCustom) {
        const row = document.createElement("div");
        row.className = "phrase-row";

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "phrase-delete-btn";
        delBtn.setAttribute("aria-label", t().deletePhraseAria);
        delBtn.textContent = "×";
        let delConfirmTimer = null;
        let isDelConfirming = false;

        delBtn.addEventListener("click", function () {
          if (!isDelConfirming) {
            isDelConfirming = true;
            delBtn.classList.add("is-confirming");
            delBtn.textContent = t().deletePhraseConfirm;
            delBtn.setAttribute("aria-label", t().confirmDeletePhraseAria);
            showToast(t().toasts.confirmDeletePhrase);
            delConfirmTimer = setTimeout(function () {
              isDelConfirming = false;
              delBtn.classList.remove("is-confirming");
              delBtn.textContent = "×";
              delBtn.setAttribute("aria-label", t().deletePhraseAria);
            }, 12000);
            return;
          }
          clearTimeout(delConfirmTimer);
          customPhrases.splice(index, 1);
          saveCustomPhrases();
          renderQuickPhrases("custom");
          showToast(t().toasts.customDeleted);
        });

        row.appendChild(btn);
        row.appendChild(delBtn);
        phrasesGrid.appendChild(row);
      } else {
        phrasesGrid.appendChild(btn);
      }
    });
  }

  function syncGenderButtonsUI() {
    const isFem = arGender === "f";
    btnGenderM.classList.toggle("is-active", !isFem);
    btnGenderM.setAttribute("aria-pressed", String(!isFem));
    btnGenderF.classList.toggle("is-active", isFem);
    btnGenderF.setAttribute("aria-pressed", String(isFem));
  }

  [btnGenderM, btnGenderF].forEach(function (gBtn) {
    gBtn.addEventListener("click", function () {
      arGender = gBtn.getAttribute("data-gender") === "f" ? "f" : "m";
      saveGender(arGender);
      syncGenderButtonsUI();
      renderQuickPhrases(activeCategory);
      updateSmartReplies();
    });
  });

  function syncCategoryButtonsUI(category) {
    categoryButtons.forEach(function (b) {
      const isCurrent = b.getAttribute("data-category") === category;
      b.classList.toggle("is-active", isCurrent);
      b.setAttribute("aria-selected", String(isCurrent));
    });
  }

  categoryButtons.forEach(function (catBtn) {
    catBtn.addEventListener("click", function () {
      const selectedCat = catBtn.getAttribute("data-category");
      syncCategoryButtonsUI(selectedCat);
      saveCategory(selectedCat);
      renderQuickPhrases(selectedCat);
    });
  });

  /* ================= 18. دعم التثبيت على الموبايل والتشغيل أوفلاين (PWA) ================= */
  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredInstallPrompt = event;
    btnInstall.classList.add("is-ready");
  });

  btnInstall.addEventListener("click", async function () {
    if (!deferredInstallPrompt) {
      const isStandalone =
        (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
        window.navigator.standalone === true;
      showToast(isStandalone ? t().toasts.alreadyInstalled : t().toasts.installUnavailable, 6000);
      return;
    }
    const promptEvent = deferredInstallPrompt;
    deferredInstallPrompt = null;
    btnInstall.classList.remove("is-ready");
    try {
      await promptEvent.prompt();
      if (promptEvent.userChoice) {
        await promptEvent.userChoice;
      }
    } catch (_err) {
      showToast(t().toasts.installUnavailable, 6000);
    }
  });

  window.addEventListener("appinstalled", function () {
    deferredInstallPrompt = null;
    btnInstall.classList.remove("is-ready");
    showToast(t().toasts.installed);
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {
        // يكمل شغّال عادي لو التسجيل غير متاح
      });
    });
  }

  /* ================= 19. التشغيل المبدئي عند فتح الصفحة ================= */
  applyFontSize();
  syncCategoryButtonsUI(activeCategory);
  applyLanguageUI();
  const initialTab = loadSavedTab();
  if (initialTab !== "listen") {
    switchTab(initialTab);
  }
})();
