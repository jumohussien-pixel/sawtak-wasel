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
  const SPEECH_SPEED_STORAGE_KEY = "sawtak_wasel_speed_v1";
  const MY_CARD_STORAGE_KEY = "sawtak_wasel_my_card_v1";
  const PHRASE_USAGE_STORAGE_KEY = "sawtak_wasel_phrase_usage_v1";
  const PLACE_PHRASES_STORAGE_KEY = "sawtak_wasel_place_phrases_v1";
  const PHRASE_ORDER_STORAGE_KEY = "sawtak_wasel_phrase_order_v1";
  const PHRASE_PINNED_STORAGE_KEY = "sawtak_wasel_phrase_pinned_v1";
  const HIDDEN_PRESETS_STORAGE_KEY = "sawtak_wasel_hidden_presets_v1";
  const PLACE_CATEGORIES = ["hospital", "shop", "school", "emergency", "everyday"];
  const SMART_REPLIES_PROXY_URL = "/api/smart-replies";
  const SMART_REPLIES_TIMEOUT_MS = 7000;
  const CONVERSATION_MEMORY_LIMIT = 6;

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
      smartRepliesLoading: "Refining...",
      smartRepliesAiBadge: "Gemini AI",
      correctionPrefix: "Fixed:",
      correctionUndo: "Undo",
      noiseWarning: "Unclear audio — ask the speaker to repeat closer to the mic.",
      noiseDismissAria: "Dismiss audio warning",
      lowConfidenceTag: "unclear",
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
      micPrivacyNote: "Mic audio isn't saved. Smart replies may send heard text to Google Gemini — never saved phrases or personal data.",
      emergencyNote: "Note: These phrases help you communicate with people nearby and do not place an emergency call.",
      offlineBanner: "Offline mode — Quick Phrases, My Card, Settings, and local Smart Replies work offline. Live speech-to-text & Gemini AI need internet.",
      offlineInfoNote: "Offline ready: Quick Phrases, My Card, and Settings work offline after first load. Live speech-to-text and Gemini AI replies need internet (local Smart Replies still work offline).",
      btnDemo: "Try Sample Demo",
      btnCopyUrl: "Copy Link for Chrome",
      speakDisplayAria: "Large display message",
      speakPlaceholder: "Type your message below or tap a quick phrase to show and speak it...",
      speakInputLabel: "Type the sentence you want to speak",
      speakInputPlaceholder: "Type what you want to say here...",
      voiceLabel: "Voice:",
      voiceSelectAria: "Select English speaking voice",
      voiceAuto: "Auto (Best)",
      voiceNone: "Default Browser Voice",
      speedLabel: "Speed:",
      speedGroupAria: "Speaking speed",
      speeds: {
        slow: "Slow",
        normal: "Normal",
        fast: "Fast"
      },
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
        everyday: "Everyday",
        custom: "My Phrases"
      },
      customLabel: "Write a phrase to save on your device",
      customPlaceholder: "Write a phrase to save (your name, emergency contact)...",
      placeAddPlaceholder: "Add phrase under {place}...",
      btnAddCustom: "Save Phrase",
      customEmpty: "No saved phrases yet — type a sentence above (like your name or emergency contact) and tap Save Phrase. Works offline too.",
      placeEmptyAllHidden: "All preset phrases are hidden here. Add your own phrase above or tap Restore Hidden.",
      personalTag: "My phrase",
      btnManage: "Manage",
      btnManageDone: "Done",
      btnMoveUpAria: "Move phrase up",
      btnMoveDownAria: "Move phrase down",
      btnHidePreset: "Hide",
      btnHidePresetAria: "Hide this preset phrase",
      btnRestoreHidden: "Restore Hidden ({n})",
      deletePhraseAria: "Delete phrase",
      deletePhraseConfirm: "Delete?",
      confirmDeletePhraseAria: "Tap again to confirm deleting phrase",
      btnResetOrder: "Reset Order",
      phraseUsageTitle: "Used {n} times",
      fullscreenAria: "Fullscreen message display",
      btnFsSpeak: "Speak Again",
      btnFsClose: "Close",
      myCard: {
        title: "My Card",
        localBadge: "On this device only",
        summaryEmpty: "Add your name, blood type, allergies, and close contact to show fullscreen anytime.",
        btnShow: "Show My Card",
        btnEdit: "Edit Card",
        editorTitle: "Edit My Card",
        privacyNote: "Saved on this device only — never sent to Google Gemini or any server.",
        labelName: "Full Name",
        placeholderName: "Your name",
        labelBlood: "Blood Type",
        bloodNotSet: "Not set",
        labelAllergies: "Allergies",
        placeholderAllergies: "e.g., Penicillin, peanuts (or None)",
        labelMedical: "Important Medical Notes",
        placeholderMedical: "Conditions, daily medications, communication preference...",
        labelContactName: "Close Contact Name",
        placeholderContactName: "Family member or friend",
        labelContactPhone: "Close Contact Phone",
        placeholderContactPhone: "+20 ... or phone number",
        btnSave: "Save Card",
        btnSaveShow: "Save & Show Fullscreen",
        btnDelete: "Delete Card",
        deleteConfirmPrompt: "Delete all My Card details from this device?",
        fsBadge: "MY COMMUNICATION CARD",
        fsIntro: "I am deaf / hard of hearing / non-speaking. Please read my details below:",
        fsContact: "Close Contact",
        btnFsSpeak: "Speak Card Aloud",
        btnFsEdit: "Edit",
        toastSaved: "My Card saved on your device ✓",
        toastDeleted: "My Card deleted from this device",
        toastEmpty: "Fill in at least one field on My Card first",
        toastSaveErr: "Could not save My Card to browser storage",
        speakPrefixName: "My name is",
        speakPrefixBlood: "My blood type is",
        speakPrefixAllergies: "Allergies:",
        speakPrefixMedical: "Medical notes:",
        speakPrefixContact: "Close contact:",
        speakPrefixPhone: "Phone:"
      },
      demoSentences: [
        "Hello! How can I help you today?",
        "Where does it hurt right now?",
        "The total is $45 — would you like to pay by card?"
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
        ],
        everyday: [
          "Hello! I communicate by text — please take your time.",
          "Could you please speak slowly and face me?",
          "Please write the address or time on my phone.",
          "One moment, I am typing my reply.",
          "Thank you for your patience and understanding."
        ]
      },
      alerts: {
        unsupported: "Live speech-to-text isn't supported in this browser. Copy the link and open it in Google Chrome to use the mic, or use Type & Speak / Try Sample Demo.",
        insecure: "Microphone access needs a secure HTTPS connection (this page is on HTTP). Open the HTTPS link in Google Chrome, or use Type & Speak / Try Sample Demo.",
        denied: "Microphone permission was denied. Tap the lock or settings icon next to the address bar, set Microphone to Allow, then reload and tap the mic — or try the Sample Demo.",
        serviceBlocked: "Speech recognition is blocked by this browser or device settings. Allow microphone and speech services, open this app in Google Chrome, or use Type & Speak / Try Sample Demo.",
        noDevice: "No microphone was found on this device. Connect or enable a microphone in your device settings and try again, or use Type & Speak / Try Sample Demo.",
        busyDevice: "Your microphone is being used by another app. Close the other app and tap the mic again, or try the Sample Demo.",
        captureFailed: "Your microphone was found, but the browser couldn't capture audio. Close other apps using the mic, reload the page, and try again — or try the Sample Demo.",
        genericAccess: "Couldn't access your microphone right now. Check your browser and device mic permissions, open this app in Google Chrome, or try the Sample Demo.",
        networkOnline: "Speech recognition couldn't reach the internet speech service. Check your connection or open this link in standard Google Chrome — or use Type & Speak / Try Sample Demo.",
        networkOffline: "You're offline, so live speech-to-text can't run right now. Reconnect to the internet and tap the mic again, or switch to Type & Speak which works offline.",
        langUnsupported: "Voice recognition isn't available for this language in your browser. Open this app in Google Chrome, switch language, or use Type & Speak / Try Sample Demo.",
        interrupted: "Listening was interrupted before speech could finish. Tap the microphone button to start again, or try the Sample Demo.",
        startFailed: "Couldn't start listening right now. Check your mic connection and open this link in Google Chrome to try again, or try the Sample Demo.",
        fallbackError: "Something went wrong while listening. Check your microphone and internet connection, tap the mic to try again, or use Type & Speak / Try Sample Demo."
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
        confirmDeletePhrase: "Tap Delete again to confirm",
        installed: "Sawtak Wasel installed on your device ✓",
        alreadyInstalled: "Sawtak Wasel is already installed ✓",
        installUnavailable: "Install isn't available here. Open your browser menu and choose \"Install app\" or \"Add to Home Screen\".",
        correctionUndone: "Original text restored",
        orderReset: "Phrase order reset to default ✓",
        presetHidden: "Preset phrase hidden (tap Restore Hidden anytime)",
        presetsRestored: "Hidden phrases restored ✓",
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
      smartRepliesLoading: "جاري التحسين...",
      smartRepliesAiBadge: "Gemini AI",
      correctionPrefix: "تم التصحيح:",
      correctionUndo: "تراجع",
      noiseWarning: "الصوت غير واضح — اطلب من المتحدث يقرّب من المايك ويعيد الكلام.",
      noiseDismissAria: "إخفاء تنبيه وضوح الصوت",
      lowConfidenceTag: "غير واضح",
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
      micPrivacyNote: "صوت المايك لا يُحفظ. الردود الذكية قد ترسل الكلام المسموع لـ Google Gemini — بدون جملك المحفوظة أو بياناتك.",
      emergencyNote: "ملحوظة: جمل الطوارئ للتواصل مع اللي حواليك ومش اتصال مباشر بخدمات الإنقاذ.",
      offlineBanner: "وضع بدون إنترنت — الجمل الجاهزة، بطاقتي، الإعدادات، والردود الذكية المحلية تعمل بدون نت. تحويل الصوت لنص وGemini يحتاجان للإنترنت.",
      offlineInfoNote: "جاهز بدون نت: الجمل الجاهزة، بطاقتي، والإعدادات تعمل بدون إنترنت بعد أول فتح. تحويل الصوت لنص واقتراحات Gemini تحتاج للإنترنت (الردود الذكية المحلية تعمل بدون نت).",
      btnDemo: "جرّب مثال جاهز",
      btnCopyUrl: "انسخ الرابط لـ Chrome",
      speakDisplayAria: "النص المعروض بخط كبير",
      speakPlaceholder: "اكتب كلامك تحت أو اختار جملة جاهزة عشان تظهر هنا وتتنطق...",
      speakInputLabel: "اكتب الجملة اللي عايز تنطقها",
      speakInputPlaceholder: "اكتب اللي عايز تقوله هنا...",
      voiceLabel: "الصوت:",
      voiceSelectAria: "اختيار صوت النطق العربي",
      voiceAuto: "تلقائي (الأفضل)",
      voiceNone: "صوت المتصفح الافتراضي",
      speedLabel: "السرعة:",
      speedGroupAria: "سرعة النطق الصوتي",
      speeds: {
        slow: "بطيء",
        normal: "عادي",
        fast: "سريع"
      },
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
        everyday: "يومي",
        custom: "جُملي"
      },
      customLabel: "اكتب جملة جديدة عشان تحفظها على جهازك",
      customPlaceholder: "اكتب جملة لحفظها (اسمك أو رقم طوارئ)...",
      placeAddPlaceholder: "أضف جملة في {place}...",
      btnAddCustom: "حفظ الجملة",
      customEmpty: "لسه مفيش جمل محفوظة — اكتب جملة فوق (زي اسمك أو رقم للطوارئ) واضغط «حفظ الجملة» عشان تفضل معاك حتى من غير نت.",
      placeEmptyAllHidden: "كل الجمل الجاهزة مخفية في القسم ده. أضف جملتك فوق أو اضغط «إظهار المخفي».",
      personalTag: "جملتي",
      btnManage: "تنظيم",
      btnManageDone: "تم",
      btnMoveUpAria: "نقل الجملة لأعلى",
      btnMoveDownAria: "نقل الجملة لأسفل",
      btnHidePreset: "إخفاء",
      btnHidePresetAria: "إخفاء هذه الجملة الجاهزة",
      btnRestoreHidden: "إظهار المخفي ({n})",
      deletePhraseAria: "حذف الجملة",
      deletePhraseConfirm: "حذف؟",
      confirmDeletePhraseAria: "اضغط تاني لتأكيد حذف الجملة",
      btnResetOrder: "إعادة الترتيب",
      phraseUsageTitle: "استُخدمت {n} مرات",
      fullscreenAria: "عرض الجملة بملء الشاشة",
      btnFsSpeak: "انطق تاني",
      btnFsClose: "إغلاق",
      myCard: {
        title: "بطاقتي",
        localBadge: "على جهازك فقط",
        summaryEmpty: "أضف اسمك وفصيلة دمك والحساسية وشخص قريب للتواصل لعرضها بملء الشاشة في أي وقت.",
        btnShow: "اعرض بطاقتي",
        btnEdit: "تعديل البطاقة",
        editorTitle: "تعديل بطاقتي",
        privacyNote: "محفوظة على جهازك فقط — لا تُرسل إلى Google Gemini أو أي خادم.",
        labelName: "الاسم",
        placeholderName: "اسمك بالكامل",
        labelBlood: "فصيلة الدم",
        bloodNotSet: "غير محددة",
        labelAllergies: "الحساسية",
        placeholderAllergies: "مثال: بنسلين، فول سوداني (أو لا يوجد)",
        labelMedical: "ملاحظات طبية مهمة",
        placeholderMedical: "أمراض مزمنة، أدوية يومية، طريقة التواصل المفضلة...",
        labelContactName: "اسم شخص قريب للتواصل",
        placeholderContactName: "أحد أفراد العائلة أو صديق",
        labelContactPhone: "رقم تليفون الشخص القريب",
        placeholderContactPhone: "01... أو رقم التليفون",
        btnSave: "حفظ البطاقة",
        btnSaveShow: "حفظ وعرض ملء الشاشة",
        btnDelete: "حذف البطاقة",
        deleteConfirmPrompt: "مسح كل بيانات «بطاقتي» من هذا الجهاز؟",
        fsBadge: "بطاقة التواصل الخاصة بي",
        fsIntro: "أنا أصم / ضعيف السمع / غير ناطق. من فضلك اقرأ بياناتي:",
        fsContact: "شخص قريب للتواصل",
        btnFsSpeak: "انطق البطاقة",
        btnFsEdit: "تعديل",
        toastSaved: "تم حفظ بطاقتي على جهازك ✓",
        toastDeleted: "تم حذف بطاقتي من هذا الجهاز",
        toastEmpty: "اكتب معلومة واحدة على الأقل في بطاقتي الأول",
        toastSaveErr: "تعذّر حفظ البطاقة في ذاكرة المتصفح",
        speakPrefixName: "اسمي",
        speakPrefixBlood: "فصيلة دمي",
        speakPrefixAllergies: "الحساسية:",
        speakPrefixMedical: "ملاحظات طبية:",
        speakPrefixContact: "للتواصل مع شخص قريب:",
        speakPrefixPhone: "رقم التليفون:"
      },
      demoSentences: [
        "أهلاً بحضرتك، أقدر أساعدك إزاي النهارده؟",
        "فين الوجع بالظبط ومن إمتى بدأ؟",
        "الحساب 150 جنيه — تحب تدفع كاش ولا بالفيزا؟"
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
        ],
        everyday: [
          "أهلاً بحضرتك! أنا متواصل معاك بالكتابة، خد وقتك.",
          "ممكن تتكلم بهدوء وتبص ناحيتي وأنت بتتكلم؟",
          "ممكن تكتبلي العنوان أو المعاد على الموبايل؟",
          "لحظة واحدة، أنا بكتبلك الرد دلوقتي.",
          "متشكر جداً لصبرك وتفهمك."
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
        ],
        everyday: [
          "أهلاً بحضرتك! أنا متواصلة معاك بالكتابة، خد وقتك.",
          "ممكن تتكلم بهدوء وتبص ناحيتي وأنت بتتكلم؟",
          "ممكن تكتبلي العنوان أو المعاد على الموبايل؟",
          "لحظة واحدة، أنا بكتبلك الرد دلوقتي.",
          "متشكرة جداً لصبرك وتفهمك."
        ]
      },
      alerts: {
        unsupported: "المتصفح ده مش بيدعم تحويل الصوت لنص. انسخ الرابط وافتحه في Google Chrome عشان تستخدم المايك، أو استخدم «اكتب وانطق» أو «جرّب مثال جاهز».",
        insecure: "تشغيل المايك محتاج رابط آمن (HTTPS) والصفحة دي مفتوحة بـ HTTP. افتح الرابط الآمن في Google Chrome، أو استخدم «اكتب وانطق» أو «جرّب مثال جاهز».",
        denied: "تم رفض إذن المايكروفون. اضغط على علامة القفل أو الإعدادات جنب الرابط، اختار «السماح» للمايكروفون، وبعدين حدّث الصفحة ودوس المايك — أو جرّب المثال الجاهز.",
        serviceBlocked: "خدمة التعرّف على الصوت مقفولة من إعدادات المتصفح أو الجهاز. اسمح بالمايك وخدمات الصوت، أو افتح التطبيق في Google Chrome، أو استخدم «اكتب وانطق» أو المثال الجاهز.",
        noDevice: "مفيش مايكروفون متوصل أو شغّال على الجهاز ده. وصّل مايك أو فعّله من إعدادات الجهاز وجرّب تاني، أو استخدم «اكتب وانطق» أو المثال الجاهز.",
        busyDevice: "المايكروفون مستخدم دلوقتي في برنامج تاني. اقفل البرنامج التاني ودوس المايك تاني، أو جرّب المثال الجاهز.",
        captureFailed: "المايك موجود بس المتصفح مقدرش يلقط منه صوت. اقفل أي برنامج تاني بيستخدم المايك وحدّث الصفحة وجرّب تاني — أو جرّب المثال الجاهز.",
        genericAccess: "مقدرناش نوصل للمايكروفون دلوقتي. تأكد من إذن المايك في المتصفح والجهاز، أو افتح التطبيق في Google Chrome، أو جرّب المثال الجاهز.",
        networkOnline: "تحويل الصوت لنص مقدرش يوصل لخدمة الصوت على الإنترنت. تأكد من النت أو افتح الرابط في Google Chrome العادي — أو استخدم «اكتب وانطق» أو المثال الجاهز.",
        networkOffline: "أنت أوفلاين دلوقتي، وتحويل الصوت لنص محتاج إنترنت. شغّل النت ودوس المايك تاني، أو استخدم «اكتب وانطق» اللي شغال بدون نت.",
        langUnsupported: "التعرّف على الصوت للغة دي مش متاح في متصفحك. افتح التطبيق في Google Chrome، أو بدّل اللغة، أو استخدم «اكتب وانطق» أو المثال الجاهز.",
        interrupted: "الاستماع اتقطع قبل ما الكلام يكمّل. اضغط على زرار المايك عشان تبدأ تاني، أو جرّب المثال الجاهز.",
        startFailed: "مقدرناش نبدأ الاستماع دلوقتي. تأكد من توصيل المايك وافتح الرابط في Google Chrome وجرّب تاني، أو جرّب المثال الجاهز.",
        fallbackError: "حصلت مشكلة غير متوقعة أثناء الاستماع. تأكد من المايك والإنترنت ودوس المايك تاني، أو استخدم «اكتب وانطق» أو المثال الجاهز."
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
        confirmDeletePhrase: "اضغط حذف تاني للتأكيد",
        installed: "تم تثبيت «صوتك واصل» على جهازك ✓",
        alreadyInstalled: "«صوتك واصل» متثبّت بالفعل على جهازك ✓",
        installUnavailable: "التثبيت غير متاح هنا. افتح قائمة المتصفح واختار «تثبيت التطبيق» أو «إضافة للشاشة الرئيسية».",
        correctionUndone: "تم استرجاع النص الأصلي",
        orderReset: "تمت إعادة ترتيب الجمل للوضع الافتراضي ✓",
        presetHidden: "تم إخفاء الجملة (تقدر ترجعها من «إظهار المخفي»)",
        presetsRestored: "تم إظهار كل الجمل المخفية ✓",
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
  const offlineBanner = document.getElementById("offline-banner");
  const offlineBannerText = document.getElementById("offline-banner-text");
  const offlineInfoNote = document.getElementById("offline-info-note");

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
  const noiseWarningBar = document.getElementById("noise-warning");
  const noiseWarningTextEl = document.getElementById("noise-warning-text");
  const btnNoiseDismiss = document.getElementById("btn-noise-dismiss");
  const correctionBar = document.getElementById("correction-bar");
  const correctionTextEl = document.getElementById("correction-text");
  const btnCorrectionUndo = document.getElementById("btn-correction-undo");
  const smartRepliesEl = document.getElementById("smart-replies");
  const smartRepliesTitleEl = document.getElementById("smart-replies-title");
  const smartRepliesStatusEl = document.getElementById("smart-replies-status");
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
  const speedLabel = document.getElementById("speed-label");
  const speedToggle = document.getElementById("speed-toggle");
  const speedButtons = document.querySelectorAll(".speed-btn");
  const btnSpeak = document.getElementById("btn-speak");
  const btnSpeakLabel = document.getElementById("btn-speak-label");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const btnSpeakStop = document.getElementById("btn-speak-stop");
  const btnSpeakClear = document.getElementById("btn-speak-clear");
  const quickPhrasesTitle = document.getElementById("quick-phrases-title");
  const btnManagePhrases = document.getElementById("btn-manage-phrases");
  const btnResetPhraseOrder = document.getElementById("btn-reset-phrase-order");
  const btnRestoreHidden = document.getElementById("btn-restore-hidden");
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

  const myCardBar = document.getElementById("my-card-bar");
  const myCardTitleEl = document.getElementById("my-card-title");
  const myCardPrivacyBadge = document.getElementById("my-card-privacy-badge");
  const myCardSummaryEl = document.getElementById("my-card-summary");
  const btnShowCard = document.getElementById("btn-show-card");
  const btnEditCard = document.getElementById("btn-edit-card");

  const cardEditorOverlay = document.getElementById("card-editor-overlay");
  const cardEditorTitle = document.getElementById("card-editor-title");
  const btnCardEditorClose = document.getElementById("btn-card-editor-close");
  const cardEditorPrivacy = document.getElementById("card-editor-privacy");
  const myCardForm = document.getElementById("my-card-form");
  const cardLabelName = document.getElementById("card-label-name");
  const cardInputName = document.getElementById("card-input-name");
  const cardLabelBlood = document.getElementById("card-label-blood");
  const cardInputBlood = document.getElementById("card-input-blood");
  const cardLabelAllergies = document.getElementById("card-label-allergies");
  const cardInputAllergies = document.getElementById("card-input-allergies");
  const cardLabelMedical = document.getElementById("card-label-medical");
  const cardInputMedical = document.getElementById("card-input-medical");
  const cardLabelContactName = document.getElementById("card-label-contact-name");
  const cardInputContactName = document.getElementById("card-input-contact-name");
  const cardLabelContactPhone = document.getElementById("card-label-contact-phone");
  const cardInputContactPhone = document.getElementById("card-input-contact-phone");
  const cardDeleteConfirm = document.getElementById("card-delete-confirm");
  const cardDeleteConfirmText = document.getElementById("card-delete-confirm-text");
  const btnCardDeleteConfirm = document.getElementById("btn-card-delete-confirm");
  const btnCardDeleteCancel = document.getElementById("btn-card-delete-cancel");
  const btnCardSave = document.getElementById("btn-card-save");
  const btnCardSaveShow = document.getElementById("btn-card-save-show");
  const btnCardDelete = document.getElementById("btn-card-delete");

  const cardFullscreenOverlay = document.getElementById("card-fullscreen-overlay");
  const cardFsHeading = document.getElementById("card-fs-heading");
  const cardFsIntro = document.getElementById("card-fs-intro");
  const cardFsContent = document.getElementById("card-fs-content");
  const btnCardFsSpeak = document.getElementById("btn-card-fs-speak");
  const btnCardFsEdit = document.getElementById("btn-card-fs-edit");
  const btnCardFsClose = document.getElementById("btn-card-fs-close");

  /* ================= 3. حالة التطبيق الحالية ================= */
  let currentLang = loadSavedLang();
  let fontSize = loadSavedFontSize();
  let finalLines = [];
  let lastCorrectionRecord = null;
  let conversationTurns = [];
  let lastClearedTurns = [];
  let smartReplyRequestId = 0;
  let smartReplyAbortCtrl = null;
  let interimSmartTimer = null;
  let proxyNotConfigured = false;
  let proxyCooldownUntil = 0;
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
  let activeSpeechAlertKey = null;
  let isDemoRunning = false;
  let demoTimer = null;
  let wakeLockSentinel = null;
  let toastTimer = null;
  let speechCheckTimer = null;
  let speakStartTimer = null;
  let activeSpeakToken = 0;
  let activeCategory = loadSavedCategory();
  let arGender = loadSavedGender();
  let speechSpeed = loadSavedSpeed();
  let availableLangVoices = [];
  let selectedVoiceURI = loadSavedVoice(currentLang);
  let deferredInstallPrompt = null;
  let customPhrases = loadCustomPhrases();
  let myCardData = loadMyCard();
  let phraseUsage = loadPhraseUsage();
  let placePhrases = loadPlacePhrases();
  let phraseOrder = loadPhraseOrder();
  let phraseOrderPinned = loadPhrasePinned();
  let hiddenPresets = loadHiddenPresets();
  let isManagingPhrases = false;
  let selectedPhraseId = "";
  let placePhraseSeq = 0;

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
    const valid = ["hospital", "shop", "school", "emergency", "everyday", "custom"];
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

  function loadSavedSpeed() {
    try {
      const saved = window.localStorage.getItem(SPEECH_SPEED_STORAGE_KEY);
      if (saved === "slow" || saved === "normal" || saved === "fast") {
        return saved;
      }
    } catch (_err) {
      // تجاهل
    }
    return "normal";
  }

  function saveSpeed(speed) {
    try {
      window.localStorage.setItem(SPEECH_SPEED_STORAGE_KEY, speed);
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
    noiseWarningTextEl.textContent = dict.noiseWarning;
    btnNoiseDismiss.setAttribute("aria-label", dict.noiseDismissAria);
    btnCorrectionUndo.textContent = dict.correctionUndo;
    if (lastCorrectionRecord && !correctionBar.hidden) {
      const arrow = currentLang === "ar" ? " ← " : " → ";
      correctionTextEl.textContent =
        dict.correctionPrefix + " \"" + lastCorrectionRecord.from + "\"" + arrow + "\"" + lastCorrectionRecord.to + "\"";
    }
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
    offlineBannerText.textContent = dict.offlineBanner;
    offlineInfoNote.textContent = dict.offlineInfoNote;
    syncOfflineBanner();
    btnCopyUrl.textContent = dict.btnCopyUrl;

    speakDisplay.setAttribute("aria-label", dict.speakDisplayAria);
    if (speakDisplayText.classList.contains("is-placeholder")) {
      speakDisplayText.textContent = dict.speakPlaceholder;
    }
    speakInputLabel.textContent = dict.speakInputLabel;
    speakInput.placeholder = dict.speakInputPlaceholder;
    voiceLabel.textContent = dict.voiceLabel;
    voiceSelect.setAttribute("aria-label", dict.voiceSelectAria);
    speedLabel.textContent = dict.speedLabel;
    speedToggle.setAttribute("aria-label", dict.speedGroupAria);
    speedButtons.forEach(function (sBtn) {
      const key = sBtn.getAttribute("data-speed");
      if (dict.speeds && dict.speeds[key]) {
        sBtn.textContent = dict.speeds[key];
      }
    });
    syncSpeedButtonsUI();
    btnSpeakLabel.textContent = dict.btnSpeak;
    btnFullscreen.textContent = dict.btnFullscreen;
    btnSpeakStop.textContent = dict.btnSpeakStop;
    btnSpeakClear.textContent = dict.btnClear;

    quickPhrasesTitle.textContent = dict.quickPhrasesTitle;
    syncManagePhrasesButton();
    btnResetPhraseOrder.textContent = dict.btnResetOrder;
    syncRestoreHiddenButton();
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

    applyMyCardLanguageUI();

    recognitionLang = dict.speechLang;
    selectedVoiceURI = loadSavedVoice(currentLang);
    updateListeningUI(false, dict.micHintIdle, activeSpeechAlertKey ? dict.statusStopped : dict.statusReady);
    syncCaptionsEmptyState();
    populateVoiceList();
    renderQuickPhrases(activeCategory);
    updateSmartReplies();

    if (!SpeechRecognitionAPI) {
      showSpeechAlertByKey("unsupported", false);
    } else if (activeSpeechAlertKey) {
      showSpeechAlertByKey(activeSpeechAlertKey, false);
    } else {
      hideSpeechAlert();
    }
  }

  btnLang.addEventListener("click", function () {
    stopAllListening(null, false);
    stopSpeakingVoice();
    closeFullscreenDisplay();
    closeCardEditor();
    closeCardFullscreen();
    hideClearConfirmBar();
    hideClearUndoBar();
    hideCorrectionBar();
    hideNoiseWarning();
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

  function syncOfflineBanner() {
    if (!offlineBanner) {
      return;
    }
    const isOffline = navigator.onLine === false;
    offlineBanner.hidden = !isOffline;
  }

  window.addEventListener("offline", syncOfflineBanner);
  window.addEventListener("online", syncOfflineBanner);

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
      closeCardEditor();
      closeCardFullscreen();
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
  function syncSpeechNoticeLayout() {
    const hasNotice = !correctionBar.hidden || !noiseWarningBar.hidden;
    panelListen.classList.toggle("has-speech-notice", hasNotice);
  }

  function showNoiseWarning() {
    noiseWarningTextEl.textContent = t().noiseWarning;
    noiseWarningBar.hidden = false;
    syncSpeechNoticeLayout();
  }

  function hideNoiseWarning() {
    noiseWarningBar.hidden = true;
    syncSpeechNoticeLayout();
  }

  btnNoiseDismiss.addEventListener("click", hideNoiseWarning);

  function hideCorrectionBar() {
    correctionBar.hidden = true;
    correctionTextEl.textContent = "";
    lastCorrectionRecord = null;
    syncSpeechNoticeLayout();
  }

  function extractNumericSignature(text) {
    const normalized = normalizeArabicDigits(text || "");
    const matches = normalized.match(/[$€£]?\d+(?:[.,:]\d+)?/g);
    return matches ? matches.join("|") : "";
  }

  function preserveLeadingCase(matched, replacement) {
    if (!matched || !replacement) {
      return replacement;
    }
    if (/^[A-Z]/.test(matched) && /^[a-z]/.test(replacement)) {
      return replacement.charAt(0).toUpperCase() + replacement.slice(1);
    }
    return replacement;
  }

  /* طبقة تصحيح متحفّظة لأخطاء التعرّف الصوتي الشائعة (طبي / سعر / يومي) بدون لمس الأرقام أو الأسماء */
  const EN_CORRECTION_RULES = [
    { re: /\bwhere\s+does\s+it\s+(?:heard|heart)\b/gi, rep: "where does it hurt" },
    { re: /\bdoes\s+it\s+heard\b/gi, rep: "does it hurt" },
    { re: /\b(in|on)\s+my\s+chess\b/gi, rep: "$1 my chest" },
    { re: /\bchess\s+pain\b/gi, rep: "chest pain" },
    { re: /\b(have\s+a|got\s+a|high)\s+favor\b/gi, rep: "$1 fever" },
    { re: /\bblood\s+pleasure\b/gi, rep: "blood pressure" },
    { re: /\b(?:proscription|per\s+scription)\b/gi, rep: "prescription" },
    { re: /\ballergic\s+to\s+pencil\s+in\b/gi, rep: "allergic to penicillin" },
    { re: /\bhead\s+egg\b/gi, rep: "headache" },
    { re: /\bstomach\s+egg\b/gi, rep: "stomach ache" },
    { re: /\bheart\s+a\s+tack\b/gi, rep: "heart attack" },
    { re: /\bemergency\s+loom\b/gi, rep: "emergency room" },
    { re: /\bcall\s+(?:an\s+am\s+balance|and\s+ambulance)\b/gi, rep: "call an ambulance" },
    { re: /\bhow\s+(?:match|march)\s+(is|does|for)\b/gi, rep: "how much $1" },
    { re: /\bpay\s+by\s+car\b/gi, rep: "pay by card" },
    { re: /\bcredit\s+car\b(?=\s*(?:or|please|here|\?|$))/gi, rep: "credit card" },
    { re: /\b(any|a)\s+this\s+count\b/gi, rep: "$1 discount" },
    { re: /\b(get|need|want)\s+a\s+(?:receive|re\s+seat)\b/gi, rep: "$1 a receipt" },
    { re: /\bphone\s+lumber\b/gi, rep: "phone number" },
    { re: /\b(?:write\s+it\s+town|right\s+it\s+down)\b/gi, rep: "write it down" },
    { re: /\bhard\s+of\s+herring\b/gi, rep: "hard of hearing" }
  ];

  const AR_CORRECTION_RULES = [
    { re: /(^|[\s،؟?!.,])(?:بكل|بكلام|بكلم)\s+(دي|ده|الحاجة|الحاجه|السعر|الكيلو|الواحد)(?=$|[\s،؟?!.,])/g, rep: "$1بكام $2" },
    { re: /(^|[\s،؟?!.,])(عامل|عاملة|عامله)\s+كلام(?=$|[\s،؟?!.,])/g, rep: "$1$2 كام" },
    { re: /(^|[\s،؟?!.,])الشعر\s+كام(?=$|[\s،؟?!.,])/g, rep: "$1السعر كام" },
    { re: /(^|[\s،؟?!.,])(في|فيه)\s+(?:خسم|خضم|خصن)(?=$|[\s،؟?!.,])/g, rep: "$1$2 خصم" },
    { re: /(^|[\s،؟?!.,])(?:بالفيسة|بالفيسه|بالفيذا|بالبيزا)(?=$|[\s،؟?!.,])/g, rep: "$1بالفيزا" },
    { re: /(^|[\s،؟?!.,])(فين|عندك|من\s+(?:إمتى|امتى|امتا))\s+الوجة(?=$|[\s،؟?!.,])/g, rep: "$1$2 الوجع" },
    { re: /(^|[\s،؟?!.,])الوجة\s+(ده|فين|من|شديد|في)(?=$|[\s،؟?!.,])/g, rep: "$1الوجع $2" },
    { re: /(^|[\s،؟?!.,])(الوجع|الألم|الم|التعب)(\s+ده|\s+دي)?\s+من\s+(?:أنتي|انتي|أنتى|انتى)(?=$|[\s،؟?!.,])/g, rep: "$1$2$3 من إمتى" },
    { re: /(^|[\s،؟?!.,])(ألم|الم|وجع)\s+في\s+سدري(?=$|[\s،؟?!.,])/g, rep: "$1$2 في صدري" },
    { re: /(^|[\s،؟?!.,])(ألم|الم|وجع)\s+في\s+سدرك(?=$|[\s،؟?!.,])/g, rep: "$1$2 في صدرك" },
    { re: /(^|[\s،؟?!.,])(ألم|الم|وجع)\s+في\s+بتني(?=$|[\s،؟?!.,])/g, rep: "$1$2 في بطني" },
    { re: /(^|[\s،؟?!.,])(?:زغط|دغط)\s+(الدم|عالي|واطي)(?=$|[\s،؟?!.,])/g, rep: "$1ضغط $2" },
    { re: /(^|[\s،؟?!.,])(?:مداد|مضاض)\s+حيوي(?=$|[\s،؟?!.,])/g, rep: "$1مضاد حيوي" },
    { re: /(^|[\s،؟?!.,])(?:الرشطة|الرشتة|الرشته)(?=$|[\s،؟?!.,])/g, rep: "$1الروشتة" },
    { re: /(^|[\s،؟?!.,])(?:التخاليل)(?=$|[\s،؟?!.,])/g, rep: "$1التحاليل" },
    { re: /(^|[\s،؟?!.,])(?:تخاليل)(?=$|[\s،؟?!.,])/g, rep: "$1تحاليل" },
    { re: /(^|[\s،؟?!.,])(?:بالاسعاب|بالإسعاب|بالاسعاط|بالأسعاب)(?=$|[\s،؟?!.,])/g, rep: "$1بالإسعاف" },
    { re: /(^|[\s،؟?!.,])(?:الاسعاب|الإسعاب)(?=$|[\s،؟?!.,])/g, rep: "$1الإسعاف" },
    { re: /(^|[\s،؟?!.,])رغم\s+(التليفون|التلفون|الموبايل|الواتس|الواتساب)(?=$|[\s،؟?!.,])/g, rep: "$1رقم $2" },
    { re: /(^|[\s،؟?!.,])لو\s+صمحت(?=$|[\s،؟?!.,])/g, rep: "$1لو سمحت" },
    { re: /(^|[\s،؟?!.,])(?:السيدلية|السيدليه)(?=$|[\s،؟?!.,])/g, rep: "$1الصيدلية" },
    { re: /(^|[\s،؟?!.,])(?:البتاقة|البتاقه|البطاكة)(?=$|[\s،؟?!.,])/g, rep: "$1البطاقة" }
  ];

  function correctMisrecognitions(rawText, langHint) {
    const original = (rawText || "").trim();
    if (!original) {
      return { text: original, changed: false, from: "", to: "" };
    }
    // حماية الأسماء: عدم تعديل الجمل القصيرة المخصصة للتعريف بالاسم فقط
    if (/^(?:my name is|i am|i'm|call me|اسمي|أنا اسمي|انا اسمي)\s+[^\s]+(?:\s+[^\s]+){0,3}$/i.test(original)) {
      return { text: original, changed: false, from: "", to: "" };
    }

    const numBefore = extractNumericSignature(original);
    const detected = detectTextLang(original) || langHint || currentLang;
    const rules = detected === "ar" ? AR_CORRECTION_RULES : EN_CORRECTION_RULES;

    let updated = original;
    let firstFrom = "";
    let firstTo = "";

    for (let i = 0; i < rules.length; i += 1) {
      const rule = rules[i];
      rule.re.lastIndex = 0;
      const next = updated.replace(rule.re, function () {
        const fullMatch = arguments[0];
        let rep = rule.rep;
        for (let g = 1; g < arguments.length - 2; g += 1) {
          rep = rep.replace(new RegExp("\\$" + g, "g"), arguments[g] || "");
        }
        if (detected !== "ar") {
          rep = preserveLeadingCase(fullMatch, rep);
        }
        if (!firstFrom && fullMatch.trim() !== rep.trim()) {
          firstFrom = fullMatch.trim();
          firstTo = rep.trim();
        }
        return rep;
      });
      updated = next;
    }

    // حماية الأرقام: إلغاء التصحيح تماماً لو تغيّر أي رقم أو عملة
    if (updated === original || extractNumericSignature(updated) !== numBefore) {
      return { text: original, changed: false, from: "", to: "" };
    }

    return {
      text: updated,
      changed: true,
      from: firstFrom || original,
      to: firstTo || updated
    };
  }

  /* ترقيم الجمل النهائية فقط (؟ للعربي، ? للإنجليزي، . لغير الأسئلة) بدون لمس النص المؤقت */
  function applySentencePunctuation(text, langHint) {
    const clean = (text || "").trim();
    if (!clean) {
      return "";
    }
    const detected = detectTextLang(clean) || langHint || currentLang;
    let out = clean;
    if (detected === "en" && /^[a-z]/.test(out)) {
      out = out.charAt(0).toUpperCase() + out.slice(1);
    }
    if (/[.!?؟…،:;]$/.test(out)) {
      return out;
    }

    const norm = normalizeForMatch(out);
    let isQuestion = false;
    if (detected === "ar") {
      if (
        /^(هل|ايه|ليه|فين|امتي|امتا|ازاي|كام|بكام|بكم|مين|انهي|ممكن|ينفع|عندك|تقدر|تقدري|تحب|تحبي|معاك|معاكي|في خصم|فيه خصم)(\s|$)/.test(norm) ||
        /(بكام|بكم|من امتي|من امتا|الساعه كام|عامل كام|عامله كام|عاملين كام|قد ايه|اسمك ايه|ساكن فين|ساكنه فين|في خصم|فيه خصم|ولا لا|صح)$/.test(norm) ||
        /(^|\s)(بكام|بكم|من امتي|من امتا|الساعه كام|اسمك ايه|ساكن فين|فين الوجع|فين الالم|ايه رايك)(\s|$)/.test(norm)
      ) {
        isQuestion = true;
      }
      return out + (isQuestion ? "؟" : ".");
    }

    const isExclamation = /^(?:what\s+a|how\s+(?:nice|great|wonderful|lovely|kind|amazing))\b/i.test(norm);
    if (
      !isExclamation &&
      (/^(?:who|what|where|when|why|how|which|whose|is|are|was|were|do|does|did|can|could|will|would|shall|should|may|might|have|has|had)\b/.test(norm) ||
        /(?:,|\s)(?:right|okay|ok|sure|ready|correct|or not|isn't it|aren't you|don't you|do you|can you|would you|did you|will you)$/.test(norm))
    ) {
      isQuestion = true;
    }
    return out + (isQuestion ? "?" : ".");
  }

  /* تقييم جودة الصوت المكتشف: كشف الثقة المنخفضة أو الكلام المشوش بدون تعطيل المحادثة */
  function assessTranscriptQuality(rawText, confidence) {
    const clean = (rawText || "").trim();
    if (!clean) {
      return { quality: "garbled", reason: "empty" };
    }
    const letterDigitCount = (clean.match(/[\u0600-\u06FFA-Za-z0-9]/g) || []).length;
    if (letterDigitCount === 0) {
      return { quality: "garbled", reason: "no_letters" };
    }
    const nonSpaceCount = clean.replace(/\s+/g, "").length;
    if (nonSpaceCount >= 4 && (nonSpaceCount - letterDigitCount) / nonSpaceCount > 0.45) {
      return { quality: "garbled", reason: "symbol_noise" };
    }
    if (/(.)\1{4,}/.test(clean.replace(/\s+/g, ""))) {
      return { quality: "garbled", reason: "repeated_chars" };
    }
    if (/(?:^|\s)([\u0600-\u06FFA-Za-z]{1,2})(?:\s+\1){3,}(?=\s|$)/i.test(clean)) {
      return { quality: "garbled", reason: "repeated_fragments" };
    }
    if (/(?:^|\s)[\u0600-\u06FFA-Za-z](?:\s+[\u0600-\u06FFA-Za-z]){3,}(?=\s|$)/.test(clean)) {
      return { quality: "garbled", reason: "broken_fragments" };
    }
    if (typeof confidence === "number" && confidence > 0 && confidence < 0.55) {
      return { quality: "low_confidence", reason: "low_confidence" };
    }
    return { quality: "ok", reason: "ok" };
  }

  function renderCaptionLineContent(lineEl, text, isLowConfidence) {
    lineEl.textContent = text;
    lineEl.classList.toggle("is-low-confidence", Boolean(isLowConfidence));
    if (isLowConfidence) {
      const tag = document.createElement("span");
      tag.className = "caption-unclear-tag";
      tag.textContent = t().lowConfidenceTag;
      lineEl.appendChild(tag);
    }
  }

  function showCorrectionBar(record) {
    lastCorrectionRecord = record;
    const arrow = currentLang === "ar" ? " ← " : " → ";
    correctionTextEl.textContent =
      t().correctionPrefix + " \"" + record.from + "\"" + arrow + "\"" + record.to + "\"";
    btnCorrectionUndo.textContent = t().correctionUndo;
    correctionBar.hidden = false;
    syncSpeechNoticeLayout();
  }

  btnCorrectionUndo.addEventListener("click", function () {
    if (!lastCorrectionRecord) {
      hideCorrectionBar();
      return;
    }
    const rec = lastCorrectionRecord;
    if (rec.lineIndex >= 0 && rec.lineIndex < finalLines.length) {
      finalLines[rec.lineIndex] = rec.originalFinal;
      if (rec.lineEl && rec.lineEl.isConnected) {
        renderCaptionLineContent(rec.lineEl, rec.originalFinal, rec.isLowConfidence);
      }
      if (conversationTurns.length > 0 && rec.lineIndex === finalLines.length - 1) {
        for (let i = conversationTurns.length - 1; i >= 0; i -= 1) {
          if (conversationTurns[i].role === "other") {
            conversationTurns[i].text = rec.originalFinal;
            break;
          }
        }
        updateSmartReplies(true);
      }
    }
    hideCorrectionBar();
    showToast(t().toasts.correctionUndone);
  });

  function syncCaptionsEmptyState() {
    const hasInterim = interimCaptionEl.textContent.trim().length > 0;
    captionsEmpty.hidden = finalLines.length > 0 || hasInterim;
  }

  function appendFinalLine(text, options) {
    const rawClean = (text || "").trim();
    if (!rawClean) {
      return;
    }
    const opts = options || {};
    clearTimeout(interimSmartTimer);
    interimSmartTimer = null;

    let isLowConfidence = false;
    if (!opts.skipQualityCheck && !isDemoRunning) {
      const assessment = assessTranscriptQuality(rawClean, opts.confidence);
      if (assessment.quality === "garbled") {
        showNoiseWarning();
        return;
      }
      if (assessment.quality === "low_confidence") {
        isLowConfidence = true;
        showNoiseWarning();
      } else {
        hideNoiseWarning();
      }
    }

    captionsEmpty.hidden = true;

    let displayText = rawClean;
    let correction = { text: rawClean, changed: false, from: "", to: "" };
    if (!opts.skipCorrection && !isDemoRunning) {
      correction = correctMisrecognitions(rawClean, currentLang);
      displayText = correction.text;
    }

    const originalPunctuated = isDemoRunning ? rawClean : applySentencePunctuation(rawClean, currentLang);
    if (!isDemoRunning) {
      displayText = applySentencePunctuation(displayText, currentLang);
    }

    const lineIndex = finalLines.length;
    finalLines.push(displayText);

    const lineEl = document.createElement("p");
    lineEl.className = "caption-final";
    lineEl.setAttribute("dir", "auto");
    renderCaptionLineContent(lineEl, displayText, isLowConfidence);
    finalCaptionsEl.appendChild(lineEl);

    if (correction.changed) {
      showCorrectionBar({
        lineIndex: lineIndex,
        lineEl: lineEl,
        from: correction.from,
        to: correction.to,
        originalFinal: originalPunctuated,
        isLowConfidence: isLowConfidence
      });
    } else {
      hideCorrectionBar();
    }

    scrollCaptionsToBottom();
    const localPlan = buildLocalSmartReplies(displayText, currentLang, arGender, conversationTurns);
    pushConversationTurn("other", displayText, localPlan.intent, localPlan.subIntent);
    renderSmartReplyResult(localPlan, false);
    requestProxySmartReplies(displayText, localPlan);
  }

  /* ================= 9ب. محرك الردود الذكية السريعة (ذاكرة 6 أدوار + Gemini Proxy + Fallback محلي) ================= */
  function pushConversationTurn(role, text, intent, subIntent) {
    const clean = (text || "").trim().slice(0, 240);
    if (!clean) {
      return;
    }
    conversationTurns.push({
      role: role === "user" ? "user" : "other",
      text: clean,
      intent: intent || "general",
      subIntent: subIntent || ""
    });
    if (conversationTurns.length > CONVERSATION_MEMORY_LIMIT) {
      conversationTurns = conversationTurns.slice(-CONVERSATION_MEMORY_LIMIT);
    }
  }

  function normalizeArabicDigits(text) {
    return (text || "")
      .replace(/[\u0660-\u0669]/g, function (d) {
        return String(d.charCodeAt(0) - 0x0660);
      })
      .replace(/[\u06F0-\u06F9]/g, function (d) {
        return String(d.charCodeAt(0) - 0x06F0);
      });
  }

  function normalizeForMatch(text) {
    return normalizeArabicDigits(text || "")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/\s+/g, " ")
      .trim();
  }

  function extractContextEntities(raw, norm) {
    const cleanNumText = normalizeArabicDigits(raw || "");
    const entities = {
      firstNumber: "",
      priceText: "",
      timeText: "",
      qtyText: ""
    };

    // استخراج الوقت مثل 5:30 أو 5 pm أو الساعة 4
    const clockMatch = cleanNumText.match(/\b(\d{1,2}:\d{2}(?:\s*(?:am|pm|ص|م))?)\b/i);
    if (clockMatch) {
      entities.timeText = clockMatch[1].trim();
    } else {
      const hourEn = norm.match(/\b(\d{1,2}\s*(?:am|pm|o'clock|hours?|hrs?|minutes?|mins?|days?|weeks?))\b/i);
      const hourAr = norm.match(/(?:الساعه\s*(\d{1,2})|(\d{1,2})\s*(?:ساعه|ساعات|دقيقه|دقايق|ايام|يوم|اسبوع|اسابيع))/);
      if (hourEn) {
        entities.timeText = hourEn[1].trim();
      } else if (hourAr) {
        entities.timeText = (hourAr[1] ? "الساعة " + hourAr[1] : hourAr[0]).trim();
      }
    }

    // استخراج السعر مع العملة إن وجدت (تجاهل أرقام الهواتف 7+ أرقام)
    const priceEnBefore = cleanNumText.match(/([$€£]\s*\d{1,6}(?:[.,]\d{1,2})?)/);
    const priceEnAfter = norm.match(/\b(\d{1,6}(?:[.,]\d{1,2})?)\s*(dollars?|bucks?|pounds?|egp|sar|eur|usd|le)\b/i);
    const priceAr = norm.match(/\b(\d{1,6}(?:[.,]\d{1,2})?)\s*(جنيه|جنيهات|ريال|دولار|قرش|الف)\b/);
    if (priceEnBefore) {
      entities.priceText = priceEnBefore[1].replace(/\s+/g, "");
    } else if (priceEnAfter) {
      entities.priceText = priceEnAfter[1] + " " + priceEnAfter[2];
    } else if (priceAr) {
      entities.priceText = priceAr[1] + " " + priceAr[2];
    }

    // استخراج الكمية أو المقاس
    const qtyEn = norm.match(/\b(\d{1,3})\s*(pieces?|items?|boxes?|bags?|bottles?|kilos?|kg|packs?|cups?|tickets?)\b/i);
    const sizeEn = norm.match(/\bsize\s*(\d{1,3}|xs|s|m|l|xl|xxl|small|medium|large)\b/i);
    const qtyAr = norm.match(/\b(\d{1,3})\s*(قطع|قطعه|حبه|حبات|كيلو|علب|علبه|اكياس|كيس|ازازه|تذاكر|تذكره|واحد|واحده)\b/);
    const sizeAr = norm.match(/(?:مقاس|قياس)\s*(\d{1,3}|كبير|صغير|وسط|لارج|ميديم|سمول)/);
    if (sizeEn) {
      entities.qtyText = "size " + sizeEn[1].toUpperCase();
    } else if (sizeAr) {
      entities.qtyText = "مقاس " + sizeAr[1];
    } else if (qtyEn) {
      entities.qtyText = qtyEn[1] + " " + qtyEn[2];
    } else if (qtyAr) {
      entities.qtyText = qtyAr[1] + " " + qtyAr[2];
    }

    // استخراج أول رقم قصير (1-6 أرقام) لو لم يكن رقم هاتف طويل
    const plainNum = norm.match(/(?:^|\s)(\d{1,6})(?=\s|$|[.,؟?!])/);
    if (plainNum) {
      entities.firstNumber = plainNum[1];
    } else {
      const spokenMap = [
        [/\b(خمسين|fifty)\b/, "50"],
        [/\b(ميه|مايه|مئه|hundred)\b/, "100"],
        [/\b(ميتين|متين|two hundred)\b/, "200"],
        [/\b(تلتميه|three hundred)\b/, "300"],
        [/\b(خمسميه|five hundred)\b/, "500"],
        [/\b(الف|thousand)\b/, "1000"],
        [/\b(عشرين|twenty)\b/, "20"],
        [/\b(تلاتين|thirty)\b/, "30"],
        [/\b(اتنين|اثنين|two)\b/, "2"],
        [/\b(تلاته|ثلاثه|three)\b/, "3"],
        [/\b(اربعه|four)\b/, "4"],
        [/\b(خمسه|five)\b/, "5"]
      ];
      for (let i = 0; i < spokenMap.length; i += 1) {
        if (spokenMap[i][0].test(norm)) {
          entities.firstNumber = spokenMap[i][1];
          break;
        }
      }
    }

    return entities;
  }

  function scoreSmartReplyIntents(raw, norm, recentTurns) {
    const padded = " " + norm.replace(/[،؟?!.,:;()[\]"'«»\-—/]/g, " ") + " ";
    const scores = {
      emergency: 0,
      pain: 0,
      price: 0,
      name: 0,
      address: 0,
      phone: 0,
      time: 0,
      quantity: 0,
      yesno: 0,
      greeting: 0,
      thanks: 0
    };

    function addScore(intent, regex, weight, usePadded) {
      if (regex.test(usePadded ? padded : norm)) {
        scores[intent] += weight;
      }
    }

    // 1. طوارئ (أولوية قصوى للسلامة)
    addScore(
      "emergency",
      / (?:ال)?(?:اسعاف|حريقه|حريق|نار|انقذوني|انقذني|النجده|نجده|شرطه|بوليس|خطر|نزيف|حادثه|حادث|الحقوني|الحقني|خطف|سرقه|بيموت|اتخنقت|اغمي) /,
      100,
      true
    );
    if (!/رقم\s+(?:ال)?طواري/.test(norm)) {
      addScore("emergency", / (?:ال)?طواري /, 100, true);
    }
    addScore(
      "emergency",
      /(مش قادر اخد نفسي|مش قادر اتنفس|مش قادره اتنفس|مغمي عليه|مغمي عليها|طلب اسعاف|اتصل بالاسعاف|\bemergency\b(?!\s+contact)|\bambulance\b|\b911\b|\b999\b|\b123\b|\bfire\b|help me now|urgent help|\bfainted\b|\bunconscious\b|\bbleeding\b|can(?:'t|not) breathe|\bchoking\b|\baccident\b|\bpolice\b|\bdanger\b|heart attack|\bstroke\b|call for help|someone fell)/,
      100,
      false
    );

    // 2. ألم وصحة (بدون أي تشخيص)
    addScore(
      "pain",
      / (?:و|ف|ب)?(?:ال)?(?:الم|المك|الام|دوا|دواء|دواك|ادويه|علاج|دكتور|طبيب|كشف|تعب|تعبان|تعبانه|مريض|مريضه|صداع|سخونيه|سخن|سخنه|حراره|حساسيه|تنفس|صدر|صدرك|صدري|بطن|بطنك|بطني|معده|معدتك|راس|راسك|راسي|ظهر|ظهرك|ضهر|ضهرك|اسنان|سنان|زور|زورك|حلق|كحه|دوخه|دايخ|دايخه|غثيان|ترجيع|ضغط|سكر|مستشفي|عياده|تحاليل|اشعه|روشته|جرح|برشام|مضاد|سلامتك) /,
      42,
      true
    );
    addScore(
      "pain",
      /(وجع|بيوجع|توجع|موجوع|حاسس بايه|حاسه بايه|بتحس بايه|بتشتكي|بتاخد دوا|بتاخدي دوا|\bpain\b|\bhurts?\b|\bhurting\b|\bach(?:e|es|ing)\b|\bsore\b|\bsick\b|\bill\b|\bsymptoms?\b|\bfever\b|\btemperature\b|\bheadache\b|\bbackache\b|\bdizzy\b|\bnausea\b|\bcough\b|\bmedicine\b|\bmedication\b|\bpills?\b|\bprescription\b|\bdoctor\b|\bnurse\b|\ballerg(?:y|ic)\b|\bchest\b|\bstomach\b|\bbelly\b|\b(?:my|your) head\b|\b(?:my|your|lower) back\b|\bthroat\b|\btooth\b|\bbreath(?:e|ing)\b|\bhospital\b|\bclinic\b|\bunwell\b|blood pressure|\bdiabetes\b|\binjury\b|\bwound\b|how do you feel|what brings you in)/,
      42,
      false
    );

    // 3. السعر والفلوس والدفع
    addScore(
      "price",
      / (?:ب|ال)?(?:بكام|بكم|سعر|سعره|سعرها|اسعار|تمن|تمنه|تمنها|جنيه|جنيهات|ريال|دولار|فلوس|حساب|حسابك|فاتوره|خصم|تخفيض|عرض|كاش|فيزا|كارت|ادفع|هتدفع|هتدفعي|دفع|غالي|غاليه|رخيص|رخيصه|تكلفه|يكلف|الباقي) /,
      40,
      true
    );
    addScore(
      "price",
      /(عامل كام|عامله كام|عاملين كام|تعمل كام|بكام دي|بكام ده|كام دي|كام ده|حسابك كام|السعر كام|\bprice\b|\bcosts?\b|how much|\bdollars?\b|\bbucks?\b|\bpounds?\b|\begp\b|\btotal\b|\bbill\b|\breceipt\b|\bdiscount\b|\bsale\b|\boffer\b|\bcash\b|\bcredit card\b|\bdebit card\b|\bdebit\b|by card|\bcredit\b|\bvisa\b|\bpay(?:ment)?\b|\bexpensive\b|\bcheap\b|\bcharge\b|\bfee\b|\bworth\b|\$\s*\d+)/,
      40,
      false
    );

    // 4. الاسم والهوية
    addScore(
      "name",
      / (?:ال)?(?:اسمك|اسمه|اسمها|اسم|بطاقه|بطاقتك|هويه|هويتك|باسبور|بياناتك) /,
      42,
      true
    );
    addScore(
      "name",
      /(اسم حضرتك|اسمك ايه|الاسم بالكامل|الاسم رباعي|الرقم القومي|جواز السفر|مين حضرتك|انت مين|your name|what(?:'s| is) your name|full name|first name|last name|who are you|your id|\bid card\b|\bpassport\b|national id|\bidentification\b|spell your name)/,
      44,
      false
    );

    // 5. العنوان والمكان والاتجاهات
    addScore(
      "address",
      / (?:ال)?(?:عنوانك|عنوان|شارع|حي|منطقه|لوكيشن|موقع|طريق|محطه|موقف|شقه|عماره) /,
      40,
      true
    );
    addScore(
      "address",
      /(ساكن فين|ساكنه فين|بتسكن فين|فين البيت|فين الشارع|انهي شارع|انهي منطقه|الدور الكام|رقم الشقه|فين مكان|اوصل ازاي|اروح ازاي|\baddress\b|where do you live|your street|street name|\bapartment\b|\bbuilding\b|\bfloor\b|\bneighborhood\b|\blocation\b|\bdirections?\b|how do i get to|where is the|nearest station|zip code)/,
      40,
      false
    );

    // 6. رقم التليفون والتواصل
    addScore(
      "phone",
      / (?:ال)?(?:تليفون|تليفونك|تلفون|تلفونك|موبايل|موبايلك|رقمك|واتس|واتساب) /,
      42,
      true
    );
    addScore(
      "phone",
      /(رقم التليفون|رقم الهاتف|رقم الموبايل|اتصل بيك|اكلمك علي|رقم للتواصل|رقم طواري|رقم اهلك|phone number|your number|\bmobile\b|cell number|\btelephone\b|contact number|\bwhatsapp\b|call you|text you|reach you|emergency contact|\bphone\b)/,
      42,
      false
    );

    // 7. الوقت والمواعيد والمدة
    addScore(
      "time",
      / (?:ال)?(?:ساعه|ساعات|دقيقه|دقايق|امتي|امتا|معاد|معادك|موعد|موعدك|بكره|امبارح|اسبوع|اسابيع|ايام|تأخير|تاخير|انتظار) /,
      34,
      true
    );
    addScore(
      "time",
      /(من امتي|من امتا|الساعه كام|بقاله قد ايه|بقالك قد ايه|بقالها قد ايه|من كام يوم|الاسبوع الجاي|هتخلص امتي|تفتح امتي|تقفل امتي|فاضل قد ايه|قد ايه وقت|يوم (?:الحد|الاتنين|التلات|الاربع|الخميس|الجمعه|السبت)|what time|\bwhen\b|\bappointment\b|\bschedule\b|\btomorrow\b|\btonight\b|\byesterday\b|next week|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|o'clock|\b\d{1,2}:\d{2}\b|\b\d{1,2}\s*(?:am|pm)\b|\bminutes?\b|\bhours?\b|how long|wait time|\bwaiting\b|open until|close at|since when|until when)/,
      36,
      false
    );
    addScore("time", /\b(today|النهارده)\b/, 14, false);

    // 8. الكمية والمقاس واللون
    addScore(
      "quantity",
      / (?:ال)?(?:كميه|مقاس|مقاسك|قياس|كبير|صغير|وسط|لارج|ميديم|سمول|لون|الوان|قطعه|قطعتين|قطع|كيلو|علبه|علب|اكياس|ازازه|تذاكر|تذكره) /,
      36,
      true
    );
    addScore(
      "quantity",
      /(كام واحد|كام واحده|كام قطعه|كام حبه|كام كيلو|كام كيس|\d+\s*(?:كيس|اكياس|bags?)|عايز كام|محتاج كام|انهي لون|عايز انهي|how many|\bquantity\b|what size|\bsize\b|\bsmall\b|\bmedium\b|\blarge\b|extra large|\bcolou?r\b|which one|\bpieces?\b|\bbottles?\b|\bbox(?:es)?\b|\bbags\b|\bkilos?\b|just one)/,
      38,
      false
    );

    // 9. التحية
    addScore(
      "greeting",
      / (?:اهلا|مرحبا|ازيك|ازيكم|اخبارك|نورت|تشرفنا) /,
      34,
      true
    );
    addScore(
      "greeting",
      /(السلام عليكم|وعليكم السلام|اهلا وسهلا|اهلا بيك|اهلا بحضرتك|ازي حضرتك|عامل ايه|عامله ايه|صباح الخير|مساء الخير|نورت المكان|\bhello\b|\bhi\b|\bhey\b|good morning|good afternoon|good evening|\bwelcome\b|how are you|nice to meet you|how's it going|what's up)/,
      38,
      false
    );

    // 10. الشكر والوداع
    addScore(
      "thanks",
      / (?:شكرا|متشكر|متشكره|تسلم|ممنون|باي) /,
      32,
      true
    );
    addScore(
      "thanks",
      /(الف شكر|تسلم ايدك|ربنا يخليك|الله يخليك|جزاك الله|يعطيك العافيه|كتر خيرك|مع السلامه|thank you|\bthanks\b|appreciate it|\bgrateful\b|\bgoodbye\b|\bbye\b|see you|have a (?:nice|great) day|take care)/,
      34,
      false
    );

    // 11. أسئلة نعم أو لا
    if (
      /^(هل|هو|هي|انت|انتي|حضرتك|ممكن|ينفع|عايز|عايزه|محتاج|محتاجه|عندك|معاك|معاكي|فاهم|فاهمه|جاهز|جاهزه|موافق|موافقه|تحب|تحبي|تقدر|تقدري|خلصت|خلصتي|اكلت|شربت|سمعت)(\s|$)/.test(
        norm
      ) ||
      /(ولا لا|تمام كده|متاكد|متاكده| صح\s*[؟?]?$)/.test(norm) ||
      /^(do|does|did|is|are|was|were|can|could|will|would|should|have|has|had|may|might)\b|\b(right\?|okay\?|ok\?|sure\?|ready\?|correct\?|agree\?|or not)\b/.test(
        norm
      )
    ) {
      scores.yesno += 26;
    }

    // سياق آخر 6 أدوار من المحادثة
    const recent = Array.isArray(recentTurns) ? recentTurns.slice(-CONVERSATION_MEMORY_LIMIT) : [];
    const recentIntents = recent.slice(-3).map(function (turn) {
      return turn.intent;
    });
    const lastIntent = recent.length > 0 ? recent[recent.length - 1].intent : "";

    const isDurationQuestion = /(من امتي|من امتا|بقاله قد ايه|بقالك قد ايه|بقالها قد ايه|من كام يوم|من امبارح|من زمان|since when|how long|when did it start|for how many days)/.test(
      norm
    );
    const isBareNumberTurn = /^(?:بـ?\s*)?\$?\d{1,6}(?:\s*(?:جنيه|ريال|دولار|dollars?|pounds?|egp|%|قطعه|pieces?))?$/.test(
      norm
    );

    if (isDurationQuestion && recentIntents.indexOf("pain") !== -1 && scores.pain === 0) {
      scores.pain += 46;
    }
    if (isBareNumberTurn && recentIntents.indexOf("price") !== -1 && scores.price === 0) {
      scores.price += 44;
    } else if (isBareNumberTurn && lastIntent === "quantity" && scores.quantity === 0) {
      scores.quantity += 40;
    } else if (isBareNumberTurn && lastIntent === "time" && scores.time === 0) {
      scores.time += 40;
    }

    return scores;
  }

  function detectPainSubIntent(norm, hasTimeSignal) {
    if (
      hasTimeSignal ||
      /(من امتي|من امتا|بقاله قد ايه|بقالك قد ايه|بقالها قد ايه|من كام يوم|من امبارح|من زمان|since when|how long|when did|for how many days|started when)/.test(
        norm
      )
    ) {
      return "pain_duration";
    }
    if (
      /(شديد|جامد|قوي|خفيف|من 1 ل 10|من واحد لعشره|درجه الوجع|بيزيد|مستمر|how bad|how severe|scale of|out of 10|sharp|dull|getting worse|constant)/.test(
        norm
      )
    ) {
      return "pain_severity";
    }
    if (
      /(دوا|دواء|ادويه|علاج|برشام|مضاد|حساسيه|روشته|مواعيد الدوا|medicine|medication|taking any|pills|allergy|allergic|prescription|dosage)/.test(
        norm
      )
    ) {
      return "pain_medication";
    }
    return "pain_location";
  }

  function isUnclearSentence(raw, norm) {
    const words = norm.replace(/[،؟?!.,:;()[\]"'«»\-—]/g, " ").trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      return true;
    }
    if (words.length <= 2 && /^(يعني|امم|بص|لحظه|ثانيه|ايه ده|مش عارف|اه|ممم|ها|hmm|umm|uh|wait|huh|what|sorry|well|like|something|stuff)$/.test(words[0])) {
      return true;
    }
    if (words.length === 1 && words[0].length <= 3 && !/^(yes|no|hi|hey|ok|okay|ايوه|لأ|لا|اه)$/.test(words[0])) {
      return true;
    }
    if (/\.\.\.$/.test(raw.trim()) && words.length <= 3) {
      return true;
    }
    return false;
  }

  function buildLocalSmartReplies(sentence, lang, gender, recentTurns) {
    const raw = (sentence || "").trim();
    const norm = normalizeForMatch(raw);
    const isAr = lang === "ar";
    const isFem = isAr && gender === "f";

    if (!norm) {
      return { intent: null, subIntent: "", replies: [], source: "local", isEmergency: false };
    }

    const entities = extractContextEntities(raw, norm);
    const scores = scoreSmartReplyIntents(raw, norm, recentTurns);

    const ranked = Object.keys(scores)
      .map(function (key) {
        return { intent: key, score: scores[key] };
      })
      .filter(function (item) {
        return item.score > 0;
      })
      .sort(function (a, b) {
        return b.score - a.score;
      });

    let topIntent = ranked.length > 0 ? ranked[0].intent : isUnclearSentence(raw, norm) ? "unclear" : "general";
    let secondIntent = ranked.length > 1 && ranked[1].score >= 34 ? ranked[1].intent : "";
    let subIntent = "";
    let replies = [];

    // 1. طوارئ — دايماً أول رد طلب مساعدة واضح وفوري
    if (topIntent === "emergency") {
      replies = isAr
        ? [
            "اتصل بالإسعاف حالاً!",
            isFem ? "أنا صماء ومحتاجة مساعدة فورية!" : "أنا أصم ومحتاج مساعدة فورية!",
            "فين أقرب مستشفى أو إسعاف؟",
            "كلم أهلي على الرقم اللي في موبايلي"
          ]
        : [
            "Call an ambulance now!",
            "I am deaf and need urgent help!",
            "Where is the nearest emergency help?",
            "Please call my emergency contact"
          ];
      return { intent: "emergency", subIntent: "urgent", replies: replies, source: "local", isEmergency: true };
    }

    // 2. ألم وصحة (لا تشخيص أبداً — فقط وصف الإحساس أو المدة أو طلب التوضيح)
    if (topIntent === "pain" || (topIntent === "time" && secondIntent === "pain")) {
      topIntent = "pain";
      subIntent = detectPainSubIntent(norm, scores.time > 0);
      if (subIntent === "pain_duration") {
        replies = isAr
          ? [
              "من النهارده الصبح",
              "بقاله يومين تقريباً",
              "من حوالي أسبوع وبيزيد شوية",
              "تقصد من إمتى بدأ بالظبط؟"
            ]
          : [
              "Since this morning",
              "For about two days now",
              "About a week, on and off",
              "Do you mean when it first started?"
            ];
      } else if (subIntent === "pain_severity") {
        replies = isAr
          ? [
              "شديد ومزعج جداً",
              "متوسط بس مستمر",
              "خفيف وبيزيد مع الحركة",
              "تقصد أقيّمه من 1 لـ 10؟"
            ]
          : [
              "Very strong right now",
              "Moderate, mostly steady",
              "Mild, worse when I move",
              "Should I rate it from 1 to 10?"
            ];
      } else if (subIntent === "pain_medication") {
        replies = isAr
          ? [
              "لأ، مش باخد أدوية حالياً",
              "أيوه، هورّيك اسم الدوا على الموبايل",
              "عندي حساسية من بعض الأدوية",
              "ممكن تكتبلي مواعيد الدوا بوضوح؟"
            ]
          : [
              "No, I'm not taking medication",
              "Yes, I'll show you the name on my phone",
              "I have an allergy to some medicines",
              "Could you write the schedule clearly?"
            ];
      } else {
        replies = isAr
          ? [
              "الألم في صدري",
              "الألم في بطني",
              "الألم في راسي",
              isFem ? "مش عارفة أحدد، ممكن أشاورلك" : "مش عارف أحدد، ممكن أشاورلك"
            ]
          : [
              "The pain is in my chest",
              "The pain is in my stomach",
              "The pain is in my head",
              "Let me point to where it hurts"
            ];
      }
      return { intent: "pain", subIntent: subIntent, replies: replies, source: "local", isEmergency: false };
    }

    // 3. السعر والفلوس (يستخدم الرقم المستخرج فعلياً إن وجد)
    if (topIntent === "price") {
      const priceVal = entities.priceText || entities.firstNumber;
      const isPayment = /(كاش|فيزا|كارت|ادفع|هتدفع|هتدفعي|الدفع|cash|card|credit|visa|pay by)/.test(norm);
      if (isPayment && !priceVal) {
        subIntent = "price_payment";
        replies = isAr
          ? [
              "هدفع بالفيزا لو سمحت",
              "هدفع كاش",
              "كام الإجمالي بالظبط؟",
              "محتاج إيصال لو سمحت"
            ]
          : [
              "I'll pay by card, please",
              "I'll pay in cash",
              "What is the exact total?",
              "Could I get a receipt?"
            ];
      } else if (priceVal) {
        subIntent = "price_with_number";
        replies = isAr
          ? [
              priceVal + " غالي شوية، في خصم؟",
              "تمام، هاخده بـ " + priceVal,
              "ممكن أدفع " + priceVal + " بالفيزا؟",
              "ده شامل كل حاجة ولا في إضافات؟"
            ]
          : [
              priceVal + " is a bit high — any discount?",
              "Okay, I'll take it for " + priceVal,
              "Can I pay " + priceVal + " by card?",
              "Does " + priceVal + " include everything?"
            ];
      } else {
        subIntent = "price_ask";
        replies = isAr
          ? [
              "ممكن تكتبلي السعر على الموبايل؟",
              "غالي عليا شوية، في خصم؟",
              "تمام، هاخده",
              "ينفع أدفع بالفيزا؟"
            ]
          : [
              "Could you write the price down?",
              "Too expensive — is there a discount?",
              "Okay, I'll take it",
              "Can I pay by card?"
            ];
      }
      return { intent: "price", subIntent: subIntent, replies: replies, source: "local", isEmergency: false };
    }

    // 4. دمج سؤالين معاً (الاسم + التليفون / العنوان + التليفون / الاسم + العنوان)
    if (
      (topIntent === "name" && secondIntent === "phone") ||
      (topIntent === "phone" && secondIntent === "name")
    ) {
      replies = isAr
        ? [
            "هكتبلك اسمي ورقم تليفوني هنا",
            "ابعتلي رسالة، مش بقدر أرد مكالمات",
            "لحظة هطلعلك البطاقة",
            "عايز الاسم رباعي ورقم الواتساب؟"
          ]
        : [
            "I'll write my name and phone number",
            "Please text me — I can't take voice calls",
            "One moment, here is my ID",
            "Do you need my full name too?"
          ];
      return { intent: topIntent, subIntent: "compound_identity", replies: replies, source: "local", isEmergency: false };
    }

    if (
      (topIntent === "address" && secondIntent === "phone") ||
      (topIntent === "phone" && secondIntent === "address")
    ) {
      replies = isAr
        ? [
            "هكتبلك العنوان ورقم التليفون دلوقتي",
            "ابعتلي رسالة على الواتساب أفضل",
            "هبعتلك اللوكيشن على الخريطة",
            "محتاج تفاصيل الدور والشقة كمان؟"
          ]
        : [
            "I'll write my address and phone number",
            "Please text me instead of calling",
            "I can share my map location",
            "Do you need the apartment number too?"
          ];
      return { intent: topIntent, subIntent: "compound_contact", replies: replies, source: "local", isEmergency: false };
    }

    // 5. الاسم / الهوية
    if (topIntent === "name") {
      replies = isAr
        ? [
            "هكتبلك اسمي دلوقتي",
            "لحظة هورّيك البطاقة الشخصية",
            "عايز الاسم رباعي ولا الثنائي يكفي؟",
            "ممكن تكتبلي المطلوب هنا؟"
          ]
        : [
            "I'll write my name now",
            "One moment, here is my ID",
            "Do you need my full legal name?",
            "Could you write down what else you need?"
          ];
      return { intent: "name", subIntent: "", replies: replies, source: "local", isEmergency: false };
    }

    // 6. العنوان / المكان
    if (topIntent === "address") {
      replies = isAr
        ? [
            "هكتبلك العنوان على الموبايل",
            "هبعتلك اللوكيشن على الخريطة",
            "ده قريب من هنا ولا بعيد؟",
            "ممكن تكتبلي اسم الشارع أو المحطة؟"
          ]
        : [
            "I'll write the address on my phone",
            "I can show it on the map",
            "Is it close to here?",
            "Could you write the street or landmark?"
          ];
      return { intent: "address", subIntent: "", replies: replies, source: "local", isEmergency: false };
    }

    // 7. رقم التليفون
    if (topIntent === "phone") {
      replies = isAr
        ? [
            "هكتبلك رقم تليفوني دلوقتي",
            "ابعتلي رسالة واتساب، مش بقدر أرد صوت",
            "عايز رقم حد من أهلي للتواصل؟",
            "ده رقمك عشان أسجله عندي؟"
          ]
        : [
            "I'll write my phone number now",
            "Please text me — I can't take voice calls",
            "Do you want a family contact number too?",
            "Should I save your number?"
          ];
      return { intent: "phone", subIntent: "", replies: replies, source: "local", isEmergency: false };
    }

    // 8. الوقت والمواعيد (يستخدم الوقت أو الرقم المستخرج)
    if (topIntent === "time") {
      const timeVal = entities.timeText || entities.firstNumber;
      if (timeVal) {
        replies = isAr
          ? [
              "تمام، مناسب معايا " + timeVal,
              "ممكن نأجلها شوية عن " + timeVal + "؟",
              "هستنى قد إيه تقريباً؟",
              "ممكن تكتبلي المعاد عشان ما أنساش؟"
            ]
          : [
              "Okay, " + timeVal + " works for me",
              "Could we make it a bit later than " + timeVal + "?",
              "How long is the wait?",
              "Could you write the exact time down?"
            ];
      } else {
        replies = isAr
          ? [
              "تمام، مناسب معايا",
              "الساعة كام بالظبط لو سمحت؟",
              "هستنى قد إيه تقريباً؟",
              "ينفع نحدد معاد تاني؟"
            ]
          : [
              "That time works for me",
              "What exact time, please?",
              "How long will the wait be?",
              "Can we pick another time?"
            ];
      }
      return { intent: "time", subIntent: timeVal ? "time_specific" : "time_general", replies: replies, source: "local", isEmergency: false };
    }

    // 9. الكمية والمقاس واللون (يستخدم الرقم المستخرج)
    if (topIntent === "quantity") {
      const qtyVal = entities.qtyText || entities.firstNumber;
      replies = isAr
        ? [
            qtyVal ? "تمام، عايز " + qtyVal + " لو سمحت" : isFem ? "عايزة واحد بس لو سمحت" : "عايز واحد بس لو سمحت",
            "عندك مقاس أكبر أو أصغر؟",
            "عندك لون تاني من ده؟",
            "بكام الواحد لو سمحت؟"
          ]
        : [
            qtyVal ? "Yes, " + qtyVal + ", please" : "Just one, please",
            "Do you have a bigger or smaller size?",
            "Do you have another color?",
            "How much is each one?"
          ];
      return { intent: "quantity", subIntent: qtyVal ? "qty_specific" : "qty_general", replies: replies, source: "local", isEmergency: false };
    }

    // 10. التحية
    if (topIntent === "greeting") {
      replies = isAr
        ? [
            "أهلاً بحضرتك!",
            isFem ? "الحمد لله كويسة، شكراً" : "الحمد لله كويس، شكراً",
            isFem ? "أنا صماء، ممكن نتواصل بالكتابة؟" : "أنا أصم، ممكن نتواصل بالكتابة؟",
            isFem ? "محتاجة مساعدتك لو سمحت" : "محتاج مساعدتك لو سمحت"
          ]
        : [
            "Hello! Nice to meet you",
            "I'm doing well, thank you",
            "I'm deaf — could we text or speak slowly?",
            "Could you help me, please?"
          ];
      return { intent: "greeting", subIntent: "", replies: replies, source: "local", isEmergency: false };
    }

    // 11. الشكر والوداع
    if (topIntent === "thanks") {
      replies = isAr
        ? [
            "العفو، تحت أمرك!",
            "شكراً جداً لمساعدتك",
            "يومك سعيد، مع السلامة",
            "هل في أي حاجة تانية مطلوبة؟"
          ]
        : [
            "You're welcome!",
            "Thank you so much for your help",
            "Have a great day!",
            "Is there anything else I need?"
          ];
      return { intent: "thanks", subIntent: "", replies: replies, source: "local", isEmergency: false };
    }

    // 12. أسئلة نعم أو لا
    if (topIntent === "yesno") {
      replies = isAr
        ? [
            "أيوه",
            "لأ",
            isFem ? "مش متأكدة" : "مش متأكد",
            "ممكن توضّح أكتر لو سمحت؟"
          ]
        : [
            "Yes",
            "No",
            "I'm not sure",
            "Could you clarify a bit?"
          ];
      return { intent: "yesno", subIntent: "", replies: replies, source: "local", isEmergency: false };
    }

    // 13. كلام غير واضح / ناقص -> يضع أسئلة توضيحية واضحة
    if (topIntent === "unclear") {
      replies = isAr
        ? [
            "ممكن تعيد الكلام بهدوء؟",
            "تقصد إيه بالظبط؟",
            "اكتبها لي هنا لو سمحت",
            "لحظة، الكلام ما كانش واضح"
          ]
        : [
            "Could you repeat that slowly?",
            "What do you mean exactly?",
            "Please write it down for me",
            "Sorry, that wasn't clear"
          ];
      return { intent: "unclear", subIntent: "", replies: replies, source: "local", isEmergency: false };
    }

    // 14. عام (يتضمن دايماً سؤال توضيحي)
    replies = isAr
      ? [
          "تمام، فهمت",
          "ممكن توضّح أكتر؟",
          "اكتبها لي لو سمحت",
          "شكراً لحضرتك"
        ]
      : [
          "Okay, I understand",
          "Could you explain a bit more?",
          "Please write it down",
          "Thank you"
        ];
    return { intent: "general", subIntent: "", replies: replies, source: "local", isEmergency: false };
  }

  function setSmartRepliesStatus(mode) {
    if (!smartRepliesStatusEl) {
      return;
    }
    smartRepliesStatusEl.classList.remove("is-loading", "is-ai");
    if (mode === "loading") {
      smartRepliesStatusEl.textContent = t().smartRepliesLoading;
      smartRepliesStatusEl.classList.add("is-loading");
      smartRepliesStatusEl.hidden = false;
    } else if (mode === "ai") {
      smartRepliesStatusEl.textContent = t().smartRepliesAiBadge;
      smartRepliesStatusEl.classList.add("is-ai");
      smartRepliesStatusEl.hidden = false;
    } else {
      smartRepliesStatusEl.textContent = "";
      smartRepliesStatusEl.hidden = true;
    }
  }

  function cancelPendingSmartReplyRequest() {
    smartReplyRequestId += 1;
    if (smartReplyAbortCtrl) {
      try {
        smartReplyAbortCtrl.abort();
      } catch (_err) {
        // تجاهل
      }
      smartReplyAbortCtrl = null;
    }
    setSmartRepliesStatus("none");
  }

  function hideSmartReplies() {
    clearTimeout(interimSmartTimer);
    interimSmartTimer = null;
    cancelPendingSmartReplyRequest();
    smartRepliesEl.hidden = true;
    smartRepliesEl.removeAttribute("data-intent");
    smartRepliesEl.removeAttribute("data-source");
    smartRepliesGrid.innerHTML = "";
    panelListen.classList.remove("has-smart-replies");
  }

  function renderSmartReplyResult(plan, isAi) {
    if (!plan || !Array.isArray(plan.replies) || plan.replies.length === 0) {
      hideSmartReplies();
      return;
    }
    smartRepliesGrid.innerHTML = "";
    smartRepliesEl.setAttribute("data-intent", plan.intent || "general");
    smartRepliesEl.setAttribute("data-source", isAi ? "gemini" : "local");

    plan.replies.slice(0, 4).forEach(function (replyText, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "smart-reply-btn" + (plan.isEmergency && idx === 0 ? " is-emergency" : "");
      btn.setAttribute("dir", "auto");
      btn.textContent = replyText;
      btn.addEventListener("click", function () {
        pushConversationTurn("user", replyText, plan.intent || "general", "");
        switchTab("speak");
        speakInput.value = replyText;
        speakText(replyText);
        speakDisplay.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      smartRepliesGrid.appendChild(btn);
    });

    smartRepliesEl.hidden = false;
    panelListen.classList.add("has-smart-replies");
    setSmartRepliesStatus(isAi ? "ai" : "none");
  }

  async function requestProxySmartReplies(sentence, localPlan) {
    if (!sentence || !navigator.onLine || proxyNotConfigured || Date.now() < proxyCooldownUntil) {
      return;
    }

    cancelPendingSmartReplyRequest();
    const myRequestId = smartReplyRequestId;
    const reqLang = currentLang;
    const reqGender = arGender;

    // إرسال الكلام المسموع وآخر 6 أدوار فقط — ممنوع إرسال الجمل المحفوظة أو أي بيانات شخصية
    const safeHistory = conversationTurns.slice(-CONVERSATION_MEMORY_LIMIT).map(function (turn) {
      return { role: turn.role, text: turn.text };
    });

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    smartReplyAbortCtrl = controller;
    let timeoutId = null;
    if (controller) {
      timeoutId = setTimeout(function () {
        try {
          controller.abort();
        } catch (_err) {
          // تجاهل
        }
      }, SMART_REPLIES_TIMEOUT_MS);
    }

    setSmartRepliesStatus("loading");

    try {
      const response = await fetch(SMART_REPLIES_PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: sentence.slice(0, 400),
          lang: reqLang,
          gender: reqGender,
          history: safeHistory
        }),
        signal: controller ? controller.signal : undefined
      });

      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      if (myRequestId !== smartReplyRequestId || reqLang !== currentLang || finalLines.length === 0) {
        return;
      }

      if (response.status === 429) {
        proxyCooldownUntil = Date.now() + 60000;
        setSmartRepliesStatus("none");
        return;
      }

      if (!response.ok) {
        setSmartRepliesStatus("none");
        return;
      }

      const data = await response.json();
      if (myRequestId !== smartReplyRequestId || reqLang !== currentLang || finalLines.length === 0) {
        return;
      }

      if (data && data.reason === "not_configured") {
        proxyNotConfigured = true;
        setSmartRepliesStatus("none");
        return;
      }

      if (
        data &&
        data.ok === true &&
        Array.isArray(data.replies) &&
        data.replies.length === 4 &&
        data.replies.every(function (item) {
          return typeof item === "string" && item.trim().length > 0 && item.trim().length <= 80;
        })
      ) {
        const cleanedReplies = data.replies.map(function (item) {
          return item.trim();
        });
        renderSmartReplyResult(
          {
            intent: typeof data.intent === "string" && data.intent ? data.intent : localPlan.intent,
            subIntent: localPlan.subIntent,
            replies: cleanedReplies,
            source: "gemini",
            isEmergency: localPlan.isEmergency || data.intent === "emergency"
          },
          true
        );
      } else {
        setSmartRepliesStatus("none");
      }
    } catch (_err) {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      if (myRequestId === smartReplyRequestId) {
        setSmartRepliesStatus("none");
      }
    } finally {
      if (smartReplyAbortCtrl === controller) {
        smartReplyAbortCtrl = null;
      }
    }
  }

  function updateSmartReplies(refreshProxy) {
    if (finalLines.length === 0) {
      if (lastInterimText && lastInterimText.length >= 4) {
        const interimPlan = buildLocalSmartReplies(lastInterimText, currentLang, arGender, conversationTurns);
        renderSmartReplyResult(interimPlan, false);
        return;
      }
      hideSmartReplies();
      return;
    }
    const latestSentence = finalLines[finalLines.length - 1];
    const priorTurns = conversationTurns.length > 0 ? conversationTurns.slice(0, -1) : [];
    const localPlan = buildLocalSmartReplies(latestSentence, currentLang, arGender, priorTurns);
    renderSmartReplyResult(localPlan, false);
    if (refreshProxy && !isDemoRunning) {
      requestProxySmartReplies(latestSentence, localPlan);
    }
  }

  function setInterimText(text) {
    const cleanText = text.trim();
    lastInterimText = cleanText;
    interimCaptionEl.textContent = cleanText;
    syncCaptionsEmptyState();
    scrollCaptionsToBottom();

    // تحديث الردود الذكية محلياً أثناء الكلام الحي حتى لا تتجمد على اقتراحات قديمة
    clearTimeout(interimSmartTimer);
    if (cleanText.length >= 4 && !isDemoRunning) {
      interimSmartTimer = setTimeout(function () {
        if (lastInterimText === cleanText) {
          const livePlan = buildLocalSmartReplies(cleanText, currentLang, arGender, conversationTurns);
          renderSmartReplyResult(livePlan, false);
        }
      }, 550);
    }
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

  function showSpeechAlertByKey(key, shouldScroll) {
    const alerts = t().alerts;
    const resolvedKey = Object.prototype.hasOwnProperty.call(alerts, key) ? key : "fallbackError";
    activeSpeechAlertKey = resolvedKey;
    showSpeechAlert(alerts[resolvedKey]);
    if (shouldScroll && typeof speechAlert.scrollIntoView === "function") {
      speechAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function hideSpeechAlert() {
    activeSpeechAlertKey = null;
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
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showSpeechAlertByKey("noDevice", true);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(function (track) {
        track.stop();
      });
      showSpeechAlertByKey("captureFailed", true);
    } catch (err) {
      const errName = err && err.name ? err.name : "";
      if (errName === "NotAllowedError" || errName === "PermissionDeniedError") {
        showSpeechAlertByKey("denied", true);
      } else if (errName === "NotReadableError" || errName === "AbortError") {
        showSpeechAlertByKey("busyDevice", true);
      } else if (errName === "NotFoundError" || errName === "DevicesNotFoundError") {
        showSpeechAlertByKey("noDevice", true);
      } else {
        showSpeechAlertByKey("genericAccess", true);
      }
    }
  }

  function getFriendlySpeechErrorKey(errCode) {
    if (errCode === "not-allowed") {
      return "denied";
    }
    if (errCode === "service-not-allowed") {
      return "serviceBlocked";
    }
    if (errCode === "network") {
      return navigator.onLine === false ? "networkOffline" : "networkOnline";
    }
    if (errCode === "language-not-supported") {
      return "langUnsupported";
    }
    if (errCode === "aborted") {
      return "interrupted";
    }
    return "fallbackError";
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
        const alt = result && result[0] ? result[0] : null;
        const transcript = alt ? alt.transcript : "";
        const confidence = alt && typeof alt.confidence === "number" ? alt.confidence : null;
        const cleanTranscript = transcript.trim();
        if (!cleanTranscript) {
          continue;
        }

        if (result.isFinal) {
          lastFinalIndex = i;
          if (finalLines.length === 0 || finalLines[finalLines.length - 1] !== cleanTranscript) {
            appendFinalLine(cleanTranscript, { confidence: confidence });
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

      if (err === "audio-capture") {
        diagnoseMicHardware();
      } else {
        showSpeechAlertByKey(getFriendlySpeechErrorKey(err), true);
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
              showSpeechAlertByKey("startFailed", true);
              releaseWakeLock();
            }
          }
        }, restartDelay);
        return;
      }

      if (!isDemoRunning) {
        const keepStopped = Boolean(activeSpeechAlertKey || consecutiveErrors > 0);
        updateListeningUI(false, t().micHintIdle, keepStopped ? t().statusStopped : t().statusReady);
        releaseWakeLock();
      }
    };

    return rec;
  }

  function startListening() {
    const dict = t();

    if (!SpeechRecognitionAPI) {
      showSpeechAlertByKey("unsupported", true);
      return;
    }

    if (!window.isSecureContext) {
      showSpeechAlertByKey("insecure", true);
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
        showSpeechAlertByKey("startFailed", true);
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
    lastClearedTurns = [];
  }

  function restoreClearedCaptions() {
    if (lastClearedLines.length === 0 && !lastClearedInterim) {
      hideClearUndoBar();
      return;
    }
    const savedTurns = lastClearedTurns.slice();
    lastClearedLines.forEach(function (line) {
      const cleanText = line.trim();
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
    });
    conversationTurns = savedTurns.slice(-CONVERSATION_MEMORY_LIMIT);
    if (lastClearedInterim) {
      setInterimText(lastClearedInterim);
    }
    scrollCaptionsToBottom();
    updateSmartReplies();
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
    lastClearedTurns = conversationTurns.slice();
    hideClearConfirmBar();
    stopDemo(true);
    finalLines = [];
    conversationTurns = [];
    finalCaptionsEl.innerHTML = "";
    lastInterimText = "";
    interimCaptionEl.textContent = "";
    captionsEmpty.hidden = false;
    hideCorrectionBar();
    hideNoiseWarning();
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
      score += 120;
    }
    if (targetLang === "ar") {
      if (vLang === "ar-eg") score += 80;
      else if (vLang === "ar-sa" || vLang === "ar-ae" || vLang === "ar-xa") score += 40;
      else if (vLang.startsWith("ar-")) score += 30;
      else if (vLang === "ar") score += 25;

      if (/salma|shakir/.test(name)) {
        score += 50;
      } else if (/hamed|zariyah|laila|maged|tarik|mariam|amira|naayf/.test(name)) {
        score += 30;
      }
    } else {
      if (vLang === "en-us") score += 50;
      else if (vLang === "en-gb") score += 35;
      else if (vLang.startsWith("en-")) score += 25;

      if (/aria|jenny|guy|ava|andrew|samantha|google us english|google uk english/.test(name)) {
        score += 35;
      } else if (/zira|david|mark|daniel/.test(name)) {
        score += 15;
      }
    }

    // تقليل أولوية المحركات الآلية الضعيفة
    if (/espeak|festival|mbrola|compact|speech-dispatcher/.test(name)) {
      score -= 60;
    }
    if (voice.localService === false) {
      score += 20;
    }
    return score;
  }

  function formatVoiceRegion(vLang, uiLang) {
    const code = (vLang || "").toLowerCase().replace("_", "-");
    const isArUI = uiLang === "ar";
    const mapEn = {
      "ar-eg": "Arabic (Egypt)",
      "ar-sa": "Arabic (Saudi)",
      "ar-ae": "Arabic (UAE)",
      "ar-lb": "Arabic (Lebanon)",
      "ar-jo": "Arabic (Jordan)",
      "ar-kw": "Arabic (Kuwait)",
      "ar-ma": "Arabic (Morocco)",
      "ar-xa": "Arabic",
      "ar": "Arabic",
      "en-us": "English (US)",
      "en-gb": "English (UK)",
      "en-au": "English (AU)",
      "en-ca": "English (CA)",
      "en-in": "English (IN)",
      "en": "English"
    };
    const mapAr = {
      "ar-eg": "عربي (مصر)",
      "ar-sa": "عربي (السعودية)",
      "ar-ae": "عربي (الإمارات)",
      "ar-lb": "عربي (لبنان)",
      "ar-jo": "عربي (الأردن)",
      "ar-kw": "عربي (الكويت)",
      "ar-ma": "عربي (المغرب)",
      "ar-xa": "عربي",
      "ar": "عربي",
      "en-us": "إنجليزي (أمريكا)",
      "en-gb": "إنجليزي (بريطانيا)",
      "en-au": "إنجليزي (أستراليا)",
      "en-ca": "إنجليزي (كندا)",
      "en-in": "إنجليزي (الهند)",
      "en": "إنجليزي"
    };
    const table = isArUI ? mapAr : mapEn;
    if (table[code]) {
      return table[code];
    }
    if (code.startsWith("ar-")) {
      return isArUI ? "عربي (" + code.slice(3).toUpperCase() + ")" : "Arabic (" + code.slice(3).toUpperCase() + ")";
    }
    if (code.startsWith("en-")) {
      return isArUI ? "إنجليزي (" + code.slice(3).toUpperCase() + ")" : "English (" + code.slice(3).toUpperCase() + ")";
    }
    return vLang || "";
  }

  function formatVoiceLabel(voice, uiLang) {
    const rawName = (voice && voice.name ? voice.name : "").trim();
    const cleanedName = rawName
      .replace(/^Microsoft\s+/i, "")
      .replace(/\s+Online\s*\(Natural\)\s*-\s*.*$/i, "")
      .replace(/\s+Desktop\s*-\s*.*$/i, "")
      .replace(/\s*-\s*(?:Arabic|English)\s*\([^)]*\)\s*$/i, "")
      .replace(/\s+(?:US|UK)\s+English\b/i, "")
      .trim() || rawName;
    const region = formatVoiceRegion(voice && voice.lang ? voice.lang : "", uiLang || currentLang);
    return region ? cleanedName + " — " + region : cleanedName;
  }

  function getSpeechRate(targetLang, speedKey) {
    const mode = speedKey || speechSpeed;
    const isAr = targetLang === "ar";
    if (mode === "slow") {
      return isAr ? 0.72 : 0.75;
    }
    if (mode === "fast") {
      return isAr ? 1.22 : 1.25;
    }
    return isAr ? 0.94 : 0.98;
  }

  function syncSpeedButtonsUI() {
    speedButtons.forEach(function (sBtn) {
      const isCurrent = sBtn.getAttribute("data-speed") === speechSpeed;
      sBtn.classList.toggle("is-active", isCurrent);
      sBtn.setAttribute("aria-pressed", String(isCurrent));
    });
  }

  speedButtons.forEach(function (sBtn) {
    sBtn.addEventListener("click", function () {
      const nextSpeed = sBtn.getAttribute("data-speed");
      if (nextSpeed === "slow" || nextSpeed === "normal" || nextSpeed === "fast") {
        speechSpeed = nextSpeed;
        saveSpeed(speechSpeed);
        syncSpeedButtonsUI();
      }
    });
  });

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
      autoOpt.textContent = t().voiceAuto + ": " + formatVoiceLabel(availableLangVoices[0], currentLang);
    } else {
      autoOpt.textContent = t().voiceNone;
    }
    voiceSelect.appendChild(autoOpt);

    availableLangVoices.forEach(function (voice) {
      const opt = document.createElement("option");
      opt.value = voice.voiceURI || voice.name;
      opt.textContent = formatVoiceLabel(voice, currentLang);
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
    activeSpeakToken += 1;
    clearTimeout(speechCheckTimer);
    clearTimeout(speakStartTimer);
    speakStartTimer = null;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (!toastEl.hidden && toastEl.textContent === t().toasts.speaking) {
      toastEl.hidden = true;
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

  function speakText(rawText) {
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

    activeSpeakToken += 1;
    const myToken = activeSpeakToken;
    clearTimeout(speechCheckTimer);
    clearTimeout(speakStartTimer);
    speakStartTimer = null;
    const wasSpeaking =
      window.speechSynthesis.speaking || window.speechSynthesis.pending;
    window.speechSynthesis.cancel();

    const detectedLang = detectTextLang(cleanText);
    const chosenVoice = getChosenVoice(detectedLang);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang =
      chosenVoice && chosenVoice.lang
        ? chosenVoice.lang
        : I18N[detectedLang].speechLang;
    utterance.rate = getSpeechRate(detectedLang, speechSpeed);
    utterance.pitch = 1;

    if (chosenVoice) {
      try {
        utterance.voice = chosenVoice;
      } catch (_voiceErr) {
        // Fallback to utterance.lang when browser rejects voice object
      }
    }

    let announcedSpeaking = false;
    function announceSpeakingOnce() {
      if (myToken !== activeSpeakToken) {
        return;
      }
      if (!announcedSpeaking) {
        announcedSpeaking = true;
        showToast(t().toasts.speaking);
      }
    }

    utterance.onstart = function () {
      if (myToken !== activeSpeakToken) {
        return;
      }
      clearTimeout(speechCheckTimer);
      setSpeakingUI(true);
      announceSpeakingOnce();
    };

    utterance.onend = function () {
      if (myToken !== activeSpeakToken) {
        return;
      }
      clearTimeout(speechCheckTimer);
      setSpeakingUI(false);
    };

    utterance.onerror = function () {
      if (myToken !== activeSpeakToken) {
        return;
      }
      clearTimeout(speechCheckTimer);
      setSpeakingUI(false);
    };

    function dispatchSpeak() {
      if (myToken !== activeSpeakToken) {
        return;
      }
      window.speechSynthesis.speak(utterance);
      speechCheckTimer = setTimeout(function () {
        if (myToken !== activeSpeakToken) {
          return;
        }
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
      }, 45);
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
    speakText(fullscreenText.textContent);
  });

  btnFsClose.addEventListener("click", closeFullscreenDisplay);

  window.addEventListener("resize", fitFullscreenText);

  document.addEventListener("keydown", function (event) {
    if (!cardEditorOverlay.hidden) {
      if (event.key === "Escape") {
        closeCardEditor();
        return;
      }
      if (event.key === "Tab") {
        const editorFocusables = Array.from(
          cardEditorOverlay.querySelectorAll("button, input, select, textarea")
        ).filter(function (el) {
          return !el.disabled && el.offsetParent !== null;
        });
        if (editorFocusables.length > 0) {
          const idx = editorFocusables.indexOf(document.activeElement);
          event.preventDefault();
          if (event.shiftKey) {
            editorFocusables[(idx <= 0 ? editorFocusables.length : idx) - 1].focus();
          } else {
            editorFocusables[(idx + 1) % editorFocusables.length].focus();
          }
        }
      }
      return;
    }
    if (!cardFullscreenOverlay.hidden) {
      if (event.key === "Escape") {
        closeCardFullscreen();
        return;
      }
      if (event.key === "Tab") {
        const fsFocusables = [btnCardFsSpeak, btnCardFsEdit, btnCardFsClose];
        const fsIdx = fsFocusables.indexOf(document.activeElement);
        event.preventDefault();
        if (event.shiftKey) {
          fsFocusables[(fsIdx - 1 + fsFocusables.length) % fsFocusables.length].focus();
        } else {
          fsFocusables[(fsIdx + 1) % fsFocusables.length].focus();
        }
      }
      return;
    }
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

  /* ================= 15.5. بطاقتي الشخصية (محفوظة على الجهاز فقط — لا تُرسل لأي خادم) ================= */
  function createEmptyMyCard() {
    return {
      name: "",
      bloodType: "",
      allergies: "",
      medicalNotes: "",
      contactName: "",
      contactPhone: ""
    };
  }

  function sanitizeCardField(val, maxLen) {
    return typeof val === "string" ? val.trim().slice(0, maxLen) : "";
  }

  function loadMyCard() {
    try {
      const saved = window.localStorage.getItem(MY_CARD_STORAGE_KEY);
      if (!saved) {
        return createEmptyMyCard();
      }
      const parsed = JSON.parse(saved);
      if (!parsed || typeof parsed !== "object") {
        return createEmptyMyCard();
      }
      const validBlood = ["", "O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];
      const blood = validBlood.indexOf(parsed.bloodType) !== -1 ? parsed.bloodType : "";
      return {
        name: sanitizeCardField(parsed.name, 80),
        bloodType: blood,
        allergies: sanitizeCardField(parsed.allergies, 160),
        medicalNotes: sanitizeCardField(parsed.medicalNotes, 240),
        contactName: sanitizeCardField(parsed.contactName, 80),
        contactPhone: sanitizeCardField(parsed.contactPhone, 32)
      };
    } catch (_err) {
      return createEmptyMyCard();
    }
  }

  function saveMyCardToStorage(data) {
    try {
      window.localStorage.setItem(MY_CARD_STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (_err) {
      showToast(t().myCard.toastSaveErr);
      return false;
    }
  }

  function hasMyCardContent(data) {
    const c = data || myCardData;
    return Boolean(
      c.name ||
        c.bloodType ||
        c.allergies ||
        c.medicalNotes ||
        c.contactName ||
        c.contactPhone
    );
  }

  function renderMyCardSummary() {
    const mc = t().myCard;
    myCardSummaryEl.innerHTML = "";
    if (!hasMyCardContent(myCardData)) {
      myCardSummaryEl.textContent = mc.summaryEmpty;
      myCardSummaryEl.classList.remove("is-filled");
      return;
    }
    const items = [];
    if (myCardData.name) items.push({ label: "", value: myCardData.name });
    if (myCardData.bloodType) items.push({ label: mc.labelBlood + ": ", value: myCardData.bloodType });
    if (myCardData.allergies) items.push({ label: mc.labelAllergies + ": ", value: myCardData.allergies });
    if (myCardData.contactName || myCardData.contactPhone) {
      const contactPart = [myCardData.contactName, myCardData.contactPhone].filter(Boolean).join(" — ");
      items.push({ label: mc.fsContact + ": ", value: contactPart });
    }
    items.forEach(function (entry, idx) {
      if (idx > 0) {
        myCardSummaryEl.appendChild(document.createTextNode(" • "));
      }
      if (entry.label) {
        myCardSummaryEl.appendChild(document.createTextNode(entry.label));
      }
      const bdi = document.createElement("bdi");
      bdi.textContent = entry.value;
      myCardSummaryEl.appendChild(bdi);
    });
    myCardSummaryEl.classList.add("is-filled");
  }

  function applyMyCardLanguageUI() {
    const mc = t().myCard;
    myCardBar.setAttribute("aria-label", mc.title);
    myCardTitleEl.textContent = mc.title;
    myCardPrivacyBadge.textContent = mc.localBadge;
    btnShowCard.textContent = mc.btnShow;
    btnEditCard.textContent = mc.btnEdit;

    cardEditorTitle.textContent = mc.editorTitle;
    btnCardEditorClose.textContent = t().btnFsClose;
    cardEditorPrivacy.textContent = mc.privacyNote;
    cardLabelName.textContent = mc.labelName;
    cardInputName.placeholder = mc.placeholderName;
    cardLabelBlood.textContent = mc.labelBlood;
    if (cardInputBlood.options.length > 0) {
      cardInputBlood.options[0].textContent = mc.bloodNotSet;
    }
    cardLabelAllergies.textContent = mc.labelAllergies;
    cardInputAllergies.placeholder = mc.placeholderAllergies;
    cardLabelMedical.textContent = mc.labelMedical;
    cardInputMedical.placeholder = mc.placeholderMedical;
    cardLabelContactName.textContent = mc.labelContactName;
    cardInputContactName.placeholder = mc.placeholderContactName;
    cardLabelContactPhone.textContent = mc.labelContactPhone;
    cardInputContactPhone.placeholder = mc.placeholderContactPhone;
    cardDeleteConfirmText.textContent = mc.deleteConfirmPrompt;
    btnCardDeleteConfirm.textContent = mc.btnDelete;
    btnCardDeleteCancel.textContent = t().btnClearCancel;
    btnCardSave.textContent = mc.btnSave;
    btnCardSaveShow.textContent = mc.btnSaveShow;
    btnCardDelete.textContent = mc.btnDelete;

    cardFsHeading.textContent = mc.fsBadge;
    cardFsIntro.textContent = mc.fsIntro;
    btnCardFsSpeak.textContent = mc.btnFsSpeak;
    btnCardFsEdit.textContent = mc.btnFsEdit;
    btnCardFsClose.textContent = t().btnFsClose;

    renderMyCardSummary();
    if (!cardFullscreenOverlay.hidden) {
      renderCardFullscreenContent();
    }
  }

  function populateCardEditorInputs() {
    cardInputName.value = myCardData.name;
    cardInputBlood.value = myCardData.bloodType;
    cardInputAllergies.value = myCardData.allergies;
    cardInputMedical.value = myCardData.medicalNotes;
    cardInputContactName.value = myCardData.contactName;
    cardInputContactPhone.value = myCardData.contactPhone;
    cardDeleteConfirm.hidden = true;
    btnCardDelete.disabled = !hasMyCardContent(myCardData);
  }

  function readCardEditorInputs() {
    return {
      name: sanitizeCardField(cardInputName.value, 80),
      bloodType: sanitizeCardField(cardInputBlood.value, 8),
      allergies: sanitizeCardField(cardInputAllergies.value, 160),
      medicalNotes: sanitizeCardField(cardInputMedical.value, 240),
      contactName: sanitizeCardField(cardInputContactName.value, 80),
      contactPhone: sanitizeCardField(cardInputContactPhone.value, 32)
    };
  }

  function openCardEditor() {
    closeCardFullscreen();
    populateCardEditorInputs();
    cardEditorOverlay.hidden = false;
    toastEl.classList.add("is-floating");
    document.body.style.overflow = "hidden";
    cardInputName.focus();
  }

  function closeCardEditor() {
    if (cardEditorOverlay.hidden) {
      return;
    }
    cardEditorOverlay.hidden = true;
    cardDeleteConfirm.hidden = true;
    if (cardFullscreenOverlay.hidden && fullscreenOverlay.hidden) {
      toastEl.classList.remove("is-floating");
      document.body.style.overflow = "";
    }
    if (!panelSpeak.hidden) {
      btnEditCard.focus();
    }
  }

  function buildCardSpokenLines() {
    const mc = t().myCard;
    const sentences = [];
    if (myCardData.name) {
      sentences.push(mc.speakPrefixName + " " + myCardData.name);
    }
    if (myCardData.bloodType) {
      sentences.push(mc.speakPrefixBlood + " " + myCardData.bloodType);
    }
    if (myCardData.allergies) {
      sentences.push(mc.speakPrefixAllergies + " " + myCardData.allergies);
    }
    if (myCardData.medicalNotes) {
      sentences.push(mc.speakPrefixMedical + " " + myCardData.medicalNotes);
    }
    if (myCardData.contactName) {
      sentences.push(mc.speakPrefixContact + " " + myCardData.contactName);
    }
    if (myCardData.contactPhone) {
      sentences.push(mc.speakPrefixPhone + " " + myCardData.contactPhone);
    }
    return sentences
      .map(function (s) {
        return s.replace(/[.!?؟]+$/, "");
      })
      .join(". ");
  }

  function renderCardFullscreenContent() {
    const mc = t().myCard;
    cardFsContent.innerHTML = "";
    const rows = [];
    if (myCardData.name) {
      rows.push({ label: mc.labelName, value: myCardData.name, tone: "is-primary", dir: "auto" });
    }
    if (myCardData.bloodType) {
      rows.push({ label: mc.labelBlood, value: myCardData.bloodType, tone: "is-alert", dir: "ltr" });
    }
    if (myCardData.allergies) {
      rows.push({ label: mc.labelAllergies, value: myCardData.allergies, tone: "is-alert", dir: "auto" });
    }
    if (myCardData.medicalNotes) {
      rows.push({ label: mc.labelMedical, value: myCardData.medicalNotes, tone: "", dir: "auto" });
    }
    if (myCardData.contactName || myCardData.contactPhone) {
      const contactVal = [myCardData.contactName, myCardData.contactPhone].filter(Boolean).join(" — ");
      rows.push({ label: mc.fsContact, value: contactVal, tone: "", dir: "auto" });
    }

    rows.forEach(function (row) {
      const item = document.createElement("div");
      item.className = "card-fs-item" + (row.tone ? " " + row.tone : "");
      const lbl = document.createElement("span");
      lbl.className = "card-fs-item-label";
      lbl.textContent = row.label;
      const val = document.createElement("p");
      val.className = "card-fs-item-value";
      val.setAttribute("dir", row.dir);
      val.textContent = row.value;
      item.appendChild(lbl);
      item.appendChild(val);
      cardFsContent.appendChild(item);
    });
  }

  function openCardFullscreen() {
    if (!hasMyCardContent(myCardData)) {
      showToast(t().myCard.toastEmpty);
      openCardEditor();
      return;
    }
    closeCardEditor();
    renderCardFullscreenContent();
    cardFullscreenOverlay.hidden = false;
    toastEl.classList.add("is-floating");
    document.body.style.overflow = "hidden";
    btnCardFsClose.focus();
  }

  function closeCardFullscreen() {
    if (cardFullscreenOverlay.hidden) {
      return;
    }
    cardFullscreenOverlay.hidden = true;
    if (cardEditorOverlay.hidden && fullscreenOverlay.hidden) {
      toastEl.classList.remove("is-floating");
      document.body.style.overflow = "";
    }
    if (!panelSpeak.hidden) {
      btnShowCard.focus();
    }
  }

  btnShowCard.addEventListener("click", openCardFullscreen);
  btnEditCard.addEventListener("click", openCardEditor);
  btnCardEditorClose.addEventListener("click", closeCardEditor);

  myCardForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const nextData = readCardEditorInputs();
    if (!hasMyCardContent(nextData)) {
      showToast(t().myCard.toastEmpty);
      cardInputName.focus();
      return;
    }
    myCardData = nextData;
    if (saveMyCardToStorage(myCardData)) {
      renderMyCardSummary();
      closeCardEditor();
      showToast(t().myCard.toastSaved);
    }
  });

  btnCardSaveShow.addEventListener("click", function () {
    const nextData = readCardEditorInputs();
    if (!hasMyCardContent(nextData)) {
      showToast(t().myCard.toastEmpty);
      cardInputName.focus();
      return;
    }
    myCardData = nextData;
    if (saveMyCardToStorage(myCardData)) {
      renderMyCardSummary();
      showToast(t().myCard.toastSaved);
      openCardFullscreen();
    }
  });

  btnCardDelete.addEventListener("click", function () {
    if (!hasMyCardContent(myCardData)) {
      return;
    }
    cardDeleteConfirm.hidden = false;
    cardDeleteConfirm.scrollIntoView({ behavior: "auto", block: "nearest" });
    btnCardDeleteCancel.focus();
  });

  btnCardDeleteCancel.addEventListener("click", function () {
    cardDeleteConfirm.hidden = true;
    btnCardDelete.focus();
  });

  btnCardDeleteConfirm.addEventListener("click", function () {
    myCardData = createEmptyMyCard();
    try {
      window.localStorage.removeItem(MY_CARD_STORAGE_KEY);
    } catch (_err) {
      // تجاهل
    }
    populateCardEditorInputs();
    renderMyCardSummary();
    closeCardEditor();
    showToast(t().myCard.toastDeleted);
  });

  btnCardFsSpeak.addEventListener("click", function () {
    const spoken = buildCardSpokenLines();
    if (spoken) {
      speakText(spoken);
    }
  });

  btnCardFsEdit.addEventListener("click", openCardEditor);
  btnCardFsClose.addEventListener("click", closeCardFullscreen);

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

    if (activeCategory === "custom") {
      const customDup = customPhrases.some(function (existing) {
        return existing.toLowerCase() === text.toLowerCase();
      });
      if (customDup) {
        showToast(t().toasts.customDuplicate);
        return;
      }
      customPhrases.unshift(text);
      saveCustomPhrases();
      customPhraseInput.value = "";
      renderQuickPhrases("custom");
      showToast(t().toasts.customSaved);
      return;
    }

    const cat = activeCategory;
    if (!Array.isArray(placePhrases[cat])) {
      placePhrases[cat] = [];
    }
    const duplicate = placePhrases[cat].some(function (entry) {
      return entry.text.toLowerCase() === text.toLowerCase();
    });
    if (duplicate) {
      showToast(t().toasts.customDuplicate);
      return;
    }
    placePhraseSeq += 1;
    const newEntry = {
      id: "place:" + cat + ":" + Date.now() + "_" + placePhraseSeq,
      text: text
    };
    placePhrases[cat].unshift(newEntry);
    savePlacePhrases();
    if (Array.isArray(phraseOrder[cat])) {
      phraseOrder[cat].unshift(newEntry.id);
      savePhraseOrder();
    }
    customPhraseInput.value = "";
    renderQuickPhrases(cat);
    showToast(t().toasts.customSaved);
  }

  btnAddCustom.addEventListener("click", addCustomPhrase);

  customPhraseInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      addCustomPhrase();
    }
  });

  /* ================= 16.5. تتبّع الجمل الأكثر استخداماً + جمل كل مكان + الترتيب والإخفاء (على الجهاز فقط) ================= */
  function loadPlacePhrases() {
    const empty = { hospital: [], shop: [], school: [], emergency: [], everyday: [] };
    try {
      const saved = window.localStorage.getItem(PLACE_PHRASES_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      if (!parsed || typeof parsed !== "object") {
        return empty;
      }
      PLACE_CATEGORIES.forEach(function (cat) {
        if (Array.isArray(parsed[cat])) {
          empty[cat] = parsed[cat]
            .filter(function (item) {
              return item && typeof item.id === "string" && typeof item.text === "string" && item.text.trim().length > 0;
            })
            .map(function (item) {
              return { id: item.id, text: item.text.trim() };
            });
        }
      });
    } catch (_err) {
      // تجاهل
    }
    return empty;
  }

  function savePlacePhrases() {
    try {
      window.localStorage.setItem(PLACE_PHRASES_STORAGE_KEY, JSON.stringify(placePhrases));
    } catch (_err) {
      showToast(t().toasts.customSaveErr);
    }
  }

  function loadPhraseOrder() {
    try {
      const saved = window.localStorage.getItem(PHRASE_ORDER_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (_err) {
      return {};
    }
  }

  function savePhraseOrder() {
    try {
      window.localStorage.setItem(PHRASE_ORDER_STORAGE_KEY, JSON.stringify(phraseOrder));
    } catch (_err) {
      // تجاهل
    }
  }

  function loadPhrasePinned() {
    try {
      const saved = window.localStorage.getItem(PHRASE_PINNED_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (_err) {
      return {};
    }
  }

  function savePhrasePinned() {
    try {
      window.localStorage.setItem(PHRASE_PINNED_STORAGE_KEY, JSON.stringify(phraseOrderPinned));
    } catch (_err) {
      // تجاهل
    }
  }

  function loadHiddenPresets() {
    try {
      const saved = window.localStorage.getItem(HIDDEN_PRESETS_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(function (id) {
        return typeof id === "string" && id.indexOf("preset:") === 0;
      });
    } catch (_err) {
      return [];
    }
  }

  function saveHiddenPresets() {
    try {
      window.localStorage.setItem(HIDDEN_PRESETS_STORAGE_KEY, JSON.stringify(hiddenPresets));
    } catch (_err) {
      // تجاهل
    }
  }

  function loadPhraseUsage() {
    try {
      const saved = window.localStorage.getItem(PHRASE_USAGE_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return {};
      }
      const clean = {};
      Object.keys(parsed).forEach(function (k) {
        const n = parseInt(parsed[k], 10);
        if (typeof k === "string" && k.length > 0 && !isNaN(n) && n > 0) {
          clean[k] = n;
        }
      });
      return clean;
    } catch (_err) {
      return {};
    }
  }

  function savePhraseUsage() {
    try {
      window.localStorage.setItem(PHRASE_USAGE_STORAGE_KEY, JSON.stringify(phraseUsage));
    } catch (_err) {
      // تجاهل
    }
  }

  function getPhraseUsageCount(phraseId) {
    return phraseUsage[phraseId] || 0;
  }

  function recordPhraseUsage(phraseId) {
    if (!phraseId) {
      return;
    }
    phraseUsage[phraseId] = getPhraseUsageCount(phraseId) + 1;
    if (phraseOrderPinned[activeCategory]) {
      delete phraseOrderPinned[activeCategory];
      savePhrasePinned();
    }
    savePhraseUsage();
    syncResetOrderButton();
  }

  function hasAnyPhraseUsageOrOrder() {
    return (
      Object.keys(phraseUsage).length > 0 ||
      Object.keys(phraseOrder).length > 0 ||
      Object.keys(phraseOrderPinned).length > 0
    );
  }

  function syncResetOrderButton() {
    btnResetPhraseOrder.hidden = !hasAnyPhraseUsageOrOrder();
  }

  function syncManagePhrasesButton() {
    btnManagePhrases.textContent = isManagingPhrases ? t().btnManageDone : t().btnManage;
    btnManagePhrases.setAttribute("aria-pressed", String(isManagingPhrases));
    btnManagePhrases.classList.toggle("btn-manage-active", isManagingPhrases);
  }

  function getHiddenCountForCategory(category) {
    if (category === "custom") {
      return 0;
    }
    const prefix = "preset:" + category + ":";
    return hiddenPresets.filter(function (id) {
      return id.indexOf(prefix) === 0;
    }).length;
  }

  function syncRestoreHiddenButton() {
    const count = getHiddenCountForCategory(activeCategory);
    btnRestoreHidden.hidden = count === 0;
    if (count > 0) {
      btnRestoreHidden.textContent = t().btnRestoreHidden.replace("{n}", String(count));
    }
  }

  btnManagePhrases.addEventListener("click", function () {
    isManagingPhrases = !isManagingPhrases;
    syncManagePhrasesButton();
    renderQuickPhrases(activeCategory);
  });

  btnRestoreHidden.addEventListener("click", function () {
    const prefix = "preset:" + activeCategory + ":";
    hiddenPresets = hiddenPresets.filter(function (id) {
      return id.indexOf(prefix) !== 0;
    });
    saveHiddenPresets();
    syncRestoreHiddenButton();
    renderQuickPhrases(activeCategory);
    showToast(t().toasts.presetsRestored);
  });

  btnResetPhraseOrder.addEventListener("click", function () {
    phraseUsage = {};
    phraseOrder = {};
    phraseOrderPinned = {};
    try {
      window.localStorage.removeItem(PHRASE_USAGE_STORAGE_KEY);
      window.localStorage.removeItem(PHRASE_ORDER_STORAGE_KEY);
      window.localStorage.removeItem(PHRASE_PINNED_STORAGE_KEY);
    } catch (_err) {
      // تجاهل
    }
    syncResetOrderButton();
    renderQuickPhrases(activeCategory);
    showToast(t().toasts.orderReset);
  });

  function buildCategoryPhraseItems(category) {
    const items = [];
    if (category === "custom") {
      customPhrases.forEach(function (phrase, idx) {
        const id = "custom:" + phrase;
        items.push({
          id: id,
          text: phrase,
          kind: "custom",
          defaultIndex: idx,
          usage: getPhraseUsageCount(id)
        });
      });
    } else {
      const personalList = Array.isArray(placePhrases[category]) ? placePhrases[category] : [];
      personalList.forEach(function (entry, idx) {
        items.push({
          id: entry.id,
          text: entry.text,
          kind: "place_personal",
          defaultIndex: idx,
          usage: getPhraseUsageCount(entry.id)
        });
      });

      const presetList =
        (currentLang === "ar" && arGender === "f" && t().quickPhrasesFem
          ? t().quickPhrasesFem[category]
          : t().quickPhrases[category]) || [];
      presetList.forEach(function (phrase, idx) {
        const id = "preset:" + category + ":" + idx;
        if (hiddenPresets.indexOf(id) !== -1) {
          return;
        }
        items.push({
          id: id,
          text: phrase,
          kind: "preset",
          defaultIndex: personalList.length + idx,
          usage: getPhraseUsageCount(id)
        });
      });
    }

    const customOrderList = Array.isArray(phraseOrder[category]) ? phraseOrder[category] : null;
    const isPinned = Boolean(phraseOrderPinned[category]);

    items.sort(function (a, b) {
      if (!isPinned && b.usage !== a.usage) {
        return b.usage - a.usage;
      }
      if (customOrderList) {
        const idxA = customOrderList.indexOf(a.id);
        const idxB = customOrderList.indexOf(b.id);
        if (idxA !== -1 && idxB !== -1 && idxA !== idxB) {
          return idxA - idxB;
        }
        if (idxA !== -1 && idxB === -1) return -1;
        if (idxA === -1 && idxB !== -1) return 1;
      }
      return a.defaultIndex - b.defaultIndex;
    });

    return items;
  }

  function movePhraseInCategory(category, currentItems, fromIndex, delta) {
    const toIndex = fromIndex + delta;
    if (toIndex < 0 || toIndex >= currentItems.length) {
      return;
    }
    const ids = currentItems.map(function (it) {
      return it.id;
    });
    const movingUsage = currentItems[fromIndex].usage;
    const swapUsage = currentItems[toIndex].usage;
    const tmp = ids[fromIndex];
    ids[fromIndex] = ids[toIndex];
    ids[toIndex] = tmp;

    phraseOrder[category] = ids;
    savePhraseOrder();
    if (movingUsage !== swapUsage) {
      phraseOrderPinned[category] = true;
      savePhrasePinned();
    }
    syncResetOrderButton();
    renderQuickPhrases(category);
  }

  /* ================= 17. عرض الجمل الجاهزة والشخصية حسب التصنيف واللغة ================= */
  function renderQuickPhrases(category) {
    activeCategory = category;
    const isCustom = category === "custom";
    customPhraseBox.hidden = false;
    customPhraseInput.placeholder = isCustom
      ? t().customPlaceholder
      : t().placeAddPlaceholder.replace("{place}", t().categories[category] || category);
    emergencyNote.hidden = category !== "emergency";
    phrasesGrid.innerHTML = "";
    syncManagePhrasesButton();
    syncResetOrderButton();
    syncRestoreHiddenButton();

    const items = buildCategoryPhraseItems(category);

    if (items.length === 0) {
      const emptyEl = document.createElement("p");
      emptyEl.className = "phrases-empty";
      emptyEl.textContent = isCustom ? t().customEmpty : t().placeEmptyAllHidden;
      phrasesGrid.appendChild(emptyEl);
      return;
    }

    items.forEach(function (item, renderIdx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phrase-btn" + (selectedPhraseId === item.id ? " is-selected" : "");
      btn.setAttribute("dir", "auto");
      btn.setAttribute("data-phrase-id", item.id);
      btn.setAttribute("data-phrase-kind", item.kind);

      const inner = document.createElement("span");
      inner.className = "phrase-btn-inner";
      const txt = document.createElement("span");
      txt.className = "phrase-btn-text";
      txt.textContent = item.text;
      inner.appendChild(txt);

      if (item.kind === "place_personal" || item.usage > 0) {
        const meta = document.createElement("span");
        meta.className = "phrase-meta-tags";
        if (item.kind === "place_personal") {
          const tag = document.createElement("span");
          tag.className = "phrase-personal-tag";
          tag.textContent = t().personalTag;
          meta.appendChild(tag);
        }
        if (item.usage > 0) {
          const badge = document.createElement("span");
          badge.className = "phrase-usage-badge";
          badge.textContent = "×" + item.usage;
          badge.setAttribute("title", t().phraseUsageTitle.replace("{n}", String(item.usage)));
          meta.appendChild(badge);
        }
        inner.appendChild(meta);
      }
      btn.appendChild(inner);

      btn.addEventListener("click", function () {
        selectedPhraseId = item.id;
        recordPhraseUsage(item.id);
        speakInput.value = item.text;
        speakText(item.text);
        renderQuickPhrases(activeCategory);
        speakDisplay.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });

      const needsRow = isCustom || isManagingPhrases;
      if (!needsRow) {
        phrasesGrid.appendChild(btn);
        return;
      }

      const row = document.createElement("div");
      row.className = "phrase-row" + (isManagingPhrases ? " is-managing" : "");
      row.appendChild(btn);

      let controlsContainer = row;
      if (isManagingPhrases) {
        const controls = document.createElement("div");
        controls.className = "phrase-manage-controls";
        controlsContainer = controls;

        const upBtn = document.createElement("button");
        upBtn.type = "button";
        upBtn.className = "phrase-move-btn";
        upBtn.textContent = "↑";
        upBtn.disabled = renderIdx === 0;
        upBtn.setAttribute("aria-label", t().btnMoveUpAria);
        upBtn.addEventListener("click", function () {
          movePhraseInCategory(category, items, renderIdx, -1);
        });

        const downBtn = document.createElement("button");
        downBtn.type = "button";
        downBtn.className = "phrase-move-btn";
        downBtn.textContent = "↓";
        downBtn.disabled = renderIdx === items.length - 1;
        downBtn.setAttribute("aria-label", t().btnMoveDownAria);
        downBtn.addEventListener("click", function () {
          movePhraseInCategory(category, items, renderIdx, 1);
        });

        controls.appendChild(upBtn);
        controls.appendChild(downBtn);

        if (item.kind === "preset") {
          const hideBtn = document.createElement("button");
          hideBtn.type = "button";
          hideBtn.className = "phrase-hide-btn";
          hideBtn.textContent = t().btnHidePreset;
          hideBtn.setAttribute("aria-label", t().btnHidePresetAria);
          hideBtn.addEventListener("click", function () {
            if (hiddenPresets.indexOf(item.id) === -1) {
              hiddenPresets.push(item.id);
              saveHiddenPresets();
            }
            renderQuickPhrases(category);
            showToast(t().toasts.presetHidden);
          });
          controls.appendChild(hideBtn);
        }

        row.appendChild(controls);
      }

      if (item.kind === "custom" || (item.kind === "place_personal" && isManagingPhrases)) {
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
          if (item.kind === "custom") {
            const curIdx = customPhrases.indexOf(item.text);
            if (curIdx !== -1) {
              customPhrases.splice(curIdx, 1);
              saveCustomPhrases();
            }
          } else if (item.kind === "place_personal" && Array.isArray(placePhrases[category])) {
            placePhrases[category] = placePhrases[category].filter(function (entry) {
              return entry.id !== item.id;
            });
            savePlacePhrases();
          }
          delete phraseUsage[item.id];
          savePhraseUsage();
          renderQuickPhrases(category);
          showToast(t().toasts.customDeleted);
        });

        controlsContainer.appendChild(delBtn);
      }

      phrasesGrid.appendChild(row);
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

  /* واجهة اختبار محلية للقراءة فقط لقياس دقة المحرك المحلي وتحسينات النطق/الاستماع */
  window.__sawtakSpeech = {
    correctMisrecognitions: correctMisrecognitions,
    applySentencePunctuation: applySentencePunctuation,
    assessTranscriptQuality: assessTranscriptQuality,
    scoreVoice: scoreVoice,
    formatVoiceLabel: formatVoiceLabel,
    getSpeechRate: getSpeechRate
  };

  window.__sawtakSmartReplies = {
    analyzeLocal: buildLocalSmartReplies,
    getTurns: function () {
      return conversationTurns.slice();
    },
    resetProxyState: function () {
      proxyNotConfigured = false;
      proxyCooldownUntil = 0;
    }
  };

  /* ================= 19. التشغيل المبدئي عند فتح الصفحة ================= */
  applyFontSize();
  syncCategoryButtonsUI(activeCategory);
  applyLanguageUI();
  const initialTab = loadSavedTab();
  if (initialTab !== "listen") {
    switchTab(initialTab);
  }
})();
