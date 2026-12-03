(() => {
  "use strict";

  const PAGE_SIZE = 6;
  const STORAGE_KEY = "smarthire_saved_jobs_v1";

  const JOB_LISTINGS = [
    {
      id: "swiggy-genai",
      title: "Applied Scientist – GenAI & Search",
      company: "Swiggy",
      industry: "AI & Data",
      location: "Bengaluru",
      workMode: "Remote",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryMinLpa: 45,
      salaryMaxLpa: 64,
      salaryDisplay: "₹45L – ₹64L / yr",
      daysAgo: 0,
      postedLabel: "Today",
      matchScore: 98,
      skills: ["LLMs", "PyTorch", "Semantic Search", "Python", "RAG"],
      logoBg: "#FFF4ED",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.8 2 5 5 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-4-2.8-7-7-7z" fill="#FC8019"/><circle cx="12" cy="9" r="2.6" fill="#FFFFFF"/></svg>`,
      summary:
        "Architect multilingual semantic discovery and conversational ordering models serving 40M+ monthly consumers across 600+ Indian cities.",
      highlights: [
        "Fine-tune retrieval-augmented generation pipelines for regional cuisine and Instamart intent.",
        "Remote-first engineering squad with quarterly Bengaluru offsites.",
        "Direct technical deep-dive with Principal Scientist—no generic coding trivia."
      ]
    },
    {
      id: "razorpay-frontend",
      title: "Staff Frontend Engineer – Design Systems",
      company: "Razorpay",
      industry: "FinTech",
      location: "Bengaluru",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "8+ yrs",
      salaryMinLpa: 38,
      salaryMaxLpa: 52,
      salaryDisplay: "₹38L – ₹52L / yr",
      daysAgo: 1,
      postedLabel: "1 day ago",
      matchScore: 96,
      skills: ["React", "TypeScript", "Design Systems", "Web Perf", "CSS"],
      logoBg: "#EEF6FF",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M14.5 3L6 21h4.2l8.3-18h-4z" fill="#3395FF"/><path d="M10.5 13L7 21h3.5l2.8-6.2L10.5 13z" fill="#072654"/></svg>`,
      summary:
        "Lead core checkout and merchant dashboard UI architecture powering millions of daily UPI and card transactions across India.",
      highlights: [
        "Own accessibility, micro-frontend performance, and token-driven design systems across 14 squads.",
        "Includes performance bonus and vested ESOP liquidity grants.",
        "48-hour hiring manager response SLA via SmartHire."
      ]
    },
    {
      id: "zepto-pm",
      title: "Lead Product Manager – Quick Commerce",
      company: "Zepto",
      industry: "Consumer Tech",
      location: "Mumbai",
      workMode: "On-site",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryMinLpa: 42,
      salaryMaxLpa: 58,
      salaryDisplay: "₹42L – ₹58L / yr",
      daysAgo: 1,
      postedLabel: "1 day ago",
      matchScore: 94,
      skills: ["Consumer Product", "Growth", "Pricing", "SQL"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#4C1D95"/><path d="M8 8.5h8L8.5 15.5H16" stroke="#FF3269" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      summary:
        "Drive conversion, basket-size optimization, and 10-minute dark-store fulfillment intelligence across Mumbai, Delhi NCR, and Bengaluru.",
      highlights: [
        "Own P&L metrics for repeat buyer journeys and Zepto Pass retention.",
        "Collaborate directly with founders and VP Product in Lower Parel, Mumbai.",
        "Fast-track 2-round case & execution interview loop."
      ]
    },
    {
      id: "zerodha-go",
      title: "Senior Systems Engineer (Go & Postgres)",
      company: "Zerodha",
      industry: "FinTech",
      location: "Bengaluru",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryMinLpa: 28,
      salaryMaxLpa: 42,
      salaryDisplay: "₹28L – ₹42L / yr",
      daysAgo: 2,
      postedLabel: "2 days ago",
      matchScore: 93,
      skills: ["Go", "PostgreSQL", "Distributed Systems", "Linux", "Redis"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 6h16L8 18h12" stroke="#387ED1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      summary:
        "Build ultra-reliable order-routing and ledger reconciliation services handling peak NSE/BSE market opens for 15M+ retail investors.",
      highlights: [
        "FOSS-friendly engineering culture with minimal meetings and deep systems ownership.",
        "Zero-bloat tech stack focused on Go, Postgres, Redis, and bare-metal efficiency.",
        "Transparent cash-heavy compensation."
      ]
    },
    {
      id: "cred-design",
      title: "Principal Product Designer",
      company: "CRED",
      industry: "FinTech",
      location: "Bengaluru",
      workMode: "On-site",
      jobType: "Full-time",
      experience: "8+ yrs",
      salaryMinLpa: 36,
      salaryMaxLpa: 48,
      salaryDisplay: "₹36L – ₹48L / yr",
      daysAgo: 0,
      postedLabel: "Today",
      matchScore: 92,
      skills: ["Motion UI", "Design Craft", "Figma", "Prototyping"],
      logoBg: "#F1F5F9",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M5 4h14v9c0 4.2-3 7.5-7 8.8C8 20.5 5 17.2 5 13V4z" stroke="#0F172A" stroke-width="2.2"/><path d="M9 10.5L12 13l4-4" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/></svg>`,
      summary:
        "Shape tactile, high-trust financial interfaces and signature micro-interactions for CRED’s credit, UPI, and wealth experiences.",
      highlights: [
        "Work directly with motion engineers and brand directors in Indiranagar, Bengaluru.",
        "High-autonomy studio culture with dedicated prototyping sprints.",
        "Family medical cover + wellness & learning stipend."
      ]
    },
    {
      id: "freshworks-sre",
      title: "Staff Platform & Cloud Security Engineer",
      company: "Freshworks",
      industry: "SaaS & Cloud",
      location: "Chennai",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "8+ yrs",
      salaryMinLpa: 34,
      salaryMaxLpa: 49,
      salaryDisplay: "₹34L – ₹49L / yr",
      daysAgo: 3,
      postedLabel: "3 days ago",
      matchScore: 91,
      skills: ["Kubernetes", "AWS", "Terraform", "Zero Trust"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 3a9 9 0 1 0 9 9V3h-9z" fill="#10B981"/><circle cx="12" cy="12" r="3.2" fill="#FFFFFF"/></svg>`,
      summary:
        "Scale multi-region Kubernetes clusters and automated compliance guardrails supporting 65,000+ global SaaS customers.",
      highlights: [
        "Lead 99.99% reliability SLOs and FinOps cloud optimization across AWS regions.",
        "Flexible hybrid policy plus RSU equity grants.",
        "Direct mentoring across platform reliability guilds."
      ]
    },
    {
      id: "postman-backend",
      title: "Senior Distributed Systems Engineer",
      company: "Postman",
      industry: "SaaS & Cloud",
      location: "Bengaluru",
      workMode: "Remote",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryMinLpa: 40,
      salaryMaxLpa: 56,
      salaryDisplay: "₹40L – ₹56L / yr",
      daysAgo: 2,
      postedLabel: "2 days ago",
      matchScore: 95,
      skills: ["Node.js", "TypeScript", "Kafka", "AWS", "APIs"],
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#FF6C37"/><path d="M8 14l7-5-2 7-2-2-3 0z" fill="#FFFFFF"/></svg>`,
      summary:
        "Build real-time API collaboration sync and high-throughput telemetry pipelines used by 30M+ developers worldwide.",
      highlights: [
        "Remote-friendly engineering culture with home-office setup allowance.",
        "Collaborate with product architects across Bengaluru and San Francisco.",
        "Competitive base + global equity package."
      ]
    },
    {
      id: "flipkart-sde2",
      title: "Software Development Engineer II – Supply Chain",
      company: "Flipkart",
      industry: "Consumer Tech",
      location: "Bengaluru",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "2-5 yrs",
      salaryMinLpa: 26,
      salaryMaxLpa: 36,
      salaryDisplay: "₹26L – ₹36L / yr",
      daysAgo: 5,
      postedLabel: "5 days ago",
      matchScore: 90,
      skills: ["Java", "Spring Boot", "Kafka", "MySQL", "Microservices"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="4" fill="#2874F0"/><path d="M9 16V8h6M9 12h4.5" stroke="#FFE500" stroke-width="2.2" stroke-linecap="round"/></svg>`,
      summary:
        "Design resilient warehouse routing and Big Billion Days scale inventory services delivering millions of shipments daily.",
      highlights: [
        "Solve peak-traffic concurrency challenges at India’s largest e-commerce scale.",
        "Structured mentorship and fast-track SDE-III promotion rubric.",
        "Comprehensive medical & relocation support."
      ]
    },
    {
      id: "phonepe-ops",
      title: "Lead Merchant Operations & Strategy",
      company: "PhonePe",
      industry: "FinTech",
      location: "Pune",
      workMode: "Remote",
      jobType: "Contract",
      experience: "2-5 yrs",
      salaryMinLpa: 18,
      salaryMaxLpa: 26,
      salaryDisplay: "₹18L – ₹26L / yr",
      daysAgo: 4,
      postedLabel: "4 days ago",
      matchScore: 88,
      skills: ["Operations", "SQL", "Analytics", "Merchant Growth"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#5F259F"/><path d="M10 17V7.5h3.2a2.8 2.8 0 0 1 0 5.6H10" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>`,
      summary:
        "Optimize merchant onboarding, fraud telemetry, and SmartSpeaker logistics across Tier-2 and Tier-3 Indian markets.",
      highlights: [
        "12-month renewable contract with path to full-time conversion.",
        "Remote flexibility with quarterly Pune / Bengaluru syncs.",
        "Direct impact on 40M+ offline merchants."
      ]
    },
    {
      id: "zomato-analyst",
      title: "Data Analyst – Marketplace Intelligence",
      company: "Zomato",
      industry: "Consumer Tech",
      location: "Gurugram",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "2-5 yrs",
      salaryMinLpa: 19,
      salaryMaxLpa: 28,
      salaryDisplay: "₹19L – ₹28L / yr",
      daysAgo: 6,
      postedLabel: "6 days ago",
      matchScore: 89,
      skills: ["SQL", "Python", "dbt", "Experimentation", "Tableau"],
      logoBg: "#FFF1F2",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#E23744"/><path d="M7.5 8.5h9l-9 7h9" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      summary:
        "Build marketplace demand-supply forecasting dashboards and A/B pricing experiments across food delivery and District.",
      highlights: [
        "Collaborate with city growth heads and ML pricing teams in Gurugram.",
        "High-ownership analytics stack powered by Snowflake and dbt.",
        "Fast 10-day interview turnaround."
      ]
    },
    {
      id: "ather-embedded",
      title: "Firmware & Embedded Systems Engineer",
      company: "Ather Energy",
      industry: "EV & Mobility",
      location: "Bengaluru",
      workMode: "On-site",
      jobType: "Full-time",
      experience: "2-5 yrs",
      salaryMinLpa: 20,
      salaryMaxLpa: 30,
      salaryDisplay: "₹20L – ₹30L / yr",
      daysAgo: 10,
      postedLabel: "10 days ago",
      matchScore: 87,
      skills: ["Embedded C", "RTOS", "CAN Bus", "Linux", "IoT"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" fill="#059669"/></svg>`,
      summary:
        "Develop real-time battery management telemetry and OTA dashboard firmware for Ather’s next-generation electric scooters.",
      highlights: [
        "Hands-on hardware-in-loop lab testing at Ather’s Bengaluru R&D facility.",
        "Work on India’s largest connected two-wheeler EV telemetry fleet.",
        "Includes EV purchase benefits and ESOPs."
      ]
    },
    {
      id: "groww-ml-intern",
      title: "AI & Quantitative Engineering Intern",
      company: "Groww",
      industry: "AI & Data",
      location: "Bengaluru",
      workMode: "On-site",
      jobType: "Internship",
      experience: "0-2 yrs",
      salaryMinLpa: 6,
      salaryMaxLpa: 10,
      salaryDisplay: "₹6L – ₹10L / yr (₹65k/mo)",
      daysAgo: 3,
      postedLabel: "3 days ago",
      matchScore: 86,
      skills: ["Python", "PyTorch", "Pandas", "NLP", "SQL"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#00D09C"/><path d="M7 14l4-4 3 3 4-5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      summary:
        "6-month pre-placement internship building investor-intent NLP classifiers and financial literacy assistants for 10M+ active users.",
      highlights: [
        "High PPO (Pre-Placement Offer) conversion rate for 2026/2027 graduates.",
        "Mentorship from senior ML engineers in Bellandur, Bengaluru.",
        "Stipend ₹65,000/month + free meals and housing assistance."
      ]
    },
    {
      id: "browserstack-fe",
      title: "Software Engineer – Frontend Platform",
      company: "BrowserStack",
      industry: "SaaS & Cloud",
      location: "Mumbai",
      workMode: "Remote",
      jobType: "Full-time",
      experience: "0-2 yrs",
      salaryMinLpa: 16,
      salaryMaxLpa: 24,
      salaryDisplay: "₹16L – ₹24L / yr",
      daysAgo: 14,
      postedLabel: "14 days ago",
      matchScore: 91,
      skills: ["React", "JavaScript", "TypeScript", "WebSockets", "CSS"],
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#F97316"/><circle cx="12" cy="12" r="4.5" fill="#FFFFFF"/><circle cx="12" cy="12" r="2" fill="#0F172A"/></svg>`,
      summary:
        "Build low-latency live device streaming consoles and real-time test observability dashboards used by 50,000+ engineering teams.",
      highlights: [
        "Great early-career growth track with bi-annual compensation reviews.",
        "Remote across India or hybrid in Mumbai.",
        "Deep exposure to WebRTC and browser internals."
      ]
    },
    {
      id: "meesho-contract-ui",
      title: "Contract Product Designer – Seller App",
      company: "Meesho",
      industry: "Consumer Tech",
      location: "Hyderabad",
      workMode: "Remote",
      jobType: "Contract",
      experience: "2-5 yrs",
      salaryMinLpa: 15,
      salaryMaxLpa: 22,
      salaryDisplay: "₹15L – ₹22L / yr",
      daysAgo: 21,
      postedLabel: "21 days ago",
      matchScore: 85,
      skills: ["Figma", "Mobile UX", "Vernacular UI", "User Research"],
      logoBg: "#FDF2F8",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#F43397"/><path d="M7 16V8l5 5 5-5v8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      summary:
        "Simplify vernacular catalog listing and payout tracking workflows for 1.5M+ small-business entrepreneurs across Bharat.",
      highlights: [
        "6-month flexible remote contract with extension option.",
        "Conduct real user studies with Tier-2/3 sellers.",
        "Fast portfolio-first review process."
      ]
    }
  ];

  // Load saved jobs from localStorage
  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (_) {
      // Fallback safely if storage is restricted
    }
    return new Set(["swiggy-genai"]);
  }

  function persistSavedIds(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch (_) {
      // Ignore storage failures in private browsing
    }
  }

  const state = {
    query: "",
    skills: "",
    location: "",
    experience: [],
    minSalaryLpa: 0,
    jobType: [],
    workMode: [],
    industry: [],
    datePosted: "all",
    sortBy: "match",
    savedOnly: false,
    page: 1,
    savedIds: loadSavedIds()
  };

  // DOM References
  const headerEl = document.getElementById("site-header");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const searchForm = document.getElementById("jobs-search-form");
  const queryInput = document.getElementById("filter-query");
  const skillsInput = document.getElementById("filter-skills");
  const locationInput = document.getElementById("filter-location");

  const filtersSidebar = document.getElementById("filters-sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const mobileFilterOpenBtn = document.getElementById("mobile-filter-open");
  const mobileFilterCloseBtn = document.getElementById("mobile-filter-close");
  const mobileApplyFiltersBtn = document.getElementById("mobile-apply-filters-btn");
  const sidebarResetBtn = document.getElementById("sidebar-reset-btn");
  const sidebarFilterCount = document.getElementById("sidebar-filter-count");
  const mobileFilterBadge = document.getElementById("mobile-filter-badge");

  const savedOnlyToggle = document.getElementById("saved-only-toggle");
  const savedCountBadge = document.getElementById("saved-count-badge");
  const sortSelect = document.getElementById("sort-select");

  const resultsCountEl = document.getElementById("results-count");
  const resultsSubtextEl = document.getElementById("results-subtext");
  const activeChipsRow = document.getElementById("active-chips-row");
  const resultsListEl = document.getElementById("results-list");
  const emptyResultsCard = document.getElementById("empty-results-card");
  const emptyResetFiltersBtn = document.getElementById("empty-reset-filters-btn");
  const emptyClearSavedBtn = document.getElementById("empty-clear-saved-btn");

  const paginationBar = document.getElementById("pagination-bar");
  const prevPageBtn = document.getElementById("prev-page-btn");
  const nextPageBtn = document.getElementById("next-page-btn");
  const pageNumbersEl = document.getElementById("page-numbers");

  const jobModal = document.getElementById("job-modal");
  const jobModalContent = document.getElementById("job-modal-content");
  const authModal = document.getElementById("auth-modal");
  const authTitle = document.getElementById("auth-modal-title");
  const authSubtitle = document.getElementById("auth-modal-subtitle");
  const authNameGroup = document.getElementById("auth-name-group");
  const authSubmitBtn = document.getElementById("auth-submit-btn");
  const authForm = document.getElementById("auth-form");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  // Hydrate initial search from URL parameters (?q=...&loc=...)
  const params = new URLSearchParams(window.location.search);
  if (params.get("q")) {
    state.query = params.get("q");
    queryInput.value = state.query;
  }
  if (params.get("skills")) {
    state.skills = params.get("skills");
    skillsInput.value = state.skills;
  }
  if (params.get("loc")) {
    state.location = params.get("loc");
    locationInput.value = state.location;
  }

  // Scroll header elevation
  window.addEventListener(
    "scroll",
    () => {
      headerEl.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  // Mobile header nav
  mobileMenuBtn.addEventListener("click", () => {
    const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
    mobileDrawer.hidden = expanded;
  });

  // Mobile Filter Drawer Controls
  function openMobileFilters() {
    filtersSidebar.classList.add("open");
    sidebarBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeMobileFilters() {
    filtersSidebar.classList.remove("open");
    sidebarBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  mobileFilterOpenBtn.addEventListener("click", openMobileFilters);
  mobileFilterCloseBtn.addEventListener("click", closeMobileFilters);
  mobileApplyFiltersBtn.addEventListener("click", closeMobileFilters);
  sidebarBackdrop.addEventListener("click", closeMobileFilters);

  // Filtering + Sorting Logic
  function getFilteredAndSortedJobs() {
    const q = state.query.trim().toLowerCase();
    const sk = state.skills.trim().toLowerCase();
    const loc = state.location.trim().toLowerCase();

    const skillTokens = sk
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const filtered = JOB_LISTINGS.filter((job) => {
      if (state.savedOnly && !state.savedIds.has(job.id)) {
        return false;
      }

      if (q) {
        const matchesQ =
          job.title.toLowerCase().includes(q) ||
          job.company.toLowerCase().includes(q) ||
          job.industry.toLowerCase().includes(q) ||
          job.skills.some((s) => s.toLowerCase().includes(q));
        if (!matchesQ) return false;
      }

      if (skillTokens.length > 0) {
        const jobSkillsLower = job.skills.map((s) => s.toLowerCase());
        const matchesAllTokens = skillTokens.every(
          (tok) =>
            jobSkillsLower.some((s) => s.includes(tok)) ||
            job.title.toLowerCase().includes(tok)
        );
        if (!matchesAllTokens) return false;
      }

      if (loc) {
        const matchesLoc =
          job.location.toLowerCase().includes(loc) ||
          job.workMode.toLowerCase().includes(loc);
        if (!matchesLoc) return false;
      }

      if (state.experience.length > 0 && !state.experience.includes(job.experience)) {
        return false;
      }

      if (state.minSalaryLpa > 0 && job.salaryMaxLpa < state.minSalaryLpa) {
        return false;
      }

      if (state.jobType.length > 0 && !state.jobType.includes(job.jobType)) {
        return false;
      }

      if (state.workMode.length > 0 && !state.workMode.includes(job.workMode)) {
        return false;
      }

      if (state.industry.length > 0 && !state.industry.includes(job.industry)) {
        return false;
      }

      if (state.datePosted !== "all") {
        const maxDays = Number(state.datePosted);
        if (job.daysAgo > maxDays) return false;
      }

      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      switch (state.sortBy) {
        case "recent":
          return a.daysAgo - b.daysAgo || b.matchScore - a.matchScore;
        case "salary-desc":
          return b.salaryMaxLpa - a.salaryMaxLpa || b.salaryMinLpa - a.salaryMinLpa;
        case "salary-asc":
          return a.salaryMinLpa - b.salaryMinLpa || a.salaryMaxLpa - b.salaryMaxLpa;
        case "match":
        default:
          return b.matchScore - a.matchScore;
      }
    });

    return filtered;
  }

  function countActiveSidebarFilters() {
    return (
      state.experience.length +
      (state.minSalaryLpa > 0 ? 1 : 0) +
      state.jobType.length +
      state.workMode.length +
      state.industry.length +
      (state.datePosted !== "all" ? 1 : 0)
    );
  }

  function renderActiveChips() {
    const chips = [];

    if (state.savedOnly) {
      chips.push({ label: "Saved Jobs Only", remove: () => { state.savedOnly = false; savedOnlyToggle.classList.remove("active"); savedOnlyToggle.setAttribute("aria-pressed", "false"); } });
    }
    if (state.query.trim()) {
      chips.push({ label: `Search: ${state.query.trim()}`, remove: () => { state.query = ""; queryInput.value = ""; } });
    }
    if (state.skills.trim()) {
      chips.push({ label: `Skills: ${state.skills.trim()}`, remove: () => { state.skills = ""; skillsInput.value = ""; } });
    }
    if (state.location.trim()) {
      chips.push({ label: `Location: ${state.location.trim()}`, remove: () => { state.location = ""; locationInput.value = ""; } });
    }

    state.experience.forEach((val) => {
      chips.push({
        label: `Exp: ${val}`,
        remove: () => {
          state.experience = state.experience.filter((v) => v !== val);
          syncInputsFromState();
        }
      });
    });

    if (state.minSalaryLpa > 0) {
      chips.push({
        label: `Min Salary: ₹${state.minSalaryLpa}L+`,
        remove: () => {
          state.minSalaryLpa = 0;
          syncInputsFromState();
        }
      });
    }

    state.jobType.forEach((val) => {
      chips.push({
        label: `Type: ${val}`,
        remove: () => {
          state.jobType = state.jobType.filter((v) => v !== val);
          syncInputsFromState();
        }
      });
    });

    state.workMode.forEach((val) => {
      chips.push({
        label: `Mode: ${val}`,
        remove: () => {
          state.workMode = state.workMode.filter((v) => v !== val);
          syncInputsFromState();
        }
      });
    });

    state.industry.forEach((val) => {
      chips.push({
        label: `Industry: ${val}`,
        remove: () => {
          state.industry = state.industry.filter((v) => v !== val);
          syncInputsFromState();
        }
      });
    });

    if (state.datePosted !== "all") {
      chips.push({
        label: `Posted: Past ${state.datePosted}d`,
        remove: () => {
          state.datePosted = "all";
          syncInputsFromState();
        }
      });
    }

    activeChipsRow.innerHTML = "";
    if (chips.length === 0) {
      activeChipsRow.hidden = true;
      return;
    }

    activeChipsRow.hidden = false;
    chips.forEach((chip) => {
      const span = document.createElement("span");
      span.className = "filter-chip";
      const text = document.createElement("span");
      text.textContent = chip.label;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", `Remove filter ${chip.label}`);
      btn.textContent = "×";
      btn.addEventListener("click", () => {
        chip.remove();
        state.page = 1;
        render();
      });
      span.append(text, btn);
      activeChipsRow.appendChild(span);
    });
  }

  function syncInputsFromState() {
    document.querySelectorAll('input[name="experience"]').forEach((el) => {
      el.checked = state.experience.includes(el.value);
    });
    document.querySelectorAll('input[name="salary"]').forEach((el) => {
      el.checked = Number(el.value) === state.minSalaryLpa;
    });
    document.querySelectorAll('input[name="jobType"]').forEach((el) => {
      el.checked = state.jobType.includes(el.value);
    });
    document.querySelectorAll('input[name="workMode"]').forEach((el) => {
      el.checked = state.workMode.includes(el.value);
    });
    document.querySelectorAll('input[name="industry"]').forEach((el) => {
      el.checked = state.industry.includes(el.value);
    });
    document.querySelectorAll('input[name="datePosted"]').forEach((el) => {
      el.checked = el.value === state.datePosted;
    });
  }

  function resetAllFilters() {
    state.query = "";
    state.skills = "";
    state.location = "";
    state.experience = [];
    state.minSalaryLpa = 0;
    state.jobType = [];
    state.workMode = [];
    state.industry = [];
    state.datePosted = "all";
    state.savedOnly = false;
    state.page = 1;

    queryInput.value = "";
    skillsInput.value = "";
    locationInput.value = "";
    savedOnlyToggle.classList.remove("active");
    savedOnlyToggle.setAttribute("aria-pressed", "false");

    syncInputsFromState();
    render();
  }

  function renderPagination(totalItems) {
    const totalPages = Math.ceil(totalItems / PAGE_SIZE);
    if (totalPages <= 1) {
      paginationBar.hidden = true;
      return;
    }

    paginationBar.hidden = false;
    if (state.page > totalPages) state.page = totalPages;

    prevPageBtn.disabled = state.page <= 1;
    nextPageBtn.disabled = state.page >= totalPages;

    pageNumbersEl.innerHTML = "";
    for (let p = 1; p <= totalPages; p++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `page-num-btn ${p === state.page ? "active" : ""}`;
      btn.textContent = String(p);
      btn.setAttribute("aria-label", `Page ${p}`);
      if (p === state.page) btn.setAttribute("aria-current", "page");
      btn.addEventListener("click", () => {
        state.page = p;
        render();
        window.scrollTo({ top: 180, behavior: "smooth" });
      });
      pageNumbersEl.appendChild(btn);
    }
  }

  function render() {
    const allFiltered = getFilteredAndSortedJobs();
    const total = allFiltered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = 1;

    const startIdx = (state.page - 1) * PAGE_SIZE;
    const pageJobs = allFiltered.slice(startIdx, startIdx + PAGE_SIZE);

    // Update Saved count & filter badges
    savedCountBadge.textContent = String(state.savedIds.size);
    const filterCount = countActiveSidebarFilters();
    sidebarFilterCount.textContent = String(filterCount);
    sidebarFilterCount.hidden = filterCount === 0;
    mobileFilterBadge.textContent = String(filterCount);
    mobileFilterBadge.hidden = filterCount === 0;

    // Results Count Header
    if (total === 0) {
      resultsCountEl.textContent = "0 jobs found";
      resultsSubtextEl.textContent = "Try adjusting your search keywords or active filters";
    } else {
      const showingFrom = startIdx + 1;
      const showingTo = Math.min(startIdx + pageJobs.length, total);
      resultsCountEl.textContent = `Showing ${showingFrom}–${showingTo} of ${total} job${total === 1 ? "" : "s"}`;
      resultsSubtextEl.textContent = state.savedOnly
        ? "Filtered to your saved SmartHire shortlist"
        : "Verified roles with upfront INR compensation bands";
    }

    renderActiveChips();

    // Render Cards or Empty State
    resultsListEl.innerHTML = "";
    if (total === 0) {
      emptyResultsCard.hidden = false;
      emptyClearSavedBtn.hidden = !state.savedOnly;
      paginationBar.hidden = true;
      return;
    }

    emptyResultsCard.hidden = true;

    pageJobs.forEach((job) => {
      const isSaved = state.savedIds.has(job.id);
      const card = document.createElement("article");
      card.className = "search-job-card";
      card.innerHTML = `
        <div class="sjc-top">
          <div class="sjc-identity">
            <div class="company-logo-box" style="background:${job.logoBg}" aria-hidden="true">
              ${job.logoSvg}
            </div>
            <div>
              <h3 class="job-title">${job.title}</h3>
              <div class="sjc-company-row">
                <span class="job-company-name">${job.company}</span>
                <span class="sjc-industry-tag">${job.industry}</span>
              </div>
            </div>
          </div>
          <span class="ai-match-badge">${job.matchScore}% AI Match</span>
        </div>

        <div class="sjc-meta-grid">
          <span class="meta-chip meta-salary">${job.salaryDisplay}</span>
          <span class="meta-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            ${job.location} • ${job.workMode}
          </span>
          <span class="meta-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${job.experience}
          </span>
          <span class="meta-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
            ${job.jobType}
          </span>
        </div>

        <p class="sjc-summary">${job.summary}</p>

        <div class="job-tags">
          ${job.skills.map((skill) => `<span class="skill-tag">${skill}</span>`).join("")}
        </div>

        <div class="sjc-bottom">
          <span class="posted-time">Posted ${job.postedLabel}</span>
          <div class="sjc-card-actions">
            <button
              type="button"
              class="save-text-btn ${isSaved ? "saved" : ""}"
              data-save-job="${job.id}"
              aria-pressed="${isSaved}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
              </svg>
              <span>${isSaved ? "Saved" : "Save Job"}</span>
            </button>
            <a href="job-details.html?id=${encodeURIComponent(job.id)}" class="btn btn-primary btn-sm">
              View Details
            </a>
          </div>
        </div>
      `;
      resultsListEl.appendChild(card);
    });

    renderPagination(total);
  }

  // Event Listeners: Search Bar
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.query = queryInput.value;
    state.skills = skillsInput.value;
    state.location = locationInput.value;
    state.page = 1;
    render();
  });

  // Live typing convenience (debounced lightly)
  let searchDebounce = null;
  [queryInput, skillsInput, locationInput].forEach((input) => {
    input.addEventListener("input", () => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        state.query = queryInput.value;
        state.skills = skillsInput.value;
        state.location = locationInput.value;
        state.page = 1;
        render();
      }, 180);
    });
  });

  // Sidebar Checkbox & Radio Events
  filtersSidebar.addEventListener("change", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement)) return;

    if (target.name === "experience") {
      state.experience = Array.from(
        document.querySelectorAll('input[name="experience"]:checked')
      ).map((el) => el.value);
    } else if (target.name === "salary") {
      state.minSalaryLpa = Number(target.value);
    } else if (target.name === "jobType") {
      state.jobType = Array.from(
        document.querySelectorAll('input[name="jobType"]:checked')
      ).map((el) => el.value);
    } else if (target.name === "workMode") {
      state.workMode = Array.from(
        document.querySelectorAll('input[name="workMode"]:checked')
      ).map((el) => el.value);
    } else if (target.name === "industry") {
      state.industry = Array.from(
        document.querySelectorAll('input[name="industry"]:checked')
      ).map((el) => el.value);
    } else if (target.name === "datePosted") {
      state.datePosted = target.value;
    }

    state.page = 1;
    render();
  });

  // Saved Jobs Toggle
  savedOnlyToggle.addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    savedOnlyToggle.classList.toggle("active", state.savedOnly);
    savedOnlyToggle.setAttribute("aria-pressed", String(state.savedOnly));
    state.page = 1;
    render();
  });

  // Sort Select
  sortSelect.addEventListener("change", () => {
    state.sortBy = sortSelect.value;
    state.page = 1;
    render();
  });

  // Pagination Prev / Next
  prevPageBtn.addEventListener("click", () => {
    if (state.page > 1) {
      state.page -= 1;
      render();
      window.scrollTo({ top: 180, behavior: "smooth" });
    }
  });

  nextPageBtn.addEventListener("click", () => {
    state.page += 1;
    render();
    window.scrollTo({ top: 180, behavior: "smooth" });
  });

  // Reset buttons
  sidebarResetBtn.addEventListener("click", resetAllFilters);
  emptyResetFiltersBtn.addEventListener("click", resetAllFilters);
  emptyClearSavedBtn.addEventListener("click", () => {
    state.savedOnly = false;
    savedOnlyToggle.classList.remove("active");
    savedOnlyToggle.setAttribute("aria-pressed", "false");
    state.page = 1;
    render();
  });

  // Card Action Delegation (Save Job, View Details, Auth, Toast)
  document.addEventListener("click", (event) => {
    const saveBtn = event.target.closest("[data-save-job]");
    if (saveBtn) {
      const id = saveBtn.dataset.saveJob;
      if (state.savedIds.has(id)) {
        state.savedIds.delete(id);
        showToast("Removed from saved jobs.");
      } else {
        state.savedIds.add(id);
        showToast("Job saved to your shortlist.");
      }
      persistSavedIds(state.savedIds);
      render();
      return;
    }

    const viewBtn = event.target.closest("[data-view-job]");
    if (viewBtn) {
      openJobDetailModal(viewBtn.dataset.viewJob);
      return;
    }

    const authTrigger = event.target.closest("[data-open-auth]");
    if (authTrigger) {
      openAuthModal(authTrigger.dataset.openAuth);
      return;
    }

    const toastTrigger = event.target.closest("[data-toast]");
    if (toastTrigger) {
      event.preventDefault();
      showToast(toastTrigger.dataset.toast);
      return;
    }

    if (event.target.matches("[data-close-modal]") || event.target === jobModal || event.target === authModal) {
      jobModal.hidden = true;
      authModal.hidden = true;
    }
  });

  // Job Details Modal
  function openJobDetailModal(jobId) {
    const job = JOB_LISTINGS.find((item) => item.id === jobId);
    if (!job) return;
    const isSaved = state.savedIds.has(job.id);

    jobModalContent.innerHTML = `
      <div class="modal-header">
        <span class="section-eyebrow">${job.company} • ${job.industry} • ${job.matchScore}% AI Match</span>
        <h3 id="job-modal-title">${job.title}</h3>
        <p>${job.location} (${job.workMode}) • ${job.experience} • ${job.jobType} • <strong class="mono">${job.salaryDisplay}</strong></p>
      </div>
      <p style="margin-top: 18px; color: var(--ink-secondary); font-size: 15px;">${job.summary}</p>
      <ul class="job-modal-list">
        ${job.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
      <div class="job-tags" style="margin-bottom: 22px;">
        ${job.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
      </div>
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <button type="button" class="btn btn-primary" id="modal-apply-btn">1-Click Smart Apply</button>
        <button type="button" class="btn btn-outline" id="modal-save-btn">${isSaved ? "Saved ✓" : "Save Job"}</button>
        <button type="button" class="btn btn-ghost" data-close-modal>Close</button>
      </div>
    `;

    jobModal.hidden = false;

    document.getElementById("modal-apply-btn").addEventListener("click", () => {
      jobModal.hidden = true;
      showToast(`Application submitted to ${job.company}!`);
    });

    document.getElementById("modal-save-btn").addEventListener("click", () => {
      if (state.savedIds.has(job.id)) {
        state.savedIds.delete(job.id);
        showToast("Removed from saved jobs.");
      } else {
        state.savedIds.add(job.id);
        showToast("Job saved to your shortlist.");
      }
      persistSavedIds(state.savedIds);
      render();
      openJobDetailModal(job.id);
    });
  }

  // Auth Modal
  function setAuthMode(mode) {
    const isSignup = mode === "signup";
    document.querySelectorAll(".auth-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.authMode === mode);
    });
    authTitle.textContent = isSignup ? "Create Your SmartHire Profile" : "Welcome Back";
    authSubtitle.textContent = isSignup
      ? "Get matched with verified Indian roles and upfront INR salary bands."
      : "Sign in to view your personalized AI role matches.";
    authNameGroup.hidden = !isSignup;
    authSubmitBtn.textContent = isSignup ? "Create Free Account" : "Sign In to SmartHire";
  }

  function openAuthModal(mode = "login") {
    setAuthMode(mode);
    authModal.hidden = false;
  }

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
  });

  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("auth-email").value.trim();
    authModal.hidden = true;
    authForm.reset();
    showToast(`Signed in as ${email}.`);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      jobModal.hidden = true;
      authModal.hidden = true;
      closeMobileFilters();
    }
  });

  // Initial Render
  render();
})();
