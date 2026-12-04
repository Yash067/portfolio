/**
 * Google Apps Script Web App for Portfolio Contact & QA Community Forms
 *
 * Setup:
 * 1. Create a Google Sheet (or open an existing one).
 * 2. Open Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs and save.
 * 4. Click Deploy -> New deployment (or Manage deployments -> Edit -> Version: New version)
 *    and select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL (ends with /exec) and set it as the
 *    GOOGLE_SCRIPT_URL environment variable in your Cloudflare Pages project.
 *
 * QA Community Moderation Workflow (Status column):
 * - Pending review : Default for new form submissions (hidden from live site)
 * - Published      : Published on qa-community.html
 * - Archive        : Hidden from live site while keeping the row in Google Sheets;
 *                    changing back to "Published" publishes it again automatically
 *
 * Seeding & Resetting:
 * - On the very first run, the "QA Community" tab is automatically seeded with
 *   the 6 core QA Experiences plus sample Community Blogs & Shared Experiences
 *   marked "Published". Run resetAndSeedSheets() from the Apps Script editor to
 *   clear Contact + QA Community rows, apply the Status dropdown, and re-seed
 *   the default posts as "Published".
 *
 * Optional Security:
 * - In Apps Script: Project Settings -> Script properties -> Add property:
 *   GOOGLE_SCRIPT_SECRET = <long-random-secret>
 * - Add the same GOOGLE_SCRIPT_SECRET env var in Cloudflare Pages.
 */

const COMMUNITY_STATUS_VALUES = ["Pending review", "Published", "Archive"];
const SEEDED_PROPERTY_KEY = "DEFAULT_COMMUNITY_SEEDED";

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
      "Email",
    ],
  },
};

const DEFAULT_COMMUNITY_POSTS = [
  {
    title: "Preventing Cross-Client Leakage in Invoice AI Chatbots",
    name: "Yash Harne",
    company: "CIEL HR Services",
    shareType: "QA Experience",
    topic: "Bug Hunt",
    readTime: "3 min read",
    lesson:
      "Happy-path prompt tests miss how multi-tenant retrieval pipelines behave under ambiguous entity references. Designing adversarial boundary queries across neighboring entities and verifying totals verbatim against ledger records ensured zero cross-client data exposure.",
    agree: true,
    status: "Published",
  },
  {
    title: "Scaling Playwright + TypeScript with AI Without Brittle Suites",
    name: "Yash Harne",
    company: "CIEL HR Services",
    shareType: "QA Experience",
    topic: "Automation & AI",
    readTime: "4 min read",
    lesson:
      "Automating 500+ test cases across 5 Ezycomp compliance modules and 15 user roles using Claude Code showed that AI productivity depends on clean boundaries: keep locators in Page Objects, cache role auth fixtures, and review business assertions in Git.",
    agree: true,
    status: "Published",
  },
  {
    title: "Testing Countdown Timers & Auto-Submit on Real Devices",
    name: "Yash Harne",
    company: "Jombay",
    shareType: "QA Experience",
    topic: "API & Mobile QA",
    readTime: "3 min read",
    lesson:
      "Desktop browsers rarely expose what happens when a candidate backgrounds a mobile assessment or loses connectivity seconds before timeout. Validating server-authoritative elapsed time and idempotent auto-submit payloads protected candidate submissions.",
    agree: true,
    status: "Published",
  },
  {
    title: "Growing from Associate QA to Mentoring & Task Allocation",
    name: "Yash Harne",
    company: "Jombay",
    shareType: "QA Experience",
    topic: "Leadership & Process",
    readTime: "3 min read",
    lesson:
      "Stepping up to guide a junior QA engineer meant balancing daily test execution with morning defect triage, pairing on tricky reproductions, clear task scoping, leave/payroll coordination, and shared regression checklists.",
    agree: true,
    status: "Published",
  },
  {
    title: "Replacing Manual Spreadsheets with Python Test-Data Scripts",
    name: "Yash Harne",
    company: "CIEL HR Services",
    shareType: "QA Experience",
    topic: "Python & Data",
    readTime: "3 min read",
    lesson:
      "Statutory compliance registers require clean variations across attendance, leave, and wage inputs. Investing in a parameterized Python test-data generator cut manual prep time by ~70% and uncovered boundary wage bugs missed by static files.",
    agree: true,
    status: "Published",
  },
  {
    title: "Shipping Cross-Platform LMS & Comms Releases Under Agile Cadence",
    name: "Yash Harne",
    company: "Jombay",
    shareType: "QA Experience",
    topic: "Leadership & Process",
    readTime: "4 min read",
    lesson:
      "Coordinating sign-offs across Web, Android, iOS learning paths, dynamic certificates, and enterprise bulk Email/WhatsApp delivery retries requires risk-ranked smoke gates covering progress sync, score CSV exports, and retry logs.",
    agree: true,
    status: "Published",
  },
  {
    title: "Designing Deterministic API Contract Tests for Multi-Tenant SaaS",
    name: "Priya Sharma",
    company: "Sample Community Post",
    shareType: "Community Blog",
    topic: "API & Mobile QA",
    readTime: "5 min read",
    lesson:
      "UI end-to-end suites often catch payload drift too late in the sprint. Adding lightweight Postman & JSON schema contract checks on every PR catches breaking field renames, missing pagination metadata, and auth scope leaks before UI tests even run.",
    agree: true,
    status: "Published",
  },
  {
    title: "Visual Regression Guardrails for Theme Toggles & Responsive Grids",
    name: "Rohan Mehta",
    company: "Sample Community Post",
    shareType: "Community Blog",
    topic: "Automation & AI",
    readTime: "4 min read",
    lesson:
      "Dark and light theme switches frequently introduce low-contrast badges or clipped dropdown menus on smaller viewports. Pairing Playwright screenshot assertions with mobile viewport projects catches visual regressions without slowing down CI.",
    agree: true,
    status: "Published",
  },
  {
    title: "Catching Timezone Off-by-One Bugs in Monthly Payroll Exports",
    name: "Ananya Kulkarni",
    company: "Sample Community Post",
    shareType: "QA Experience",
    topic: "Bug Hunt",
    readTime: "3 min read",
    lesson:
      "Testing attendance cutoffs only in local IST hid an end-of-month UTC conversion bug where 11:30 PM punches shifted into the next billing cycle. Seeding boundary timestamps at 23:59 UTC and 00:01 local time caught the mismatch immediately.",
    agree: true,
    status: "Published",
  },
  {
    title: "Pair-Testing Complex User Flows Before Writing Automation",
    name: "Vikram Joshi",
    company: "Sample Community Post",
    shareType: "QA Experience",
    topic: "Leadership & Process",
    readTime: "3 min read",
    lesson:
      "Spending 20 minutes pairing with the feature developer on edge cases before opening an automation file prevents automating around misunderstood requirements and turns flaky acceptance criteria into clear test scenarios.",
    agree: true,
    status: "Published",
  },
];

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

