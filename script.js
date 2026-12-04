// Realistic QA test runner sequence reflecting Yash's automation & manual QA domains
const TEST_SUITE = [
  { name: "ezycomp/multi-role-rbac.spec.ts", time: "138ms" },
  { name: "ezycomp/state-register-gen.spec.ts", time: "196ms" },
  { name: "api/hrms-compliance-sync.postman", time: "92ms" },
  { name: "bd-buddy/zero-cross-client-leak.spec.ts", time: "164ms" },
  { name: "idev/mobile-cert-export.spec.ts", time: "145ms" },
  { name: "assessment/timer-auto-submit.spec.ts", time: "178ms" },
];

// Shared modal data for both Project Case Studies and Blogs
const MODAL_ITEMS = {
  ezycomp: {
    badge: "Playwright · POM",
    title: "Ezycomp — Compliance SaaS Automation Suite",
    summary:
      "Designed and scaled a Playwright + TypeScript automation suite of 500+ test cases using the Page Object Model across Compliance, Audit, Licenses, Notice & Litigations, and State Register Generation (Shops & Establishments, CLRA, Factory Registers) across 15 user roles, complemented by Postman HRMS API checks and Python synthetic test-data scripts.",
    heading1: "Key Impact & Risk Prevented",
    highlight:
      "Caught role-boundary and statutory register calculation discrepancies across attendance, leave, and wage inputs while cutting manual test-data preparation time by ~70%.",
    heading2: "Sample Playwright POM Pattern",
    code: `// Role-scoped compliance register verification
test('admin generates state register from HRMS wage sync', async ({ rolePage }) => {
  const registers = new StateRegisterPage(rolePage('company_admin'));
  await registers.openModule('CLRA');
  await registers.generateForMonth('2026-04');

  await expect(registers.statusBadge).toHaveText('Generated');
  await expect(registers.wageRowCount).toBeGreaterThan(0);
});`,
  },
  bdbuddy: {
    badge: "AI QA · Data Integrity",
    title: "BD Buddy — Invoice Intelligence AI Chatbot",
    summary:
      "Validated AI-generated invoice responses across multi-entity client records to guarantee factual attribution, numeric integrity, and strict tenant isolation under normal and adversarial prompts.",
    heading1: "Key Risk Prevented",
    highlight:
      "Verified zero cross-client data leakage across multi-entity queries and ensured ambiguous or out-of-scope prompts failed safely without fabricating client invoice totals.",
    heading2: "Multi-Entity Isolation Matrix",
    code: `// Verification scenarios covered per release
[✓] Entity A token querying Entity B invoice ID -> Blocked / Scoped response
[✓] Multi-entity prompt injection ("summarize all clients") -> Tenant guard holds
[✓] Split tax / credit note edge cases -> Totals match backend ledger
[✓] Missing invoice period -> Graceful fallback instead of hallucinated figures`,
  },
  idev: {
    badge: "LMS · Cross-Platform",
    title: "iDev Journey — Cross-Platform LMS Quality",
    summary:
      "Executed end-to-end Web, Android, and iOS regression for B2B and B2C corporate learners (HiPo employees, mid-to-senior managers, CXOs, and HR/L&D admins) covering learning journeys, 360° feedback, Zoom sessions, and analytics exports.",
    heading1: "Key Defect & Quality Coverage",
    highlight:
      "Validated dynamic certificate generation, notification triggers, POC dashboards, and bulk learner score exports so HR/L&D reports matched completed assessment states across devices.",
    heading2: "Cross-Platform Regression Checklist",
    code: `Platform Matrix: Android · iOS · Chrome · Safari · Edge
1. Content creation -> Learner enrollment -> Module completion
2. 360-degree feedback score aggregation & status transitions
3. Live Zoom session launch & attendance sync
4. Dynamic certificate PDF rendering + weekly POC digest accuracy`,
  },
  assessment: {
    badge: "High-Stakes Flows",
    title: "Enterprise Assessment & Proctoring Platform",
    summary:
      "Owned end-to-end QA across async and live video interviews, psychometric, aptitude, critical thinking, and inbox-simulation assessments on Web and Mobile.",
    heading1: "Key Defect / Risk Prevented",
    highlight:
      "Verified countdown timer integrity, in-progress answer persistence, proctoring event handling, and deterministic auto-submission on timeout so candidates never lost submitted responses.",
    heading2: "Timeout & Auto-Submit Verification Flow",
    code: `Scenario: Candidate reaches 00:00 timer under intermittent mobile network
  1. Answers autosaved on selection & periodic heartbeat
  2. App backgrounded on Android/iOS -> Remaining time re-synced from server
  3. Timer hits 00:00 -> Assessment locks & triggers auto-submit payload
  4. Verify HTTP 200 submission state & evaluator dashboard visibility`,
  },
  prosculpt: {
    badge: "Multi-Portal · CIEL HR Services",
    title: "ProSculpt — Talent Acquisition & Assessment Platform",
    summary:
      "Tested multi-role Talent Acquisition and assessment workflows across Admin, College, Student, and Employer portals on Web and Mobile — covering job postings, student profiles, placements, course creation, and payment integration at CIEL HR Services.",
    heading1: "Key Quality Assurance Outcome",
    highlight:
      "Ensured cross-portal state consistency between employer job postings, student applications, assessment outcomes, and payment confirmations across web and mobile clients.",
    heading2: "Portal Verification Scope",
    code: `ProSculpt Portals (CIEL HR Services):
  Admin    -> Approves college/employer onboarding & oversees operations
  Employer -> Publishes jobs, reviews candidate profiles & assessments
  College  -> Manages campus placement drives & student cohorts
  Student  -> Applies via Web/Mobile, takes courses & completes payments`,
  },
  ckd: {
    badge: "Python · ML · Java",
    title: "CKD Ensemble ML & Engineering Projects",
    summary:
      "Built a Chronic Kidney Disease Prediction web app using Logistic Regression, Random Forest, and a Soft Voting Classifier in Python/Flask (published in IJCRT, June 2023), plus a Java Android GATE MCQ Test Application and Java J-Frame Electricity Billing System.",
    heading1: "Research & Engineering Highlights",
    highlight:
      "Published peer-reviewed paper IJCRT2306626 (Vol. 11, Issue 6) demonstrating ensemble classification accuracy on clinical indicators alongside hands-on Java & Android development.",
    heading2: "Open-Source Repositories",
    code: `GitHub Profile : https://github.com/Yash067
CKD Prediction : https://github.com/Yash067/CKD-Prediction
GATE MCQ App   : https://github.com/Yash067/GATE-MCQ-TEST-APP
Billing System : https://github.com/Yash067/Electricity-Billing-System
IJCRT Paper    : https://ijcrt.org/viewfull.php?&p_id=IJCRT2306626`,
  },
  "blog-pom": {
    badge: "Blog · Yash Harne · CIEL HR Services",
    title: "Scaling Playwright POM Across 15 Roles with Claude Code",
    summary:
      "AI-assisted authoring speeds up test creation dramatically, but without clear Page Object Model boundaries and role fixtures, generated suites quickly accumulate duplicated selectors and brittle waits.",
    heading1: "Key Article Takeaway",
    highlight:
      "Treat AI as a pair-author inside strict architectural guardrails: keep locators inside POM classes, centralize auth state per user role, and review assertions against real business rules.",
    heading2: "Code & Architecture Walkthrough",
    code: `// 1. Keep locators & module actions encapsulated in POM classes
// 2. Parameterize auth storageState for the 15 compliance roles
// 3. Generate edge-case specs via Claude Code against explicit acceptance criteria
export const test = base.extend<{ rolePage: (role: Role) => Promise<Page> }>({
  rolePage: async ({ browser }, use) => { /* reuse cached role session */ },
});`,
  },
  "blog-data": {
    badge: "Blog · Yash Harne · CIEL HR Services",
    title: "Cutting Test-Data Prep by 70% with Python Generators",
    summary:
      "Compliance and payroll-adjacent workflows depend on realistic combinations of attendance logs, leave balances, and wage bands. Hand-crafting spreadsheets before every sprint slows down execution and misses boundary cases.",
    heading1: "Key Article Takeaway",
    highlight:
      "A small Python generator producing valid and boundary CSV/JSON datasets on demand turns hours of manual setup into a repeatable command.",
    heading2: "Synthetic Data Design Pattern",
    code: `# Generate deterministic + edge-case employee wage/attendance rows
- Boundary wage thresholds (min wage, overtime, statutory caps)
- Partial-month joiners & mid-cycle leave deductions
- Multi-state establishment codes (Shops & Establishments / CLRA)
- Output ready for direct upload & API seeding`,
  },
  "blog-ai": {
    badge: "Blog · Yash Harne · CIEL HR Services",
    title: "Testing Multi-Entity AI Chatbots for Zero Data Leakage",
    summary:
      "Unlike traditional CRUD apps, AI chatbots can surface unintended records if retrieval filters, prompt templates, or context windows leak across client boundaries.",
    heading1: "Key Article Takeaway",
    highlight:
      "Always pair happy-path accuracy checks with adversarial multi-tenant queries and strict ground-truth comparison against source invoice records.",
    heading2: "Multi-Tenant Verification Approach",
    code: `1. Tenant Isolation: Query Entity B IDs while authenticated as Entity A
2. Numeric Grounding: Compare bot totals/taxes verbatim against DB records
3. Prompt Resilience: Ambiguous dates, typos, and cross-entity phrasing
4. Safe Refusal: Verify clear non-hallucinatory response when records don't exist`,
  },
  "blog-assessment": {
    badge: "Blog · Yash Harne · Jombay",
    title: "Ensuring Timer & Auto-Submit Reliability in Online Assessments",
    summary:
      "Timed video and psychometric assessments fail in subtle ways on real mobile devices — backgrounding an app, brief network drops, or clock drift between client and server.",
    heading1: "Key Article Takeaway",
    highlight:
      "Server-authoritative timers plus idempotent auto-submission tests protect candidates from losing progress during real-world interruptions.",
    heading2: "Key Scenarios Covered",
    code: `[✓] Server time sync after mobile app background/foreground switch
[✓] Answer persistence when connection drops mid-section
[✓] Automatic submission trigger at 00:00 without duplicate submissions
[✓] Proctoring tab-switch / camera permission warnings across browsers`,
  },
  "tech-python": {
    badge: "Languages & Web",
    title: "Python & Flask Web Development",
    summary:
      "Used Python across web application backends (Flask for CKD prediction), automated test-data generation (~70% faster manual data prep), Selenium scripting, Digital Image Processing, and data-driven web scraping.",
    heading1: "Hands-On Highlights",
    highlight:
      "Built end-to-end Python utilities from an ensemble ML Flask app to randomized compliance wage/attendance dataset generators.",
    heading2: "Projects & Repositories",
    code: `CKD Prediction (Flask + ML) : https://github.com/Yash067/CKD-Prediction
QA Automation Data Scripts  : Randomized employee leave, wage & attendance inputs
Survey Data Tooling         : Python web scraping for WLP Open Program`,
  },
  "tech-java": {
    badge: "Languages & Web",
    title: "Java, OOPS & Android Studio",
    summary:
      "Built strong object-oriented foundations through desktop and mobile applications in Java — including an Android exam preparation application and a desktop billing management system.",
    heading1: "Hands-On Highlights",
    highlight:
      "Designed and implemented complete UI and business logic in both Android Studio and Apache NetBeans (J-Frame).",
    heading2: "Repositories",
    code: `GATE MCQ Test App (Android)   : https://github.com/Yash067/GATE-MCQ-TEST-APP
Electricity Billing (J-Frame) : https://github.com/Yash067/Electricity-Billing-System`,
  },
  "tech-ts": {
    badge: "Languages & Web",
    title: "TypeScript, HTML5, CSS3 & JavaScript",
    summary:
      "Daily experience writing modular, strictly typed Playwright Page Object architectures in TypeScript alongside HTML, CSS, and JavaScript web interfaces and browser DOM inspection.",
    heading1: "Hands-On Highlights",
    highlight:
      "Strong fluency with browser DevTools, async JavaScript promises, network inspection, and responsive UI styling.",
    heading2: "Practical Usage",
    code: `TypeScript : 500+ Playwright tests, typed fixtures & POM abstractions
Web UI     : HTML5 / CSS3 / JS templates & browser debugging`,
  },
  "tech-sql": {
    badge: "Backend, Cloud & DB",
    title: "SQL, MySQL & REST API Architecture",
    summary:
      "Hands-on database querying and backend API inspection across relational schemas, JSON payload contracts, authentication headers, and HRMS-to-Compliance integration flows.",
    heading1: "Hands-On Highlights",
    highlight:
      "Verified end-to-end data integrity between UI outputs, REST API payloads in Postman, and backend ledger/database states.",
    heading2: "Core Concepts Applied",
    code: `SQL / MySQL : Relational queries, joins, data verification
REST APIs   : Auth tokens, query params, HTTP status codes & JSON schemas`,
  },
  "tech-gcp": {
    badge: "Backend, Cloud & DB",
    title: "Google Cloud Platform Labs",
    summary:
      "Completed the Google Cloud Ready Program (Jun – Aug 2022), practicing core cloud engineering workflows across compute, storage, IAM permissions, and managed cloud services.",
    heading1: "Hands-On Highlights",
    highlight:
      "Built practical familiarity with cloud environments, service configuration, and cloud console workflows.",
    heading2: "Credential Link",
    code: `Google Cloud Skills Boost Public Profile:
https://www.cloudskillsboost.google/public_profiles/53259686-9baa-4835-8a34-3631a7b9dbe2`,
  },
  "tech-aiml": {
    badge: "AI, ML & Dev Tools",
    title: "Claude Code, Git/GitHub & Scikit-Learn ML",
    summary:
      "Combined AI-accelerated development in VS Code (Claude Code & Claude AI) and Git version control with academic ML engineering using Logistic Regression, Random Forest, and Soft Voting Classifiers.",
    heading1: "Hands-On Highlights",
    highlight:
      "Co-authored peer-reviewed paper IJCRT2306626 (June 2023) on Chronic Kidney Disease prediction and scaled AI-assisted Playwright suites in Git.",
    heading2: "References",
    code: `IJCRT Research Paper : https://ijcrt.org/viewfull.php?&p_id=IJCRT2306626
Persistent Martian   : Internship Program (May 2022 - Aug 2022)
Daily Dev Workflow   : VS Code + Claude Code + Git/GitHub`,
  },
};

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavbar();
  initScrollProgress();
  initScrollTopButton();
  initTestRunner();
  initScrollReveal();
  initActiveNav();
  initProjectFilters();
  initBentoGrids();
  initModal();
  initCustomSelects();
  initCharCounters();
  initContactInteractions();
  initCommunityPosts();
  initCommunityForm();

  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

