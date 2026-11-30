/**
 * Google Apps Script Web App for Portfolio Contact & QA Community Forms
 *
 * Setup:
 * 1. Create a Google Sheet (or open an existing one).
 * 2. Open Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs and save.
 * 4. Click Deploy -> New deployment (or Manage deployments -> Edit -> New version)
 *    and select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL (ends with /exec) and set it as the
 *    GOOGLE_SCRIPT_URL environment variable in your Cloudflare Pages project.
 *
 * QA Community Moderation Workflow (Status column):
 * - Pending review : Default for new submissions (hidden from live site)
 * - Live           : Published on qa-community.html (Consent Confirmed must be "Yes")
 * - Archive        : Hidden from live site while keeping the row in Google Sheets;
 *                    changing back to "Live" publishes it again automatically
 *
 * Optional Security:
 * - In Apps Script: Project Settings -> Script properties -> Add property:
 *   GOOGLE_SCRIPT_SECRET = <long-random-secret>
 * - Add the same GOOGLE_SCRIPT_SECRET env var in Cloudflare Pages.
 */

const COMMUNITY_STATUS_VALUES = ["Pending review", "Live", "Archive"];

const SHEET_CONFIG = {
  contact: {
    name: "Contact",
    headers: [
      "Timestamp",
      "Name",
      "Email",
      "Company / Team",
      "Inquiry Topic",
      "Message",
      "Source",
    ],
  },
  community: {
    name: "QA Community",
    headers: [
      "Timestamp",
      "Title",
      "Author Name",
      "Company",
      "Share As",
      "Topic Category",
      "Read Time",
      "Summary & Key Takeaway",
      "Consent Confirmed",
      "Status",
      "Source",
    ],
  },
};

function doGet(e) {
  try {
    const action =
      e && e.parameter && e.parameter.action
        ? String(e.parameter.action).trim()
        : "";

    if (action !== "community") {
      return jsonOutput_({
        ok: true,
        service: "Portfolio Google Sheets Webhook",
      });
    }

    const configuredSecret = PropertiesService.getScriptProperties().getProperty(
      "GOOGLE_SCRIPT_SECRET"
    );
    const providedSecret =
      e && e.parameter && e.parameter.secret ? String(e.parameter.secret) : "";
    if (configuredSecret && providedSecret !== configuredSecret) {
      return jsonOutput_({ ok: false, error: "Unauthorized request." });
    }

    const posts = readLiveCommunityPosts_();
    return jsonOutput_({ ok: true, posts: posts });
  } catch (err) {
    return jsonOutput_({
      ok: false,
      error:
        err && err.message ? err.message : "Failed to load community posts.",
    });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonOutput_({ ok: false, error: "Empty request payload." });
    }

    let payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (_err) {
      return jsonOutput_({ ok: false, error: "Invalid JSON payload." });
    }

    const configuredSecret = PropertiesService.getScriptProperties().getProperty(
      "GOOGLE_SCRIPT_SECRET"
    );
    if (configuredSecret && payload.secret !== configuredSecret) {
      return jsonOutput_({ ok: false, error: "Unauthorized request." });
    }

    const formType = payload.formType;
    const config = SHEET_CONFIG[formType];
    if (!config) {
      return jsonOutput_({ ok: false, error: "Unsupported formType." });
    }

    const ss = getSpreadsheet_();
    const sheet = getOrCreateSheet_(ss, config.name, config.headers);
    const timestamp = formatTimestamp_(ss, payload.submittedAt);

    const row =
      formType === "contact"
        ? buildContactRow_(payload, timestamp)
        : buildCommunityRow_(payload, timestamp);

    sheet.appendRow(row);

    if (formType === "community") {
      applyCommunityStatusDropdown_(sheet);
    }

    return jsonOutput_({
      ok: true,
      sheet: config.name,
      row: sheet.getLastRow(),
    });
  } catch (err) {
    return jsonOutput_({
      ok: false,
      error: err && err.message ? err.message : "Failed to save submission.",
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_err) {
      // Lock was not acquired or already released.
    }
  }
}

function buildContactRow_(payload, timestamp) {
  return [
    safeCell_(timestamp),
    safeCell_(payload.name),
    safeCell_(payload.email),
    safeCell_(payload.company || "Not provided"),
    safeCell_(payload.topic),
    safeCell_(payload.message),
    safeCell_(payload.source || "cloudflare-pages"),
  ];
}

function buildCommunityRow_(payload, timestamp) {
  return [
    safeCell_(timestamp),
    safeCell_(payload.title),
    safeCell_(payload.name),
    safeCell_(payload.company || "Not provided"),
    safeCell_(payload.shareType),
    safeCell_(payload.topic),
    safeCell_(payload.readTime),
    safeCell_(payload.lesson),
    safeCell_(payload.agree === true ? "Yes" : "No"),
    "Pending review",
    safeCell_(payload.source || "cloudflare-pages"),
  ];
}

