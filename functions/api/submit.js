/**
 * Cloudflare Pages Function: POST /api/submit
 * Validates Contact and QA Community form submissions and forwards them
 * to a Google Apps Script Web App URL configured via GOOGLE_SCRIPT_URL.
 */

const MAX_BODY_BYTES = 16384;
const UPSTREAM_TIMEOUT_MS = 12000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = {
  name: 80,
  email: 120,
  company: 100,
  contactTopic: 60,
  message: 1000,
  title: 120,
  shareType: 40,
  readTime: 25,
  communityTopic: 50,
  lesson: 600,
};

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function readTextField(value, label, { required = false, maxLength = 200 } = {}) {
  if (value !== undefined && value !== null && typeof value !== "string") {
    return { error: `${label} must be text.` };
  }
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (required && !trimmed) {
    return { error: `${label} is required.` };
  }
  if (trimmed.length > maxLength) {
    return { error: `${label} must be ${maxLength} characters or fewer.` };
  }
  return { value: trimmed };
}

function validateContactPayload(payload) {
  const name = readTextField(payload.name, "Name", { required: true, maxLength: LIMITS.name });
  if (name.error) return { error: name.error };

  const email = readTextField(payload.email, "Email", { required: true, maxLength: LIMITS.email });
  if (email.error) return { error: email.error };
  if (!EMAIL_REGEX.test(email.value)) {
    return { error: "Please enter a valid email address." };
  }

  const company = readTextField(payload.company, "Company / Team", {
    required: false,
    maxLength: LIMITS.company,
  });
  if (company.error) return { error: company.error };

  const topic = readTextField(payload.topic, "Inquiry Topic", {
    required: true,
    maxLength: LIMITS.contactTopic,
  });
  if (topic.error) return { error: topic.error };

  const message = readTextField(payload.message, "Message", {
    required: true,
    maxLength: LIMITS.message,
  });
  if (message.error) return { error: message.error };

  return {
    data: {
      formType: "contact",
      name: name.value,
      email: email.value,
      company: company.value,
      topic: topic.value,
      message: message.value,
    },
  };
}

function validateCommunityPayload(payload) {
  const title = readTextField(payload.title, "Title / Headline", {
    required: true,
    maxLength: LIMITS.title,
  });
  if (title.error) return { error: title.error };

  const name = readTextField(payload.name, "Author Name", {
    required: true,
    maxLength: LIMITS.name,
  });
  if (name.error) return { error: name.error };

  const company = readTextField(payload.company, "Company Name", {
    required: false,
    maxLength: LIMITS.company,
  });
  if (company.error) return { error: company.error };

  const shareType = readTextField(payload.shareType, "Share As", {
    required: true,
    maxLength: LIMITS.shareType,
  });
  if (shareType.error) return { error: shareType.error };

  const readTime = readTextField(payload.readTime, "Read Time", {
    required: true,
    maxLength: LIMITS.readTime,
  });
  if (readTime.error) return { error: readTime.error };

  const topic = readTextField(payload.topic, "Topic Category", {
    required: true,
    maxLength: LIMITS.communityTopic,
  });
  if (topic.error) return { error: topic.error };

  const lesson = readTextField(payload.lesson, "Summary & Key Takeaway", {
    required: true,
    maxLength: LIMITS.lesson,
  });
  if (lesson.error) return { error: lesson.error };

  if (payload.agree !== true) {
    return { error: "Public sharing consent is required." };
  }

  return {
    data: {
      formType: "community",
      title: title.value,
      name: name.value,
      company: company.value,
      shareType: shareType.value,
      readTime: readTime.value,
      topic: topic.value,
      lesson: lesson.value,
      agree: true,
    },
  };
}

function validateSubmission(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { error: "Invalid submission payload." };
  }

  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return { honeypot: true };
  }

  if (payload.formType === "contact") {
    return validateContactPayload(payload);
  }
  if (payload.formType === "community") {
    return validateCommunityPayload(payload);
  }
  return { error: "Unsupported form type." };
}

