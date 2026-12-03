(() => {
  "use strict";

  // Realistic Indian companies, INR salaries, and domain categories
  const FEATURED_JOBS = [
    {
      id: "razorpay-frontend",
      title: "Staff Frontend Engineer – Design Systems",
      company: "Razorpay",
      category: "Engineering",
      location: "Bengaluru",
      workMode: "Hybrid",
      jobType: "Full-time",
      salaryInr: "₹38L – ₹52L / yr",
      matchScore: 96,
      posted: "Posted 4h ago",
      skills: ["React", "TypeScript", "Design Systems", "Web Perf"],
      logoBg: "#EEF6FF",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M14.5 3L6 21h4.2l8.3-18h-4z" fill="#3395FF"/><path d="M10.5 13L7 21h3.5l2.8-6.2L10.5 13z" fill="#072654"/></svg>`,
      summary:
        "Lead the core checkout and merchant dashboard UI architecture powering millions of daily UPI and card transactions across India.",
      highlights: [
        "Own accessibility, micro-frontend performance, and token-driven design systems across 14 product squads.",
        "Compensation includes base salary, performance bonus, and meaningful ESOP liquidity grants.",
        "48-hour hiring team response guarantee for verified SmartHire matches."
      ]
    },
    {
      id: "swiggy-genai",
      title: "Applied Scientist – GenAI & Search",
      company: "Swiggy",
      category: "AI & Data",
      location: "Bengaluru",
      workMode: "Remote",
      jobType: "Full-time",
      salaryInr: "₹45L – ₹64L / yr",
      matchScore: 98,
      posted: "Posted 2h ago",
      skills: ["LLMs", "PyTorch", "Semantic Search", "Python"],
      logoBg: "#FFF4ED",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.8 2 5 5 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-4-2.8-7-7-7z" fill="#FC8019"/><circle cx="12" cy="9" r="2.6" fill="#FFFFFF"/></svg>`,
      summary:
        "Architect multilingual semantic discovery and conversational ordering models serving 40M+ monthly active consumers across 600+ Indian cities.",
      highlights: [
        "Fine-tune retrieval-augmented generation pipelines for regional cuisine and Instamart intent.",
        "Remote-first engineering squad with quarterly Bengaluru offsites.",
        "Direct technical deep-dive with Principal Scientist—no generic coding trivia."
      ]
    },
    {
      id: "zepto-pm",
      title: "Lead Product Manager – Quick Commerce",
      company: "Zepto",
      category: "Product",
      location: "Mumbai",
      workMode: "On-site",
      jobType: "Full-time",
      salaryInr: "₹42L – ₹58L / yr",
      matchScore: 94,
      posted: "Posted 1d ago",
      skills: ["Consumer Product", "Growth", "Pricing", "SQL"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#4C1D95"/><path d="M8 8.5h8L8.5 15.5H16" stroke="#FF3269" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      summary:
        "Drive conversion, basket-size optimization, and 10-minute dark-store fulfillment intelligence across Mumbai, Delhi NCR, and Bengaluru.",
      highlights: [
        "Own P&L metrics for high-frequency repeat buyer journeys and Zepto Pass retention.",
        "Work directly alongside founders and VP of Product in Lower Parel, Mumbai.",
        "Fast-track 2-round case & execution interview loop."
      ]
    },
    {
      id: "cred-design",
      title: "Principal Product Designer",
      company: "CRED",
      category: "Design",
      location: "Bengaluru",
      workMode: "On-site",
      jobType: "Full-time",
      salaryInr: "₹36L – ₹48L / yr",
      matchScore: 92,
      posted: "Posted 6h ago",
      skills: ["Motion UI", "Design Craft", "Figma", "Prototyping"],
      logoBg: "#F1F5F9",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M5 4h14v9c0 4.2-3 7.5-7 8.8C8 20.5 5 17.2 5 13V4z" stroke="#0F172A" stroke-width="2.2"/><path d="M9 10.5L12 13l4-4" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/></svg>`,
      summary:
        "Shape tactile, high-trust financial interfaces and signature micro-interactions for CRED’s credit, UPI, and wealth management experiences.",
      highlights: [
        "Collaborate directly with motion engineers and brand directors in Indiranagar, Bengaluru.",
        "High-autonomy studio culture with dedicated prototyping sprints.",
        "Comprehensive health cover for family + wellness & learning stipend."
      ]
    },
    {
      id: "zerodha-go",
      title: "Senior Systems Engineer (Go & Postgres)",
      company: "Zerodha",
      category: "FinTech",
      location: "Bengaluru",
      workMode: "Hybrid",
      jobType: "Full-time",
      salaryInr: "₹28L – ₹42L / yr",
      matchScore: 93,
      posted: "Posted 1d ago",
      skills: ["Go", "PostgreSQL", "Distributed Systems", "Linux"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 6h16L8 18h12" stroke="#387ED1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      summary:
        "Build ultra-reliable order-routing and ledger reconciliation services handling peak NSE/BSE market opens for 15M+ retail investors.",
      highlights: [
        "FOSS-friendly engineering culture with minimal meetings and deep systems ownership.",
        "Zero-bloat tech stack focused on Go, Postgres, Redis, and bare-metal efficiency.",
        "Transparent cash-heavy compensation with zero unnecessary bureaucracy."
      ]
    },
    {
      id: "freshworks-sre",
      title: "Staff Platform & Cloud Security Engineer",
      company: "Freshworks",
      category: "Cloud & DevOps",
      location: "Chennai",
      workMode: "Hybrid",
      jobType: "Full-time",
      salaryInr: "₹34L – ₹49L / yr",
      matchScore: 91,
      posted: "Posted 2d ago",
      skills: ["Kubernetes", "AWS", "Terraform", "Zero Trust"],
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 3a9 9 0 1 0 9 9V3h-9z" fill="#10B981"/><circle cx="12" cy="12" r="3.2" fill="#FFFFFF"/></svg>`,
      summary:
        "Scale multi-region Kubernetes clusters and automated compliance guardrails supporting 65,000+ global SaaS customers from Chennai & Hyderabad.",
      highlights: [
        "Lead reliability SLOs (99.99%) and FinOps cloud optimization across AWS regions.",
        "Flexible hybrid policy plus RSU equity grants.",
        "Direct mentoring across platform reliability guilds."
      ]
    },
    {
      id: "zomato-growth",
      title: "Senior Growth & Revenue Strategist",
      company: "Zomato",
      category: "Growth",
      location: "Gurugram",
      workMode: "Hybrid",
      jobType: "Full-time",
      salaryInr: "₹24L – ₹35L / yr",
      matchScore: 89,
      posted: "Posted 3d ago",
      skills: ["Lifecycle CRM", "Experimentation", "SQL", "Retention"],
      logoBg: "#FFF1F2",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#E23744"/><path d="M7.5 8.5h9l-9 7h9" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      summary:
        "Design high-velocity acquisition and Gold membership retention experiments across dining-out, District, and food delivery verticals.",
      highlights: [
        "Run A/B pricing and loyalty funnels impacting tens of millions of monthly transactions.",
        "Based at Zomato’s Gurugram campus with hybrid flexibility.",
        "Fast growth path into Business Unit leadership."
      ]
    },
    {
      id: "phonepe-ops",
      title: "Lead Merchant Operations & Strategy",
      company: "PhonePe",
      category: "Operations",
      location: "Pune",
      workMode: "Remote",
      jobType: "Contract / Full-time",
      salaryInr: "₹22L – ₹32L / yr",
      matchScore: 90,
      posted: "Posted 5h ago",
      skills: ["Marketplace Ops", "Analytics", "Scale Strategy", "SQL"],
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#5F259F"/><path d="M10 17V7.5h3.2a2.8 2.8 0 0 1 0 5.6H10" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>`,
      summary:
        "Optimize onboarding, fraud telemetry, and SmartSpeaker logistics for 40M+ offline merchants across Tier-2 and Tier-3 Indian markets.",
      highlights: [
        "High-impact cross-functional mandate spanning operations, product, and risk.",
        "Remote-enabled role with periodic Pune / Bengaluru team syncs.",
        "Clear KPI ownership and semi-annual performance acceleration."
      ]
    }
  ];

  // Interactive AI Showcase Personas
  const AI_PERSONAS = {
    fullstack: {
      role: "Staff Frontend Engineer",
      company: "Razorpay • Bengaluru (Hybrid)",
      salary: "₹38L – ₹52L / yr",
      score: "96% Fit",
      bars: [
        { label: "React & Design System Architecture", pct: 98 },
        { label: "INR Band Alignment (Target ₹44L)", pct: 95 },
        { label: "Fintech Scale Readiness", pct: 94 }
      ],
      tags: ["Top 3% Candidate Signal", "48h Recruiter SLA", "ESOP Verified"]
    },
    pm: {
      role: "Lead Product Manager",
      company: "Zepto • Mumbai (On-site)",
      salary: "₹42L – ₹58L / yr",
      score: "94% Fit",
      bars: [
        { label: "Consumer Funnel & P&L Ownership", pct: 96 },
        { label: "Quick-Commerce Domain Match", pct: 92 },
        { label: "Compensation & Equity Fit", pct: 94 }
      ],
      tags: ["Direct VP Intro", "Mumbai Hub", "2-Round Loop"]
    },
    ml: {
      role: "Applied Scientist – GenAI",
      company: "Swiggy • Remote (India)",
      salary: "₹45L – ₹64L / yr",
      score: "98% Fit",
      bars: [
        { label: "LLM Fine-Tuning & RAG Systems", pct: 99 },
        { label: "Search Ranking Production Scale", pct: 97 },
        { label: "Remote Flexibility Preference", pct: 100 }
      ],
      tags: ["98% Semantic Match", "Remote-First", "Fast-Track Loop"]
    }
  };

  // Application State
  const state = {
    query: "",
    location: "",
    category: "all",
    workMode: "all",
    savedIds: new Set(["swiggy-genai"])
  };

  // DOM Elements
  const headerEl = document.getElementById("site-header");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const searchForm = document.getElementById("hero-search-form");
  const queryInput = document.getElementById("search-job-title");
  const locationInput = document.getElementById("search-location");
  const jobsGrid = document.getElementById("jobs-grid");
  const jobsEmptyState = document.getElementById("jobs-empty-state");
  const jobsSummary = document.getElementById("jobs-result-summary");
  const activeFiltersBar = document.getElementById("active-filters-bar");
  const activeFilterText = document.getElementById("active-filter-text");
  const clearAllFiltersBtn = document.getElementById("clear-all-filters");
  const emptyResetBtn = document.getElementById("empty-reset-btn");
  const resetCategoryBtn = document.getElementById("reset-category-btn");
  const aiDiagnosticBody = document.getElementById("ai-diagnostic-body");

  const authModal = document.getElementById("auth-modal");
  const authTitle = document.getElementById("auth-modal-title");
  const authSubtitle = document.getElementById("auth-modal-subtitle");
  const authNameGroup = document.getElementById("auth-name-group");
  const authRoleGroup = document.getElementById("auth-role-group");
  const authSubmitBtn = document.getElementById("auth-submit-btn");
  const authForm = document.getElementById("auth-form");

  const jobModal = document.getElementById("job-modal");
  const jobModalContent = document.getElementById("job-modal-content");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // Scroll header elevation
  window.addEventListener(
    "scroll",
    () => {
      headerEl.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  // Mobile Menu Drawer
  mobileMenuBtn.addEventListener("click", () => {
    const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
    mobileDrawer.hidden = isExpanded;
  });

  mobileDrawer.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    });
  });

  // Render Job Cards
  function getFilteredJobs() {
    const q = state.query.trim().toLowerCase();
    const loc = state.location.trim().toLowerCase();

    return FEATURED_JOBS.filter((job) => {
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q));

      const matchesLoc =
        !loc ||
        job.location.toLowerCase().includes(loc) ||
        job.workMode.toLowerCase().includes(loc);

      const matchesCategory = state.category === "all" || job.category === state.category;
      const matchesWorkMode = state.workMode === "all" || job.workMode === state.workMode;

      return matchesQuery && matchesLoc && matchesCategory && matchesWorkMode;
    });
  }

  function renderJobs() {
    const filtered = getFilteredJobs();
    jobsGrid.innerHTML = "";

    const hasActiveFilter =
      state.query.trim() !== "" ||
      state.location.trim() !== "" ||
      state.category !== "all" ||
      state.workMode !== "all";

    if (hasActiveFilter) {
      const parts = [];
      if (state.query.trim()) parts.push(`“${state.query.trim()}”`);
      if (state.location.trim()) parts.push(`in ${state.location.trim()}`);
      if (state.category !== "all") parts.push(`Category: ${state.category}`);
      if (state.workMode !== "all") parts.push(`Mode: ${state.workMode}`);
      activeFilterText.textContent = `Showing ${filtered.length} role${filtered.length === 1 ? "" : "s"} for ${parts.join(" • ")}`;
      activeFiltersBar.hidden = false;
    } else {
      activeFiltersBar.hidden = true;
    }

    jobsSummary.textContent = `Showing ${filtered.length} of ${FEATURED_JOBS.length} featured roles across India with verified INR compensation bands.`;

    if (filtered.length === 0) {
      jobsEmptyState.hidden = false;
      return;
    }

    jobsEmptyState.hidden = true;

    filtered.forEach((job) => {
      const isSaved = state.savedIds.has(job.id);
      const card = document.createElement("article");
      card.className = "job-card";
      card.innerHTML = `
        <div>
          <div class="job-card-top">
            <div class="job-company-group">
              <div class="company-logo-box" style="background:${job.logoBg}" aria-hidden="true">
                ${job.logoSvg}
              </div>
              <div>
                <h3 class="job-title">${job.title}</h3>
                <p class="job-company-name">${job.company}</p>
              </div>
            </div>
            <div class="job-card-actions">
              <span class="ai-match-badge">${job.matchScore}% Match</span>
              <button
                type="button"
                class="bookmark-btn ${isSaved ? "saved" : ""}"
                data-bookmark-id="${job.id}"
                aria-label="${isSaved ? "Remove saved role" : "Save role"}: ${job.title}"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
                </svg>
              </button>
            </div>
          </div>

          <div class="job-meta-row">
            <span class="meta-chip meta-salary">${job.salaryInr}</span>
            <span class="meta-chip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              ${job.location} (${job.workMode})
            </span>
            <span class="meta-chip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              ${job.jobType}
            </span>
          </div>

          <div class="job-tags">
            ${job.skills.map((skill) => `<span class="skill-tag">${skill}</span>`).join("")}
          </div>
        </div>

        <div class="job-card-footer">
          <span class="posted-time">${job.posted}</span>
          <button type="button" class="btn btn-outline btn-sm" data-open-job="${job.id}">
            View &amp; Apply →
          </button>
        </div>
      `;
      jobsGrid.appendChild(card);
    });
  }

  function resetAllFilters() {
    state.query = "";
    state.location = "";
    state.category = "all";
    state.workMode = "all";
    queryInput.value = "";
    locationInput.value = "";

    document.querySelectorAll(".category-card").forEach((c) => c.classList.remove("active"));
    document.querySelectorAll(".filter-tab").forEach((t) => {
      const isAll = t.dataset.workMode === "all";
      t.classList.toggle("active", isAll);
      t.setAttribute("aria-selected", String(isAll));
    });
    renderJobs();
  }

  // Hero Search Bar Submit
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.query = queryInput.value;
    state.location = locationInput.value;
    renderJobs();
    document.getElementById("featured-jobs").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Trending Quick Search Chips
  document.querySelectorAll(".quick-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip.dataset.quickQuery) {
        queryInput.value = chip.dataset.quickQuery;
        state.query = chip.dataset.quickQuery;
      }
      if (chip.dataset.quickLocation) {
        locationInput.value = chip.dataset.quickLocation;
        state.location = chip.dataset.quickLocation;
      }
      renderJobs();
      document.getElementById("featured-jobs").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Category Filtering
  document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
      const selected = card.dataset.category;
      const alreadyActive = state.category === selected;
      state.category = alreadyActive ? "all" : selected;

      document.querySelectorAll(".category-card").forEach((c) => {
        c.classList.toggle("active", !alreadyActive && c.dataset.category === selected);
      });

      renderJobs();
      document.getElementById("featured-jobs").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  resetCategoryBtn.addEventListener("click", () => {
    resetAllFilters();
    document.getElementById("featured-jobs").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Work Mode Tabs
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.workMode = tab.dataset.workMode;
      document.querySelectorAll(".filter-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderJobs();
    });
  });

  clearAllFiltersBtn.addEventListener("click", resetAllFilters);
  emptyResetBtn.addEventListener("click", resetAllFilters);

  // Footer Remote shortcut
  document.querySelectorAll("[data-quick-filter-remote]").forEach((link) => {
    link.addEventListener("click", () => {
      resetAllFilters();
      state.workMode = "Remote";
      document.querySelectorAll(".filter-tab").forEach((t) => {
        const active = t.dataset.workMode === "Remote";
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderJobs();
    });
  });

  // Job Card Actions (Bookmark + Open Modal)
  document.addEventListener("click", (event) => {
    const bookmarkBtn = event.target.closest("[data-bookmark-id]");
    if (bookmarkBtn) {
      const id = bookmarkBtn.dataset.bookmarkId;
      if (state.savedIds.has(id)) {
        state.savedIds.delete(id);
        showToast("Removed from saved roles.");
      } else {
        state.savedIds.add(id);
        showToast("Saved role to your SmartHire shortlist.");
      }
      renderJobs();
      return;
    }

    const openJobBtn = event.target.closest("[data-open-job]");
    if (openJobBtn) {
      openJobDetailModal(openJobBtn.dataset.openJob);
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
    }
  });

  // AI Persona Switcher
  function renderAiPersona(key) {
    const data = AI_PERSONAS[key];
    if (!data) return;

    aiDiagnosticBody.innerHTML = `
      <div class="diag-match-box">
        <div>
          <div class="diag-role-title">${data.role}</div>
          <div class="diag-company-sub">${data.company} • ${data.salary}</div>
        </div>
        <div class="diag-score">${data.score}</div>
      </div>
      <div class="diag-metrics">
        ${data.bars
          .map(
            (bar) => `
          <div class="diag-metric-row">
            <div class="diag-metric-label">
              <span>${bar.label}</span>
              <span class="mono">${bar.pct}%</span>
            </div>
            <div class="diag-track">
              <div class="diag-fill" style="width:${bar.pct}%"></div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="diag-tags">
        ${data.tags.map((tag) => `<span class="diag-tag">${tag}</span>`).join("")}
      </div>
    `;
  }

  document.querySelectorAll(".persona-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".persona-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderAiPersona(btn.dataset.persona);
    });
  });

  document.getElementById("open-ai-matcher-btn").addEventListener("click", () => {
    openAuthModal("signup");
    showToast("Create a free profile to run AI matching on your resume.");
  });

  // Auth Modal Logic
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
    authRoleGroup.hidden = !isSignup;
    authSubmitBtn.textContent = isSignup ? "Create Free Account" : "Sign In to SmartHire";
  }

  function openAuthModal(mode = "login") {
    setAuthMode(mode);
    authModal.hidden = false;
  }

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
  });

  authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("auth-email").value.trim();
    const isSignup = !authNameGroup.hidden;
    authModal.hidden = true;
    authForm.reset();
    showToast(
      isSignup
        ? `Welcome to SmartHire! Verification link sent to ${email}.`
        : `Signed in as ${email}. AI matches updated.`
    );
  });

  // Job Detail Modal
  function openJobDetailModal(jobId) {
    const job = FEATURED_JOBS.find((item) => item.id === jobId);
    if (!job) return;

    jobModalContent.innerHTML = `
      <div class="modal-header">
        <span class="section-eyebrow">${job.company} • ${job.matchScore}% AI Match</span>
        <h3 id="job-modal-title">${job.title}</h3>
        <p>${job.location} (${job.workMode}) • ${job.jobType} • <strong class="mono">${job.salaryInr}</strong></p>
      </div>
      <p style="margin-top: 18px; color: var(--ink-secondary); font-size: 15px;">${job.summary}</p>
      <ul class="job-modal-list">
        ${job.highlights.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <div class="job-tags" style="margin-bottom: 22px;">
        ${job.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
      </div>
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <button type="button" class="btn btn-primary" id="modal-quick-apply-btn">
          1-Click Smart Apply
        </button>
        <a href="job-details.html?id=${encodeURIComponent(job.id)}" class="btn btn-outline">
          Full Job Details →
        </a>
        <button type="button" class="btn btn-ghost" data-close-modal>Close</button>
      </div>
    `;

    jobModal.hidden = false;

    const applyBtn = document.getElementById("modal-quick-apply-btn");
    applyBtn.addEventListener("click", () => {
      jobModal.hidden = true;
      showToast(`Application signal sent to ${job.company} hiring team!`);
    });
  }

  // Modal Close Controls
  document.addEventListener("click", (event) => {
    if (event.target.matches("[data-close-modal]")) {
      authModal.hidden = true;
      jobModal.hidden = true;
    }
    if (event.target === authModal) authModal.hidden = true;
    if (event.target === jobModal) jobModal.hidden = true;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      authModal.hidden = true;
      jobModal.hidden = true;
    }
  });

  // Initial Render
  renderJobs();
  renderAiPersona("fullstack");
})();
