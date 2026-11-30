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
  "exp-tenant": {
    badge: "QA Experience · AI",
    title: "Preventing Cross-Client Leakage in Invoice AI Chatbots",
    summary:
      "While testing BD Buddy (invoice intelligence chatbot across multi-entity client accounts), standard positive queries looked accurate, so we focused on boundary queries that attempted to reference neighboring entities or aggregated totals.",
    heading1: "Core Lesson Learned",
    highlight:
      "Never stop at single-tenant prompt checks for enterprise AI features: always pair expected-answer assertions with explicit cross-entity denial probes.",
    heading2: "Reusable Community Playbook",
    code: `1. Authenticate as Entity A -> request Entity B invoice IDs & summaries
2. Probe ambiguous natural-language queries ("show last month's highest client total")
3. Verify numerical totals match ground-truth ledger entries verbatim
4. Assert safe refusal when requested records are outside user tenant scope`,
  },
  "exp-pom": {
    badge: "QA Experience · Automation",
    title: "Scaling Playwright + TypeScript with AI Without Brittle Suites",
    summary:
      "Automating 500+ test cases across 5 Ezycomp compliance modules and 15 user roles using Claude Code taught us that AI productivity depends heavily on clean human-designed boundaries.",
    heading1: "Core Lesson Learned",
    highlight:
      "Keep Page Objects, role-scoped storageState fixtures, and test data strictly separate so AI-assisted script updates stay modular and reviewable in Git.",
    heading2: "Framework Guardrails",
    code: `// Structure enforced before AI-assisted authoring:
pages/        -> Locators & module actions only (no test assertions)
fixtures/     -> Pre-authenticated role sessions (15 compliance roles)
tests/        -> Business assertions & edge-case coverage per module`,
  },
  "exp-timers": {
    badge: "QA Experience · Mobile",
    title: "Testing Countdown Timers & Auto-Submit on Real Devices",
    summary:
      "Across async/live video interviews and psychometric assessments, mobile OS throttling and backgrounding often behave very differently from desktop browser tabs.",
    heading1: "Core Lesson Learned",
    highlight:
      "Always validate server-authoritative elapsed time after app backgrounding and intermittent offline transitions right before timer expiration.",
    heading2: "Device Edge-Case Playbook",
    code: `[✓] Background app for 90s on Android/iOS -> foreground & verify remaining time
[✓] Drop network 10s before 00:00 -> reconnect & verify auto-submit idempotency
[✓] Verify webcam/mic permission denial recovery in video interviews`,
  },
  "exp-lead": {
    badge: "QA Experience · Leadership",
    title: "Growing from Associate QA to Mentoring & Task Allocation",
    summary:
      "Moving from Associate QA to Quality Analyst in 6 months at Jombay and taking on test-lead responsibilities required shifting from solo ticket execution to enabling the team's overall quality cadence.",
    heading1: "Core Lesson Learned",
    highlight:
      "Clear daily task scoping, pairing on tricky defect reproductions, and shared regression checklists raise both team throughput and individual confidence.",
    heading2: "Test-Lead Daily Rhythm",
    code: `1. Morning triage: prioritize high-risk regression flows & blocker bugs
2. Task allocation: balance exploratory & scripted coverage across engineers
3. Peer review: audit bug reports for clear repro steps & environment logs
4. People ops: coordinate leave/payroll schedules smoothly with sprint goals`,
  },
  "exp-testdata": {
    badge: "QA Experience · Scripting",
    title: "Replacing Manual Spreadsheets with Python Test-Data Scripts",
    summary:
      "Testing compliance modules like Shops & Establishments, CLRA, and Factory Registers required realistic combinations of employee attendance, leave, and wage bands every sprint.",
    heading1: "Core Lesson Learned",
    highlight:
      "Investing half a day in a parameterized Python data generator saved ~70% of recurring manual prep time and uncovered boundary wage bugs missed by static files.",
    heading2: "Generator Workflow",
    code: `# Parameterized Python generator outputs clean & boundary records:
- Standard full-month attendance + overtime combinations
- Mid-month joiners, unpaid leave deductions & statutory caps
- Instant export ready for bulk UI upload or Postman API seeding`,
  },
  "exp-cross": {
    badge: "QA Experience · Release QA",
    title: "Shipping Cross-Platform LMS & Comms Releases Under Agile Cadence",
    summary:
      "Validating iDev Journey (Web, Android, iOS), Engagement Surveys, and enterprise bulk Email/WhatsApp campaigns at Jombay meant coordinating multiple integration points per release.",
    heading1: "Core Lesson Learned",
    highlight:
      "Anchor every release on risk-ranked smoke gates covering cross-platform progress sync, export accuracy, notification triggers, and campaign retry queues.",
    heading2: "Multi-System Release Checklist",
    code: `[✓] Cross-platform: Android, iOS & multi-browser learner progress sync
[✓] Integrations: Zoom launches, 360° feedback sync, dynamic PDF certificates
[✓] Exports & Comms: Bulk score CSV integrity & Email/WhatsApp retry logs`,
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

function applyCardFilter(cards, filter) {
  cards.forEach((card) => {
    const match = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("hidden", !match);
    if (match) {
      card.classList.add("in-view");
    }
  });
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
  badge.textContent = `${post.shareType} · ${post.topic}`;

  const readEl = document.createElement("span");
  readEl.className = "blog-read";
  readEl.textContent = post.submittedAt
    ? `${post.readTime} · ${post.submittedAt}`
    : post.readTime;

  meta.append(badge, readEl);

  const titleEl = document.createElement("h3");
  titleEl.textContent = post.title;

  const summaryEl = document.createElement("p");
  summaryEl.textContent = truncatePreview(post.lesson);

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
  nameEl.textContent = post.name;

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

async function initCommunityPosts() {
  const grid = document.getElementById("communityPostsGrid");
  const statusEl = document.getElementById("communityPostsStatus");
  if (!grid || !statusEl) return;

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

    const posts = data.posts;
    grid.replaceChildren();

    if (posts.length === 0) {
      statusEl.hidden = false;
      statusEl.textContent =
        "No live community posts yet. Once submitted entries are approved as Live, they will appear here!";
      return;
    }

    const fragment = document.createDocumentFragment();
    posts.forEach((post, idx) => {
      const modalKey = `community-live-${idx}`;
      const authorLine = post.company ? `${post.name} · ${post.company}` : post.name;

      MODAL_ITEMS[modalKey] = {
        badge: `${post.shareType} · ${post.topic}`,
        title: post.title,
        summary: post.lesson,
        heading1: "Contributed By",
        highlight: `${authorLine} · ${post.readTime}`,
        heading2: "Submission Metadata",
        code: [
          `Share As  : ${post.shareType}`,
          `Topic     : ${post.topic}`,
          `Read Time : ${post.readTime}`,
          `Published : ${post.submittedAt || "Community Wall"}`,
        ].join("\n"),
      };

      fragment.appendChild(createCommunityPostCard(post, modalKey));
    });

    grid.appendChild(fragment);
    statusEl.hidden = true;
    statusEl.textContent = "";

    const activeFilterBtn = document.querySelector(
      '[data-filter-target="communityPostsGrid"] .filter-btn.active'
    );
    const activeFilter = activeFilterBtn?.dataset.filter || "all";
    applyCardFilter(grid.querySelectorAll("[data-category]"), activeFilter);
  } catch {
    grid.replaceChildren();
    statusEl.hidden = false;
    statusEl.textContent =
      window.location.protocol === "file:"
        ? "Community posts load when hosted on Cloudflare Pages or wrangler pages dev."
        : "Approved community posts will appear here once Google Sheets is connected.";
  }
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

    const menu = document.createElement("ul");
    menu.className = "select-menu";
    menu.setAttribute("role", "listbox");
    menu.hidden = true;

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

    const syncUI = () => {
      const selectedOpt = select.options[select.selectedIndex] || select.options[0];
      valueSpan.textContent = selectedOpt ? selectedOpt.textContent : "";
      menu.querySelectorAll(".select-option").forEach((li) => {
        const isSelected = li.dataset.value === select.value;
        li.classList.toggle("selected", isSelected);
        li.setAttribute("aria-selected", String(isSelected));
      });
      if (customInput) {
        const isCustom = select.value === "__custom__";
        customInput.hidden = !isCustom;
        customInput.required = isCustom;
        if (!isCustom) customInput.value = "";
        customInput.dispatchEvent(new Event("sync-counter"));
      }
    };

    Array.from(select.options).forEach((opt) => {
      const li = document.createElement("li");
      li.className = "select-option";
      li.setAttribute("role", "option");
      li.dataset.value = opt.value;
      li.textContent = opt.textContent;
      li.addEventListener("click", () => {
        select.value = opt.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        syncUI();
        closeAll();
        if (opt.value === "__custom__" && customInput) {
          customInput.focus();
        } else {
          trigger.focus();
        }
      });
      menu.appendChild(li);
    });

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
      if (customInput) customInput.value = "";
      setTimeout(syncUI, 0);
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
    const max = Number(inputEl.getAttribute("maxlength"));
    if (!Number.isFinite(max) || max <= 0) return;

    const counter = document.createElement("span");
    counter.className = "char-count";
    counter.setAttribute("aria-live", "polite");

    const update = () => {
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

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("contribTitle")?.value.trim() || "";
    const name = document.getElementById("contribName")?.value.trim() || "";
    const company = document.getElementById("contribCompany")?.value.trim() || "";
    const shareType = validateCustomSelectField("contribType", "share type", feedback);
    if (shareType === null) return;
    const readTime = validateCustomSelectField("contribReadTime", "read time", feedback);
    if (readTime === null) return;
    const topic = validateCustomSelectField("contribTopic", "topic category", feedback);
    if (topic === null) return;
    const lesson = document.getElementById("contribLesson")?.value.trim() || "";
    const agreeEl = document.getElementById("contribAgree");
    const website = document.getElementById("contribWebsite")?.value.trim() || "";

    if (!title || !name || !lesson || !shareType || !topic || !readTime) {
      setFormFeedback(
        feedback,
        "Please fill out title, name, dropdown fields (including custom text if selected), and summary.",
        "error"
      );
      return;
    }

    if (!agreeEl?.checked) {
      setFormFeedback(
        feedback,
        "Please check the consent box confirming you agree to share your information.",
        "error"
      );
      agreeEl?.focus();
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
        shareType,
        readTime,
        topic,
        lesson,
        agree: true,
        website,
      },
      successMsg: "✓ Submitted! Your QA experience/blog has been saved for review.",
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
