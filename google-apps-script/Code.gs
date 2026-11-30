/**
 * Google Apps Script Web App for Portfolio Contact & QA Community Forms
 *
 * Setup:
 * 1. Create a Google Sheet (or open an existing one).
 * 2. Open Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs and save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL (ends with /exec) and set it as the
 *    GOOGLE_SCRIPT_URL environment variable in your Cloudflare Pages project.
 *
 * Optional Security:
 * - In Apps Script: Project Settings -> Script properties -> Add property:
 *   GOOGLE_SCRIPT_SECRET = <long-random-secret>
 * - Add the same GOOGLE_SCRIPT_SECRET env var in Cloudflare Pages.
 */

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

function doGet() {
  return jsonOutput_({
    ok: true,
    service: "Portfolio Google Sheets Webhook",
  });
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
    "Pending Review",
    safeCell_(payload.source || "cloudflare-pages"),
  ];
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
  }

  return sheet;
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