function seedDefaultCommunityPosts() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = getSpreadsheet_();
    const config = SHEET_CONFIG.community;
    const sheet = ensureSheetHeaders_(ss, config.name, config.headers);
    const seededCount = seedMissingDefaultsIntoSheet_(ss, sheet);
    applyCommunityStatusDropdown_(sheet);
    PropertiesService.getScriptProperties().setProperty(
      SEEDED_PROPERTY_KEY,
      "true"
    );
    return seededCount;
  } finally {
    try {
      lock.releaseLock();
    } catch (_err) {
      // Ignore lock release errors
    }
  }
}

/**
 * Clears all Contact and QA Community data rows, ensures headers + Status
 * dropdown validation, and seeds default blogs/experiences as "Published".
 */
function resetAndSeedSheets() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = getSpreadsheet_();
    const contactSheet = ensureSheetHeaders_(
      ss,
      SHEET_CONFIG.contact.name,
      SHEET_CONFIG.contact.headers
    );
    clearDataRows_(contactSheet);
    syncHeaderRow_(contactSheet, SHEET_CONFIG.contact.headers);

    const communitySheet = ensureSheetHeaders_(
      ss,
      SHEET_CONFIG.community.name,
      SHEET_CONFIG.community.headers
    );
    clearDataRows_(communitySheet);
    syncHeaderRow_(communitySheet, SHEET_CONFIG.community.headers);

    const seededCount = seedMissingDefaultsIntoSheet_(ss, communitySheet);
    applyCommunityStatusDropdown_(communitySheet);
    PropertiesService.getScriptProperties().setProperty(
      SEEDED_PROPERTY_KEY,
      "true"
    );
    return { cleared: true, seeded: seededCount };
  } finally {
    try {
      lock.releaseLock();
    } catch (_err) {
      // Ignore lock release errors
    }
  }
}

function clearDataRows_(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.deleteRows(2, lastRow - 1);
  }
}

