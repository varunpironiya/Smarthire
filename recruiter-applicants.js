(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const REC_JOBS_KEY = "smarthire_recruiter_jobs_v1";
  const REC_APPS_KEY = "smarthire_recruiter_applicants_v2";
  const REC_ACTIVITY_KEY = "smarthire_recruiter_activity_v1";
  const PAGE_SIZE = 6;

  // Auth Session Guard
  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user || user.accountType !== "recruiter") {
    window.location.href = "login.html";
    return;
  }

  const STATUS_CLASSES = {
    New: "st-new",
    "Under Review": "st-review",
    Shortlisted: "st-shortlisted",
    Interview: "st-interview",
    Offered: "st-offered",
    Rejected: "st-rejected"
  };

  const DEFAULT_JOBS = [
    { id: "rj-1", title: "Staff Frontend Engineer – Design Systems" },
    { id: "rj-2", title: "Senior Distributed Systems Engineer" },
    { id: "rj-3", title: "Lead Product Manager – Growth" },
    { id: "rj-4", title: "Applied ML Engineer – Search Ranking" }
  ];

  const DEFAULT_APPLICANTS = [
    {
      id: "cand-1",
      jobId: "rj-1",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      name: "Ananya Deshmukh",
      email: "ananya@tech.in",
      phone: "+91 9876543210",
      city: "Bengaluru",
      designation: "Senior Frontend Architect",
      expYears: 7,
      experience: "7 yrs",
      skills: ["React", "TypeScript", "Design Systems", "Web Perf", "CSS"],
      match: 95,
      appliedDate: "02 Dec 2026",
      status: "Shortlisted",
      avatarColor: "#4F46E5",
      education: "B.Tech CS, NIT Surathkal",
      resumeFile: "Ananya_Deshmukh_Staff_FE_2026.pdf",
      bio: "Led component design systems serving 14 squads and reduced checkout bundle size by 38% at FinStack India."
    },
    {
      id: "cand-2",
      jobId: "rj-2",
      jobTitle: "Senior Distributed Systems Engineer",
      name: "Kabir Nair",
      email: "kabir.nair@systems.in",
      phone: "+91 9820112233",
      city: "Bengaluru",
      designation: "Staff Backend Engineer",
      expYears: 6,
      experience: "6 yrs",
      skills: ["Go", "Kafka", "PostgreSQL", "Node.js", "AWS"],
      match: 92,
      appliedDate: "02 Dec 2026",
      status: "Interview",
      avatarColor: "#0EA5E9",
      education: "B.E. CS, RVCE Bengaluru",
      resumeFile: "Kabir_Nair_Systems_2026.pdf",
      bio: "Designed high-throughput Kafka event ingestion pipelines processing 120k events/sec with 99.99% uptime."
    },
    {
      id: "cand-3",
      jobId: "rj-4",
      jobTitle: "Applied ML Engineer – Search Ranking",
      name: "Meera Krishnan",
      email: "meera.k@mlcraft.in",
      phone: "+91 9900445566",
      city: "Hyderabad",
      designation: "Applied Scientist II",
      expYears: 4,
      experience: "4 yrs",
      skills: ["Python", "PyTorch", "LLMs", "RAG", "SQL"],
      match: 91,
      appliedDate: "01 Dec 2026",
      status: "New",
      avatarColor: "#7C3AED",
      education: "M.Tech AI, IIIT Hyderabad",
      resumeFile: "Meera_Krishnan_ML_CV.pdf",
      bio: "Built hybrid semantic retrieval and Hinglish query understanding models improving catalog recall by 14%."
    },
    {
      id: "cand-4",
      jobId: "rj-1",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      name: "Divya Iyer",
      email: "divya.iyer@ui.co.in",
      phone: "+91 9840123456",
      city: "Chennai",
      designation: "Principal UI Engineer",
      expYears: 9,
      experience: "9 yrs",
      skills: ["React", "TypeScript", "Design Systems", "Accessibility", "Storybook"],
      match: 90,
      appliedDate: "01 Dec 2026",
      status: "Offered",
      avatarColor: "#059669",
      education: "B.Tech IT, Anna University",
      resumeFile: "Divya_Iyer_Resume.pdf",
      bio: "Architected WCAG 2.1 AA compliant banking dashboards across web and React Native surfaces."
    },
    {
      id: "cand-5",
      jobId: "rj-3",
      jobTitle: "Lead Product Manager – Growth",
      name: "Siddharth Verma",
      email: "siddharth.v@product.in",
      phone: "+91 9811223344",
      city: "Mumbai",
      designation: "Senior Product Manager",
      expYears: 6,
      experience: "6 yrs",
      skills: ["SQL", "Growth", "Experimentation", "Pricing"],
      match: 88,
      appliedDate: "30 Nov 2026",
      status: "Under Review",
      avatarColor: "#EA580C",
      education: "MBA, IIM Kozhikode",
      resumeFile: "Siddharth_Verma_PM.docx",
      bio: "Scaled consumer activation funnel from 18% to 31% through onboarding experiments and retention cohorts."
    },
    {
      id: "cand-6",
      jobId: "rj-2",
      jobTitle: "Senior Distributed Systems Engineer",
      name: "Arjun Malhotra",
      email: "arjun.m@cloud.in",
      phone: "+91 9871098765",
      city: "Gurugram",
      designation: "Senior Software Engineer",
      expYears: 5,
      experience: "5 yrs",
      skills: ["Node.js", "TypeScript", "Kafka", "AWS", "Redis"],
      match: 85,
      appliedDate: "30 Nov 2026",
      status: "New",
      avatarColor: "#2563EB",
      education: "B.Tech CS, DTU Delhi",
      resumeFile: "Arjun_Malhotra_Backend.pdf",
      bio: "Built distributed webhook delivery and idempotent billing microservices across multi-region AWS clusters."
    },
    {
      id: "cand-7",
      jobId: "rj-1",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      name: "Rhea Chatterjee",
      email: "rhea.c@webperf.in",
      phone: "+91 9830011223",
      city: "Bengaluru",
      designation: "Senior UI Developer",
      expYears: 4,
      experience: "4 yrs",
      skills: ["React", "JavaScript", "TypeScript", "CSS"],
      match: 82,
      appliedDate: "29 Nov 2026",
      status: "New",
      avatarColor: "#DB2777",
      education: "B.E. CS, Jadavpur University",
      resumeFile: "Rhea_Chatterjee_FE.pdf",
      bio: "Focused on high-frequency data grids, micro-frontends, and automated visual regression pipelines."
    },
    {
      id: "cand-8",
      jobId: "rj-4",
      jobTitle: "Applied ML Engineer – Search Ranking",
      name: "Vikramaditya Rao",
      email: "vikram.rao@data.in",
      phone: "+91 9986554433",
      city: "Bengaluru",
      designation: "Machine Learning Engineer",
      expYears: 3,
      experience: "3 yrs",
      skills: ["Python", "PyTorch", "SQL", "NLP"],
      match: 79,
      appliedDate: "28 Nov 2026",
      status: "Shortlisted",
      avatarColor: "#0D9488",
      education: "B.Tech EE, IIT Madras",
      resumeFile: "Vikramaditya_Rao_ML.pdf",
      bio: "Shipped real-time fraud scoring and embeddings-based duplicate listing detection models."
    },
    {
      id: "cand-9",
      jobId: "rj-1",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      name: "Nikhil Joshi",
      email: "nikhil.joshi@dev.in",
      phone: "+91 9823445566",
      city: "Pune",
      designation: "Frontend Engineer",
      expYears: 2,
      experience: "2 yrs",
      skills: ["React", "JavaScript", "CSS"],
      match: 68,
      appliedDate: "27 Nov 2026",
      status: "Rejected",
      avatarColor: "#64748B",
      education: "B.E. IT, PICT Pune",
      resumeFile: "Nikhil_Joshi_CV.pdf",
      bio: "Built SaaS admin dashboards in React and Tailwind; seeking transition to senior platform teams."
    },
    {
      id: "cand-10",
      jobId: "rj-2",
      jobTitle: "Senior Distributed Systems Engineer",
      name: "Tanvi Deshpande",
      email: "tanvi.d@infra.in",
      phone: "+91 9765432109",
      city: "Pune",
      designation: "Platform Engineer",
      expYears: 8,
      experience: "8 yrs",
      skills: ["Go", "Kubernetes", "AWS", "PostgreSQL", "Linux"],
      match: 89,
      appliedDate: "27 Nov 2026",
      status: "Interview",
      avatarColor: "#4338CA",
      education: "M.S. Distributed Systems, COEP",
      resumeFile: "Tanvi_Deshpande_Infra.pdf",
      bio: "Architected zero-downtime Postgres sharding and multi-cluster observability across 80+ services."
    },
    {
      id: "cand-11",
      jobId: "rj-3",
      jobTitle: "Lead Product Manager – Growth",
      name: "Pranav Kulkarni",
      email: "pranav.k@fintech.in",
      phone: "+91 9890112233",
      city: "Mumbai",
      designation: "Product Manager II",
      expYears: 4,
      experience: "4 yrs",
      skills: ["SQL", "Experimentation", "Consumer Product"],
      match: 76,
      appliedDate: "26 Nov 2026",
      status: "Under Review",
      avatarColor: "#D97706",
      education: "B.Tech, NIT Nagpur",
      resumeFile: "Pranav_Kulkarni_PM.pdf",
      bio: "Owned UPI checkout conversion and merchant onboarding workflows across 500k SMBs."
    },
    {
      id: "cand-12",
      jobId: "rj-1",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      name: "Ishita Banerjee",
      email: "ishita.b@frontend.in",
      phone: "+91 9831122334",
      city: "Bengaluru",
      designation: "Lead Frontend Engineer",
      expYears: 8,
      experience: "8 yrs",
      skills: ["React", "TypeScript", "Design Systems", "WebSockets"],
      match: 93,
      appliedDate: "25 Nov 2026",
      status: "New",
      avatarColor: "#0284C7",
      education: "B.Tech CS, IIEST Shibpur",
      resumeFile: "Ishita_Banerjee_LeadFE.pdf",
      bio: "Led multi-brand React component libraries and WebSocket live-collaboration canvases."
    },
    {
      id: "cand-13",
      jobId: "rj-4",
      jobTitle: "Applied ML Engineer – Search Ranking",
      name: "Harshvardhan Singh",
      email: "harsh.singh@ai.in",
      phone: "+91 9910223344",
      city: "Gurugram",
      designation: "Junior Data Scientist",
      expYears: 1,
      experience: "1 yr",
      skills: ["Python", "SQL", "Pandas"],
      match: 61,
      appliedDate: "24 Nov 2026",
      status: "Rejected",
      avatarColor: "#475569",
      education: "B.Tech CS, Thapar University",
      resumeFile: "Harshvardhan_Singh_DS.pdf",
      bio: "Built internal BI forecasting pipelines and exploratory NLP notebooks."
    },
    {
      id: "cand-14",
      jobId: "rj-2",
      jobTitle: "Senior Distributed Systems Engineer",
      name: "Neha Agarwal",
      email: "neha.agarwal@apis.in",
      phone: "+91 9820778899",
      city: "Bengaluru",
      designation: "Senior Backend Developer",
      expYears: 7,
      experience: "7 yrs",
      skills: ["Node.js", "TypeScript", "APIs", "PostgreSQL", "AWS"],
      match: 87,
      appliedDate: "23 Nov 2026",
      status: "Shortlisted",
      avatarColor: "#9333EA",
      education: "B.Tech IT, NIT Allahabad",
      resumeFile: "Neha_Agarwal_Backend.pdf",
      bio: "Designed developer-facing GraphQL/REST gateways with rate limiting and tenant isolation."
    }
  ];

  function loadJobsOptions() {
    try {
      const raw = localStorage.getItem(REC_JOBS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return DEFAULT_JOBS;
  }

  function loadApplicants() {
    try {
      const raw = localStorage.getItem(REC_APPS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return DEFAULT_APPLICANTS.map((a) => ({ ...a }));
  }

  const jobsList = loadJobsOptions();
  let applicants = loadApplicants();

  function saveApplicants() {
    try {
      localStorage.setItem(REC_APPS_KEY, JSON.stringify(applicants));
    } catch (_) {}
  }

  function logRecruiterActivity(actionText) {
    try {
      const raw = localStorage.getItem(REC_ACTIVITY_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (Array.isArray(list)) {
        list.unshift({
          actor: user.name || user.email,
          action: actionText,
          time: "Just now"
        });
        localStorage.setItem(REC_ACTIVITY_KEY, JSON.stringify(list));
      }
    } catch (_) {}
  }

  const params = new URLSearchParams(window.location.search);
  const initialJobId = params.get("jobId") || "all";

  const state = {
    jobId: initialJobId,
    query: "",
    stage: "all",
    exp: "all",
    skill: "",
    minMatch: 0,
    page: 1,
    selectedIds: new Set()
  };

  let activeModalCandidateId = null;
  let pendingBulkAction = null;

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const dashBackdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");

  const navTotalApps = document.getElementById("nav-total-applicants");
  const jobSelector = document.getElementById("am-job-selector");
  const searchInput = document.getElementById("am-search-input");
  const stageFilter = document.getElementById("am-stage-filter");
  const expFilter = document.getElementById("am-exp-filter");
  const skillFilter = document.getElementById("am-skill-filter");
  const matchFilter = document.getElementById("am-match-filter");
  const clearFiltersBtn = document.getElementById("am-clear-filters-btn");

  const bulkBar = document.getElementById("am-bulk-bar");
  const selectedCountEl = document.getElementById("am-selected-count");
  const bulkShortlistBtn = document.getElementById("am-bulk-shortlist-btn");
  const bulkRejectBtn = document.getElementById("am-bulk-reject-btn");
  const clearSelectionBtn = document.getElementById("am-clear-selection-btn");

  const selectAllCheck = document.getElementById("am-select-all");
  const resultsHeading = document.getElementById("am-results-heading");
  const tableScrollEl = document.getElementById("am-table-scroll");
  const tableBodyEl = document.getElementById("am-table-body");
  const emptyStateEl = document.getElementById("am-empty-state");
  const paginationBarEl = document.getElementById("am-pagination-bar");
  const pageInfoEl = document.getElementById("am-page-info");
  const pageButtonsEl = document.getElementById("am-page-buttons");

  // Modals
  const profileModal = document.getElementById("am-profile-modal");
  const profAvatar = document.getElementById("prof-modal-avatar");
  const profName = document.getElementById("prof-modal-name");
  const profSub = document.getElementById("prof-modal-sub");
  const profGrid = document.getElementById("prof-modal-grid");
  const profSkills = document.getElementById("prof-modal-skills");
  const profBio = document.getElementById("prof-modal-bio");
  const profOpenResumeBtn = document.getElementById("prof-open-resume-btn");
  const profShortlistBtn = document.getElementById("prof-shortlist-btn");

  const resumeModal = document.getElementById("am-resume-modal");
  const resModalTitle = document.getElementById("res-modal-title");
  const resModalMeta = document.getElementById("res-modal-meta");
  const resModalBody = document.getElementById("res-modal-body");
  const resDownloadBtn = document.getElementById("res-download-btn");

  const bulkConfirmModal = document.getElementById("am-bulk-confirm-modal");
  const bulkConfirmEyebrow = document.getElementById("bulk-confirm-eyebrow");
  const bulkConfirmTitle = document.getElementById("bulk-confirm-title");
  const bulkConfirmDesc = document.getElementById("bulk-confirm-desc");
  const bulkConfirmList = document.getElementById("bulk-confirm-list");
  const bulkConfirmProceedBtn = document.getElementById("bulk-confirm-proceed-btn");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function computeInitials(name) {
    const parts = (name || "SH").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // Hydrate Sidebar Identity
  const displayName = user.name || user.email.split("@")[0];
  document.getElementById("sidebar-user-name").textContent = displayName;
  document.getElementById("sidebar-user-email").textContent = user.email;
  document.getElementById("sidebar-avatar").textContent = computeInitials(displayName);

  function closeSidebar() {
    sidebar.classList.remove("open");
    dashBackdrop.hidden = true;
  }
  mobileMenuBtn.addEventListener("click", () => {
    sidebar.classList.add("open");
    dashBackdrop.hidden = false;
  });
  sidebarCloseBtn.addEventListener("click", closeSidebar);
  dashBackdrop.addEventListener("click", closeSidebar);

  document.getElementById("signout-btn").addEventListener("click", () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.location.href = "login.html";
  });

  // Populate Job Selector
  function hydrateJobSelector() {
    const options = [`<option value="all">All Job Postings (${applicants.length})</option>`];
    jobsList.forEach((j) => {
      const count = applicants.filter((a) => a.jobId === j.id).length;
      options.push(`<option value="${j.id}">${j.title} (${count})</option>`);
    });
    jobSelector.innerHTML = options.join("");
    if (Array.from(jobSelector.options).some((o) => o.value === state.jobId)) {
      jobSelector.value = state.jobId;
    } else {
      state.jobId = "all";
      jobSelector.value = "all";
    }
  }

  function matchesExperience(candYears, band) {
    if (band === "all") return true;
    if (band === "0-2") return candYears <= 2;
    if (band === "2-5") return candYears >= 2 && candYears <= 5;
    if (band === "5-8") return candYears >= 5 && candYears <= 8;
    if (band === "8+") return candYears >= 8;
    return true;
  }

  function getFilteredApplicants() {
    const q = state.query.trim().toLowerCase();
    const sk = state.skill.trim().toLowerCase();
    return applicants.filter((c) => {
      if (state.jobId !== "all" && c.jobId !== state.jobId) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.email.toLowerCase().includes(q)) return false;
      if (state.stage !== "all" && c.status !== state.stage) return false;
      if (!matchesExperience(c.expYears, state.exp)) return false;
      if (sk && !c.skills.some((s) => s.toLowerCase().includes(sk))) return false;
      if (state.minMatch > 0 && c.match < state.minMatch) return false;
      return true;
    });
  }

  function updateBulkToolbar(pageRows) {
    const selectedTotal = state.selectedIds.size;
    bulkBar.hidden = selectedTotal === 0;
    selectedCountEl.textContent = `${selectedTotal} candidate${selectedTotal === 1 ? "" : "s"} selected`;

    if (pageRows.length === 0) {
      selectAllCheck.checked = false;
      selectAllCheck.indeterminate = false;
      return;
    }
    const pageSelectedCount = pageRows.filter((r) => state.selectedIds.has(r.id)).length;
    selectAllCheck.checked = pageSelectedCount === pageRows.length;
    selectAllCheck.indeterminate = pageSelectedCount > 0 && pageSelectedCount < pageRows.length;
  }

  function renderPagination(totalItems, totalPages) {
    if (totalItems === 0) {
      paginationBarEl.hidden = true;
      return;
    }
    paginationBarEl.hidden = false;
    const startIdx = (state.page - 1) * PAGE_SIZE + 1;
    const endIdx = Math.min(totalItems, state.page * PAGE_SIZE);
    pageInfoEl.textContent = `Showing ${startIdx}–${endIdx} of ${totalItems} applicant${totalItems === 1 ? "" : "s"}`;

    let html = `<button type="button" class="rjm-page-btn" data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>Previous</button>`;
    for (let p = 1; p <= totalPages; p += 1) {
      html += `<button type="button" class="rjm-page-btn ${p === state.page ? "active" : ""}" data-page="${p}">${p}</button>`;
    }
    html += `<button type="button" class="rjm-page-btn" data-page="${state.page + 1}" ${state.page >= totalPages ? "disabled" : ""}>Next</button>`;
    pageButtonsEl.innerHTML = html;
  }

  function render() {
    navTotalApps.textContent = String(applicants.length);
    const filtered = getFilteredApplicants();
    const hasFilters = Boolean(
      state.jobId !== "all" ||
        state.query.trim() ||
        state.stage !== "all" ||
        state.exp !== "all" ||
        state.skill.trim() ||
        state.minMatch > 0
    );
    clearFiltersBtn.hidden = !hasFilters;

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;

    resultsHeading.textContent = `${filtered.length} applicant${filtered.length === 1 ? "" : "s"}`;

    if (filtered.length === 0) {
      tableScrollEl.hidden = true;
      emptyStateEl.hidden = false;
      paginationBarEl.hidden = true;
      tableBodyEl.innerHTML = "";
      updateBulkToolbar([]);
      return;
    }

    tableScrollEl.hidden = false;
    emptyStateEl.hidden = true;

    const start = (state.page - 1) * PAGE_SIZE;
    const pageRows = filtered.slice(start, start + PAGE_SIZE);
    updateBulkToolbar(pageRows);

    tableBodyEl.innerHTML = pageRows
      .map((c) => {
        const checked = state.selectedIds.has(c.id);
        const visibleSkills = c.skills.slice(0, 3);
        const extraSkills = c.skills.length - visibleSkills.length;

        return `
          <tr class="${checked ? "is-selected" : ""}">
            <td data-label="Select">
              <input
                type="checkbox"
                class="am-check-input"
                data-select-app="${c.id}"
                aria-label="Select ${c.name}"
                ${checked ? "checked" : ""}
              />
            </td>
            <td data-label="Candidate">
              <div class="am-cand-cell">
                <div class="am-photo" style="background:${c.avatarColor};" aria-hidden="true">${computeInitials(c.name)}</div>
                <div>
                  <span class="am-cand-name">${c.name}</span>
                  <span class="am-cand-email">${c.email}</span>
                </div>
              </div>
            </td>
            <td data-label="Designation">
              <span style="font-weight:600;color:var(--ink-primary);display:block;">${c.designation}</span>
              <span style="font-size:11.5px;color:var(--ink-muted);">${c.jobTitle}</span>
            </td>
            <td data-label="Experience" class="mono">${c.experience}</td>
            <td data-label="Skills">
              <div class="am-skills-wrap">
                ${visibleSkills.map((s) => `<span class="am-skill-chip">${s}</span>`).join("")}
                ${extraSkills > 0 ? `<span class="am-skill-chip">+${extraSkills}</span>` : ""}
              </div>
            </td>
            <td data-label="AI Match Score">
              <span class="am-match-pill ${c.match >= 85 ? "is-high" : ""}">~${c.match}% est.</span>
            </td>
            <td data-label="Applied Date">${c.appliedDate}</td>
            <td data-label="Status">
              <span class="rec-status-pill ${STATUS_CLASSES[c.status] || "st-new"}">${c.status}</span>
            </td>
            <td data-label="Actions">
              <div class="am-row-actions">
                <button type="button" class="am-act-btn" data-view-profile="${c.id}">View Profile</button>
                <button type="button" class="am-act-btn" data-view-resume="${c.id}">View Resume</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    renderPagination(filtered.length, totalPages);
  }

  // Modal Openers
  function openProfileModal(candId) {
    const c = applicants.find((a) => a.id === candId);
    if (!c) return;
    activeModalCandidateId = c.id;
    profAvatar.style.background = c.avatarColor;
    profAvatar.textContent = computeInitials(c.name);
    profName.textContent = c.name;
    profSub.textContent = `${c.designation} • ${c.city} • Applied ${c.appliedDate}`;

    profGrid.innerHTML = `
      <div class="am-modal-box"><strong>Email</strong><span>${c.email}</span></div>
      <div class="am-modal-box"><strong>Phone</strong><span class="mono">${c.phone}</span></div>
      <div class="am-modal-box"><strong>Applied Requisition</strong><span>${c.jobTitle}</span></div>
      <div class="am-modal-box"><strong>Experience &amp; Education</strong><span>${c.experience} • ${c.education}</span></div>
      <div class="am-modal-box"><strong>Estimated AI Match</strong><span>~${c.match}% (Illustrative skill overlap)</span></div>
      <div class="am-modal-box"><strong>Current Status</strong><span>${c.status}</span></div>
    `;
    profSkills.innerHTML = c.skills.map((s) => `<span class="am-skill-chip">${s}</span>`).join("");
    profBio.textContent = c.bio;
    profShortlistBtn.disabled = c.status === "Shortlisted";
    profShortlistBtn.textContent = c.status === "Shortlisted" ? "Shortlisted ✓" : "Shortlist Candidate";
    profileModal.hidden = false;
  }

  function openResumeModal(candId) {
    const c = applicants.find((a) => a.id === candId);
    if (!c) return;
    activeModalCandidateId = c.id;
    resModalTitle.textContent = c.resumeFile;
    resModalMeta.textContent = `${c.name} • ${c.designation} • ${c.experience}`;
    resModalBody.innerHTML = `
      <h4>${c.name}</h4>
      <p>${c.email} • ${c.phone} • ${c.city}</p>
      <div class="am-resume-sec">
        <strong>Summary</strong>
        <p>${c.bio}</p>
      </div>
      <div class="am-resume-sec">
        <strong>Core Technical &amp; Domain Skills</strong>
        <p>${c.skills.join(", ")}</p>
      </div>
      <div class="am-resume-sec">
        <strong>Most Recent Role (${c.experience})</strong>
        <p><strong>${c.designation}</strong> — Verified Career History</p>
      </div>
      <div class="am-resume-sec">
        <strong>Education</strong>
        <p>${c.education}</p>
      </div>
    `;
    resumeModal.hidden = false;
  }

  function openBulkConfirmation(actionType) {
    const chosen = applicants.filter((c) => state.selectedIds.has(c.id));
    if (chosen.length === 0) return;

    pendingBulkAction = actionType;
    const isReject = actionType === "Rejected";

    bulkConfirmEyebrow.textContent = isReject ? "Confirm Bulk Rejection" : "Confirm Bulk Shortlist";
    bulkConfirmEyebrow.style.color = isReject ? "#dc2626" : "var(--brand-primary)";
    bulkConfirmTitle.textContent = isReject
      ? `Reject ${chosen.length} Selected Candidate${chosen.length === 1 ? "" : "s"}?`
      : `Shortlist ${chosen.length} Selected Candidate${chosen.length === 1 ? "" : "s"}?`;
    bulkConfirmDesc.textContent = isReject
      ? "Selected applicants will be moved to Rejected status in your hiring pipeline."
      : "Selected applicants will be moved to Shortlisted status for hiring manager review.";

    const previewNames = chosen.slice(0, 4).map((c) => c.name).join(", ");
    const remaining = chosen.length - 4;
    bulkConfirmList.textContent =
      remaining > 0 ? `Selected: ${previewNames}, and ${remaining} more.` : `Selected: ${previewNames}.`;

    bulkConfirmProceedBtn.textContent = isReject ? "Yes, Reject Selected" : "Yes, Shortlist Selected";
    bulkConfirmProceedBtn.style.background = isReject ? "#dc2626" : "";
    bulkConfirmProceedBtn.style.borderColor = isReject ? "#dc2626" : "";
    bulkConfirmModal.hidden = false;
  }

  function closeAllModals() {
    profileModal.hidden = true;
    resumeModal.hidden = true;
    bulkConfirmModal.hidden = true;
    pendingBulkAction = null;
  }

  function resetAllFilters() {
    state.jobId = "all";
    state.query = "";
    state.stage = "all";
    state.exp = "all";
    state.skill = "";
    state.minMatch = 0;
    state.page = 1;
    jobSelector.value = "all";
    searchInput.value = "";
    stageFilter.value = "all";
    expFilter.value = "all";
    skillFilter.value = "";
    matchFilter.value = "0";
    render();
  }

  // Event Listeners
  jobSelector.addEventListener("change", () => {
    state.jobId = jobSelector.value;
    state.page = 1;
    render();
  });
  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    state.page = 1;
    render();
  });
  stageFilter.addEventListener("change", () => {
    state.stage = stageFilter.value;
    state.page = 1;
    render();
  });
  expFilter.addEventListener("change", () => {
    state.exp = expFilter.value;
    state.page = 1;
    render();
  });
  skillFilter.addEventListener("input", () => {
    state.skill = skillFilter.value;
    state.page = 1;
    render();
  });
  matchFilter.addEventListener("change", () => {
    state.minMatch = Number(matchFilter.value);
    state.page = 1;
    render();
  });

  clearFiltersBtn.addEventListener("click", resetAllFilters);
  document.getElementById("am-empty-reset-btn").addEventListener("click", resetAllFilters);

  selectAllCheck.addEventListener("change", () => {
    const filtered = getFilteredApplicants();
    const start = (state.page - 1) * PAGE_SIZE;
    const pageRows = filtered.slice(start, start + PAGE_SIZE);
    pageRows.forEach((r) => {
      if (selectAllCheck.checked) state.selectedIds.add(r.id);
      else state.selectedIds.delete(r.id);
    });
    render();
  });

  clearSelectionBtn.addEventListener("click", () => {
    state.selectedIds.clear();
    render();
  });

  bulkShortlistBtn.addEventListener("click", () => openBulkConfirmation("Shortlisted"));
  bulkRejectBtn.addEventListener("click", () => openBulkConfirmation("Rejected"));

  bulkConfirmProceedBtn.addEventListener("click", () => {
    if (!pendingBulkAction) return;
    const count = state.selectedIds.size;
    applicants = applicants.map((c) =>
      state.selectedIds.has(c.id) ? { ...c, status: pendingBulkAction } : c
    );
    logRecruiterActivity(`bulk updated ${count} candidate${count === 1 ? "" : "s"} to ${pendingBulkAction}`);
    state.selectedIds.clear();
    saveApplicants();
    hydrateJobSelector();
    closeAllModals();
    render();
    showToast(`Updated ${count} candidate${count === 1 ? "" : "s"} to ${pendingBulkAction}.`);
  });

  profOpenResumeBtn.addEventListener("click", () => {
    const id = activeModalCandidateId;
    profileModal.hidden = true;
    if (id) openResumeModal(id);
  });

  profShortlistBtn.addEventListener("click", () => {
    const cand = applicants.find((a) => a.id === activeModalCandidateId);
    if (!cand) return;
    cand.status = "Shortlisted";
    saveApplicants();
    logRecruiterActivity(`shortlisted ${cand.name} for ${cand.jobTitle}`);
    closeAllModals();
    render();
    showToast(`${cand.name} moved to Shortlisted.`);
  });

  resDownloadBtn.addEventListener("click", () => {
    const c = applicants.find((a) => a.id === activeModalCandidateId);
    if (!c) return;
    const txt = `${c.name} (${c.designation})\n${c.email} | ${c.phone} | ${c.city}\nExperience: ${c.experience}\nEducation: ${c.education}\nSkills: ${c.skills.join(", ")}\n\nSummary:\n${c.bio}`;
    const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${c.name.replace(/\s+/g, "_")}_Summary.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(`Downloading summary for ${c.name}...`);
  });

  document.addEventListener("change", (e) => {
    const rowCheck = e.target.closest("[data-select-app]");
    if (rowCheck) {
      const id = rowCheck.dataset.selectApp;
      if (rowCheck.checked) state.selectedIds.add(id);
      else state.selectedIds.delete(id);
      render();
    }
  });

  document.addEventListener("click", (e) => {
    const pageBtn = e.target.closest("[data-page]");
    if (pageBtn && !pageBtn.disabled) {
      state.page = Number(pageBtn.dataset.page);
      render();
      return;
    }

    const profBtn = e.target.closest("[data-view-profile]");
    if (profBtn) {
      window.location.href = `recruiter-candidate-profile.html?id=${encodeURIComponent(profBtn.dataset.viewProfile)}`;
      return;
    }

    const resBtn = e.target.closest("[data-view-resume]");
    if (resBtn) {
      window.location.href = `resume-preview.html?id=${encodeURIComponent(resBtn.dataset.viewResume)}`;
      return;
    }

    if (
      e.target.matches("[data-close-modal]") ||
      e.target === profileModal ||
      e.target === resumeModal ||
      e.target === bulkConfirmModal
    ) {
      closeAllModals();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      closeSidebar();
    }
  });

  hydrateJobSelector();
  saveApplicants();
  render();
})();
