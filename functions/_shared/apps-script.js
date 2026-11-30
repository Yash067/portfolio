/**
 * Shared utilities for Cloudflare Pages Functions communicating with
 * a Google Apps Script Web App webhook.
 */

const DEFAULT_TIMEOUT_MS = 12000;

export function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export function getAppsScriptConfig(env) {
  const scriptUrl =
    typeof env?.GOOGLE_SCRIPT_URL === "string" ? env.GOOGLE_SCRIPT_URL.trim() : "";
  if (!scriptUrl) {
    console.error("Missing GOOGLE_SCRIPT_URL environment variable.");
    return {
      ok: false,
      status: 500,
      error: "Google Sheets integration is not configured yet.",
    };
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(scriptUrl);
  } catch {
    console.error("Invalid GOOGLE_SCRIPT_URL environment variable format.");
    return {
      ok: false,
      status: 500,
      error: "Google Sheets integration is misconfigured.",
    };
  }

  if (parsedUrl.protocol !== "https:") {
    console.error("GOOGLE_SCRIPT_URL must use https://");
    return {
      ok: false,
      status: 500,
      error: "Google Sheets integration is misconfigured.",
    };
  }

  const secret =
    typeof env?.GOOGLE_SCRIPT_SECRET === "string" ? env.GOOGLE_SCRIPT_SECRET.trim() : "";

  return {
    ok: true,
    scriptUrl,
    secret,
  };
}

export async function callAppsScript(
  targetUrl,
  { method = "GET", body = undefined, timeoutMs = DEFAULT_TIMEOUT_MS } = {}
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const requestInit = {
      method,
      headers: { Accept: "application/json" },
      redirect: "manual",
      signal: controller.signal,
    };

    if (method === "POST" && body !== undefined) {
      requestInit.headers["Content-Type"] = "application/json";
      requestInit.body = JSON.stringify(body);
    }

    let response = await fetch(targetUrl, requestInit);

    // Google Apps Script responds with 302 redirecting to script.googleusercontent.com/macros/echo?...
    // which must be fetched via GET.
    for (let hop = 0; hop < 3; hop++) {
      if (![301, 302, 303, 307, 308].includes(response.status)) break;

      const location = response.headers.get("location");
      if (!location) break;

      const nextUrl = new URL(location, targetUrl);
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
        error: upstreamJson?.error || "Google Sheets request failed.",
      };
    }

    return { ok: true, data: upstreamJson };
  } catch (err) {
    console.error("Error communicating with Google Apps Script:", err?.message || err);
    const isTimeout = err?.name === "AbortError";
    return {
      ok: false,
      error: isTimeout
        ? "Request timed out while reaching Google Sheets. Please try again."
        : "Could not reach Google Sheets right now. Please try again later.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