function syncHeaderRow_(sheet, headers) {
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setValues([headers]);
  headerRange.setFontWeight("bold");
  sheet.setFrozenRows(1);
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

function buildCommunityRow_(payload, timestamp, statusOverride) {
  return [
    safeCell_(timestamp),
    safeCell_(payload.title || ""),
    safeCell_(payload.name || ""),
    safeCell_(payload.company || ""),
    safeCell_(payload.shareType || "QA Experience"),
    safeCell_(payload.topic || ""),
    safeCell_(payload.readTime || ""),
    safeCell_(payload.lesson || ""),
    safeCell_(payload.agree === true ? "Yes" : "No"),
    statusOverride || "Pending review",
    safeCell_(payload.source || "cloudflare-pages"),
    safeCell_(payload.email || ""),
  ];
}

function readLiveCommunityPosts_() {
  const ss = getSpreadsheet_();
  const config = SHEET_CONFIG.community;
  const props = PropertiesService.getScriptProperties();
  let sheet = ss.getSheetByName(config.name);

  if (!sheet && props.getProperty(SEEDED_PROPERTY_KEY) !== "true") {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet = getOrCreateSheet_(ss, config.name, config.headers);
    } finally {
      try {
        lock.releaseLock();
      } catch (_err) {
        // Ignore lock release errors
      }
    }
  }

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

    if (status !== "published" && status !== "live") {
      continue;
    }

    const title = String(row[col.title] || "").trim();
    const name = String(row[col.name] || "").trim();
    const lesson = String(row[col.lesson] || "").trim();
    if (!title && !name && !lesson) {
      continue;
    }

    const rawCompany = String(row[col.company] || "").trim();
    const company =
      rawCompany && rawCompany.toLowerCase() !== "not provided" ? rawCompany : "";

    posts.push({
      id: `sheet-row-${r + 1}`,
      title: title || "Community QA Entry",
      name: name || "Anonymous",
      company: company,
      shareType: String(row[col.shareType] || "").trim() || "QA Experience",
      topic: String(row[col.topic] || "").trim() || "QA Community",
      readTime: String(row[col.readTime] || "").trim(),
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

function ensureSheetHeaders_(ss, sheetName, headers) {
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

function getOrCreateSheet_(ss, sheetName, headers) {
  const sheet = ensureSheetHeaders_(ss, sheetName, headers);

  if (sheetName === SHEET_CONFIG.community.name) {
    const props = PropertiesService.getScriptProperties();
    if (
      props.getProperty(SEEDED_PROPERTY_KEY) !== "true" &&
      sheet.getLastRow() <= 1
    ) {
      seedMissingDefaultsIntoSheet_(ss, sheet);
      props.setProperty(SEEDED_PROPERTY_KEY, "true");
    }
  }

  return sheet;
}

function seedMissingDefaultsIntoSheet_(ss, sheet) {
  const existingTitles = new Set();
  if (sheet.getLastRow() > 1) {
    const values = sheet.getDataRange().getValues();
    for (let r = 1; r < values.length; r++) {
      const t = String(values[r][1] || "").trim().toLowerCase();
      if (t) existingTitles.add(t);
    }
  }

  const timestamp = formatTimestamp_(ss);
  const rowsToAppend = [];

  for (let i = 0; i < DEFAULT_COMMUNITY_POSTS.length; i++) {
    const item = DEFAULT_COMMUNITY_POSTS[i];
    if (existingTitles.has(item.title.trim().toLowerCase())) {
      continue;
    }
    rowsToAppend.push(
      buildCommunityRow_(
        {
          title: item.title,
          name: item.name,
          company: item.company,
          shareType: item.shareType,
          topic: item.topic,
          readTime: item.readTime,
          lesson: item.lesson,
          agree: item.agree,
          source: "default-seed",
        },
        timestamp,
        item.status
      )
    );
  }

  if (rowsToAppend.length > 0) {
    const startRow = sheet.getLastRow() + 1;
    sheet
      .getRange(startRow, 1, rowsToAppend.length, SHEET_CONFIG.community.headers.length)
      .setValues(rowsToAppend);
    applyCommunityStatusDropdown_(sheet);
  }

  return rowsToAppend.length;
}

function applyCommunityStatusDropdown_(sheet) {
  if (typeof SpreadsheetApp.newDataValidation !== "function") return;
  let statusColIndex = 0;
  if (sheet.getLastColumn() > 0) {
    const rowHeaders = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    for (let c = 0; c < rowHeaders.length; c++) {
      if (String(rowHeaders[c] || "").trim().toLowerCase() === "status") {
        statusColIndex = c + 1;
        break;
      }
    }
  }
  if (statusColIndex <= 0) {
    statusColIndex = SHEET_CONFIG.community.headers.indexOf("Status") + 1;
  }
  if (statusColIndex <= 0) return;

  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(COMMUNITY_STATUS_VALUES, true)
    .setAllowInvalid(false)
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