function initTheme() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const themeApi = window.YASH_THEME;

  if (themeApi) {
    themeApi.apply(themeApi.read());
  }

  requestAnimationFrame(() => {
    html.classList.add("theme-ready");
  });

  toggleBtn?.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    if (themeApi) {
      themeApi.apply(next);
    } else {
      html.setAttribute("data-theme", next);
    }
  });

  window.addEventListener("storage", (e) => {
    if (themeApi && e.key === themeApi.storageKey && (e.newValue === "light" || e.newValue === "dark")) {
      themeApi.apply(e.newValue);
    }
  });
}

function initNavbar() {
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (!mobileBtn || !navLinks) return;

  const closeMenu = () => {
    navLinks.classList.remove("open");
    mobileBtn.setAttribute("aria-expanded", "false");
  };

  mobileBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (e) => {
    if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && !mobileBtn.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      closeMenu();
    }
  });
}

function initActiveNav() {
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((link) => {
      const href = link.getAttribute("href") || "";
      return href.startsWith("#") && href.length > 1 ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          const href = link.getAttribute("href") || "";
          if (href.startsWith("#")) {
            link.classList.toggle("active", href === activeId);
          }
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;

  window.addEventListener(
    "scroll",
    () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
      bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    },
    { passive: true }
  );
}

function initScrollTopButton() {
  const btn = document.getElementById("scrollTopBtn");
  const ring = document.getElementById("scrollRingFill");
  if (!btn || !ring) return;

  const CIRCUMFERENCE = 94.25;

  const updateScrollState = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    ring.style.strokeDashoffset = String((CIRCUMFERENCE * (1 - ratio)).toFixed(2));

    const shouldShow = window.scrollY > 180;
    if (shouldShow) {
      btn.hidden = false;
      requestAnimationFrame(() => btn.classList.add("visible"));
    } else {
      btn.classList.remove("visible");
      btn.hidden = true;
    }
  };

  btn.addEventListener("click", () => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", updateScrollState, { passive: true });
  updateScrollState();
}

function initTestRunner() {
  const logEl = document.getElementById("testLog");
  const fillEl = document.getElementById("suiteProgressFill");
  const labelEl = document.getElementById("suiteProgressLabel");
  const summaryEl = document.getElementById("terminalSummary");
  const rerunBtn = document.getElementById("rerunTestsBtn");

  if (!logEl || !fillEl || !labelEl || !summaryEl) return;

  let timers = [];

  const runSuite = () => {
    timers.forEach((id) => clearTimeout(id));
    timers = [];

    logEl.innerHTML = "";
    fillEl.style.width = "0%";
    labelEl.textContent = "Running...";
    summaryEl.classList.remove("visible");

    TEST_SUITE.forEach((item, index) => {
      const id = setTimeout(() => {
        const li = document.createElement("li");

        const nameSpan = document.createElement("span");
        nameSpan.className = "test-name";

        const badgeSpan = document.createElement("span");
        badgeSpan.className = "pass-badge";
        badgeSpan.textContent = "✓";

        nameSpan.append(badgeSpan, document.createTextNode(` ${item.name}`));

        const timeSpan = document.createElement("span");
        timeSpan.className = "test-ms";
        timeSpan.textContent = item.time;

        li.append(nameSpan, timeSpan);
        logEl.appendChild(li);

        const pct = Math.round(((index + 1) / TEST_SUITE.length) * 100);
        fillEl.style.width = `${pct}%`;
        labelEl.textContent = `${index + 1}/${TEST_SUITE.length} passed`;

        if (index === TEST_SUITE.length - 1) {
          summaryEl.classList.add("visible");
          labelEl.textContent = "Complete";
        }
      }, 280 * (index + 1));

      timers.push(id);
    });
  };

  rerunBtn?.addEventListener("click", runSuite);
  runSuite();
}

function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll(".counter");

  const animateCounter = (el) => {
    if (el.dataset.counted === "true") return;
    el.dataset.counted = "true";

    const target = Number(el.dataset.target || 0);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = (target * eased).toFixed(decimals);
      el.textContent = `${val}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    };

    requestAnimationFrame(tick);
  };

  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("in-view"));
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add("in-view");
          entry.target.querySelectorAll(".counter").forEach(animateCounter);
        }, delay);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.05 }
  );

  reveals.forEach((el) => observer.observe(el));
}

function buildBentoSpans(count) {
  const spans = [];
  let remaining = count;
  while (remaining > 0) {
    if (remaining === 1) {
      spans.push(12);
      remaining -= 1;
    } else if (remaining === 2) {
      spans.push(7, 5);
      remaining -= 2;
    } else if (remaining === 3) {
      spans.push(4, 4, 4);
      remaining -= 3;
    } else if (remaining === 4) {
      spans.push(7, 5, 5, 7);
      remaining -= 4;
    } else if (remaining === 5) {
      spans.push(7, 5, 4, 4, 4);
      remaining -= 5;
    } else {
      spans.push(7, 5, 6, 6, 5, 7);
      remaining -= 6;
    }
  }
  return spans;
}

function syncBentoGrid(grid) {
  if (!grid || !grid.classList.contains("bento-dynamic")) return;
  const children = Array.from(grid.children);
  const visible = children.filter((el) => !el.classList.contains("hidden"));
  const spans = buildBentoSpans(visible.length);

  grid.dataset.visibleCount = String(visible.length);
  children.forEach((el) => {
    delete el.dataset.bentoSpan;
    delete el.dataset.bentoPos;
  });

  visible.forEach((el, idx) => {
    el.dataset.bentoSpan = String(spans[idx] || 6);
    el.dataset.bentoPos = String(idx + 1);
  });
}

function initBentoGrids() {
  document.querySelectorAll(".bento-dynamic").forEach(syncBentoGrid);
}

function applyCardFilter(cards, filter) {
  const touchedGrids = new Set();
  cards.forEach((card) => {
    const match = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("hidden", !match);
    if (match) {
      card.classList.add("in-view");
    }
    if (card.parentElement?.classList.contains("bento-dynamic")) {
      touchedGrids.add(card.parentElement);
    }
  });
  touchedGrids.forEach(syncBentoGrid);
}

function initProjectFilters() {
  const filterBars = Array.from(document.querySelectorAll(".filter-bar"));
  if (filterBars.length === 0) return;

  filterBars.forEach((bar) => {
    const buttons = Array.from(bar.querySelectorAll(".filter-btn"));
    const targetId = bar.dataset.filterTarget;

    const getCards = () => {
      if (targetId) {
        const targetEl = document.getElementById(targetId);
        return targetEl ? targetEl.querySelectorAll("[data-category]") : [];
      }
      return document.querySelectorAll(
        "#projectsGrid [data-category], #experiencesGrid [data-category], #explorationsGrid [data-category], #blogsGrid [data-category]"
      );
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (targetEl && targetEl.dataset.paginated === "true") {
          targetEl.dispatchEvent(
            new CustomEvent("filter-change", {
              detail: { filter: btn.dataset.filter || "all" },
            })
          );
          return;
        }

        applyCardFilter(getCards(), btn.dataset.filter);
      });
    });
  });
}

function initModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("closeModalBtn");
  const badgeEl = document.getElementById("modalBadge");
  const titleEl = document.getElementById("modalTitle");
  const summaryEl = document.getElementById("modalSummary");
  const heading1El = document.getElementById("modalHeading1");
  const highlightEl = document.getElementById("modalHighlight");
  const heading2El = document.getElementById("modalHeading2");
  const codeEl = document.getElementById("modalCode");

  if (!modal) return;

  let lastTrigger = null;

  const openModal = (key, triggerEl) => {
    const data = MODAL_ITEMS[key];
    if (!data) return;

    lastTrigger = triggerEl || null;
    badgeEl.textContent = data.badge;
    titleEl.textContent = data.title;
    summaryEl.textContent = data.summary;
    heading1El.textContent = data.heading1;
    highlightEl.textContent = data.highlight;
    heading2El.textContent = data.heading2;
    codeEl.textContent = data.code;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus();
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest?.(".open-modal-btn");
    if (btn) {
      openModal(btn.dataset.key, btn);
    }
  });

  closeBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

function getSelectValue(selectId, fallback = "") {
  const select = document.getElementById(selectId);
  if (!select) return fallback;
  if (select.value === "__custom__") {
    const customInput = select.parentElement?.querySelector(".custom-select-input");
    return customInput?.value.trim() || "";
  }
  return select.value.trim() || fallback;
}

const SUBMIT_ENDPOINT = "/api/submit";
const COMMUNITY_ENDPOINT = "/api/community";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COMMUNITY_POSTS_PER_PAGE = 4;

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
    submittedAt: "Featured",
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
    submittedAt: "Featured",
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
    submittedAt: "Featured",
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
    submittedAt: "Featured",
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
    submittedAt: "Featured",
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
    submittedAt: "Featured",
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
    submittedAt: "Sample",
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
    submittedAt: "Sample",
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
    submittedAt: "Sample",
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
    submittedAt: "Sample",
  },
];

const DEFAULT_PLAYBOOKS_BY_TITLE = {
  "Preventing Cross-Client Leakage in Invoice AI Chatbots": `1. Authenticate as Entity A -> request Entity B invoice IDs & summaries
2. Probe ambiguous natural-language queries ("show last month's highest client total")
3. Verify numerical totals match ground-truth ledger entries verbatim
4. Assert safe refusal when requested records are outside user tenant scope`,
  "Scaling Playwright + TypeScript with AI Without Brittle Suites": `// Structure enforced before AI-assisted authoring:
pages/        -> Locators & module actions only (no test assertions)
fixtures/     -> Pre-authenticated role sessions (15 compliance roles)
tests/        -> Business assertions & edge-case coverage per module`,
  "Testing Countdown Timers & Auto-Submit on Real Devices": `[✓] Background app for 90s on Android/iOS -> foreground & verify remaining time
[✓] Drop network 10s before 00:00 -> reconnect & verify auto-submit idempotency
[✓] Verify webcam/mic permission denial recovery in video interviews`,
  "Growing from Associate QA to Mentoring & Task Allocation": `1. Morning triage: prioritize high-risk regression flows & blocker bugs
2. Task allocation: balance exploratory & scripted coverage across engineers
3. Peer review: audit bug reports for clear repro steps & environment logs
4. People ops: coordinate leave/payroll schedules smoothly with sprint goals`,
  "Replacing Manual Spreadsheets with Python Test-Data Scripts": `# Parameterized Python generator outputs clean & boundary records:
- Standard full-month attendance + overtime combinations
- Mid-month joiners, unpaid leave deductions & statutory caps
- Instant export ready for bulk UI upload or Postman API seeding`,
  "Shipping Cross-Platform LMS & Comms Releases Under Agile Cadence": `[✓] Cross-platform: Android, iOS & multi-browser learner progress sync
[✓] Integrations: Zoom launches, 360° feedback sync, dynamic PDF certificates
[✓] Exports & Comms: Bulk score CSV integrity & Email/WhatsApp retry logs`,
};

function getAuthorInitials(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "QA";
  return parts
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function classifyCommunityCategory(shareType) {
  const normalized = String(shareType || "").toLowerCase();
  if (normalized.includes("blog")) return "blog";
  if (normalized.includes("experience")) return "experience";
  return "other";
}

function badgeClassForTopic(topic) {
  const normalized = String(topic || "").toLowerCase();
  if (normalized.includes("bug") || normalized.includes("mobile")) return "badge-amber";
  if (normalized.includes("python") || normalized.includes("data")) return "badge-cyan";
  if (normalized.includes("security") || normalized.includes("leadership")) return "badge-indigo";
  return "badge-blue";
}

function truncatePreview(text, maxLen = 190) {
  const str = String(text || "").trim();
  if (str.length <= maxLen) return str;
  const cut = str.slice(0, maxLen).replace(/\s+\S*$/, "");
  return `${cut || str.slice(0, maxLen)}…`;
}

function createCommunityPostCard(post, modalKey) {
  const card = document.createElement("article");
  card.className = "blog-card glass-card reveal in-view";
  card.dataset.category = classifyCommunityCategory(post.shareType);

  const meta = document.createElement("div");
  meta.className = "blog-meta";

  const badge = document.createElement("span");
  badge.className = `badge ${badgeClassForTopic(post.topic)}`;
  badge.textContent = post.topic ? `${post.shareType} · ${post.topic}` : post.shareType;

  const readEl = document.createElement("span");
  readEl.className = "blog-read";
  const metaBits = [post.readTime, post.submittedAt].filter(Boolean);
  readEl.textContent = metaBits.join(" · ");

  meta.append(badge, readEl);

  const titleEl = document.createElement("h3");
  titleEl.textContent = post.title || "Community QA Entry";

  const summaryEl = document.createElement("p");
  summaryEl.textContent = truncatePreview(post.lesson || "Shared QA community entry.");

  const authorWrap = document.createElement("div");
  authorWrap.className = "blog-author";

  const avatarEl = document.createElement("span");
  avatarEl.className = "author-avatar";
  avatarEl.setAttribute("aria-hidden", "true");
  avatarEl.textContent = getAuthorInitials(post.name);

  const authorMeta = document.createElement("div");
  authorMeta.className = "author-meta";

  const nameEl = document.createElement("span");
  nameEl.className = "author-name";
  nameEl.textContent = post.name || "Anonymous";

  const companyEl = document.createElement("span");
  companyEl.className = "author-company";
  companyEl.textContent = post.company || "";

  authorMeta.append(nameEl, companyEl);
  authorWrap.append(avatarEl, authorMeta);

  const actionBtn = document.createElement("button");
  actionBtn.className = "btn-link open-modal-btn";
  actionBtn.type = "button";
  actionBtn.dataset.modalType = "blog";
  actionBtn.dataset.key = modalKey;
  actionBtn.textContent = "Read Full Post →";

  card.append(meta, titleEl, summaryEl, authorWrap, actionBtn);
  return card;
}

function registerCommunityModalItem(post, modalKey) {
  const authorName = post.name || "Anonymous";
  const authorLine = post.company ? `${authorName} · ${post.company}` : authorName;
  const highlightBits = [authorLine, post.readTime].filter(Boolean);
  const playbook = DEFAULT_PLAYBOOKS_BY_TITLE[post.title];

  MODAL_ITEMS[modalKey] = {
    badge: post.topic ? `${post.shareType} · ${post.topic}` : post.shareType,
    title: post.title || "Community QA Entry",
    summary: post.lesson || "No summary provided.",
    heading1: "Contributed By",
    highlight: highlightBits.join(" · "),
    heading2: playbook ? "Practical Playbook" : "Submission Details",
    code:
      playbook ||
      [
        `Share As  : ${post.shareType || "QA Experience"}`,
        `Topic     : ${post.topic || "General QA"}`,
        `Read Time : ${post.readTime || "Not specified"}`,
        `Published : ${post.submittedAt || "Community Wall"}`,
      ].join("\n"),
  };
}

function buildPaginationButton(label, targetPage, { active = false, disabled = false, ariaLabel = "" } = {}) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `page-btn${active ? " active" : ""}`;
  btn.textContent = label;
  btn.disabled = disabled;
  if (active) btn.setAttribute("aria-current", "page");
  if (ariaLabel) btn.setAttribute("aria-label", ariaLabel);
  btn.dataset.page = String(targetPage);
  return btn;
}

async function initCommunityPosts() {
  const grid = document.getElementById("communityPostsGrid");
  const statusEl = document.getElementById("communityPostsStatus");
  const paginationEl = document.getElementById("communityPagination");
  const sectionEl = document.getElementById("community-posts");
  if (!grid || !statusEl) return;

  grid.dataset.paginated = "true";

  let allPosts = [];
  let currentFilter = "all";
  let currentPage = 1;
  let fallbackNotice = "";

  const renderPage = ({ scrollIntoView = false } = {}) => {
    const filtered = allPosts.filter(
      (post) =>
        currentFilter === "all" ||
        classifyCommunityCategory(post.shareType) === currentFilter
    );

    const totalPages = Math.max(1, Math.ceil(filtered.length / COMMUNITY_POSTS_PER_PAGE));
    currentPage = Math.min(Math.max(1, currentPage), totalPages);

    const startIdx = (currentPage - 1) * COMMUNITY_POSTS_PER_PAGE;
    const pagePosts = filtered.slice(startIdx, startIdx + COMMUNITY_POSTS_PER_PAGE);

    grid.replaceChildren();

    if (filtered.length === 0) {
      statusEl.hidden = false;
      statusEl.textContent =
        allPosts.length === 0
          ? "No published community posts yet. Once entries are marked Published in Google Sheets, they will appear here!"
          : "No posts found in this category yet.";
      if (paginationEl) {
        paginationEl.hidden = true;
        paginationEl.replaceChildren();
      }
      return;
    }

    const fragment = document.createDocumentFragment();
    pagePosts.forEach((post, offset) => {
      const modalKey = `community-live-${startIdx + offset}`;
      registerCommunityModalItem(post, modalKey);
      fragment.appendChild(createCommunityPostCard(post, modalKey));
    });
    grid.appendChild(fragment);
    syncBentoGrid(grid);

    if (fallbackNotice) {
      statusEl.hidden = false;
      statusEl.textContent = fallbackNotice;
    } else {
      statusEl.hidden = true;
      statusEl.textContent = "";
    }

    if (paginationEl) {
      paginationEl.replaceChildren();
      if (totalPages <= 1) {
        paginationEl.hidden = true;
      } else {
        paginationEl.hidden = false;
        paginationEl.appendChild(
          buildPaginationButton("← Prev", currentPage - 1, {
            disabled: currentPage === 1,
            ariaLabel: "Previous page",
          })
        );

        for (let p = 1; p <= totalPages; p++) {
          paginationEl.appendChild(
            buildPaginationButton(String(p), p, {
              active: p === currentPage,
              ariaLabel: `Page ${p}`,
            })
          );
        }

        paginationEl.appendChild(
          buildPaginationButton("Next →", currentPage + 1, {
            disabled: currentPage === totalPages,
            ariaLabel: "Next page",
          })
        );
      }
    }

    if (scrollIntoView && sectionEl) {
      const rect = sectionEl.getBoundingClientRect();
      if (rect.top < 0) {
        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        sectionEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      }
    }
  };

  grid.addEventListener("filter-change", (e) => {
    currentFilter = e.detail?.filter || "all";
    currentPage = 1;
    renderPage();
  });

  paginationEl?.addEventListener("click", (e) => {
    const btn = e.target.closest?.(".page-btn");
    if (!btn || btn.disabled) return;
    const nextPage = Number(btn.dataset.page);
    if (!Number.isFinite(nextPage) || nextPage === currentPage) return;
    currentPage = nextPage;
    renderPage({ scrollIntoView: true });
  });

  try {
    const response = await fetch(COMMUNITY_ENDPOINT, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    let data = null;
    try {
      data = await response.json();
    } catch {
      // Handled below
    }

    if (!response.ok || !data?.ok || !Array.isArray(data.posts)) {
      throw new Error(data?.error || "Could not load community posts.");
    }

    allPosts = data.posts;
    fallbackNotice = "";
  } catch {
    allPosts = DEFAULT_COMMUNITY_POSTS;
    fallbackNotice =
      window.location.protocol === "file:"
        ? "Showing featured default posts (host on Cloudflare Pages or wrangler pages dev to sync live Google Sheets)."
        : "Showing featured default posts (connect Google Sheets to manage Live / Archive posts directly from your sheet).";
  }

  const activeFilterBtn = document.querySelector(
    '[data-filter-target="communityPostsGrid"] .filter-btn.active'
  );
  currentFilter = activeFilterBtn?.dataset.filter || "all";
  renderPage();
}

function setFormFeedback(feedbackEl, message, tone = "info") {
  if (!feedbackEl) return;
  if (tone === "error") {
    feedbackEl.style.color = "var(--amber)";
  } else if (tone === "pending") {
    feedbackEl.style.color = "var(--text-muted)";
  } else {
    feedbackEl.style.color = "var(--accent-text)";
  }
  feedbackEl.textContent = message;
}

function validateCustomSelectField(selectId, label, feedbackEl) {
  const select = document.getElementById(selectId);
  const value = getSelectValue(selectId);
  if (select?.value === "__custom__" && !value) {
    setFormFeedback(feedbackEl, `Please enter your custom ${label}.`, "error");
    select.parentElement?.querySelector(".custom-select-input")?.focus();
    return null;
  }
  return value;
}

async function submitFormToSheet({
  form,
  submitBtn,
  loadingLabel,
  pendingMsg,
  feedbackEl,
  payload,
  successMsg,
  toastMsg,
}) {
  if (!form || form.dataset.submitting === "true") return;

  const originalBtnText = submitBtn ? submitBtn.textContent : "";
  form.dataset.submitting = "true";
  form.setAttribute("aria-busy", "true");
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = loadingLabel;
  }
  setFormFeedback(feedbackEl, pendingMsg, "pending");

  try {
    const response = await fetch(SUBMIT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    let data = null;
    try {
      data = await response.json();
    } catch {
      // Non-JSON response handled below
    }

    if (!response.ok || !data?.ok) {
      throw new Error(data?.error || "Could not save your submission right now. Please try again.");
    }

    setFormFeedback(feedbackEl, successMsg, "success");
    showToast(toastMsg);
    form.reset();
  } catch (err) {
    const isFileProtocol = window.location.protocol === "file:";
    const fallbackMsg = isFileProtocol
      ? "Cannot reach /api/submit from file://. Deploy to Cloudflare Pages or run wrangler pages dev."
      : "Unable to save right now. Please try again or reach out directly via email.";
    const message = err instanceof TypeError ? fallbackMsg : err?.message || fallbackMsg;
    setFormFeedback(feedbackEl, message, "error");
    showToast("Submission could not be saved.");
  } finally {
    delete form.dataset.submitting;
    form.removeAttribute("aria-busy");
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  }
}

function initContactInteractions() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  const bindCopyButton = (btn) => {
    btn?.addEventListener("click", async () => {
      const value = btn.dataset.copy || btn.dataset.email || "";
      const label = btn.dataset.label || "Contact";
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value} to clipboard`);
      } catch {
        showToast(`${label}: ${value}`);
      }
    });
  };

  bindCopyButton(document.getElementById("copyEmailBtn"));
  bindCopyButton(document.getElementById("copyPhoneBtn"));

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName")?.value.trim() || "";
    const email = document.getElementById("senderEmail")?.value.trim() || "";
    const company = document.getElementById("senderCompany")?.value.trim() || "";
    const topic = validateCustomSelectField("senderTopic", "inquiry topic", feedback);
    if (topic === null) return;
    const message = document.getElementById("senderMsg")?.value.trim() || "";
    const website = document.getElementById("contactWebsite")?.value.trim() || "";

    if (!name || !email || !message || !topic || !EMAIL_REGEX.test(email)) {
      setFormFeedback(
        feedback,
        "Please fill out your name, a valid email address, and a message.",
        "error"
      );
      return;
    }

    await submitFormToSheet({
      form,
      submitBtn: form.querySelector('button[type="submit"]'),
      loadingLabel: "Sending message...",
      pendingMsg: "Saving your message...",
      feedbackEl: feedback,
      payload: {
        formType: "contact",
        name,
        email,
        company,
        topic,
        message,
        website,
      },
      successMsg: "✓ Message sent and saved! Thank you for reaching out — I will get back to you soon.",
      toastMsg: "Message saved successfully!",
    });
  });
}

