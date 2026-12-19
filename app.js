/* ================= ملف المنطق الرئيسي لتطبيق «صوتك واصل» ================= */
(function () {
  "use strict";

  /* ================= 1. الثوابت والبيانات الجاهزة ================= */
  const FONT_MIN = 24;
  const FONT_MAX = 72;
  const FONT_STEP = 4;
  const CUSTOM_STORAGE_KEY = "sawtak_wasel_custom_phrases_v1";

  // جمل المثال الجاهز (تظهر كلمة كلمة لتجربة التطبيق من غير مايك)
  const DEMO_SENTENCES = [
    "أهلاً بحضرتك، نورت المكان!",
    "ممكن توضحلي محتاج إيه بالظبط عشان أساعدك؟",
    "خد وقتك خالص، وأنا متابع معاك الكلام خطوة بخطوة."
  ];

  // الجمل الجاهزة في شاشة «اكتب وانطق» مصنفة حسب المكان
  const QUICK_PHRASES = {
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
  };

  /* ================= 2. ربط عناصر الصفحة ================= */
  const btnInstall = document.getElementById("btn-install");
  const statusPill = document.getElementById("status-pill");
  const wakeLockPill = document.getElementById("wakelock-pill");
  const toastEl = document.getElementById("toast");

  // أزرار وشاشات التنقل
  const tabListen = document.getElementById("tab-listen");
  const tabSpeak = document.getElementById("tab-speak");
  const panelListen = document.getElementById("panel-listen");
  const panelSpeak = document.getElementById("panel-speak");

  // عناصر شاشة «اسمع واكتب»
  const speechAlert = document.getElementById("speech-alert");
  const speechAlertText = document.getElementById("speech-alert-text");
  const btnDemoAlert = document.getElementById("btn-demo-alert");
  const btnCopyUrl = document.getElementById("btn-copy-url");
  const captionsPanel = document.getElementById("captions-panel");
  const captionsEmpty = document.getElementById("captions-empty");
  const finalCaptionsEl = document.getElementById("final-captions");
  const interimCaptionEl = document.getElementById("interim-caption");
  const btnStop = document.getElementById("btn-stop");
  const btnClear = document.getElementById("btn-clear");
  const btnCopy = document.getElementById("btn-copy");
  const btnFontDown = document.getElementById("btn-font-down");
  const btnFontUp = document.getElementById("btn-font-up");
  const fontSizeBadge = document.getElementById("font-size-badge");
  const soundWave = document.getElementById("sound-wave");
  const btnMic = document.getElementById("btn-mic");
  const micHint = document.getElementById("mic-hint");
  const btnDemo = document.getElementById("btn-demo");

  // عناصر شاشة «اكتب وانطق» والجمل الشخصية وملء الشاشة
  const speakDisplay = document.getElementById("speak-display");
  const speakDisplayText = document.getElementById("speak-display-text");
  const speakInput = document.getElementById("speak-input");
  const btnSpeak = document.getElementById("btn-speak");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const btnSpeakStop = document.getElementById("btn-speak-stop");
  const btnSpeakClear = document.getElementById("btn-speak-clear");
  const categoryButtons = document.querySelectorAll(".cat-btn");
  const customPhraseBox = document.getElementById("custom-phrase-box");
  const customPhraseInput = document.getElementById("custom-phrase-input");
  const btnAddCustom = document.getElementById("btn-add-custom");
  const phrasesGrid = document.getElementById("phrases-grid");

  // عناصر شاشة العرض الكاملة للي قدامك
  const fullscreenOverlay = document.getElementById("fullscreen-overlay");
  const fullscreenText = document.getElementById("fullscreen-text");
  const btnFsSpeak = document.getElementById("btn-fs-speak");
  const btnFsClose = document.getElementById("btn-fs-close");

  /* ================= 3. حالة التطبيق الحالية ================= */
  let fontSize = 40;
  let finalLines = [];
  let recognition = null;
  let recognitionLang = "ar-EG";
  let shouldListen = false;
  let isListening = false;
  let isStartingMic = false;
  let restartTimer = null;
  let consecutiveErrors = 0;
  let isDemoRunning = false;
  let demoTimer = null;
  let wakeLockSentinel = null;
  let toastTimer = null;
  let activeCategory = "hospital";
  let preferredArabicVoice = null;
  let deferredInstallPrompt = null;
  let customPhrases = loadCustomPhrases();

  /* ================= 4. أدوات مساعدة (رسالة سريعة ونسخ وحالة الشريط العلوي) ================= */
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2600);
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

    showToast("مقدرش ينسخ تلقائي، جرّب تحدد النص بنفسك");
    return false;
  }

  /* ================= 5. التحكم في حجم الخط (24px إلى 72px) ================= */
  function applyFontSize() {
    document.documentElement.style.setProperty("--caption-size", fontSize + "px");
    fontSizeBadge.textContent = fontSize + "px";
    btnFontDown.disabled = fontSize <= FONT_MIN;
    btnFontUp.disabled = fontSize >= FONT_MAX;
  }

  btnFontDown.addEventListener("click", function () {
    if (fontSize > FONT_MIN) {
      fontSize = Math.max(FONT_MIN, fontSize - FONT_STEP);
      applyFontSize();
    }
  });

  btnFontUp.addEventListener("click", function () {
    if (fontSize < FONT_MAX) {
      fontSize = Math.min(FONT_MAX, fontSize + FONT_STEP);
      applyFontSize();
    }
  });

  /* ================= 6. منع قفل الشاشة أثناء الاستماع (Screen Wake Lock) ================= */
  async function requestWakeLock() {
    if (!("wakeLock" in navigator) || wakeLockSentinel) {
      return;
    }
    try {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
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
      // تجاهل أي خطأ بسيط أثناء تحرير القفل
    } finally {
      wakeLockSentinel = null;
      wakeLockPill.hidden = true;
    }
  }

  // إعادة تفعيل منع قفل الشاشة لو المستخدم رجع للتطبيق والمايك لسه شغال
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && (shouldListen || isDemoRunning)) {
      requestWakeLock();
    }
  });

  /* ================= 7. التنقل بين الشاشتين (اسمع واكتب / اكتب وانطق) ================= */
  function switchTab(mode) {
    const isListenTab = mode === "listen";

    tabListen.classList.toggle("is-active", isListenTab);
    tabListen.setAttribute("aria-selected", String(isListenTab));
    panelListen.hidden = !isListenTab;

    tabSpeak.classList.toggle("is-active", !isListenTab);
    tabSpeak.setAttribute("aria-selected", String(!isListenTab));
    panelSpeak.hidden = isListenTab;

    if (!isListenTab) {
      stopAllListening("جاهز");
    } else {
      stopSpeakingVoice();
      closeFullscreenDisplay();
    }
  }

  tabListen.addEventListener("click", function () {
    switchTab("listen");
  });

  tabSpeak.addEventListener("click", function () {
    switchTab("speak");
  });

  /* ================= 8. عرض الجمل في لوحة «اسمع واكتب» ================= */
  function appendFinalLine(text) {
    const cleanText = text.trim();
    if (!cleanText) {
      return;
    }
    captionsEmpty.hidden = true;
    finalLines.push(cleanText);

    const lineEl = document.createElement("p");
    lineEl.className = "caption-final";
    lineEl.textContent = cleanText;
    finalCaptionsEl.appendChild(lineEl);

    scrollCaptionsToBottom();
  }

  function setInterimText(text) {
    const cleanText = text.trim();
    if (cleanText) {
      captionsEmpty.hidden = true;
    }
    interimCaptionEl.textContent = cleanText;
    scrollCaptionsToBottom();
  }

  function showSpeechAlert(message) {
    speechAlertText.textContent = message;
    speechAlert.hidden = false;
  }

  function hideSpeechAlert() {
    speechAlert.hidden = true;
  }

  function updateListeningUI(active, hintText, statusText) {
    btnMic.classList.toggle("is-listening", active);
    btnMic.setAttribute("aria-pressed", String(active));
    captionsPanel.classList.toggle("is-listening", active);
    soundWave.classList.toggle("is-active", active);
    btnStop.disabled = !active;
    micHint.textContent = hintText;
    setStatus(statusText, active);
  }

  /* ================= 9. تشغيل تحويل الصوت لنص (Web Speech API) بتشخيص دقيق ================= */
  const SpeechRecognitionAPI =
    window.SpeechRecognition || window.webkitSpeechRecognition || null;

  // فحص إذن المايكروفون وجهاز الصوت الحقيقي قبل بدء التحويل
  async function verifyMicrophoneAccess() {
    if (!window.isSecureContext) {
      showSpeechAlert(
        "الرابط مفتوح بـ HTTP مش HTTPS، والمتصفح بيقفل المايكروفون غير على رابط آمن (HTTPS أو localhost). افتح الرابط الآمن أو جرّب المثال الجاهز."
      );
      return false;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return true;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // نقفل المسار فوراً بعد ما اتأكدنا إن المايك موجود ومسموح بيه عشان SpeechRecognition ياخده
      stream.getTracks().forEach(function (track) {
        track.stop();
      });
      return true;
    } catch (err) {
      const errName = err && err.name ? err.name : "";
      if (errName === "NotAllowedError" || errName === "PermissionDeniedError") {
        showSpeechAlert(
          "تم رفض إذن المايكروفون. اضغط على علامة القفل أو الإعدادات جنب الرابط في Google Chrome واسمح بالمايكروفون، أو جرّب المثال الجاهز."
        );
      } else if (errName === "NotFoundError" || errName === "DevicesNotFoundError") {
        showSpeechAlert(
          "الجهاز مش شايف مايكروفون متوصل حالياً. تأكد من توصيل المايك في إعدادات الجهاز، أو جرّب المثال الجاهز."
        );
      } else if (errName === "NotReadableError") {
        showSpeechAlert(
          "المايكروفون مستخدم حالياً في برنامج تاني. اقفل البرنامج التاني وجرّب تاني، أو جرّب المثال الجاهز."
        );
      } else {
        showSpeechAlert(
          "مقدرش يوصل للمايكروفون حالياً. تأكد إنك فاتح التطبيق في Google Chrome وسمحت بالمايكروفون، أو جرّب المثال الجاهز."
        );
      }
      return false;
    }
  }

  // إنشاء نسخة SpeechRecognition جديدة نضيفة في كل جلسة لتجنب تعليق النسخ القديمة
  function createFreshRecognition(langCode) {
    const rec = new SpeechRecognitionAPI();
    rec.lang = langCode;
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    rec.onstart = function () {
      clearTimeout(restartTimer);
      isStartingMic = false;
      isListening = true;
      consecutiveErrors = 0;
      hideSpeechAlert();
      updateListeningUI(true, "اضغط تاني عشان توقف", "بيسمع دلوقتي...");
      requestWakeLock();
    };

    rec.onresult = function (event) {
      consecutiveErrors = 0;
      let interimCombined = "";

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const transcript = result[0] ? result[0].transcript : "";

        if (result.isFinal) {
          appendFinalLine(transcript);
        } else {
          interimCombined += transcript + " ";
        }
      }

      setInterimText(interimCombined);
    };

    rec.onerror = function (event) {
      const err = event.error;

      // السكوت المؤقت مش خطأ حقيقي؛ نسيب المايك يكمل أو يعيد التشغيل تلقائياً
      if (err === "no-speech") {
        return;
      }

      if (err === "aborted" && !shouldListen) {
        return;
      }

      // لو اللهجة المصرية غير مدعومة على جهاز معين نجرّب العربية العامة تلقائياً
      if (err === "language-not-supported" && recognitionLang === "ar-EG") {
        recognitionLang = "ar";
        showToast("جاري التحويل للغة العربية العامة...");
        return;
      }

      consecutiveErrors += 1;
      shouldListen = false;
      isListening = false;
      isStartingMic = false;
      clearTimeout(restartTimer);
      updateListeningUI(false, "اضغط عشان يبدأ يسمع", "متوقف");
      releaseWakeLock();

      if (err === "not-allowed" || err === "service-not-allowed") {
        showSpeechAlert(
          "تم رفض إذن المايكروفون. افتح التطبيق في Google Chrome واسمح بالمايكروفون من إعدادات الموقع، أو جرّب المثال الجاهز."
        );
      } else if (err === "audio-capture") {
        showSpeechAlert(
          "مفيش مايكروفون شغّال أو متوصل حالياً. تأكد من المايكروفون في إعدادات الجهاز، أو جرّب المثال الجاهز."
        );
      } else if (err === "network") {
        if (navigator.onLine) {
          showSpeechAlert(
            "المايك متاح، لكن المتصفح ده (مثل المتصفح الداخلي أو متصفحات غير Chrome) مش متصل بخدمة Google للصوت. انسخ الرابط وافتحه في متصفح Google Chrome العادي عشان يشتغل فوراً، أو جرّب المثال الجاهز."
          );
        } else {
          showSpeechAlert(
            "تحويل الصوت لنص محتاج اتصال بالإنترنت. شغّل النت وجرّب تاني، أو استخدم شاشة «اكتب وانطق» اللي شغالة أوفلاين."
          );
        }
      } else {
        showSpeechAlert(
          "حصلت مشكلة في تشغيل المايك (" +
            err +
            "). افتح التطبيق في متصفح Google Chrome وتأكد من إذن المايكروفون، أو جرّب المثال الجاهز."
        );
      }
    };

    rec.onend = function () {
      isListening = false;
      isStartingMic = false;

      // إعادة تشغيل تلقائي لو المستخدم ما داسش إيقاف (مهم على موبايل Chrome)
      if (shouldListen && consecutiveErrors < 3) {
        clearTimeout(restartTimer);
        restartTimer = setTimeout(function () {
          if (!shouldListen) {
            return;
          }
          try {
            recognition = createFreshRecognition(recognitionLang);
            recognition.start();
          } catch (_err) {
            shouldListen = false;
            updateListeningUI(false, "اضغط عشان يبدأ يسمع", "متوقف");
            releaseWakeLock();
          }
        }, 300);
        return;
      }

      if (!isDemoRunning) {
        updateListeningUI(false, "اضغط عشان يبدأ يسمع", "جاهز");
        releaseWakeLock();
      }
    };

    return rec;
  }

  async function startListening() {
    if (!SpeechRecognitionAPI) {
      showSpeechAlert(
        "المتصفح ده مش بيدعم تحويل الصوت لنص. انسخ الرابط وافتحه في متصفح Google Chrome واسمح بالمايكروفون، أو جرّب المثال الجاهز."
      );
      speechAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    if (isStartingMic) {
      return;
    }

    stopDemo(false);
    hideSpeechAlert();
    isStartingMic = true;
    micHint.textContent = "جاري تشغيل المايك...";
    setStatus("جاري تشغيل المايك...", true);

    const hasMic = await verifyMicrophoneAccess();
    if (!isStartingMic) {
      return;
    }
    if (!hasMic) {
      isStartingMic = false;
      updateListeningUI(false, "اضغط عشان يبدأ يسمع", "متوقف");
      speechAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    shouldListen = true;
    consecutiveErrors = 0;

    try {
      recognition = createFreshRecognition(recognitionLang);
      recognition.start();
    } catch (_err) {
      shouldListen = false;
      isStartingMic = false;
      updateListeningUI(false, "اضغط عشان يبدأ يسمع", "متوقف");
      showSpeechAlert(
        "مقدرش يشغّل المايك دلوقتي. انسخ الرابط وافتحه في متصفح Google Chrome العادي وجرّب تاني، أو جرّب المثال الجاهز."
      );
    }
  }

  function stopAllListening(nextStatus) {
    shouldListen = false;
    isStartingMic = false;
    clearTimeout(restartTimer);
    stopDemo(false);

    if (recognition) {
      try {
        recognition.onend = null;
        recognition.onerror = null;
        recognition.stop();
      } catch (_err) {
        // تجاهل لو كان متوقف بالفعل
      }
      recognition = null;
    }

    isListening = false;
    setInterimText("");
    updateListeningUI(false, "اضغط عشان يبدأ يسمع", nextStatus || "متوقف");
    releaseWakeLock();
  }

  btnMic.addEventListener("click", function () {
    if (shouldListen || isListening || isStartingMic) {
      stopAllListening("متوقف");
    } else {
      startListening();
    }
  });

  btnStop.addEventListener("click", function () {
    stopAllListening("متوقف");
  });

  btnCopyUrl.addEventListener("click", function () {
    copyString(window.location.href, "تم نسخ الرابط — افتحه في Google Chrome ✓");
  });

  /* ================= 10. وضع «جرّب مثال جاهز» كلمة كلمة ================= */
  function stopDemo(resetUI) {
    clearTimeout(demoTimer);
    demoTimer = null;
    const wasRunning = isDemoRunning;
    isDemoRunning = false;

    if (wasRunning && resetUI) {
      setInterimText("");
      updateListeningUI(false, "اضغط عشان يبدأ يسمع", "جاهز");
      releaseWakeLock();
    }
  }

  function startDemo() {
    shouldListen = false;
    isStartingMic = false;
    clearTimeout(restartTimer);
    if (recognition) {
      try {
        recognition.onend = null;
        recognition.stop();
      } catch (_err) {
        // تجاهل
      }
      recognition = null;
    }
    isListening = false;
    stopDemo(false);

    isDemoRunning = true;
    updateListeningUI(true, "المثال الجاهز شغّال...", "تجربة جاهزة شغالة...");
    requestWakeLock();

    let sentenceIdx = 0;
    let wordIdx = 0;
    let words = DEMO_SENTENCES[0].split(" ");

    function nextTick() {
      if (!isDemoRunning) {
        return;
      }

      wordIdx += 1;

      if (wordIdx < words.length) {
        setInterimText(words.slice(0, wordIdx).join(" "));
        demoTimer = setTimeout(nextTick, 240);
      } else {
        setInterimText("");
        appendFinalLine(DEMO_SENTENCES[sentenceIdx]);

        sentenceIdx += 1;
        if (sentenceIdx < DEMO_SENTENCES.length) {
          wordIdx = 0;
          words = DEMO_SENTENCES[sentenceIdx].split(" ");
          demoTimer = setTimeout(nextTick, 380);
        } else {
          stopDemo(true);
          showToast("خلص المثال الجاهز ✓");
        }
      }
    }

    demoTimer = setTimeout(nextTick, 200);
  }

  btnDemo.addEventListener("click", startDemo);
  btnDemoAlert.addEventListener("click", startDemo);

  /* ================= 11. مسح الكلام ونسخ المحادثة ================= */
  btnClear.addEventListener("click", function () {
    stopDemo(true);
    finalLines = [];
    finalCaptionsEl.innerHTML = "";
    interimCaptionEl.textContent = "";
    captionsEmpty.hidden = false;
    showToast("تم مسح الكلام");
  });

  btnCopy.addEventListener("click", function () {
    if (finalLines.length === 0) {
      showToast("مفيش كلام لسه عشان يتنسخ");
      return;
    }
    copyString(finalLines.join("\n"), "تم نسخ المحادثة ✓");
  });

  /* ================= 12. شاشة «اكتب وانطق» والنطق العربي (SpeechSynthesis) ================= */
  function loadArabicVoice() {
    if (!("speechSynthesis" in window)) {
      return;
    }
    const voices = window.speechSynthesis.getVoices() || [];
    preferredArabicVoice =
      voices.find(function (v) {
        return v.lang && v.lang.toLowerCase().replace("_", "-") === "ar-eg";
      }) ||
      voices.find(function (v) {
        return v.lang && v.lang.toLowerCase().startsWith("ar");
      }) ||
      null;
  }

  if ("speechSynthesis" in window) {
    loadArabicVoice();
    window.speechSynthesis.addEventListener("voiceschanged", loadArabicVoice);
  }

  function showLargeSpeakText(text) {
    speakDisplayText.textContent = text;
    speakDisplayText.classList.remove("is-placeholder");
  }

  function resetSpeakDisplay() {
    speakDisplayText.textContent =
      "اكتب كلامك تحت أو اختار جملة جاهزة عشان تظهر هنا وتتنطق...";
    speakDisplayText.classList.add("is-placeholder");
    speakDisplay.classList.remove("is-speaking");
  }

  function stopSpeakingVoice() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    speakDisplay.classList.remove("is-speaking");
    btnSpeakStop.disabled = true;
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
      showToast("اكتب جملة الأول عشان ينطقها");
      speakInput.focus();
      return;
    }

    showLargeSpeakText(cleanText);

    if (!("speechSynthesis" in window)) {
      showToast("المتصفح مش بيدعم النطق الصوتي، بس الكلام ظاهر بخط كبير على الشاشة");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "ar-EG";
    utterance.rate = 0.95;
    utterance.pitch = 1;

    if (!preferredArabicVoice) {
      loadArabicVoice();
    }
    if (preferredArabicVoice) {
      utterance.voice = preferredArabicVoice;
    }

    utterance.onstart = function () {
      speakDisplay.classList.add("is-speaking");
      btnSpeakStop.disabled = false;
    };

    utterance.onend = function () {
      speakDisplay.classList.remove("is-speaking");
      btnSpeakStop.disabled = true;
    };

    utterance.onerror = function () {
      speakDisplay.classList.remove("is-speaking");
      btnSpeakStop.disabled = true;
    };

    window.speechSynthesis.speak(utterance);
  }

  btnSpeak.addEventListener("click", function () {
    speakText(speakInput.value);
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

  speakInput.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      speakText(speakInput.value);
    }
  });

  /* ================= 13. شاشة العرض الكاملة للي قدامك ================= */
  function openFullscreenDisplay() {
    const text = getActiveSpeakText();
    if (!text) {
      showToast("اكتب جملة أو اختار جملة جاهزة الأول عشان نعرضها بملء الشاشة");
      speakInput.focus();
      return;
    }
    showLargeSpeakText(text);
    fullscreenText.textContent = text;
    fullscreenOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    btnFsClose.focus();
  }

  function closeFullscreenDisplay() {
    if (fullscreenOverlay.hidden) {
      return;
    }
    fullscreenOverlay.hidden = true;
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
      const currentIdx = focusables.indexOf(document.activeElement);
      event.preventDefault();
      if (event.shiftKey) {
        const prevIdx = currentIdx <= 0 ? focusables.length - 1 : currentIdx - 1;
        focusables[prevIdx].focus();
      } else {
        const nextIdx = currentIdx === -1 || currentIdx >= focusables.length - 1 ? 0 : currentIdx + 1;
        focusables[nextIdx].focus();
      }
    }
  });

  /* ================= 14. حفظ وعرض «جُملي الخاصة» في ذاكرة الجهاز (localStorage) ================= */
  function loadCustomPhrases() {
    try {
      const saved = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed)
        ? parsed
            .filter(function (item) {
              return typeof item === "string" && item.trim();
            })
            .map(function (item) {
              return item.trim();
            })
        : [];
    } catch (_err) {
      return [];
    }
  }

  function saveCustomPhrases() {
    try {
      window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(customPhrases));
    } catch (_err) {
      showToast("تعذّر حفظ الجملة في ذاكرة المتصفح");
    }
  }

  function addCustomPhrase() {
    const text = customPhraseInput.value.trim();
    if (!text) {
      showToast("اكتب جملة الأول عشان نحفظها");
      customPhraseInput.focus();
      return;
    }
    if (customPhrases.indexOf(text) !== -1) {
      showToast("الجملة دي محفوظة بالفعل");
      return;
    }
    customPhrases.unshift(text);
    saveCustomPhrases();
    customPhraseInput.value = "";
    renderQuickPhrases("custom");
    showToast("تم حفظ الجملة على جهازك ✓");
  }

  btnAddCustom.addEventListener("click", addCustomPhrase);

  customPhraseInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      addCustomPhrase();
    }
  });

  /* ================= 15. عرض الجمل الجاهزة والشخصية حسب التصنيف ================= */
  function renderQuickPhrases(category) {
    activeCategory = category;
    const isCustom = category === "custom";
    customPhraseBox.hidden = !isCustom;
    phrasesGrid.innerHTML = "";

    const list = isCustom ? customPhrases : QUICK_PHRASES[category] || [];

    if (isCustom && list.length === 0) {
      const emptyEl = document.createElement("p");
      emptyEl.className = "phrases-empty";
      emptyEl.textContent =
        "لسه مفيش جمل محفوظة — اكتب جملة فوق (زي اسمك أو رقم للطوارئ) واضغط «حفظ الجملة» عشان تفضل معاك حتى من غير نت.";
      phrasesGrid.appendChild(emptyEl);
      return;
    }

    list.forEach(function (phrase, index) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phrase-btn";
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
        delBtn.setAttribute("aria-label", "حذف الجملة");
        delBtn.textContent = "×";
        delBtn.addEventListener("click", function () {
          customPhrases.splice(index, 1);
          saveCustomPhrases();
          renderQuickPhrases("custom");
          showToast("تم حذف الجملة");
        });

        row.appendChild(btn);
        row.appendChild(delBtn);
        phrasesGrid.appendChild(row);
      } else {
        phrasesGrid.appendChild(btn);
      }
    });
  }

  categoryButtons.forEach(function (catBtn) {
    catBtn.addEventListener("click", function () {
      const selectedCat = catBtn.getAttribute("data-category");
      categoryButtons.forEach(function (b) {
        const isCurrent = b === catBtn;
        b.classList.toggle("is-active", isCurrent);
        b.setAttribute("aria-selected", String(isCurrent));
      });
      renderQuickPhrases(selectedCat);
    });
  });

  /* ================= 16. دعم التثبيت على الموبايل والتشغيل أوفلاين (PWA) ================= */
  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredInstallPrompt = event;
    btnInstall.hidden = false;
  });

  btnInstall.addEventListener("click", async function () {
    if (!deferredInstallPrompt) {
      return;
    }
    deferredInstallPrompt.prompt();
    try {
      await deferredInstallPrompt.userChoice;
    } catch (_err) {
      // تجاهل
    }
    deferredInstallPrompt = null;
    btnInstall.hidden = true;
  });

  window.addEventListener("appinstalled", function () {
    btnInstall.hidden = true;
    showToast("تم تثبيت «صوتك واصل» على جهازك ✓");
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {
        // لو التسجيل مش متاح في بيئة معينة، التطبيق يكمل شغّال عادي
      });
    });
  }

  /* ================= 17. التشغيل المبدئي عند فتح الصفحة ================= */
  applyFontSize();
  if (!SpeechRecognitionAPI) {
    showSpeechAlert(
      "المتصفح ده مش بيدعم تحويل الصوت لنص. انسخ الرابط وافتحه في متصفح Google Chrome واسمح بالمايكروفون، أو جرّب المثال الجاهز."
    );
  }
  renderQuickPhrases(activeCategory);
})();
