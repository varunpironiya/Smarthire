(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const APPLIED_STORAGE_KEY = "smarthire_applied_jobs_v1";
  const APP_RECORDS_STORAGE_KEY = "smarthire_application_records_v1";

  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user || user.accountType !== "seeker") {
    window.location.href = "login.html";
    return;
  }

  const COMPANY_SVGS = {
    Razorpay: {
      bg: "#EEF6FF",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M14.5 3L6 21h4.2l8.3-18h-4z" fill="#3395FF"/><path d="M10.5 13L7 21h3.5l2.8-6.2L10.5 13z" fill="#072654"/></svg>`
    },
    Swiggy: {
      bg: "#FFF4ED",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.8 2 5 5 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-4-2.8-7-7-7z" fill="#FC8019"/><circle cx="12" cy="9" r="2.6" fill="#FFFFFF"/></svg>`
    },
    Postman: {
      bg: "#FFF7ED",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#FF6C37"/><path d="M8 14l7-5-2 7-2-2-3 0z" fill="#FFFFFF"/></svg>`
    },
    BrowserStack: {
      bg: "#FFF7ED",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#F97316"/><circle cx="12" cy="12" r="4.5" fill="#FFFFFF"/><circle cx="12" cy="12" r="2" fill="#0F172A"/></svg>`
    },
    Flipkart: {
      bg: "#EFF6FF",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="4" fill="#2874F0"/><path d="M9 16V8h6M9 12h4.5" stroke="#FFE500" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    Zomato: {
      bg: "#FFF1F2",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#E23744"/><path d="M7.5 8.5h9l-9 7h9" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    Zerodha: {
      bg: "#EFF6FF",
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 6h16L8 18h12" stroke="#387ED1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    }
  };

  const DEFAULT_LOGO = {
    bg: "#EEF2FF",
    svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#4F46E5"/><path d="M8 12h8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/></svg>`
  };

  const SEEDED_APPLICATIONS = [
    {
      id: "razorpay-frontend",
      refId: "SH-2026-8412",
      title: "Staff Frontend Engineer – Design Systems",
      company: "Razorpay",
      location: "Bengaluru • Hybrid",
      salary: "₹38L – ₹52L / yr",
      appliedDate: "01 Dec 2026",
      status: "Interview",
      resume: "Candidate_Resume_2026.pdf",
      note: "Round 2 Frontend Architecture session scheduled for Thursday at 11:00 AM IST."
    },
    {
      id: "swiggy-genai",
      refId: "SH-2026-8190",
      title: "Applied Scientist – GenAI & Search",
      company: "Swiggy",
      location: "Bengaluru • Remote",
      salary: "₹45L – ₹64L / yr",
      appliedDate: "29 Nov 2026",
      status: "Shortlisted",
      resume: "Candidate_Resume_2026.pdf",
      note: "Hiring manager reviewed your NLP & semantic ranking background and shortlisted your profile."
    },
    {
      id: "browserstack-fe",
      refId: "SH-2026-7745",
      title: "Software Engineer – Frontend Platform",
      company: "BrowserStack",
      location: "Mumbai • Remote",
      salary: "₹16L – ₹24L / yr",
      appliedDate: "22 Nov 2026",
      status: "Offered",
      resume: "Candidate_Resume_2026.pdf",
      note: "Offer letter & compensation breakup shared by BrowserStack Talent Team for your review."
    },
    {
      id: "flipkart-sde2",
      refId: "SH-2026-7512",
      title: "Software Development Engineer II – Supply Chain",
      company: "Flipkart",
      location: "Bengaluru • Hybrid",
      salary: "₹26L – ₹36L / yr",
      appliedDate: "20 Nov 2026",
      status: "Shortlisted",
      resume: "Candidate_Resume_2026.pdf",
      note: "Recruiter confirmed technical screen availability for next week."
    },
    {
      id: "postman-backend",
      refId: "SH-2026-7320",
      title: "Senior Distributed Systems Engineer",
      company: "Postman",
      location: "Bengaluru • Remote",
      salary: "₹40L – ₹56L / yr",
      appliedDate: "18 Nov 2026",
      status: "Applied",
      resume: "Candidate_Resume_2026.pdf",
      note: "Application delivered to the Postman Platform recruiting team."
    },
    {
      id: "zomato-analyst",
      refId: "SH-2026-6984",
      title: "Data Analyst – Marketplace Intelligence",
      company: "Zomato",
      location: "Gurugram • Hybrid",
      salary: "₹19L – ₹28L / yr",
      appliedDate: "12 Nov 2026",
      status: "Rejected",
      resume: "Candidate_Resume_2026.pdf",
      note: "Position closed after the team finalized an internal candidate."
    }
  ];

  const JOB_LOOKUP = {
    "zepto-pm": { title: "Lead Product Manager – Quick Commerce", company: "Zepto", location: "Mumbai • On-site", salary: "₹42L – ₹58L / yr" },
    "zerodha-go": { title: "Senior Systems Engineer (Go & Postgres)", company: "Zerodha", location: "Bengaluru • Hybrid", salary: "₹28L – ₹42L / yr" },
    "cred-design": { title: "Principal Product Designer", company: "CRED", location: "Bengaluru • On-site", salary: "₹36L – ₹48L / yr" },
    "freshworks-sre": { title: "Staff Platform & Cloud Security Engineer", company: "Freshworks", location: "Chennai • Hybrid", salary: "₹34L – ₹49L / yr" },
    "phonepe-ops": { title: "Lead Merchant Operations & Strategy", company: "PhonePe", location: "Pune • Remote", salary: "₹18L – ₹26L / yr" },
    "ather-embedded": { title: "Firmware & Embedded Systems Engineer", company: "Ather Energy", location: "Bengaluru • On-site", salary: "₹20L – ₹30L / yr" },
    "groww-ml-intern": { title: "AI & Quantitative Engineering Intern", company: "Groww", location: "Bengaluru • On-site", salary: "₹6L – ₹10L / yr" },
    "meesho-contract-ui": { title: "Contract Product Designer – Seller App", company: "Meesho", location: "Hyderabad • Remote", salary: "₹15L – ₹22L / yr" }
  };

  function buildApplicationsList() {
    // Allow testing true empty state cleanly via URL param ?empty=1
    const params = new URLSearchParams(window.location.search);
    if (params.get("empty") === "1") return [];

    let submittedIds = [];
    let records = [];
    try {
      const rawIds = localStorage.getItem(APPLIED_STORAGE_KEY);
      if (rawIds) {
        const parsed = JSON.parse(rawIds);
        if (Array.isArray(parsed)) submittedIds = parsed;
      }
      const rawRecs = localStorage.getItem(APP_RECORDS_STORAGE_KEY);
      if (rawRecs) {
        const parsedRecs = JSON.parse(rawRecs);
        if (Array.isArray(parsedRecs)) records = parsedRecs;
      }
    } catch (_) {}

    const list = [...SEEDED_APPLICATIONS];
    const seenIds = new Set(list.map((a) => a.id));
    const recordsById = new Map(records.map((r) => [r.id, r]));

    // Prepend any newly submitted applications from apply.html or seeker-jobs.html
    records.forEach((rec) => {
      if (!seenIds.has(rec.id)) {
        seenIds.add(rec.id);
        const dt = rec.submittedAt ? new Date(rec.submittedAt) : new Date();
        list.unshift({
          id: rec.id,
          refId: rec.refId || "SH-2026-NEW",
          title: rec.title,
          company: rec.company,
          location: rec.location || "India",
          salary: "INR Disclosed",
          appliedDate: dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
          status: rec.status || "Applied",
          resume: rec.resume || user.resumeFileName || "Profile Resume",
          note: rec.note || "Submitted directly through SmartHire. Awaiting initial hiring team review."
        });
      }
    });

    submittedIds.forEach((id) => {
      if (!seenIds.has(id)) {
        seenIds.add(id);
        const meta = JOB_LOOKUP[id] || recordsById.get(id);
        list.unshift({
          id,
          refId: `SH-2026-${Math.floor(1000 + Math.random() * 9000)}`,
          title: meta ? meta.title : `Applied Role (${id})`,
          company: meta ? meta.company : "SmartHire Partner",
          location: meta?.location || "India",
          salary: meta?.salary || "INR Disclosed",
          appliedDate: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
          status: "Applied",
          resume: user.resumeFileName || "SmartHire Profile",
          note: "Application submitted and queued for employer review."
        });
      }
    });

    // Overlay recruiter ATS stage updates persisted via smarthire_app_stage_overrides_v1
    let stageOverrides = {};
    try {
      const rawOv = localStorage.getItem("smarthire_app_stage_overrides_v1");
      if (rawOv) stageOverrides = JSON.parse(rawOv) || {};
    } catch (_) {}

    return list.map((app) => {
      const ov = stageOverrides[app.id];
      if (!ov) return app;
      return {
        ...app,
        status: ov.status || app.status,
        note: ov.note || app.note
      };
    });
  }

  const allApplications = buildApplicationsList();
  const state = {
    statusTab: "All",
    searchQuery: ""
  };

  const STATUS_PILL_CLASSES = {
    Applied: "pill-applied",
    Shortlisted: "pill-shortlisted",
    Interview: "pill-interview",
    Offered: "pill-offered",
    Rejected: "pill-rejected"
  };

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const backdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");

  const totalAppsCountEl = document.getElementById("total-apps-count");
  const sidebarAppsBadge = document.getElementById("sidebar-apps-badge");
  const searchInput = document.getElementById("apps-search-input");
  const searchClearBtn = document.getElementById("apps-search-clear");
  const showingTextEl = document.getElementById("apps-showing-text");
  const tableCardEl = document.getElementById("apps-table-card");
  const tbodyEl = document.getElementById("apps-tbody");

  const emptyStateEl = document.getElementById("apps-empty-state");
  const emptyTitleEl = document.getElementById("empty-state-title");
  const emptyDescEl = document.getElementById("empty-state-desc");
  const emptyResetBtn = document.getElementById("empty-reset-btn");

  const detailModal = document.getElementById("app-detail-modal");
  const detailModalBody = document.getElementById("app-detail-modal-body");

  // Sidebar User Info & Drawer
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

  function closeSidebar() {
    sidebar.classList.remove("open");
    backdrop.hidden = true;
  }

  mobileMenuBtn.addEventListener("click", () => {
    sidebar.classList.add("open");
    backdrop.hidden = false;
  });
  sidebarCloseBtn.addEventListener("click", closeSidebar);
  backdrop.addEventListener("click", closeSidebar);

  document.getElementById("signout-btn").addEventListener("click", () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.location.href = "login.html";
  });

  function updateTabCounts() {
    const statuses = ["All", "Applied", "Shortlisted", "Interview", "Offered", "Rejected"];
    statuses.forEach((st) => {
      const count =
        st === "All"
          ? allApplications.length
          : allApplications.filter((a) => a.status === st).length;
      const el = document.getElementById(`count-${st}`);
      if (el) el.textContent = String(count);
    });
    totalAppsCountEl.textContent = String(allApplications.length);
    sidebarAppsBadge.textContent = String(allApplications.length);
  }

  function getFilteredApplications() {
    const q = state.searchQuery.trim().toLowerCase();
    return allApplications.filter((app) => {
      const matchesTab = state.statusTab === "All" || app.status === state.statusTab;
      const matchesQuery =
        !q ||
        app.title.toLowerCase().includes(q) ||
        app.company.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }

  function render() {
    updateTabCounts();

    const filtered = getFilteredApplications();
    searchClearBtn.hidden = state.searchQuery.trim() === "";
    showingTextEl.textContent = `Showing ${filtered.length} of ${allApplications.length} application${allApplications.length === 1 ? "" : "s"}`;

    tbodyEl.innerHTML = "";

    if (allApplications.length === 0) {
      tableCardEl.hidden = true;
      emptyStateEl.hidden = false;
      emptyTitleEl.textContent = "No applications yet";
      emptyDescEl.textContent =
        "You haven’t submitted any job applications yet. Explore verified openings across India to get started.";
      emptyResetBtn.hidden = true;
      return;
    }

    if (filtered.length === 0) {
      tableCardEl.hidden = true;
      emptyStateEl.hidden = false;
      emptyTitleEl.textContent = "No matching applications";
      emptyDescEl.textContent =
        "No applications matched your selected status tab and search query. Try clearing your filters.";
      emptyResetBtn.hidden = false;
      return;
    }

    tableCardEl.hidden = false;
    emptyStateEl.hidden = true;

    filtered.forEach((app) => {
      const logo = COMPANY_SVGS[app.company] || DEFAULT_LOGO;
      const pillClass = STATUS_PILL_CLASSES[app.status] || "pill-applied";
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>
          <div class="app-role-cell">
            <div class="app-company-logo" style="background:${logo.bg}" aria-hidden="true">${logo.svg}</div>
            <div>
              <span class="app-role-title">${app.title}</span>
              <span class="app-company-meta">${app.company} • ${app.location}</span>
            </div>
          </div>
        </td>
        <td class="app-date-cell" data-label="Applied Date">${app.appliedDate}</td>
        <td data-label="Status">
          <span class="app-status-pill ${pillClass}">${app.status}</span>
        </td>
        <td style="text-align: right;">
          <a href="application-details.html?ref=${encodeURIComponent(app.refId)}&amp;id=${encodeURIComponent(app.id)}" class="btn btn-outline btn-sm">
            View Details
          </a>
        </td>
      `;
      tbodyEl.appendChild(tr);
    });
  }

  function openApplicationModal(refId) {
    const app = allApplications.find((a) => a.refId === refId);
    if (!app) return;
    const pillClass = STATUS_PILL_CLASSES[app.status] || "pill-applied";

    detailModalBody.innerHTML = `
      <div class="modal-header">
        <span class="section-eyebrow">Application Reference • ${app.refId}</span>
        <h3 id="app-modal-title">${app.title}</h3>
        <p>${app.company} • ${app.location} • <strong class="mono">${app.salary}</strong></p>
      </div>

      <div class="app-modal-meta">
        <div>
          <span>Current Status</span>
          <strong style="margin-top: 4px;"><span class="app-status-pill ${pillClass}">${app.status}</span></strong>
        </div>
        <div>
          <span>Applied Date</span>
          <strong>${app.appliedDate}</strong>
        </div>
        <div>
          <span>Attached Resume</span>
          <strong>${app.resume}</strong>
        </div>
        <div>
          <span>Reference ID</span>
          <strong class="mono">${app.refId}</strong>
        </div>
      </div>

      <p style="font-size: 14.5px; color: var(--ink-secondary); margin-bottom: 22px; line-height: 1.6;">
        ${app.note}
      </p>

      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <a href="seeker-job-details.html?id=${encodeURIComponent(app.id)}" class="btn btn-primary">
          View Role Details →
        </a>
        <button type="button" class="btn btn-outline" data-close-modal>Close</button>
      </div>
    `;

    detailModal.hidden = false;
  }

  // Event Listeners
  document.querySelectorAll("[data-status-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      state.statusTab = tabBtn.dataset.statusTab;
      document.querySelectorAll("[data-status-tab]").forEach((b) => {
        const active = b === tabBtn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      render();
    });
  });

  searchInput.addEventListener("input", () => {
    state.searchQuery = searchInput.value;
    render();
  });

  searchClearBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    render();
    searchInput.focus();
  });

  emptyResetBtn.addEventListener("click", () => {
    state.statusTab = "All";
    state.searchQuery = "";
    searchInput.value = "";
    document.querySelectorAll("[data-status-tab]").forEach((b) => {
      const isAll = b.dataset.statusTab === "All";
      b.classList.toggle("active", isAll);
      b.setAttribute("aria-selected", String(isAll));
    });
    render();
  });

  document.addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-view-app]");
    if (viewBtn) {
      openApplicationModal(viewBtn.dataset.viewApp);
      return;
    }

    if (e.target.matches("[data-close-modal]") || e.target === detailModal) {
      detailModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") detailModal.hidden = true;
  });

  render();
})();