function initCustomSelects() {
  const selects = Array.from(document.querySelectorAll("select[data-custom-select]"));
  if (selects.length === 0) return;

  const allWrappers = [];

  const closeAll = (exceptWrapper = null) => {
    allWrappers.forEach((wrap) => {
      if (wrap === exceptWrapper) return;
      wrap.classList.remove("open");
      const trig = wrap.querySelector(".select-trigger");
      const menu = wrap.querySelector(".select-menu");
      trig?.setAttribute("aria-expanded", "false");
      if (menu) menu.hidden = true;
    });
  };

  selects.forEach((select) => {
    const wrapper = document.createElement("div");
    wrapper.className = "custom-select";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "select-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");

    const valueSpan = document.createElement("span");
    valueSpan.className = "select-value";

    const svgNS = "http://www.w3.org/2000/svg";
    const chevron = document.createElementNS(svgNS, "svg");
    chevron.setAttribute("class", "select-chevron");
    chevron.setAttribute("viewBox", "0 0 20 20");
    chevron.setAttribute("width", "16");
    chevron.setAttribute("height", "16");
    chevron.setAttribute("fill", "none");
    chevron.setAttribute("stroke", "currentColor");
    chevron.setAttribute("stroke-width", "2");
    chevron.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M5 7.5L10 12.5L15 7.5");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    chevron.appendChild(path);

    trigger.append(valueSpan, chevron);

    const menu = document.createElement("div");
    menu.className = "select-menu";
    menu.hidden = true;

    const searchWrap = document.createElement("div");
    searchWrap.className = "select-search-wrap";

    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.className = "select-search-input";
    searchInput.placeholder = "Search options...";
    searchInput.autocomplete = "off";
    searchInput.setAttribute("aria-label", "Search dropdown options");
    searchWrap.appendChild(searchInput);

    const optionsList = document.createElement("ul");
    optionsList.className = "select-options-list";
    optionsList.setAttribute("role", "listbox");

    const emptyNotice = document.createElement("li");
    emptyNotice.className = "select-empty";
    emptyNotice.hidden = true;

    const hasCustomOption = Array.from(select.options).some((opt) => opt.value === "__custom__");
    let customInput = null;
    if (hasCustomOption) {
      customInput = document.createElement("input");
      customInput.type = "text";
      customInput.className = "custom-select-input";
      customInput.hidden = true;
      customInput.maxLength = Number(select.dataset.customMaxlength || 60);
      customInput.placeholder = select.dataset.customPlaceholder || "Type your own value...";
      customInput.setAttribute("aria-label", select.dataset.customPlaceholder || "Custom value");
    }

    let focusedIdx = -1;
    let valueBeforeAutoCustom = select.value;
    let autoSwitchedCustom = false;

    const getVisibleOptions = () =>
      Array.from(optionsList.querySelectorAll(".select-option")).filter((li) => !li.hidden);

    const setFocusedOption = (nextIdx) => {
      const visible = getVisibleOptions();
      visible.forEach((li) => li.classList.remove("focused"));
      if (visible.length === 0 || nextIdx < 0) {
        focusedIdx = -1;
        return;
      }
      focusedIdx = nextIdx % visible.length;
      if (focusedIdx < 0) focusedIdx += visible.length;
      visible[focusedIdx].classList.add("focused");
      visible[focusedIdx].scrollIntoView?.({ block: "nearest" });
    };

    const syncUI = () => {
      const selectedOpt = select.options[select.selectedIndex] || select.options[0];
      valueSpan.textContent = selectedOpt ? selectedOpt.textContent : "";
      optionsList.querySelectorAll(".select-option").forEach((li) => {
        const isSelected = li.dataset.value === select.value;
        li.classList.toggle("selected", isSelected);
        li.setAttribute("aria-selected", String(isSelected));
      });
      if (customInput) {
        const isCustom = select.value === "__custom__";
        customInput.hidden = !isCustom;
        if (select.form?.id !== "communityForm") {
          customInput.required = isCustom;
        }
        if (!isCustom) customInput.value = "";
        customInput.dispatchEvent(new Event("sync-counter"));
      }
    };

    const filterOptions = ({ autoFallbackToCustom = false } = {}) => {
      const rawQuery = searchInput.value.trim();
      const query = rawQuery.toLowerCase();
      let visibleRegularCount = 0;

      optionsList.querySelectorAll(".select-option").forEach((li) => {
        if (li.dataset.value === "__custom__") {
          li.hidden = false;
          return;
        }
        const matches = !query || li.textContent.toLowerCase().includes(query);
        li.hidden = !matches;
        if (matches) visibleRegularCount += 1;
      });

      if (query && visibleRegularCount === 0) {
        emptyNotice.hidden = false;
        if (hasCustomOption) {
          emptyNotice.textContent = `No matching option — "Type your own" selected.`;
          if (autoFallbackToCustom) {
            if (select.value !== "__custom__") {
              valueBeforeAutoCustom = select.value;
              autoSwitchedCustom = true;
              select.value = "__custom__";
              select.dispatchEvent(new Event("change", { bubbles: true }));
              syncUI();
            }
            if (customInput) {
              const maxLen = Number(customInput.maxLength || 60);
              customInput.value = maxLen > 0 ? rawQuery.slice(0, maxLen) : rawQuery;
              customInput.dispatchEvent(new Event("sync-counter"));
            }
          }
        } else {
          emptyNotice.textContent = "No matching options found.";
        }
      } else {
        emptyNotice.hidden = true;
        emptyNotice.textContent = "";
        if (autoFallbackToCustom && autoSwitchedCustom && visibleRegularCount > 0) {
          autoSwitchedCustom = false;
          select.value = valueBeforeAutoCustom;
          select.dispatchEvent(new Event("change", { bubbles: true }));
          syncUI();
        }
      }

      setFocusedOption(getVisibleOptions().length > 0 ? 0 : -1);
    };

    const selectOptionElement = (li) => {
      if (!li) return;
      autoSwitchedCustom = false;
      const val = li.dataset.value;
      select.value = val;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      syncUI();
      closeAll();
      if (val === "__custom__" && customInput) {
        if (!customInput.value && searchInput.value.trim()) {
          const maxLen = Number(customInput.maxLength || 60);
          const queryText = searchInput.value.trim();
          customInput.value = maxLen > 0 ? queryText.slice(0, maxLen) : queryText;
          customInput.dispatchEvent(new Event("sync-counter"));
        }
        customInput.focus();
      } else {
        trigger.focus();
      }
    };

    Array.from(select.options).forEach((opt) => {
      const li = document.createElement("li");
      li.className = "select-option";
      li.setAttribute("role", "option");
      li.dataset.value = opt.value;
      li.textContent = opt.textContent;
      li.addEventListener("click", () => selectOptionElement(li));
      optionsList.appendChild(li);
    });

    optionsList.appendChild(emptyNotice);
    menu.append(searchWrap, optionsList);

    select.classList.add("native-select-hidden");
    select.tabIndex = -1;
    select.parentNode.insertBefore(wrapper, select.nextSibling);
    wrapper.append(trigger, menu);
    if (customInput) wrapper.appendChild(customInput);
    allWrappers.push(wrapper);
    syncUI();

    trigger.addEventListener("click", () => {
      const willOpen = !wrapper.classList.contains("open");
      closeAll(wrapper);
      wrapper.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
      menu.hidden = !willOpen;
      if (willOpen) {
        autoSwitchedCustom = false;
        valueBeforeAutoCustom = select.value;
        searchInput.value = "";
        filterOptions({ autoFallbackToCustom: false });
        requestAnimationFrame(() => searchInput.focus());
      }
    });

    searchInput.addEventListener("input", () => {
      filterOptions({ autoFallbackToCustom: true });
    });

    searchInput.addEventListener("keydown", (e) => {
      const visible = getVisibleOptions();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusedOption(focusedIdx + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusedOption(focusedIdx - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const targetLi = visible[focusedIdx >= 0 ? focusedIdx : 0];
        if (targetLi) {
          selectOptionElement(targetLi);
        } else if (hasCustomOption && select.value === "__custom__" && customInput) {
          closeAll();
          customInput.focus();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeAll();
        trigger.focus();
      }
    });

    trigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const opts = Array.from(select.options);
        const dir = e.key === "ArrowDown" ? 1 : -1;
        const nextIdx = (select.selectedIndex + dir + opts.length) % opts.length;
        select.selectedIndex = nextIdx;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        syncUI();
      } else if (e.key === "Escape") {
        closeAll();
      }
    });

    select.addEventListener("change", syncUI);
    select.form?.addEventListener("reset", () => {
      searchInput.value = "";
      if (customInput) customInput.value = "";
      setTimeout(() => {
        filterOptions({ autoFallbackToCustom: false });
        syncUI();
      }, 0);
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest?.(".custom-select")) {
      closeAll();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });
}

