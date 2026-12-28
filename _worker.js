/* ================= Sawtak Wasel — Cloudflare Worker Gemini Proxy =================
 * Server-side proxy for Smart Quick Replies (/api/smart-replies).
 * - Reads API key ONLY from server secret env.GEMINI_API_KEY (never exposed to browser).
 * - Per-IP rate limiting, strict input/output validation, fast timeout, clean fallback.
 * - Privacy: forwards only the heard text and up to 6 recent turns; never logs user text.
 */

const PRIMARY_MODEL = "gemini-3.5-flash-lite";
const FALLBACK_MODEL = "gemini-3.1-flash-lite";
const MAX_BODY_BYTES = 4096;
const MAX_UPSTREAM_BYTES = 32768;
const MAX_TEXT_CHARS = 400;
const MAX_HISTORY_TURNS = 6;
const MAX_TURN_CHARS = 240;
const UPSTREAM_TIMEOUT_MS = 6500;

const RATE_WINDOW_MIN_MS = 60 * 1000;
const RATE_LIMIT_PER_MIN = 15;
const RATE_WINDOW_HOUR_MS = 60 * 60 * 1000;
const RATE_LIMIT_PER_HOUR = 120;
const MAX_RATE_ENTRIES = 500;

const ipBuckets = new Map();

const ALLOWED_ORIGIN = "https://sawtak-wasel.pages.dev";

function getAllowedOrigin(request) {
  const origin = request.headers.get("Origin") || "";
  if (!origin) {
    return "";
  }
  try {
    const u = new URL(origin);
    if (u.protocol === "https:" && u.hostname === "sawtak-wasel.pages.dev" && !u.port) {
      return ALLOWED_ORIGIN;
    }
  } catch (_err) {
    return "";
  }
  return "";
}

function buildHeaders(request, extra) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
    "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "microphone=(self), camera=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
    "Vary": "Origin"
  };
  const allowedOrigin = getAllowedOrigin(request);
  if (allowedOrigin) {
    headers["Access-Control-Allow-Origin"] = allowedOrigin;
  }
  if (extra) {
    for (const key of Object.keys(extra)) {
      headers[key] = extra[key];
    }
  }
  return headers;
}

function jsonResponse(request, payload, status, extraHeaders) {
  return new Response(JSON.stringify(payload), {
    status: status || 200,
    headers: buildHeaders(request, extraHeaders)
  });
}

async function hashClientIp(ip) {
  const data = new TextEncoder().encode(ip || "unknown");
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .slice(0, 8)
    .map(function (b) {
      return b.toString(16).padStart(2, "0");
    })
    .join("");
}

function checkRateLimit(ipHash, now) {
  if (ipBuckets.size > MAX_RATE_ENTRIES) {
    for (const [k, entry] of ipBuckets.entries()) {
      if (now >= entry.hourReset) {
        ipBuckets.delete(k);
      }
    }
    if (ipBuckets.size > MAX_RATE_ENTRIES) {
      ipBuckets.clear();
    }
  }

  let bucket = ipBuckets.get(ipHash);
  if (!bucket) {
    bucket = {
      minCount: 0,
      minReset: now + RATE_WINDOW_MIN_MS,
      hourCount: 0,
      hourReset: now + RATE_WINDOW_HOUR_MS
    };
    ipBuckets.set(ipHash, bucket);
  }

  if (now >= bucket.minReset) {
    bucket.minCount = 0;
    bucket.minReset = now + RATE_WINDOW_MIN_MS;
  }
  if (now >= bucket.hourReset) {
    bucket.hourCount = 0;
    bucket.hourReset = now + RATE_WINDOW_HOUR_MS;
  }

  if (bucket.minCount >= RATE_LIMIT_PER_MIN) {
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((bucket.minReset - now) / 1000)) };
  }
  if (bucket.hourCount >= RATE_LIMIT_PER_HOUR) {
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((bucket.hourReset - now) / 1000)) };
  }

  bucket.minCount += 1;
  bucket.hourCount += 1;
  return { allowed: true, retryAfter: 0 };
}

