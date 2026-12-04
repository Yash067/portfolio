import {
  callAppsScript,
  getAppsScriptConfig,
  jsonResponse,
} from "../_shared/apps-script.js";

/**
 * Cloudflare Pages Function: POST /api/submit
 * Validates Contact and QA Community form submissions and forwards them
 * to a Google Apps Script Web App URL configured via GOOGLE_SCRIPT_URL.
 */

const MAX_BODY_BYTES = 16384;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_SHARE_TYPES = new Set(["QA Experience", "Community Blog"]);
const COMMUNITY_LESSON_LIMITS = {
  "QA Experience": 600,
  "Community Blog": 2000,
};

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
};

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
    required: false,
    maxLength: LIMITS.title,
  });
  if (title.error) return { error: title.error };

  const name = readTextField(payload.name, "Author Name", {
    required: false,
    maxLength: LIMITS.name,
  });
  if (name.error) return { error: name.error };

  const company = readTextField(payload.company, "Company Name", {
    required: false,
    maxLength: LIMITS.company,
  });
  if (company.error) return { error: company.error };

  const email = readTextField(payload.email, "Email Address", {
    required: false,
    maxLength: LIMITS.email,
  });
  if (email.error) return { error: email.error };
  if (email.value && !EMAIL_REGEX.test(email.value)) {
    return { error: "Please enter a valid email address." };
  }

  const shareType = readTextField(payload.shareType, "Share As", {
    required: false,
    maxLength: LIMITS.shareType,
  });
  if (shareType.error) return { error: shareType.error };

  const normalizedShareType = shareType.value || "QA Experience";
  if (!ALLOWED_SHARE_TYPES.has(normalizedShareType)) {
    return { error: "Share As must be either QA Experience or Community Blog." };
  }

  const readTime = readTextField(payload.readTime, "Read Time", {
    required: false,
    maxLength: LIMITS.readTime,
  });
  if (readTime.error) return { error: readTime.error };

  const topic = readTextField(payload.topic, "Topic Category", {
    required: false,
    maxLength: LIMITS.communityTopic,
  });
  if (topic.error) return { error: topic.error };

  const lessonMax = COMMUNITY_LESSON_LIMITS[normalizedShareType] || 600;
  const lesson = readTextField(payload.lesson, "Summary & Key Takeaway", {
    required: false,
    maxLength: lessonMax,
  });
  if (lesson.error) return { error: lesson.error };

  if (!title.value && !name.value && !company.value && !lesson.value) {
    return { error: "Please enter at least a title, name, or summary before submitting." };
  }

  if (payload.agree !== undefined && typeof payload.agree !== "boolean") {
    return { error: "Consent flag must be true or false." };
  }

  return {
    data: {
      formType: "community",
      title: title.value,
      name: name.value,
      company: company.value,
      email: email.value,
      shareType: normalizedShareType,
      readTime: readTime.value,
      topic: topic.value,
      lesson: lesson.value,
      agree: payload.agree === true,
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

  const config = getAppsScriptConfig(env);
  if (!config.ok) {
    return jsonResponse({ ok: false, error: config.error }, config.status);
  }

  const forwardPayload = {
    ...validation.data,
    submittedAt: new Date().toISOString(),
    source: request.headers.get("origin") || request.headers.get("referer") || "cloudflare-pages",
  };
  if (config.secret) {
    forwardPayload.secret = config.secret;
  }

  const result = await callAppsScript(config.scriptUrl, {
    method: "POST",
    body: forwardPayload,
  });
  if (!result.ok) {
    return jsonResponse({ ok: false, error: result.error }, 502);
  }

  return jsonResponse({
    ok: true,
    formType: validation.data.formType,
    sheet: result.data?.sheet || null,
  });
}
