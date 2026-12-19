/* ================= ملف المنطق الرئيسي لتطبيق «صوتك واصل» ================= */
(function () {
  "use strict";

  /* ================= 1. الثوابت والبيانات الجاهزة ================= */
  const FONT_MIN = 24;
  const FONT_MAX = 72;
  const FONT_STEP = 4;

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

  // عناصر شاشة «اكتب وانطق»
  const speakDisplay = document.getElementById("speak-display");
  const speakDisplayText = document.getElementById("speak-display-text");
  const speakInput = document.getElementById("speak-input");
  const btnSpeak = document.getElementById("btn-speak");
  const btnSpeakStop = document.getElementById("btn-speak-stop");
  const btnSpeakClear = document.getElementById("btn-speak-clear");
  const categoryButtons = document.querySelectorAll(".cat-btn");
  const phrasesGrid = document.getElementById("phrases-grid");

  /* ================= 3. حالة التطبيق الحالية ================= */
  let fontSize = 40;
  let finalLines = [];
  let recognition = null;
  let shouldListen = false;
  let isListening = false;
  let restartTimer = null;
  let isDemoRunning = false;
  let demoTimer = null;
  let wakeLockSentinel = null;
  let toastTimer = null;
  let activeCategory = "hospital";
  let preferredArabicVoice = null;

  /* ================= 4. أدوات مساعدة (رسالة سريعة وحالة الشريط العلوي) ================= */
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2400);
  }

  function setStatus(text, isLive) {
    statusPill.textContent = text;
    statusPill.classList.toggle("is-live", Boolean(isLive));
  }

  function scrollCaptionsToBottom() {
    captionsPanel.scrollTop = captionsPanel.scrollHeight;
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
      // لو المتصفح منع القفل أو الصفحة على HTTP عادي، نكمل عادي من غير ما نوقف التطبيق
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
      // نوقف الاستماع أو المثال الجاهز لما نروح لشاشة النطق عشان الصوتين مايتدخلوش
      stopAllListening("جاهز");
    } else {
      // نوقف النطق الصوتي لما نرجع لشاشة الاستماع
      stopSpeakingVoice();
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

  /* ================= 9. تشغيل تحويل الصوت لنص (Web Speech API) ================= */
  const SpeechRecognitionAPI =
    window.SpeechRecognition || window.webkitSpeechRecognition || null;

  function initRecognition() {
    if (!SpeechRecognitionAPI) {
      showSpeechAlert(
        "المتصفح ده مش بيدعم تحويل الصوت لنص. افتح التطبيق على متصفح Google Chrome واسمح باستخدام المايكروفون، أو جرّب المثال الجاهز."
      );
      return;
    }

    recognition = new SpeechRecognitionAPI();
    recognition.lang = "ar-EG";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = function () {
      clearTimeout(restartTimer);
      isListening = true;
      hideSpeechAlert();
      updateListeningUI(true, "اضغط تاني عشان توقف", "بيسمع دلوقتي...");
      requestWakeLock();
    };

    recognition.onresult = function (event) {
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

    recognition.onerror = function (event) {
      const err = event.error;

      // السكوت المؤقت مش خطأ حقيقي؛ نسيب المايك يكمل أو يعيد التشغيل تلقائياً
      if (err === "no-speech") {
        return;
      }

      if (err === "aborted" && !shouldListen) {
        return;
      }

      // في حالة رفض الإذن أو عدم وجود مايك أو انقطاع النت نوقف ونعرض رسالة واضحة
      shouldListen = false;
      isListening = false;
      clearTimeout(restartTimer);
      updateListeningUI(false, "اضغط عشان يبدأ يسمع", "متوقف");
      releaseWakeLock();

      if (err === "not-allowed" || err === "service-not-allowed") {
        showSpeechAlert(
          "تم رفض إذن المايكروفون. افتح التطبيق على Google Chrome واسمح للمايكروفون من إعدادات المتصفح، أو جرّب المثال الجاهز تحت."
        );
      } else if (err === "audio-capture") {
        showSpeechAlert(
          "مفيش مايكروفون متوصل أو شغّال حالياً. تأكد من المايك على متصفح Google Chrome، أو جرّب المثال الجاهز تحت."
        );
      } else if (err === "network") {
        showSpeechAlert(
          "تحويل الصوت لنص محتاج اتصال بالإنترنت. تأكد من النت وجرّب تاني، أو جرّب المثال الجاهز تحت."
        );
      } else {
        showSpeechAlert(
          "حصلت مشكلة بسيطة في تشغيل المايك. جرّب تفتحه على Google Chrome وتسمح بالمايكروفون، أو جرّب المثال الجاهز."
        );
      }
    };

    recognition.onend = function () {
      isListening = false;

      // إعادة تشغيل تلقائي لو المستخدم ما داسش إيقاف (مهم جداً على موبايل Chrome)
      if (shouldListen) {
        clearTimeout(restartTimer);
        restartTimer = setTimeout(function () {
          if (!shouldListen || !recognition) {
            return;
          }
          try {
            recognition.start();
          } catch (_err) {
            shouldListen = false;
            updateListeningUI(false, "اضغط عشان يبدأ يسمع", "متوقف");
            releaseWakeLock();
          }
        }, 250);
        return;
      }

      if (!isDemoRunning) {
        updateListeningUI(false, "اضغط عشان يبدأ يسمع", "جاهز");
        releaseWakeLock();
      }
    };
  }

  function startListening() {
    if (!SpeechRecognitionAPI || !recognition) {
      showSpeechAlert(
        "المتصفح ده مش بيدعم تحويل الصوت لنص. افتح التطبيق على متصفح Google Chrome واسمح باستخدام المايكروفون، أو جرّب المثال الجاهز."
      );
      speechAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    stopDemo(false);
    shouldListen = true;

    try {
      recognition.start();
    } catch (_err) {
      // لو المايك كان بالفعل في لحظة تشغيل، نحدّث الواجهة بس
    }
  }

  function stopAllListening(nextStatus) {
    shouldListen = false;
    clearTimeout(restartTimer);
    stopDemo(false);

    if (recognition && isListening) {
      try {
        recognition.stop();
      } catch (_err) {
        // تجاهل لو كان متوقف بالفعل
      }
    }

    isListening = false;
    setInterimText("");
    updateListeningUI(false, "اضغط عشان يبدأ يسمع", nextStatus || "متوقف");
    releaseWakeLock();
  }

  btnMic.addEventListener("click", function () {
    if (shouldListen || isListening) {
      stopAllListening("متوقف");
    } else {
      startListening();
    }
  });

  btnStop.addEventListener("click", function () {
    stopAllListening("متوقف");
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
    // نوقف المايك الحقيقي لو كان شغال عشان مايتداخلش مع المثال
    shouldListen = false;
    clearTimeout(restartTimer);
    if (recognition && isListening) {
      try {
        recognition.stop();
      } catch (_err) {
        // تجاهل
      }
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
        // عرض الكلمات المؤقتة بلون أفتح وهي بتتكتب كلمة بكلمة
        setInterimText(words.slice(0, wordIdx).join(" "));
        demoTimer = setTimeout(nextTick, 240);
      } else {
        // تثبيت الجملة الكاملة كسطر نهائي بخط عريض أبيض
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

  btnCopy.addEventListener("click", async function () {
    if (finalLines.length === 0) {
      showToast("مفيش كلام لسه عشان يتنسخ");
      return;
    }

    const fullConversation = finalLines.join("\n");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(fullConversation);
        showToast("تم نسخ المحادثة ✓");
        return;
      } catch (_err) {
        // نجرّب الطريقة البديلة لو المتصفح منع الحافظة الحديثة
      }
    }

    if (copyTextFallback(fullConversation)) {
      showToast("تم نسخ المحادثة ✓");
    } else {
      showToast("مقدرش ينسخ تلقائي، جرّب تحدد الكلام بنفسك");
    }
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

  function speakText(rawText) {
    const cleanText = rawText.trim();
    if (!cleanText) {
      showToast("اكتب جملة الأول عشان ينطقها");
      speakInput.focus();
      return;
    }

    // نعرض الجملة فوراً بخط كبير على الشاشة حتى لو الصوت مكتوم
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

  // اختصار سريع: Ctrl + Enter ينطق الجملة المكتوبة فوراً
  speakInput.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      speakText(speakInput.value);
    }
  });

  /* ================= 13. عرض الجمل الجاهزة حسب المكان المختار ================= */
  function renderQuickPhrases(category) {
    activeCategory = category;
    const list = QUICK_PHRASES[category] || [];
    phrasesGrid.innerHTML = "";

    list.forEach(function (phrase) {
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

      phrasesGrid.appendChild(btn);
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

  /* ================= 14. التشغيل المبدئي عند فتح الصفحة ================= */
  applyFontSize();
  initRecognition();
  renderQuickPhrases(activeCategory);
})();