async function postToGoogleAppsScript(scriptUrl, payload) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    let response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      redirect: "manual",
      signal: controller.signal,
    });

    // Google Apps Script executes doPost() and typically responds with 302 to
    // script.googleusercontent.com/macros/echo?... which must be fetched via GET.
    for (let hop = 0; hop < 3; hop++) {
      if (![301, 302, 303].includes(response.status)) break;

      const location = response.headers.get("location");
      if (!location) break;

      const nextUrl = new URL(location, scriptUrl);
      if (nextUrl.hostname === "accounts.google.com") {
        return {
          ok: false,
          error:
            "Google Apps Script redirected to Google Sign-In. Set Web App 'Who has access' to 'Anyone'.",
        };
      }

      if (nextUrl.protocol !== "https:") {
        return {
          ok: false,
          error: "Google Apps Script returned an insecure redirect target.",
        };
      }

      response = await fetch(nextUrl.toString(), {
        method: "GET",
        headers: { Accept: "application/json" },
        redirect: "manual",
        signal: controller.signal,
      });
    }

    const responseText = await response.text();
    let upstreamJson = null;
    try {
      upstreamJson = JSON.parse(responseText);
    } catch {
      console.error(
        "Unexpected non-JSON response from Google Apps Script:",
        response.status,
        responseText.slice(0, 300)
      );
      return {
        ok: false,
        error:
          "Google Sheets webhook returned an unexpected response. Verify Apps Script access is set to Anyone.",
      };
    }

    if (!response.ok || !upstreamJson?.ok) {
      console.error("Google Apps Script error:", response.status, upstreamJson);
      return {
        ok: false,
        error: upstreamJson?.error || "Failed to save entry to Google Sheets.",
      };
    }

    return {
      ok: true,
      sheet: upstreamJson.sheet || null,
    };
  } catch (err) {
    console.error("Error forwarding submission to Google Apps Script:", err?.message || err);
    const isTimeout = err?.name === "AbortError";
    return {
      ok: false,
      error: isTimeout
        ? "Saving timed out while reaching Google Sheets. Please try again."
        : "Could not reach Google Sheets right now. Please try again later.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function onRequest({ request, env }) {
  if (request.method !== "POST") {
    return jsonResponse(
      { ok: false, error: "Method not allowed. Use POST." },
      405,
      { Allow: "POST" }
    );
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "Request body is too large." }, 413);
  }

  let rawBody;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: "Could not read request body." }, 400);
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "Request body is too large." }, 413);
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON request body." }, 400);
  }

  const validation = validateSubmission(payload);
  if (validation.honeypot) {
    // Silently acknowledge spam trap hits without writing to Google Sheets.
    return jsonResponse({ ok: true, message: "Submission received." }, 200);
  }
  if (validation.error) {
    return jsonResponse({ ok: false, error: validation.error }, 400);
  }

  const scriptUrl = typeof env?.GOOGLE_SCRIPT_URL === "string" ? env.GOOGLE_SCRIPT_URL.trim() : "";
  if (!scriptUrl) {
    console.error("Missing GOOGLE_SCRIPT_URL environment variable.");
    return jsonResponse(
      { ok: false, error: "Google Sheets integration is not configured yet." },
      500
    );
  }

  let parsedScriptUrl;
  try {
    parsedScriptUrl = new URL(scriptUrl);
  } catch {
    console.error("Invalid GOOGLE_SCRIPT_URL environment variable format.");
    return jsonResponse(
      { ok: false, error: "Google Sheets integration is misconfigured." },
      500
    );
  }

  if (parsedScriptUrl.protocol !== "https:") {
    console.error("GOOGLE_SCRIPT_URL must use https://");
    return jsonResponse(
      { ok: false, error: "Google Sheets integration is misconfigured." },
      500
    );
  }

  const forwardPayload = {
    ...validation.data,
    submittedAt: new Date().toISOString(),
    source: request.headers.get("origin") || request.headers.get("referer") || "cloudflare-pages",
  };

  const scriptSecret =
    typeof env?.GOOGLE_SCRIPT_SECRET === "string" ? env.GOOGLE_SCRIPT_SECRET.trim() : "";
  if (scriptSecret) {
    forwardPayload.secret = scriptSecret;
  }

  const result = await postToGoogleAppsScript(scriptUrl, forwardPayload);
  if (!result.ok) {
    return jsonResponse({ ok: false, error: result.error }, 502);
  }

  return jsonResponse({
    ok: true,
    formType: validation.data.formType,
    sheet: result.sheet,
  });
}
