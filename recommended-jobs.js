(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const SAVED_STORAGE_KEY = "smarthire_saved_jobs_v1";
  const APPLIED_STORAGE_KEY = "smarthire_applied_jobs_v1";

  // Auth Session Guard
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
      id: "razorpay-frontend",
      title: "Staff Frontend Engineer – Design Systems",
      company: "Razorpay",
      companyAbout: "FinTech • Payments & banking infrastructure • 3,200+ employees",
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
      skills: ["React", "TypeScript", "Design Systems", "Web Perf", "CSS", "Accessibility"],
      logoBg: "#EEF6FF",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M14.5 3L6 21h4.2l8.3-18h-4z" fill="#3395FF"/><path d="M10.5 13L7 21h3.5l2.8-6.2L10.5 13z" fill="#072654"/></svg>`
    },
    {
      id: "browserstack-fe",
      title: "Software Engineer – Frontend Platform",
      company: "BrowserStack",
      companyAbout: "SaaS & Cloud • Global app & browser testing platform • 1,400+ employees",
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
      skills: ["React", "JavaScript", "TypeScript", "WebSockets", "CSS"],
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#F97316"/><circle cx="12" cy="12" r="4.5" fill="#FFFFFF"/><circle cx="12" cy="12" r="2" fill="#0F172A"/></svg>`
    },
    {
      id: "postman-backend",
      title: "Senior Distributed Systems Engineer",
      company: "Postman",
      companyAbout: "SaaS & Cloud • API platform used by 30M+ developers • 1,200+ employees",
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
      skills: ["Node.js", "TypeScript", "Kafka", "AWS", "APIs"],
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#FF6C37"/><path d="M8 14l7-5-2 7-2-2-3 0z" fill="#FFFFFF"/></svg>`
    },
    {
      id: "swiggy-genai",
      title: "Applied Scientist – GenAI & Search",
      company: "Swiggy",
      companyAbout: "AI & Data • Consumer delivery & quick commerce • 5,500+ employees",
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
      skills: ["LLMs", "PyTorch", "Semantic Search", "Python", "RAG", "Vector DBs"],
      logoBg: "#FFF4ED",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.8 2 5 5 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-4-2.8-7-7-7z" fill="#FC8019"/><circle cx="12" cy="9" r="2.6" fill="#FFFFFF"/></svg>`
    },
    {
      id: "cred-design",
      title: "Principal Product Designer",
      company: "CRED",
      companyAbout: "FinTech • High-trust credit & consumer rewards ecosystem • 1,100+ employees",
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
      skills: ["Motion UI", "Design Systems", "Figma", "Prototyping", "CSS"],
      logoBg: "#F1F5F9",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 4h14v9c0 4.2-3 7.5-7 8.8C8 20.5 5 17.2 5 13V4z" stroke="#0F172A" stroke-width="2.2"/><path d="M9 10.5L12 13l4-4" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      id: "flipkart-sde2",
      title: "Software Development Engineer II – Supply Chain",
      company: "Flipkart",
      companyAbout: "Consumer Tech • India's leading e-commerce marketplace • 14,000+ employees",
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
      skills: ["Java", "Spring Boot", "Kafka", "MySQL", "APIs"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="4" fill="#2874F0"/><path d="M9 16V8h6M9 12h4.5" stroke="#FFE500" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    {
      id: "zepto-pm",
      title: "Lead Product Manager – Quick Commerce",
      company: "Zepto",
      companyAbout: "Consumer Tech • 10-minute delivery across Tier-1 cities • 2,500+ employees",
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
      skills: ["Consumer Product", "Growth", "Pricing", "SQL", "Experimentation"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#4C1D95"/><path d="M8 8.5h8L8.5 15.5H16" stroke="#FF3269" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "zerodha-go",
      title: "Senior Systems Engineer (Go & Postgres)",
      company: "Zerodha",
      companyAbout: "FinTech • India's largest retail brokerage platform • 1,200+ employees",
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
      skills: ["Go", "PostgreSQL", "Distributed Systems", "Linux", "APIs"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 6h16L8 18h12" stroke="#387ED1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "freshworks-sre",
      title: "Staff Platform & Cloud Security Engineer",
      company: "Freshworks",
      companyAbout: "SaaS & Cloud • Global customer & IT software suite • 4,800+ employees",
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
      skills: ["Kubernetes", "AWS", "Terraform", "Zero Trust", "Linux"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3a9 9 0 1 0 9 9V3h-9z" fill="#10B981"/><circle cx="12" cy="12" r="3.2" fill="#FFFFFF"/></svg>`
    },
    {
      id: "zomato-analyst",
      title: "Data Analyst – Marketplace Intelligence",
      company: "Zomato",
      companyAbout: "Consumer Tech • Food discovery, dining & logistics network • 6,000+ employees",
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
      skills: ["SQL", "Python", "dbt", "Experimentation"],
      logoBg: "#FFF1F2",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#E23744"/><path d="M7.5 8.5h9l-9 7h9" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "phonepe-ops",
      title: "Lead Merchant Operations & Strategy",
      company: "PhonePe",
      companyAbout: "FinTech • Digital payments network serving 500M+ users • 4,500+ employees",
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
      skills: ["Operations", "SQL", "Analytics", "Merchant Growth"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#5F259F"/><path d="M10 17V7.5h3.2a2.8 2.8 0 0 1 0 5.6H10" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      id: "meesho-contract-ui",
      title: "Contract Product Designer – Seller App",
      company: "Meesho",
      companyAbout: "Consumer Tech • Social & value e-commerce across Bharat • 1,800+ employees",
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
      skills: ["Figma", "Mobile UX", "Vernacular UI", "Research", "CSS"],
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

  // Derive candidate profile signals safely
  function extractCandidateSignals(u) {
    const roleHint = (u.preferredRoles || u.targetRole || u.designation || "").trim();
    let skillsText = (u.skills || "").trim();

    if (!skillsText && roleHint) {
      const low = roleHint.toLowerCase();
      if (low.includes("frontend") || low.includes("ui") || low.includes("react")) {
        skillsText = "React, TypeScript, Design Systems, JavaScript, CSS, Web Perf";
      } else if (low.includes("data") || low.includes("ai") || low.includes("ml")) {
        skillsText = "Python, SQL, PyTorch, NLP, Experimentation";
      } else if (low.includes("product")) {
        skillsText = "Consumer Product, Growth, SQL, Experimentation, Figma";
      } else {
        skillsText = "TypeScript, Node.js, JavaScript, SQL, APIs, AWS";
      }
    }

    const skillsList = skillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const hasSignals = Boolean(
      skillsList.length > 0 ||
      roleHint ||
      u.resumeFileName ||
      u.preferredLocations ||
      u.workMode
    );

    const prefLocRaw = (u.preferredLocations || u.location || u.city || "Bengaluru").trim();
    const prefLocations = prefLocRaw
      .split(/[,/|]+/)
      .map((l) => l.trim().toLowerCase())
      .filter(Boolean);

    const prefWorkMode = (u.workMode || "Hybrid, Remote").toLowerCase();
    const expStr = (u.experience || (roleHint.toLowerCase().includes("staff") ? "8+ yrs" : "5-8 yrs")).toLowerCase();

    // Parse INR salary number if user saved one (e.g. "32" or "₹35 LPA")
    const salMatches = String(u.expectedSalary || "30").match(/\d+/g);
    const expectedLpa = salMatches ? Number(salMatches[0]) : 30;

    return {
      hasSignals,
      roleHint: roleHint || "Software & Product Roles",
      skillsList,
      skillsLower: skillsList.map((s) => s.toLowerCase()),
      prefLocations,
      prefLocDisplay: prefLocRaw || "Bengaluru / Remote",
      prefWorkMode,
      expStr,
      expectedLpa,
      hasResume: Boolean(u.resumeFileName)
    };
  }

  function mapExperienceBand(expStr) {
    if (expStr.includes("8") || expStr.includes("staff") || expStr.includes("principal")) return "8+ yrs";
    if (expStr.includes("5") || expStr.includes("6") || expStr.includes("7")) return "5-8 yrs";
    if (expStr.includes("2") || expStr.includes("3") || expStr.includes("4")) return "2-5 yrs";
    return "0-2 yrs";
  }

  function evaluateRecommendation(job, signals) {
    const matchingSkills = [];
    const missingSkills = [];

    job.skills.forEach((req) => {
      const reqLow = req.toLowerCase();
      const matched = signals.skillsLower.some(
        (cs) => cs === reqLow || cs.includes(reqLow) || reqLow.includes(cs)
      );
      if (matched) matchingSkills.push(req);
      else missingSkills.push(req);
    });

    // 1. Skill & Resume Overlap (50 pts)
    const skillRatio = job.skills.length > 0 ? matchingSkills.length / job.skills.length : 0;
    const skillPts = Math.round(skillRatio * 50);

    // 2. Experience Band Fit (20 pts)
    const candidateBand = mapExperienceBand(signals.expStr);
    const order = ["0-2 yrs", "2-5 yrs", "5-8 yrs", "8+ yrs"];
    const bandDiff = Math.abs(order.indexOf(candidateBand) - order.indexOf(job.experience));
    const expPts = bandDiff === 0 ? 20 : bandDiff === 1 ? 13 : 5;

    // 3. Location & Work Mode Fit (15 pts)
    const locMatch = signals.prefLocations.some(
      (pl) => job.location.toLowerCase().includes(pl) || pl.includes(job.location.toLowerCase()) || pl.includes("remote")
    );
    const modeMatch =
      signals.prefWorkMode.includes(job.workMode.toLowerCase()) ||
      job.workMode === "Remote";
    const locPts = (locMatch ? 8 : 2) + (modeMatch ? 7 : 2);

    // 4. Salary Alignment (15 pts)
    let salPts = 6;
    if (job.salaryMaxLpa >= signals.expectedLpa) {
      salPts = job.salaryMinLpa >= signals.expectedLpa - 6 ? 15 : 11;
    }

    // Role title affinity bonus (up to 6 pts capped at 96)
    const roleWords = signals.roleHint.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
    const titleMatch = roleWords.some((w) => job.title.toLowerCase().includes(w));
    const titleBonus = titleMatch ? 6 : 0;

    const rawScore = skillPts + expPts + locPts + salPts + titleBonus;
    const estimatedMatch = Math.min(96, Math.max(38, rawScore));

    const factors = [
      matchingSkills.length > 0
        ? `Skills overlap: ${matchingSkills.length} of ${job.skills.length} listed skills match`
        : `Adjacent stack: builds on your ${signals.roleHint} background`,
      bandDiff === 0
        ? `Experience fit: matches your ${candidateBand} seniority level`
        : `Experience range: ${job.experience} (${bandDiff === 1 ? "close adjacent tier" : "stretch or broad fit"})`,
      locMatch || modeMatch
        ? `Location & mode: aligns with ${job.location} (${job.workMode})`
        : `Work setup: ${job.location} • ${job.workMode}`,
      job.salaryMaxLpa >= signals.expectedLpa
        ? `Salary fit: ${job.salaryDisplay} meets your ₹${signals.expectedLpa}L target`
        : `Compensation band: ${job.salaryDisplay}`
    ];

    return {
      ...job,
      estimatedMatch,
      matchingSkills,
      missingSkills,
      factors
    };
  }

  const candidateSignals = extractCandidateSignals(user);
  const ALL_RECOMMENDED = candidateSignals.hasSignals
    ? JOBS_CATALOG.map((j) => evaluateRecommendation(j, candidateSignals))
        .filter((j) => j.estimatedMatch >= 46)
        .sort((a, b) => b.estimatedMatch - a.estimatedMatch)
    : [];

  const state = {
    loc: [],
    exp: [],
    minSalary: 0,
    wm: [],
    savedOnly: false,
    sortBy: "match",
    savedIds: loadSet(SAVED_STORAGE_KEY, ["swiggy-genai"]),
    appliedIds: loadSet(APPLIED_STORAGE_KEY, ["razorpay-frontend"])
  };

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const dashBackdrop = document.getElementById("dash-backdrop");
  const dashMobileBtn = document.getElementById("dash-mobile-menu-btn");
  const dashCloseBtn = document.getElementById("dash-sidebar-close");

  const rfSidebar = document.getElementById("rf-sidebar");
  const rfBackdrop = document.getElementById("rf-backdrop");
  const rfOpenMobileBtn = document.getElementById("rf-open-mobile-btn");
  const rfCloseBtn = document.getElementById("rf-close-btn");
  const rfApplyMobileBtn = document.getElementById("rf-apply-mobile-btn");
  const rfClearBtn = document.getElementById("rf-clear-btn");
  const rfCountBadge = document.getElementById("rf-count-badge");
  const rfMobileBadge = document.getElementById("rf-mobile-badge");

  const recHeading = document.getElementById("rec-heading");
  const recSubtitle = document.getElementById("rec-subtitle");
  const recExplainSummary = document.getElementById("rec-explain-summary");
  const navRecCount = document.getElementById("nav-rec-count");
  const recSavedOnlyBtn = document.getElementById("rec-saved-only-btn");
  const recSavedCount = document.getElementById("rec-saved-count");
  const recSortSelect = document.getElementById("rec-sort-select");

  const recResultsCount = document.getElementById("rec-results-count");
  const recChipsRow = document.getElementById("rec-chips-row");
  const recCardsList = document.getElementById("rec-cards-list");
  const recEmptyCard = document.getElementById("rec-empty-card");
  const recEmptyTitle = document.getElementById("rec-empty-title");
  const recEmptyDesc = document.getElementById("rec-empty-desc");
  const recEmptyResetBtn = document.getElementById("rec-empty-reset-btn");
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

  // Hydrate Sidebar & Personalized Heading
  function computeInitials(name) {
    const parts = (name || "SH").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  const displayName = user.name || user.email.split("@")[0];
  const firstName = displayName.split(" ")[0];
  document.getElementById("sidebar-user-name").textContent = displayName;
  document.getElementById("sidebar-user-email").textContent = user.email;

  const sidebarAvatar = document.getElementById("sidebar-avatar");
  if (user.photoDataUrl) {
    sidebarAvatar.innerHTML = `<img src="${user.photoDataUrl}" alt="${displayName}" />`;
  } else {
    sidebarAvatar.textContent = computeInitials(displayName);
  }

  recHeading.textContent = `Recommended Roles for ${firstName}`;
  recSubtitle.textContent = candidateSignals.hasSignals
    ? `Curated for ${candidateSignals.roleHint} • Preferred locations: ${candidateSignals.prefLocDisplay}${candidateSignals.hasResume ? ` • Resume synced (${user.resumeFileName})` : ""}.`
    : "Add skills, target roles, or upload a resume to unlock personalized AI job rankings.";

  recExplainSummary.textContent = candidateSignals.hasSignals
    ? `SmartHire estimates compatibility across ${candidateSignals.skillsList.slice(0, 4).join(", ")}${candidateSignals.skillsList.length > 4 ? " & more" : ""}, ${mapExperienceBand(candidateSignals.expStr)} experience, and INR compensation targets. Scores are illustrative estimates to help prioritize applications—not hiring guarantees.`
    : "Once your profile includes skills, experience, or a parsed resume, SmartHire calculates estimated role compatibility using transparent weighting across skills, seniority, location, and INR salary.";

  navRecCount.textContent = String(ALL_RECOMMENDED.length);

  // Mobile Sidebars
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

  function closeFilterDrawer() {
    rfSidebar.classList.remove("open");
    rfBackdrop.hidden = true;
  }

  rfOpenMobileBtn.addEventListener("click", () => {
    rfSidebar.classList.add("open");
    rfBackdrop.hidden = false;
  });
  rfCloseBtn.addEventListener("click", closeFilterDrawer);
  rfBackdrop.addEventListener("click", closeFilterDrawer);
  rfApplyMobileBtn.addEventListener("click", closeFilterDrawer);

  document.getElementById("signout-btn").addEventListener("click", () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.location.href = "login.html";
  });

  function syncFiltersFromDom() {
    state.loc = Array.from(document.querySelectorAll('input[name="loc"]:checked')).map((el) => el.value);
    state.exp = Array.from(document.querySelectorAll('input[name="exp"]:checked')).map((el) => el.value);
    const salChecked = document.querySelector('input[name="sal"]:checked');
    state.minSalary = salChecked ? Number(salChecked.value) : 0;
    state.wm = Array.from(document.querySelectorAll('input[name="wm"]:checked')).map((el) => el.value);
  }

  function resetAllFilters() {
    document.querySelectorAll('#rf-sidebar input[type="checkbox"]').forEach((el) => {
      el.checked = false;
    });
    const anySal = document.querySelector('input[name="sal"][value="0"]');
    if (anySal) anySal.checked = true;
    state.savedOnly = false;
    recSavedOnlyBtn.classList.remove("active");
    recSavedOnlyBtn.setAttribute("aria-pressed", "false");
    syncFiltersFromDom();
    render();
  }

  function filterAndSortJobs() {
    let list = ALL_RECOMMENDED.filter((job) => {
      if (state.savedOnly && !state.savedIds.has(job.id)) return false;
      if (state.loc.length > 0 && !state.loc.includes(job.location)) return false;
      if (state.exp.length > 0 && !state.exp.includes(job.experience)) return false;
      if (state.minSalary > 0 && job.salaryMaxLpa < state.minSalary) return false;
      if (state.wm.length > 0 && !state.wm.includes(job.workMode)) return false;
      return true;
    });

    if (state.sortBy === "salary") {
      list.sort((a, b) => b.salaryMaxLpa - a.salaryMaxLpa || b.estimatedMatch - a.estimatedMatch);
    } else if (state.sortBy === "newest") {
      list.sort((a, b) => a.daysAgo - b.daysAgo || b.estimatedMatch - a.estimatedMatch);
    } else {
      list.sort((a, b) => b.estimatedMatch - a.estimatedMatch);
    }

    return list;
  }

  function renderChips() {
    const chips = [];
    state.loc.forEach((v) => chips.push({ type: "loc", value: v, label: `Location: ${v}` }));
    state.exp.forEach((v) => chips.push({ type: "exp", value: v, label: `Exp: ${v}` }));
    if (state.minSalary > 0) {
      chips.push({ type: "sal", value: String(state.minSalary), label: `Salary: ₹${state.minSalary}L+` });
    }
    state.wm.forEach((v) => chips.push({ type: "wm", value: v, label: `Mode: ${v}` }));
    if (state.savedOnly) {
      chips.push({ type: "saved", value: "1", label: "Saved Only" });
    }

    const filterCount = state.loc.length + state.exp.length + (state.minSalary > 0 ? 1 : 0) + state.wm.length;
    rfCountBadge.hidden = filterCount === 0;
    rfCountBadge.textContent = String(filterCount);
    rfMobileBadge.hidden = filterCount === 0;
    rfMobileBadge.textContent = String(filterCount);

    if (chips.length === 0) {
      recChipsRow.hidden = true;
      recChipsRow.innerHTML = "";
      return;
    }

    recChipsRow.hidden = false;
    recChipsRow.innerHTML = chips
      .map(
        (c) => `
        <span class="discovery-chip">
          <span>${c.label}</span>
          <button type="button" data-remove-chip="${c.type}" data-chip-val="${c.value}" aria-label="Remove ${c.label}">×</button>
        </span>
      `
      )
      .join("");
  }

  function getTierClass(score) {
    if (score >= 80) return "tier-strong";
    if (score >= 62) return "tier-good";
    return "tier-fair";
  }

  function render() {
    recSavedCount.textContent = String(state.savedIds.size);
    renderChips();

    const filtered = filterAndSortJobs();
    recResultsCount.textContent = `${filtered.length} recommended role${filtered.length === 1 ? "" : "s"}`;

    if (filtered.length === 0) {
      recCardsList.innerHTML = "";
      recEmptyCard.hidden = false;

      if (!candidateSignals.hasSignals || ALL_RECOMMENDED.length === 0) {
        recEmptyTitle.textContent = "No personalized recommendations available yet";
        recEmptyDesc.textContent =
          "SmartHire needs at least a few skills, a target role, or an uploaded resume to estimate role matches. Complete your profile or explore all verified openings right now.";
        recEmptyResetBtn.hidden = true;
      } else {
        recEmptyTitle.textContent = "No recommended jobs match these filters";
        recEmptyDesc.textContent =
          "Your current Location, Experience, Salary, or Work Mode filters narrowed out all matched roles. Reset filters to view your top AI recommendations again.";
        recEmptyResetBtn.hidden = false;
      }
      return;
    }

    recEmptyCard.hidden = true;
    recCardsList.innerHTML = filtered
      .map((job) => {
        const isSaved = state.savedIds.has(job.id);
        const isApplied = state.appliedIds.has(job.id);
        const tierClass = getTierClass(job.estimatedMatch);

        return `
          <article class="rec-card" aria-label="${job.title} at ${job.company}">
            <div class="rec-card-head">
              <div class="rec-card-identity">
                <div class="rec-company-logo" style="background:${job.logoBg}" aria-hidden="true">${job.logoSvg}</div>
                <div>
                  <h3 class="rec-role-title">
                    <a href="seeker-job-details.html?id=${encodeURIComponent(job.id)}">${job.title}</a>
                  </h3>
                  <div class="rec-company-line">
                    <span>${job.company}</span>
                    <span class="rec-verified-badge" title="Verified SmartHire Partner">✓ Verified</span>
                    <span style="color:var(--ink-muted);font-weight:500;">• ${job.postedLabel}</span>
                  </div>
                  <p class="rec-company-about">${job.companyAbout}</p>
                </div>
              </div>

              <div class="rec-match-box ${tierClass}" title="Illustrative estimate based on skills, experience, location & salary">
                <span class="rec-match-pct">~${job.estimatedMatch}%</span>
                <span class="rec-match-label">Est. Match</span>
              </div>
            </div>

            <div class="rec-specs-row">
              <span class="rec-spec-item rec-spec-salary">${job.salaryDisplay}</span>
              <span class="rec-spec-item">• ${job.location} (${job.workMode})</span>
              <span class="rec-spec-item">• ${job.experience}</span>
              <span class="rec-spec-item">• ${job.jobType}</span>
            </div>

            <div class="rec-factors-box">
              <span class="rec-factors-title">Main Factors Behind This Estimate</span>
              <ul class="rec-factors-list">
                ${job.factors
                  .map(
                    (f) => `<li><span class="rec-factor-dot" aria-hidden="true">•</span><span>${f}</span></li>`
                  )
                  .join("")}
              </ul>
            </div>

            <div class="rec-skills-split">
              <div class="rec-skill-group">
                <span class="rec-skill-head is-match">Matching Skills (${job.matchingSkills.length})</span>
                <div class="rec-skill-tags">
                  ${
                    job.matchingSkills.length > 0
                      ? job.matchingSkills.map((s) => `<span class="rec-tag-match">✓ ${s}</span>`).join("")
                      : `<span class="rec-skill-empty-note">No direct keyword overlap yet</span>`
                  }
                </div>
              </div>

              <div class="rec-skill-group">
                <span class="rec-skill-head is-missing">Missing / Unconfirmed Skills (${job.missingSkills.length})</span>
                <div class="rec-skill-tags">
                  ${
                    job.missingSkills.length > 0
                      ? job.missingSkills.map((s) => `<span class="rec-tag-missing">○ ${s}</span>`).join("")
                      : `<span class="rec-tag-match">✓ All listed skills matched</span>`
                  }
                </div>
              </div>
            </div>

            <div class="rec-card-footer">
              <div class="rec-footer-left">
                ${
                  isApplied
                    ? `<span class="rec-applied-pill">Applied ✓</span>`
                    : `<a href="apply.html?id=${encodeURIComponent(job.id)}" class="btn btn-primary btn-sm">Apply Now</a>`
                }
                <button
                  type="button"
                  class="btn btn-outline btn-sm rec-save-btn ${isSaved ? "saved" : ""}"
                  data-save-job="${job.id}"
                  aria-pressed="${isSaved}"
                >
                  ${isSaved ? "Saved ✓" : "Save Job"}
                </button>
              </div>
              <a href="seeker-job-details.html?id=${encodeURIComponent(job.id)}" class="card-link-action">View Full Details →</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Event Listeners
  rfSidebar.addEventListener("change", () => {
    syncFiltersFromDom();
    render();
  });

  rfClearBtn.addEventListener("click", resetAllFilters);
  recEmptyResetBtn.addEventListener("click", resetAllFilters);

  recSortSelect.addEventListener("change", () => {
    state.sortBy = recSortSelect.value;
    render();
  });

  recSavedOnlyBtn.addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    recSavedOnlyBtn.classList.toggle("active", state.savedOnly);
    recSavedOnlyBtn.setAttribute("aria-pressed", String(state.savedOnly));
    render();
  });

  document.addEventListener("click", (e) => {
    const saveBtn = e.target.closest("[data-save-job]");
    if (saveBtn) {
      const id = saveBtn.dataset.saveJob;
      if (state.savedIds.has(id)) {
        state.savedIds.delete(id);
        showToast("Removed from saved jobs.");
      } else {
        state.savedIds.add(id);
        showToast("Job saved to your shortlist!");
      }
      persistSet(SAVED_STORAGE_KEY, state.savedIds);
      render();
      return;
    }

    const chipBtn = e.target.closest("[data-remove-chip]");
    if (chipBtn) {
      const type = chipBtn.dataset.removeChip;
      const val = chipBtn.dataset.chipVal;
      if (type === "saved") {
        state.savedOnly = false;
        recSavedOnlyBtn.classList.remove("active");
        recSavedOnlyBtn.setAttribute("aria-pressed", "false");
      } else if (type === "sal") {
        const anySal = document.querySelector('input[name="sal"][value="0"]');
        if (anySal) anySal.checked = true;
      } else {
        document.querySelectorAll(`input[name="${type}"]`).forEach((el) => {
          if (el.value === val) el.checked = false;
        });
      }
      syncFiltersFromDom();
      render();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDashSidebar();
      closeFilterDrawer();
    }
  });

  render();
})();
