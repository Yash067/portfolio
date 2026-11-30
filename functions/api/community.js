import {
  callAppsScript,
  getAppsScriptConfig,
  jsonResponse,
} from "../_shared/apps-script.js";

/**
 * Cloudflare Pages Function: GET /api/community
 * Fetches QA Community submissions marked Status = "Live" from Google Sheets.
 */
export async function onRequest({ request, env }) {
  if (request.method !== "GET") {
    return jsonResponse(
      { ok: false, error: "Method not allowed. Use GET." },
      405,
      { Allow: "GET" }
    );
  }

  const config = getAppsScriptConfig(env);
  if (!config.ok) {
    return jsonResponse({ ok: false, error: config.error }, config.status);
  }

  const upstreamUrl = new URL(config.scriptUrl);
  upstreamUrl.searchParams.set("action", "community");
  if (config.secret) {
    upstreamUrl.searchParams.set("secret", config.secret);
  }

  const result = await callAppsScript(upstreamUrl.toString(), { method: "GET" });
  if (!result.ok) {
    return jsonResponse({ ok: false, error: result.error }, 502);
  }

  const posts = Array.isArray(result.data?.posts) ? result.data.posts : [];
  return jsonResponse({ ok: true, posts });
}
