(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const SAVED_STORAGE_KEY = "smarthire_saved_jobs_v1";
  const APPLIED_STORAGE_KEY = "smarthire_applied_jobs_v1";
  const PAGE_SIZE = 5;

  // Session Guard
  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user || user.accountType !== "seeker") {
    window.location.href = "login.html";
    return;
  }

  const JOBS_CATALOG = [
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
      relevance: 98,
      skills: ["LLMs", "PyTorch", "Semantic Search", "Python", "RAG"],
      logoBg: "#FFF4ED",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.8 2 5 5 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-4-2.8-7-7-7z" fill="#FC8019"/><circle cx="12" cy="9" r="2.6" fill="#FFFFFF"/></svg>`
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
      relevance: 96,
      skills: ["React", "TypeScript", "Design Systems", "Web Perf", "CSS"],
      logoBg: "#EEF6FF",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M14.5 3L6 21h4.2l8.3-18h-4z" fill="#3395FF"/><path d="M10.5 13L7 21h3.5l2.8-6.2L10.5 13z" fill="#072654"/></svg>`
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
      relevance: 95,
      skills: ["Node.js", "TypeScript", "Kafka", "AWS", "APIs"],
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#FF6C37"/><path d="M8 14l7-5-2 7-2-2-3 0z" fill="#FFFFFF"/></svg>`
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
      relevance: 94,
      skills: ["Consumer Product", "Growth", "Pricing", "SQL"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#4C1D95"/><path d="M8 8.5h8L8.5 15.5H16" stroke="#FF3269" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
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
      relevance: 93,
      skills: ["Go", "PostgreSQL", "Distributed Systems", "Linux"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 6h16L8 18h12" stroke="#387ED1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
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
      relevance: 92,
      skills: ["Motion UI", "Design Craft", "Figma", "Prototyping"],
      logoBg: "#F1F5F9",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 4h14v9c0 4.2-3 7.5-7 8.8C8 20.5 5 17.2 5 13V4z" stroke="#0F172A" stroke-width="2.2"/><path d="M9 10.5L12 13l4-4" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/></svg>`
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
      relevance: 91,
      skills: ["Kubernetes", "AWS", "Terraform", "Zero Trust"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3a9 9 0 1 0 9 9V3h-9z" fill="#10B981"/><circle cx="12" cy="12" r="3.2" fill="#FFFFFF"/></svg>`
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
      relevance: 91,
      skills: ["React", "JavaScript", "TypeScript", "WebSockets"],
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#F97316"/><circle cx="12" cy="12" r="4.5" fill="#FFFFFF"/><circle cx="12" cy="12" r="2" fill="#0F172A"/></svg>`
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
      relevance: 90,
      skills: ["Java", "Spring Boot", "Kafka", "MySQL"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="4" fill="#2874F0"/><path d="M9 16V8h6M9 12h4.5" stroke="#FFE500" stroke-width="2.2" stroke-linecap="round"/></svg>`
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
      relevance: 89,
      skills: ["SQL", "Python", "dbt", "Experimentation"],
      logoBg: "#FFF1F2",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#E23744"/><path d="M7.5 8.5h9l-9 7h9" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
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
      relevance: 88,
      skills: ["Operations", "SQL", "Analytics", "Merchant Growth"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#5F259F"/><path d="M10 17V7.5h3.2a2.8 2.8 0 0 1 0 5.6H10" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>`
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
      relevance: 87,
      skills: ["Embedded C", "RTOS", "CAN Bus", "Linux"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" fill="#059669"/></svg>`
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
      relevance: 86,
      skills: ["Python", "PyTorch", "Pandas", "NLP"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#00D09C"/><path d="M7 14l4-4 3 3 4-5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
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
      relevance: 85,
      skills: ["Figma", "Mobile UX", "Vernacular UI", "Research"],
      logoBg: "#FDF2F8",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#F43397"/><path d="M7 16V8l5 5 5-5v8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    }
  ];

  function loadSet(key, fallback = []) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (_) {}
    return new Set(fallback);
  }

  function persistSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  const state = {
    query: "",
    location: "",
    exp: [],
    minSalary: 0,
    wm: [],
    jt: [],
    ind: [],
    dp: "all",
    sortBy: "relevance",
    savedOnly: false,
    page: 1,
    savedIds: loadSet(SAVED_STORAGE_KEY, ["swiggy-genai"]),
    appliedIds: loadSet(APPLIED_STORAGE_KEY, ["razorpay-frontend"])
  };

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const dashBackdrop = document.getElementById("dash-backdrop");
  const dashMobileBtn = document.getElementById("dash-mobile-menu-btn");
  const dashCloseBtn = document.getElementById("dash-sidebar-close");

  const dfSidebar = document.getElementById("df-sidebar");
  const dfBackdrop = document.getElementById("df-backdrop");
  const dfOpenMobileBtn = document.getElementById("df-open-mobile-btn");
  const dfCloseBtn = document.getElementById("df-close-btn");
  const dfApplyMobileBtn = document.getElementById("df-apply-mobile-btn");
  const dfClearBtn = document.getElementById("df-clear-btn");
  const dfCountBadge = document.getElementById("df-count-badge");
  const dfMobileBadge = document.getElementById("df-mobile-badge");

  const searchForm = document.getElementById("disc-search-form");
  const queryInput = document.getElementById("disc-query");
  const locationInput = document.getElementById("disc-location");
  const savedOnlyBtn = document.getElementById("saved-only-btn");
  const savedCountPill = document.getElementById("saved-count-pill");
  const sortSelect = document.getElementById("disc-sort-select");

  const resultsCountEl = document.getElementById("disc-results-count");
  const chipsRowEl = document.getElementById("disc-chips-row");
  const cardsListEl = document.getElementById("disc-cards-list");
  const emptyCardEl = document.getElementById("disc-empty-card");
  const emptyResetBtn = document.getElementById("disc-empty-reset-btn");

  const paginationEl = document.getElementById("disc-pagination");
  const prevBtn = document.getElementById("disc-prev-btn");
  const nextBtn = document.getElementById("disc-next-btn");
  const pageNumbersEl = document.getElementById("disc-page-numbers");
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

  // Hydrate Sidebar Candidate Info
  function computeInitials(name) {
    const parts = (name || "SH").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  const displayName = user.name || user.email.split("@")[0];
  document.getElementById("sidebar-user-name").textContent = displayName;
  document.getElementById("sidebar-user-email").textContent = user.email;
  const sidebarAvatar = document.getElementById("sidebar-avatar");
  if (user.photoDataUrl) {
    sidebarAvatar.innerHTML = `<img src="${user.photoDataUrl}" alt="${displayName}" />`;
  } else {
    sidebarAvatar.textContent = computeInitials(displayName);
  }

  // Dashboard Sidebar Mobile Drawer
  function closeDashSidebar() {
    sidebar.classList.remove("open");
    dashBackdrop.hidden = true;
  }

  dashMobileBtn.addEventListener("click", () => {
    sidebar.classList.add("open");
    dashBackdrop.hidden = false;
  });
  dashCloseBtn.addEventListener("click", closeDashSidebar);
  dashBackdrop.addEventListener("click", closeDashSidebar);

  // Filter Drawer (Mobile)
  function closeFilterDrawer() {
    dfSidebar.classList.remove("open");
    dfBackdrop.hidden = true;
  }

  dfOpenMobileBtn.addEventListener("click", () => {
    dfSidebar.classList.add("open");
    dfBackdrop.hidden = false;
  });
  dfCloseBtn.addEventListener("click", closeFilterDrawer);
  dfApplyMobileBtn.addEventListener("click", closeFilterDrawer);
  dfBackdrop.addEventListener("click", closeFilterDrawer);

  // Sign Out
  document.getElementById("signout-btn").addEventListener("click", () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.location.href = "login.html";
  });

  // Filter & Sort Logic
  function getFilteredAndSorted() {
    const q = state.query.trim().toLowerCase();
    const loc = state.location.trim().toLowerCase();

    const filtered = JOBS_CATALOG.filter((job) => {
      if (state.savedOnly && !state.savedIds.has(job.id)) return false;

      if (q) {
        const hit =
          job.title.toLowerCase().includes(q) ||
          job.company.toLowerCase().includes(q) ||
          job.industry.toLowerCase().includes(q) ||
          job.skills.some((s) => s.toLowerCase().includes(q));
        if (!hit) return false;
      }

      if (loc) {
        const locHit =
          job.location.toLowerCase().includes(loc) ||
          job.workMode.toLowerCase().includes(loc);
        if (!locHit) return false;
      }

      if (state.exp.length > 0 && !state.exp.includes(job.experience)) return false;
      if (state.minSalary > 0 && job.salaryMaxLpa < state.minSalary) return false;
      if (state.wm.length > 0 && !state.wm.includes(job.workMode)) return false;
      if (state.jt.length > 0 && !state.jt.includes(job.jobType)) return false;
      if (state.ind.length > 0 && !state.ind.includes(job.industry)) return false;
      if (state.dp !== "all" && job.daysAgo > Number(state.dp)) return false;

      return true;
    });

    filtered.sort((a, b) => {
      switch (state.sortBy) {
        case "newest":
          return a.daysAgo - b.daysAgo || b.relevance - a.relevance;
        case "salary-desc":
          return b.salaryMaxLpa - a.salaryMaxLpa || b.salaryMinLpa - a.salaryMinLpa;
        case "salary-asc":
          return a.salaryMinLpa - b.salaryMinLpa || a.salaryMaxLpa - b.salaryMaxLpa;
        case "relevance":
        default:
          return b.relevance - a.relevance;
      }
    });

    return filtered;
  }

  function countSidebarFilters() {
    return (
      state.exp.length +
      (state.minSalary > 0 ? 1 : 0) +
      state.wm.length +
      state.jt.length +
      state.ind.length +
      (state.dp !== "all" ? 1 : 0)
    );
  }

  function syncSidebarInputs() {
    document.querySelectorAll('input[name="exp"]').forEach((el) => (el.checked = state.exp.includes(el.value)));
    document.querySelectorAll('input[name="sal"]').forEach((el) => (el.checked = Number(el.value) === state.minSalary));
    document.querySelectorAll('input[name="wm"]').forEach((el) => (el.checked = state.wm.includes(el.value)));
    document.querySelectorAll('input[name="jt"]').forEach((el) => (el.checked = state.jt.includes(el.value)));
    document.querySelectorAll('input[name="ind"]').forEach((el) => (el.checked = state.ind.includes(el.value)));
    document.querySelectorAll('input[name="dp"]').forEach((el) => (el.checked = el.value === state.dp));
  }

  function resetAllFilters() {
    state.query = "";
    state.location = "";
    state.exp = [];
    state.minSalary = 0;
    state.wm = [];
    state.jt = [];
    state.ind = [];
    state.dp = "all";
    state.sortBy = "relevance";
    state.savedOnly = false;
    state.page = 1;

    queryInput.value = "";
    locationInput.value = "";
    sortSelect.value = "relevance";
    savedOnlyBtn.classList.remove("active");
    savedOnlyBtn.setAttribute("aria-pressed", "false");

    syncSidebarInputs();
    render();
  }

  function renderChips() {
    const chips = [];
    if (state.savedOnly) {
      chips.push({
        label: "Saved Jobs",
        clear: () => {
          state.savedOnly = false;
          savedOnlyBtn.classList.remove("active");
          savedOnlyBtn.setAttribute("aria-pressed", "false");
        }
      });
    }
    if (state.query.trim()) {
      chips.push({ label: `Query: ${state.query.trim()}`, clear: () => { state.query = ""; queryInput.value = ""; } });
    }
    if (state.location.trim()) {
      chips.push({ label: `Location: ${state.location.trim()}`, clear: () => { state.location = ""; locationInput.value = ""; } });
    }
    state.exp.forEach((v) => chips.push({ label: `Exp: ${v}`, clear: () => { state.exp = state.exp.filter((x) => x !== v); syncSidebarInputs(); } }));
    if (state.minSalary > 0) chips.push({ label: `Salary: ₹${state.minSalary}L+`, clear: () => { state.minSalary = 0; syncSidebarInputs(); } });
    state.wm.forEach((v) => chips.push({ label: `Mode: ${v}`, clear: () => { state.wm = state.wm.filter((x) => x !== v); syncSidebarInputs(); } }));
    state.jt.forEach((v) => chips.push({ label: `Type: ${v}`, clear: () => { state.jt = state.jt.filter((x) => x !== v); syncSidebarInputs(); } }));
    state.ind.forEach((v) => chips.push({ label: `Industry: ${v}`, clear: () => { state.ind = state.ind.filter((x) => x !== v); syncSidebarInputs(); } }));
    if (state.dp !== "all") chips.push({ label: `Posted: Past ${state.dp}d`, clear: () => { state.dp = "all"; syncSidebarInputs(); } });

    chipsRowEl.innerHTML = "";
    if (chips.length === 0) {
      chipsRowEl.hidden = true;
      return;
    }

    chipsRowEl.hidden = false;
    chips.forEach((chip) => {
      const span = document.createElement("span");
      span.className = "discovery-chip";
      const txt = document.createElement("span");
      txt.textContent = chip.label;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "×";
      btn.setAttribute("aria-label", `Remove ${chip.label}`);
      btn.addEventListener("click", () => {
        chip.clear();
        state.page = 1;
        render();
      });
      span.append(txt, btn);
      chipsRowEl.appendChild(span);
    });
  }

  function renderPagination(total) {
    const totalPages = Math.ceil(total / PAGE_SIZE);
    if (totalPages <= 1) {
      paginationEl.hidden = true;
      return;
    }

    paginationEl.hidden = false;
    if (state.page > totalPages) state.page = totalPages;

    prevBtn.disabled = state.page <= 1;
    nextBtn.disabled = state.page >= totalPages;

    pageNumbersEl.innerHTML = "";
    for (let p = 1; p <= totalPages; p++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `disc-page-btn ${p === state.page ? "active" : ""}`;
      btn.textContent = String(p);
      btn.setAttribute("aria-label", `Page ${p}`);
      btn.addEventListener("click", () => {
        state.page = p;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      pageNumbersEl.appendChild(btn);
    }
  }

  function render() {
    const all = getFilteredAndSorted();
    const total = all.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = 1;

    const start = (state.page - 1) * PAGE_SIZE;
    const pageJobs = all.slice(start, start + PAGE_SIZE);

    savedCountPill.textContent = String(state.savedIds.size);
    const fCount = countSidebarFilters();
    dfCountBadge.textContent = String(fCount);
    dfCountBadge.hidden = fCount === 0;
    dfMobileBadge.textContent = String(fCount);
    dfMobileBadge.hidden = fCount === 0;

    if (total === 0) {
      resultsCountEl.textContent = "0 jobs found";
    } else {
      resultsCountEl.textContent = `Showing ${start + 1}–${start + pageJobs.length} of ${total} jobs`;
    }

    renderChips();
    cardsListEl.innerHTML = "";

    if (total === 0) {
      emptyCardEl.hidden = false;
      paginationEl.hidden = true;
      return;
    }

    emptyCardEl.hidden = true;

    pageJobs.forEach((job) => {
      const isSaved = state.savedIds.has(job.id);
      const isApplied = state.appliedIds.has(job.id);

      const card = document.createElement("article");
      card.className = "disc-job-card";
      card.innerHTML = `
        <div class="disc-card-top">
          <div class="disc-card-identity">
            <div class="company-logo-box" style="background:${job.logoBg}" aria-hidden="true">${job.logoSvg}</div>
            <div>
              <h3 class="job-title">${job.title}</h3>
              <p class="job-company-name">${job.company} • <span style="font-weight:500;color:var(--ink-muted);">${job.industry}</span></p>
            </div>
          </div>

          <div class="disc-badges-right">
            ${
              isApplied
                ? `<span class="applied-indicator-badge">✓ Applied</span>`
                : ""
            }
            <span class="ai-match-badge">${job.relevance}% Match</span>
          </div>
        </div>

        <div class="disc-meta-row">
          <span class="meta-chip meta-salary">${job.salaryDisplay}</span>
          <span class="meta-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            ${job.location} (${job.workMode})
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

        <div class="job-tags" style="margin-top: 14px;">
          ${job.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
        </div>

        <div class="disc-card-footer">
          <span class="posted-time">Posted ${job.postedLabel}</span>
          <div class="disc-card-actions">
            <button
              type="button"
              class="save-text-btn ${isSaved ? "saved" : ""}"
              data-save-id="${job.id}"
              aria-pressed="${isSaved}"
            >
              ${isSaved ? "Saved ✓" : "Save Job"}
            </button>
            <button
              type="button"
              class="btn btn-outline btn-sm"
              data-apply-id="${job.id}"
              ${isApplied ? "disabled" : ""}
            >
              ${isApplied ? "Applied ✓" : "Quick Apply"}
            </button>
            <a href="seeker-job-details.html?id=${encodeURIComponent(job.id)}" class="btn btn-primary btn-sm">
              View Details
            </a>
          </div>
        </div>
      `;
      cardsListEl.appendChild(card);
    });

    renderPagination(total);
  }

  // Event Listeners
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.query = queryInput.value;
    state.location = locationInput.value;
    state.page = 1;
    render();
  });

  let debounceTimer = null;
  [queryInput, locationInput].forEach((inp) => {
    inp.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        state.query = queryInput.value;
        state.location = locationInput.value;
        state.page = 1;
        render();
      }, 160);
    });
  });

  dfSidebar.addEventListener("change", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement)) return;
    if (t.name === "exp") state.exp = Array.from(document.querySelectorAll('input[name="exp"]:checked')).map((el) => el.value);
    else if (t.name === "sal") state.minSalary = Number(t.value);
    else if (t.name === "wm") state.wm = Array.from(document.querySelectorAll('input[name="wm"]:checked')).map((el) => el.value);
    else if (t.name === "jt") state.jt = Array.from(document.querySelectorAll('input[name="jt"]:checked')).map((el) => el.value);
    else if (t.name === "ind") state.ind = Array.from(document.querySelectorAll('input[name="ind"]:checked')).map((el) => el.value);
    else if (t.name === "dp") state.dp = t.value;

    state.page = 1;
    render();
  });

  savedOnlyBtn.addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    savedOnlyBtn.classList.toggle("active", state.savedOnly);
    savedOnlyBtn.setAttribute("aria-pressed", String(state.savedOnly));
    state.page = 1;
    render();
  });

  sortSelect.addEventListener("change", () => {
    state.sortBy = sortSelect.value;
    state.page = 1;
    render();
  });

  prevBtn.addEventListener("click", () => {
    if (state.page > 1) {
      state.page -= 1;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  nextBtn.addEventListener("click", () => {
    state.page += 1;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  dfClearBtn.addEventListener("click", resetAllFilters);
  emptyResetBtn.addEventListener("click", resetAllFilters);

  document.addEventListener("click", (e) => {
    const saveBtn = e.target.closest("[data-save-id]");
    if (saveBtn) {
      const id = saveBtn.dataset.saveId;
      if (state.savedIds.has(id)) {
        state.savedIds.delete(id);
        showToast("Removed from saved jobs.");
      } else {
        state.savedIds.add(id);
        showToast("Saved job to your shortlist.");
      }
      persistSet(SAVED_STORAGE_KEY, state.savedIds);
      render();
      return;
    }

    const applyBtn = e.target.closest("[data-apply-id]");
    if (applyBtn) {
      const id = applyBtn.dataset.applyId;
      state.appliedIds.add(id);
      persistSet(APPLIED_STORAGE_KEY, state.appliedIds);
      render();
      showToast("Application submitted! Status updated to Applied ✓.");
    }
  });

  // Initial Render
  render();
})();