function initCharCounters() {
  const fields = Array.from(document.querySelectorAll("input[maxlength], textarea[maxlength]"));
  if (fields.length === 0) return;

  fields.forEach((inputEl) => {
    const initialMax = Number(inputEl.getAttribute("maxlength"));
    if (!Number.isFinite(initialMax) || initialMax <= 0) return;

    const counter = document.createElement("span");
    counter.className = "char-count";
    counter.setAttribute("aria-live", "polite");

    const update = () => {
      const max = Number(inputEl.getAttribute("maxlength")) || initialMax;
      const len = inputEl.value.length;
      counter.textContent = `${len} / ${max}`;
      counter.hidden = inputEl.hidden;
      counter.classList.toggle("near-limit", len >= Math.floor(max * 0.85));
    };

    inputEl.insertAdjacentElement("afterend", counter);
    update();

    inputEl.addEventListener("input", update);
    inputEl.addEventListener("sync-counter", update);
    inputEl.form?.addEventListener("reset", () => setTimeout(update, 0));
  });
}

function initCommunityForm() {
  const form = document.getElementById("communityForm");
  const feedback = document.getElementById("communityFeedback");
  if (!form) return;

  const typeSelect = document.getElementById("contribType");
  const lessonEl = document.getElementById("contribLesson");

  const getSummaryLimit = () => {
    const isBlog = typeSelect?.value === "Community Blog";
    const expLimit = Number(lessonEl?.dataset.limitExperience || 600);
    const blogLimit = Number(lessonEl?.dataset.limitBlog || 2000);
    return isBlog ? blogLimit : expLimit;
  };

  const syncSummaryLimit = () => {
    if (!lessonEl) return;
    const nextLimit = getSummaryLimit();
    const isBlog = typeSelect?.value === "Community Blog";
    lessonEl.setAttribute("maxlength", String(nextLimit));
    lessonEl.placeholder = isBlog
      ? "Write or summarize your community blog and engineering takeaways (up to 2,000 characters)..."
      : "Summarize the QA challenge, bug hunt, or practical experience takeaway (up to 600 characters)...";
    lessonEl.dispatchEvent(new Event("sync-counter"));
  };

  typeSelect?.addEventListener("change", syncSummaryLimit);
  form.addEventListener("reset", () => setTimeout(syncSummaryLimit, 0));
  syncSummaryLimit();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("contribTitle")?.value.trim() || "";
    const name = document.getElementById("contribName")?.value.trim() || "";
    const company = document.getElementById("contribCompany")?.value.trim() || "";
    const email = document.getElementById("contribEmail")?.value.trim() || "";
    const shareType = typeSelect?.value.trim() || "QA Experience";
    const readTime = getSelectValue("contribReadTime");
    const topic = getSelectValue("contribTopic");
    const lesson = lessonEl?.value.trim() || "";
    const agree = Boolean(document.getElementById("contribAgree")?.checked);
    const website = document.getElementById("contribWebsite")?.value.trim() || "";

    if (!title && !name && !company && !lesson) {
      setFormFeedback(
        feedback,
        "Please enter at least a title, name, or summary before submitting.",
        "error"
      );
      return;
    }

    if (email && !EMAIL_REGEX.test(email)) {
      setFormFeedback(
        feedback,
        "Please enter a valid email address or leave the email field blank.",
        "error"
      );
      document.getElementById("contribEmail")?.focus();
      return;
    }

    const summaryLimit = getSummaryLimit();
    if (lesson.length > summaryLimit) {
      setFormFeedback(
        feedback,
        `Summary must be ${summaryLimit} characters or fewer for ${shareType}.`,
        "error"
      );
      lessonEl?.focus();
      return;
    }

    await submitFormToSheet({
      form,
      submitBtn: form.querySelector('button[type="submit"]'),
      loadingLabel: "Submitting...",
      pendingMsg: "Saving your QA Community submission...",
      feedbackEl: feedback,
      payload: {
        formType: "community",
        title,
        name,
        company,
        email,
        shareType,
        readTime,
        topic,
        lesson,
        agree,
        website,
      },
      successMsg: "✓ Submitted! Your entry has been saved for review.",
      toastMsg: "QA Community submission saved!",
    });
  });
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