async function readBoundedText(request, maxBytes) {
  const declared = parseInt(request.headers.get("Content-Length") || "0", 10);
  if (declared > maxBytes) {
    return { ok: false, reason: "payload_too_large" };
  }
  if (!request.body) {
    return { ok: false, reason: "empty_body" };
  }
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      total += value.byteLength;
      if (total > maxBytes) {
        try {
          await reader.cancel();
        } catch (_err) {
          // ignore
        }
        return { ok: false, reason: "payload_too_large" };
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { ok: true, text: new TextDecoder().decode(merged) };
}

function sanitizePayload(rawObj) {
  if (!rawObj || typeof rawObj !== "object") {
    return { ok: false, reason: "invalid_json" };
  }
  const text = typeof rawObj.text === "string" ? rawObj.text.trim() : "";
  if (!text || text.length > MAX_TEXT_CHARS) {
    return { ok: false, reason: "invalid_text" };
  }
  const lang = rawObj.lang === "ar" ? "ar" : "en";
  const gender = rawObj.gender === "f" ? "f" : "m";
  const history = [];
  if (Array.isArray(rawObj.history)) {
    const sliced = rawObj.history.slice(-MAX_HISTORY_TURNS);
    for (const item of sliced) {
      if (!item || typeof item !== "object" || typeof item.text !== "string") {
        continue;
      }
      const turnText = item.text.trim().slice(0, MAX_TURN_CHARS);
      if (!turnText) {
        continue;
      }
      history.push({
        role: item.role === "user" ? "user" : "other",
        text: turnText
      });
    }
  }
  return { ok: true, text, lang, gender, history };
}

function buildGeminiPrompt(input) {
  const isAr = input.lang === "ar";
  const genderRule = isAr
    ? input.gender === "f"
      ? "Use natural Egyptian Arabic (العامية المصرية) with feminine speaker phrasing (مؤنث)."
      : "Use natural Egyptian Arabic (العامية المصرية) with masculine speaker phrasing (مذكر)."
    : "Write all 4 replies in clear, natural, everyday English.";

  const turnsText =
    input.history.length > 0
      ? input.history
          .map(function (turn, idx) {
            const label = turn.role === "user" ? "User replied" : "Other person said";
            return String(idx + 1) + ". " + label + ": " + turn.text;
          })
          .join("\n")
      : "(No prior turns)";

  const systemInstruction = [
    "You assist a deaf, hard-of-hearing, or non-speaking person communicating live with someone nearby (hospital, shop, transit, workplace, street, or emergency).",
    "Return STRICT JSON matching the schema with an intent label (one of: emergency, pain, price, yesno, name, address, phone, time, quantity, greeting, thanks, unclear, general) and an array of EXACTLY 4 short, ready-to-speak reply strings in this exact order:",
    "1) One very short direct reply (2-5 words).",
    "2) One helpful detailed reply (4-10 words, reusing any exact price/number/time heard when relevant).",
    "3) One brief clarifying question.",
    "4) One natural alternative reply.",
    genderRule,
    "Rules:",
    "- Write replies spoken BY the user BACK TO the person who spoke — never echo or repeat their question verbatim.",
    "- NEVER invent fake personal details (never guess fake names like Alex or Ahmed, fake street names like Main Street, or fake phone numbers). When asked for name, address, or phone, suggest writing it down, showing My Card / ID, or texting.",
    "- Keep every reply under 65 characters, practical, polite, and easy to tap and speak aloud.",
    "- If the heard text mentions an emergency or danger, reply #1 MUST be an urgent request for help (e.g. call an ambulance / urgent help).",
    "- If medical/health, NEVER diagnose, guess diseases, or recommend treatments/medications; only help the user describe their own feeling, duration, or ask the doctor.",
    "- Base suggestions strictly on what was actually said and the recent conversation turns."
  ].join("\n");

  const userPrompt = [
    "Recent conversation turns:",
    turnsText,
    "",
    "Latest heard sentence:",
    input.text
  ].join("\n");

  return { systemInstruction, userPrompt };
}

function validateGeminiOutput(rawText, lang) {
  if (typeof rawText !== "string" || !rawText.trim()) {
    return null;
  }
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (_err) {
    return null;
  }

  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.replies)) {
    return null;
  }
  if (parsed.replies.length !== 4) {
    return null;
  }

  const seen = new Set();
  const replies = [];
  let expectedScriptCount = 0;

  for (const item of parsed.replies) {
    if (typeof item !== "string") {
      return null;
    }
    const r = item.replace(/\s+/g, " ").trim();
    if (!r || r.length > 80 || /[{}`]/.test(r)) {
      return null;
    }
    const dedupKey = r.toLowerCase();
    if (seen.has(dedupKey)) {
      return null;
    }
    seen.add(dedupKey);
    if (lang === "ar" && /[\u0600-\u06FF]/.test(r)) {
      expectedScriptCount += 1;
    } else if (lang === "en" && /[A-Za-z]/.test(r)) {
      expectedScriptCount += 1;
    }
    replies.push(r);
  }

  if (expectedScriptCount < 3) {
    return null;
  }

  const allowedIntents = new Set([
    "emergency",
    "pain",
    "price",
    "yesno",
    "name",
    "address",
    "phone",
    "time",
    "quantity",
    "greeting",
    "thanks",
    "unclear",
    "general"
  ]);
  const rawIntent = typeof parsed.intent === "string" ? parsed.intent.toLowerCase().trim() : "general";
  const intent = allowedIntents.has(rawIntent) ? rawIntent : "general";

  return { intent, replies };
}

async function callGeminiModel(apiKey, model, promptParts, fetchImpl) {
  const endpoint =
    "https://generativelanguage.googleapis.com/v1beta/models/" +
    encodeURIComponent(model) +
    ":generateContent";

  const controller = new AbortController();
  const timer = setTimeout(function () {
    controller.abort();
  }, UPSTREAM_TIMEOUT_MS);

  const body = {
    system_instruction: {
      parts: [{ text: promptParts.systemInstruction }]
    },
    contents: [
      {
        role: "user",
        parts: [{ text: promptParts.userPrompt }]
      }
    ],
    generationConfig: {
      maxOutputTokens: 512,
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          intent: { type: "STRING" },
          replies: {
            type: "ARRAY",
            items: { type: "STRING" }
          }
        },
        required: ["intent", "replies"]
      }
    }
  };

  try {
    const res = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify(body),
      signal: controller.signal
    });
    clearTimeout(timer);

    if (!res.ok) {
      let upstreamError = "";
      let upstreamCode = "";
      try {
        const errBody = await readBoundedText(res, MAX_UPSTREAM_BYTES);
        const errData = errBody.ok ? JSON.parse(errBody.text) : null;
        const rawStatus =
          errData && errData.error && typeof errData.error.status === "string"
            ? errData.error.status.trim()
            : "";
        if (/^[A-Z0-9_]{1,64}$/.test(rawStatus)) {
          upstreamError = rawStatus;
        }
        if (errData && errData.error && Array.isArray(errData.error.details)) {
          for (const detail of errData.error.details) {
            const rawReason =
              detail && typeof detail.reason === "string" ? detail.reason.trim() : "";
            if (/^[A-Z0-9_]{1,64}$/.test(rawReason)) {
              upstreamCode = rawReason;
              break;
            }
          }
        }
      } catch (_parseErr) {
        // Ignore non-JSON error bodies; never log or return raw upstream text
      }
      return {
        ok: false,
        status: res.status,
        reason: res.status === 429 ? "quota_exceeded" : "upstream_error",
        upstreamError,
        upstreamCode,
        model
      };
    }

    const okBody = await readBoundedText(res, MAX_UPSTREAM_BYTES);
    if (!okBody.ok) {
      return { ok: false, status: 502, reason: "upstream_payload_too_large", model };
    }
    let data;
    try {
      data = JSON.parse(okBody.text);
    } catch (_jsonErr) {
      return { ok: false, status: 502, reason: "invalid_model_output", model };
    }
    const candidateText =
      data &&
      Array.isArray(data.candidates) &&
      data.candidates[0] &&
      data.candidates[0].content &&
      Array.isArray(data.candidates[0].content.parts) &&
      data.candidates[0].content.parts[0]
        ? data.candidates[0].content.parts[0].text
        : "";

    return { ok: true, text: candidateText };
  } catch (err) {
    clearTimeout(timer);
    const isAbort = err && err.name === "AbortError";
    return { ok: false, status: 504, reason: isAbort ? "timeout" : "network_error" };
  }
}

export async function handleSmartRepliesRequest(request, env, fetchImpl) {
  const startedAt = Date.now();
  const activeFetch = fetchImpl || fetch;

  if (request.method === "OPTIONS") {
    const preflightOrigin = request.headers.get("Origin") || "";
    if (preflightOrigin && !getAllowedOrigin(request)) {
      return jsonResponse(request, { ok: false, fallback: true, reason: "forbidden_origin" }, 403);
    }
    return new Response(null, {
      status: 204,
      headers: buildHeaders(request, {
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400"
      })
    });
  }

  if (request.method !== "POST") {
    return jsonResponse(request, { ok: false, fallback: true, reason: "method_not_allowed" }, 405);
  }

  // Reject cross-site requests from untrusted browser origins before spending API quota
  const rawOrigin = request.headers.get("Origin") || "";
  if (rawOrigin && !getAllowedOrigin(request)) {
    return jsonResponse(request, { ok: false, fallback: true, reason: "forbidden_origin" }, 403);
  }

  // Enforce JSON Content-Type to prevent simple-CORS text/plain CSRF POSTs
  const contentType = (request.headers.get("Content-Type") || "").toLowerCase();
  if (!contentType.includes("application/json")) {
    return jsonResponse(request, { ok: false, fallback: true, reason: "unsupported_media_type" }, 415);
  }

  // Secret check first — clean "not configured" response without exposing anything
  const apiKey = env && typeof env.GEMINI_API_KEY === "string" ? env.GEMINI_API_KEY.trim() : "";
  if (!apiKey) {
    console.log(JSON.stringify({ event: "smart_replies", status: "not_configured", ms: Date.now() - startedAt }));
    return jsonResponse(request, { ok: false, configured: false, fallback: true, reason: "not_configured" }, 200);
  }

  // Per-IP rate limiting (hashed IP, no raw PII stored)
  const clientIp =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For") ||
    "unknown";
  const ipHash = await hashClientIp(clientIp);
  const limit = checkRateLimit(ipHash, Date.now());
  if (!limit.allowed) {
    console.log(JSON.stringify({ event: "smart_replies", status: "rate_limited", retryAfter: limit.retryAfter }));
    return jsonResponse(
      request,
      { ok: false, fallback: true, reason: "rate_limited" },
      429,
      { "Retry-After": String(limit.retryAfter) }
    );
  }

  // Bounded body read + strict validation
  const bodyResult = await readBoundedText(request, MAX_BODY_BYTES);
  if (!bodyResult.ok) {
    const code = bodyResult.reason === "payload_too_large" ? 413 : 400;
    return jsonResponse(request, { ok: false, fallback: true, reason: bodyResult.reason }, code);
  }

  let parsedBody;
  try {
    parsedBody = JSON.parse(bodyResult.text);
  } catch (_err) {
    return jsonResponse(request, { ok: false, fallback: true, reason: "invalid_json" }, 400);
  }

  const clean = sanitizePayload(parsedBody);
  if (!clean.ok) {
    return jsonResponse(request, { ok: false, fallback: true, reason: clean.reason }, 400);
  }

  const promptParts = buildGeminiPrompt(clean);
  const modelsToTry = [];
  if (env && typeof env.GEMINI_MODEL === "string" && env.GEMINI_MODEL.trim()) {
    modelsToTry.push(env.GEMINI_MODEL.trim());
  }
  if (modelsToTry.indexOf(PRIMARY_MODEL) === -1) {
    modelsToTry.push(PRIMARY_MODEL);
  }
  if (modelsToTry.indexOf(FALLBACK_MODEL) === -1) {
    modelsToTry.push(FALLBACK_MODEL);
  }

  let lastReason = "upstream_error";
  let lastUpstream = null;
  for (const model of modelsToTry) {
    const result = await callGeminiModel(apiKey, model, promptParts, activeFetch);
    if (!result.ok) {
      lastReason = result.reason;
      lastUpstream = {
        status: typeof result.status === "number" ? result.status : null,
        error: result.upstreamError || null,
        code: result.upstreamCode || null,
        model
      };
      // Retry fallback model on unavailable/transient server errors (404/400/500/502/503), never waste quota on 429/timeout
      if (
        result.status === 404 ||
        result.status === 400 ||
        result.status === 500 ||
        result.status === 502 ||
        result.status === 503
      ) {
        continue;
      }
      break;
    }

    const validated = validateGeminiOutput(result.text, clean.lang);
    if (validated) {
      console.log(
        JSON.stringify({
          event: "smart_replies",
          status: "ok",
          model,
          lang: clean.lang,
          intent: validated.intent,
          ms: Date.now() - startedAt
        })
      );
      return jsonResponse(
        request,
        {
          ok: true,
          configured: true,
          source: "gemini",
          intent: validated.intent,
          replies: validated.replies
        },
        200
      );
    }

    lastReason = "invalid_model_output";
    break;
  }

  const fallbackPayload = {
    ok: false,
    configured: true,
    fallback: true,
    reason: lastReason
  };
  console.error(
    JSON.stringify({
      event: "smart_replies",
      status: "fallback",
      reason: lastReason,
      upstreamStatus: lastUpstream && lastUpstream.status ? lastUpstream.status : null,
      upstreamError: lastUpstream && lastUpstream.error ? lastUpstream.error : null,
      upstreamCode: lastUpstream && lastUpstream.code ? lastUpstream.code : null,
      upstreamModel: lastUpstream && lastUpstream.model ? lastUpstream.model : null,
      lang: clean.lang,
      ms: Date.now() - startedAt
    })
  );
  return jsonResponse(request, fallbackPayload, 200);
}

export default {
  async fetch(request, env, _ctx) {
    try {
      const url = new URL(request.url);
      if (url.pathname === "/api/smart-replies") {
        return await handleSmartRepliesRequest(request, env);
      }
      if (url.pathname === "/api/health") {
        if (request.method !== "GET" && request.method !== "HEAD") {
          return jsonResponse(request, { ok: false, reason: "method_not_allowed" }, 405);
        }
        const rawOrigin = request.headers.get("Origin") || "";
        if (rawOrigin && !getAllowedOrigin(request)) {
          return jsonResponse(request, { ok: false, reason: "forbidden_origin" }, 403);
        }
        const configured = Boolean(env && typeof env.GEMINI_API_KEY === "string" && env.GEMINI_API_KEY.trim());
        return jsonResponse(
          request,
          {
            ok: true,
            configured
          },
          200
        );
      }
      if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
        return await env.ASSETS.fetch(request);
      }
      return jsonResponse(request, { ok: false, reason: "not_found" }, 404);
    } catch (err) {
      console.error(
        JSON.stringify({
          event: "worker_error",
          error: err instanceof Error ? err.message : "unknown"
        })
      );
      return jsonResponse(request, { ok: false, fallback: true, reason: "internal_error" }, 500);
    }
  }
};
