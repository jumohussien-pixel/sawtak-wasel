/* ================= نصوص الخصوصية المحدّثة للمايك وبطاقة الطوارئ (EN / AR) ================= */
(function () {
  "use strict";

  const PRIVACY_COPY = {
    en: {
      mic: "Mic audio isn't saved by us, though browser speech recognition may process audio on your browser's servers. Smart replies may send heard text to Google Gemini — never saved phrases or personal data.",
      card: "Saved on this device only (plain text in browser storage) — never sent to Google Gemini or any server. Do not save sensitive details on a shared or public device."
    },
    ar: {
      mic: "لا نحفظ صوت المايك، لكن التعرف على الكلام في المتصفح قد يعالج الصوت على سيرفرات المتصفح نفسه. الردود الذكية قد ترسل الكلام المسموع لـ Google Gemini — بدون جملك المحفوظة أو بياناتك.",
      card: "محفوظة على جهازك فقط (كنص عادي في ذاكرة المتصفح) — لا تُرسل إلى Google Gemini أو أي خادم. لا تحفظ بيانات حساسة على جهاز مشترك أو عام."
    }
  };

  function syncPrivacyNotes() {
    const langAttr = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    const copy = langAttr.startsWith("ar") ? PRIVACY_COPY.ar : PRIVACY_COPY.en;
    const micEl = document.getElementById("mic-privacy-note");
    const cardEl = document.getElementById("card-editor-privacy");
    if (micEl && micEl.textContent !== copy.mic) {
      micEl.textContent = copy.mic;
    }
    if (cardEl && cardEl.textContent !== copy.card) {
      cardEl.textContent = copy.card;
    }
  }

  syncPrivacyNotes();

  if (typeof MutationObserver === "function") {
    const observer = new MutationObserver(function () {
      syncPrivacyNotes();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"]
    });
  }
})();