function readLiveCommunityPosts_() {
  const ss = getSpreadsheet_();
  const sheet = ss.getSheetByName(SHEET_CONFIG.community.name);
  if (!sheet || sheet.getLastRow() <= 1) {
    return [];
  }

  const values = sheet.getDataRange().getValues();
  const headers = values[0] || [];
  const headerMap = {};
  for (let c = 0; c < headers.length; c++) {
    const key = String(headers[c] || "").trim().toLowerCase();
    if (key) headerMap[key] = c;
  }

  const col = {
    timestamp: headerMap["timestamp"] ?? 0,
    title: headerMap["title"] ?? 1,
    name: headerMap["author name"] ?? 2,
    company: headerMap["company"] ?? 3,
    shareType: headerMap["share as"] ?? 4,
    topic: headerMap["topic category"] ?? 5,
    readTime: headerMap["read time"] ?? 6,
    lesson: headerMap["summary & key takeaway"] ?? 7,
    consent: headerMap["consent confirmed"] ?? 8,
    status: headerMap["status"] ?? 9,
  };

  const tz = ss.getSpreadsheetTimeZone();
  const posts = [];

  for (let r = 1; r < values.length; r++) {
    const row = values[r];
    const status = String(row[col.status] || "").trim().toLowerCase();
    const consent = String(row[col.consent] || "").trim().toLowerCase();

    if (status !== "live" || consent !== "yes") {
      continue;
    }

    const title = String(row[col.title] || "").trim();
    const name = String(row[col.name] || "").trim();
    const lesson = String(row[col.lesson] || "").trim();
    if (!title || !name || !lesson) {
      continue;
    }

    const rawCompany = String(row[col.company] || "").trim();
    const company =
      rawCompany && rawCompany.toLowerCase() !== "not provided" ? rawCompany : "";

    posts.push({
      id: `sheet-row-${r + 1}`,
      title: title,
      name: name,
      company: company,
      shareType: String(row[col.shareType] || "").trim() || "Community Blog",
      topic: String(row[col.topic] || "").trim() || "QA Engineering",
      readTime: String(row[col.readTime] || "").trim() || "3 min read",
      lesson: lesson,
      submittedAt: formatDisplayDate_(row[col.timestamp], tz),
    });
  }

  // Show newest approved posts first.
  return posts.reverse();
}

function getSpreadsheet_() {
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;

  const sheetId =
    PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
  if (sheetId) return SpreadsheetApp.openById(sheetId);

  throw new Error(
    "No spreadsheet bound. Create this script via Extensions -> Apps Script inside a Google Sheet, or set SPREADSHEET_ID in Script Properties."
  );
}

function getOrCreateSheet_(ss, sheetName, headers) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }

  if (sheet.getLastRow() === 0) {
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setValues([headers]);
    headerRange.setFontWeight("bold");
    sheet.setFrozenRows(1);
    if (sheetName === SHEET_CONFIG.community.name) {
      applyCommunityStatusDropdown_(sheet);
    }
  }

  return sheet;
}

function applyCommunityStatusDropdown_(sheet) {
  if (typeof SpreadsheetApp.newDataValidation !== "function") return;
  const statusColIndex = SHEET_CONFIG.community.headers.indexOf("Status") + 1;
  if (statusColIndex <= 0) return;

  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(COMMUNITY_STATUS_VALUES, true)
    .setAllowInvalid(true)
    .build();
  const rowCount = Math.max(sheet.getMaxRows() - 1, 1);
  sheet.getRange(2, statusColIndex, rowCount, 1).setDataValidation(rule);
}

function formatTimestamp_(ss, isoString) {
  const date = isoString ? new Date(isoString) : new Date();
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
  return Utilities.formatDate(
    safeDate,
    ss.getSpreadsheetTimeZone(),
    "yyyy-MM-dd HH:mm:ss z"
  );
}

function formatDisplayDate_(value, tz) {
  if (!value) return "";
  if (
    Object.prototype.toString.call(value) === "[object Date]" &&
    !Number.isNaN(value.getTime())
  ) {
    return Utilities.formatDate(value, tz, "MMM dd, yyyy");
  }
  const str = String(value).trim();
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(str);
  if (isoMatch) {
    const parsed = new Date(`${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime())) {
      return Utilities.formatDate(parsed, "UTC", "MMM dd, yyyy");
    }
  }
  return str;
}

function safeCell_(value) {
  const str = value == null ? "" : String(value).trim();
  // Prevent Google Sheets from interpreting user input as a formula.
  return /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
}

function jsonOutput_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
