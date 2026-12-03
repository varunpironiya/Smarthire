(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const REC_JOBS_KEY = "smarthire_recruiter_jobs_v1";
  const PAGE_SIZE = 5;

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
    Active: "st-active",
    "Urgent Hiring": "st-active",
    Draft: "st-draft",
    Paused: "st-paused",
    Closed: "st-closed"
  };

  const DEFAULT_JOBS = [
    {
      id: "rj-1",
      title: "Staff Frontend Engineer – Design Systems",
      dept: "Frontend Platform",
      location: "Bengaluru",
      workMode: "Hybrid",
      employmentType: "Full-time",
      salary: "₹38L – ₹52L / yr",
      experience: "8+ yrs",
      applicants: 68,
      shortlisted: 11,
      postedDate: "01 Dec 2026",
      daysAgo: 1,
      status: "Active",
      summary: "Lead React, TypeScript, and multi-brand design system architecture across core merchant workflows."
    },
    {
      id: "rj-2",
      title: "Senior Distributed Systems Engineer",
      dept: "Core Payments",
      location: "Bengaluru",
      workMode: "Remote",
      employmentType: "Full-time",
      salary: "₹40L – ₹56L / yr",
      experience: "5-8 yrs",
      applicants: 54,
      shortlisted: 8,
      postedDate: "29 Nov 2026",
      daysAgo: 3,
      status: "Active",
      summary: "Build high-throughput Kafka and Go microservices supporting real-time payment settlements."
    },
    {
      id: "rj-3",
      title: "Lead Product Manager – Growth",
      dept: "Consumer Product",
      location: "Mumbai",
      workMode: "Hybrid",
      employmentType: "Full-time",
      salary: "₹42L – ₹58L / yr",
      experience: "5-8 yrs",
      applicants: 49,
      shortlisted: 6,
      postedDate: "27 Nov 2026",
      daysAgo: 5,
      status: "Active",
      summary: "Own activation, retention loops, and pricing experiments across core Indian metro cohorts."
    },
    {
      id: "rj-4",
      title: "Applied ML Engineer – Search Ranking",
      dept: "AI & Discovery",
      location: "Bengaluru",
      workMode: "Remote",
      employmentType: "Full-time",
      salary: "₹34L – ₹48L / yr",
      experience: "2-5 yrs",
      applicants: 41,
      shortlisted: 4,
      postedDate: "24 Nov 2026",
      daysAgo: 8,
      status: "Active",
      summary: "Design semantic retrieval and neural ranking pipelines with PyTorch and vector databases."
    },
    {
      id: "rj-5",
      title: "Data Engineering Lead – Real-Time Telemetry",
      dept: "Data Platform",
      location: "Hyderabad",
      workMode: "Hybrid",
      employmentType: "Full-time",
      salary: "₹32L – ₹45L / yr",
      experience: "5-8 yrs",
      applicants: 0,
      shortlisted: 0,
      postedDate: "02 Dec 2026",
      daysAgo: 0,
      status: "Draft",
      summary: "Draft requisition awaiting final compensation band sign-off from VP Engineering."
    },
    {
      id: "rj-6",
      title: "Principal Product Designer",
      dept: "Design Craft",
      location: "Mumbai",
      workMode: "On-site",
      employmentType: "Full-time",
      salary: "₹36L – ₹48L / yr",
      experience: "8+ yrs",
      applicants: 36,
      shortlisted: 3,
      postedDate: "18 Nov 2026",
      daysAgo: 14,
      status: "Paused",
      summary: "Paused temporarily while final-round portfolio reviews conclude for two finalists."
    },
    {
      id: "rj-7",
      title: "Contract UX Researcher – Vernacular Apps",
      dept: "User Research",
      location: "Pune",
      workMode: "Remote",
      employmentType: "Contract",
      salary: "₹16L – ₹22L / yr",
      experience: "2-5 yrs",
      applicants: 23,
      shortlisted: 5,
      postedDate: "12 Nov 2026",
      daysAgo: 20,
      status: "Active",
      summary: "6-month contract conducting qualitative field studies across Tier-2 and Tier-3 merchant hubs."
    },
    {
      id: "rj-8",
      title: "Cloud Security Architect (Zero Trust)",
      dept: "Security & Infra",
      location: "Chennai",
      workMode: "Hybrid",
      employmentType: "Full-time",
      salary: "₹44L – ₹60L / yr",
      experience: "8+ yrs",
      applicants: 0,
      shortlisted: 0,
      postedDate: "30 Nov 2026",
      daysAgo: 2,
      status: "Draft",
      summary: "Draft spec for Kubernetes workload isolation and SOC2 compliance automation."
    },
    {
      id: "rj-9",
      title: "Android Platform Engineer – Jetpack Compose",
      dept: "Mobile Apps",
      location: "Bengaluru",
      workMode: "On-site",
      employmentType: "Full-time",
      salary: "₹24L – ₹35L / yr",
      experience: "2-5 yrs",
      applicants: 58,
      shortlisted: 9,
      postedDate: "15 Oct 2026",
      daysAgo: 48,
      status: "Closed",
      summary: "Position filled in November 2026. Archived for future pipeline reference."
    },
    {
      id: "rj-10",
      title: "Frontend Engineering Intern (Summer Cohort)",
      dept: "Web Experience",
      location: "Bengaluru",
      workMode: "On-site",
      employmentType: "Internship",
      salary: "₹60k / month",
      experience: "0-2 yrs",
      applicants: 112,
      shortlisted: 14,
      postedDate: "20 Oct 2026",
      daysAgo: 43,
      status: "Closed",
      summary: "Internship cohort finalized for upcoming term."
    },
    {
      id: "rj-11",
      title: "Site Reliability Engineer – Multi-Region K8s",
      dept: "Infrastructure",
      location: "Gurugram",
      workMode: "Hybrid",
      employmentType: "Full-time",
      salary: "₹28L – ₹40L / yr",
      experience: "2-5 yrs",
      applicants: 31,
      shortlisted: 4,
      postedDate: "14 Nov 2026",
      daysAgo: 18,
      status: "Paused",
      summary: "Hiring panel scheduling paused pending Q1 headcount realignment."
    }
  ];

  function normalizeJob(job) {
    const normalizedStatus = job.status === "Urgent Hiring" ? "Active" : job.status || "Active";
    return {
      ...job,
      status: normalizedStatus,
      statusClass: STATUS_CLASSES[normalizedStatus] || "st-active",
      employmentType: job.employmentType || "Full-time",
      workMode: job.workMode || "Hybrid",
      postedDate: job.postedDate || "01 Dec 2026",
      daysAgo: typeof job.daysAgo === "number" ? job.daysAgo : 2,
      summary: job.summary || "Full-time opportunity within our growing product and engineering teams."
    };
  }

  function loadJobs() {
    try {
      const raw = localStorage.getItem(REC_JOBS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const normalized = parsed.map(normalizeJob);
          // Ensure Draft & Closed sample visibility if coming from minimal seed
          const hasDraft = normalized.some((j) => j.status === "Draft");
          const hasClosed = normalized.some((j) => j.status === "Closed");
          if (!hasDraft && !hasClosed) {
            return [...normalized, ...DEFAULT_JOBS.filter((d) => d.status === "Draft" || d.status === "Closed").map(normalizeJob)];
          }
          return normalized;
        }
      }
    } catch (_) {}
    return DEFAULT_JOBS.map(normalizeJob);
  }

  let jobs = loadJobs();

  function saveJobs() {
    try {
      localStorage.setItem(REC_JOBS_KEY, JSON.stringify(jobs));
    } catch (_) {}
  }

  const state = {
    query: "",
    status: "all",
    dateFilter: "all",
    page: 1
  };

  let editingJobId = null;
  let viewingJobId = null;
  let pendingConfirm = null;

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const dashBackdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");

  const navTotalJobs = document.getElementById("nav-total-jobs");
  const subtitleEl = document.getElementById("rjm-subtitle");
  const sumActive = document.getElementById("sum-active");
  const sumDraft = document.getElementById("sum-draft");
  const sumPaused = document.getElementById("sum-paused");
  const sumClosed = document.getElementById("sum-closed");

  const searchInput = document.getElementById("rjm-search-input");
  const statusFilter = document.getElementById("rjm-status-filter");
  const dateFilter = document.getElementById("rjm-date-filter");
  const clearFiltersBtn = document.getElementById("rjm-clear-filters-btn");

  const tableCountEl = document.getElementById("rjm-table-count");
  const filterLabelEl = document.getElementById("rjm-filter-label");
  const tableScrollEl = document.getElementById("rjm-table-scroll");
  const tableBodyEl = document.getElementById("rjm-table-body");
  const emptyStateEl = document.getElementById("rjm-empty-state");
  const paginationBarEl = document.getElementById("rjm-pagination-bar");
  const pageInfoEl = document.getElementById("rjm-page-info");
  const pageButtonsEl = document.getElementById("rjm-page-buttons");

  const viewModal = document.getElementById("view-job-modal");
  const viewTitle = document.getElementById("view-job-title");
  const viewSub = document.getElementById("view-job-sub");
  const viewSpecs = document.getElementById("view-job-specs");
  const viewDesc = document.getElementById("view-job-desc");
  const viewEditTrigger = document.getElementById("view-edit-trigger");

  const formModal = document.getElementById("job-form-modal");
  const formModalTitle = document.getElementById("job-form-modal-title");
  const jobForm = document.getElementById("rjm-job-form");
  const jfTitle = document.getElementById("jf-title");
  const jfDept = document.getElementById("jf-dept");
  const jfLocation = document.getElementById("jf-location");
  const jfWorkmode = document.getElementById("jf-workmode");
  const jfEmpType = document.getElementById("jf-emp-type");
  const jfStatus = document.getElementById("jf-status");
  const jfSalary = document.getElementById("jf-salary");
  const jfExp = document.getElementById("jf-exp");
  const jfSummary = document.getElementById("jf-summary");

  const confirmModal = document.getElementById("confirm-action-modal");
  const confirmEyebrow = document.getElementById("confirm-action-eyebrow");
  const confirmTitle = document.getElementById("confirm-action-title");
  const confirmDesc = document.getElementById("confirm-action-desc");
  const confirmProceedBtn = document.getElementById("confirm-action-proceed");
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

  const displayName = user.name || user.email.split("@")[0];
  document.getElementById("sidebar-user-name").textContent = displayName;
  document.getElementById("sidebar-user-email").textContent = user.email;
  document.getElementById("sidebar-avatar").textContent = computeInitials(displayName);
  subtitleEl.textContent = `Manage active, draft, paused, and closed requisitions for ${user.companyName || "your company"}.`;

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

  function renderSummaryCards() {
    const counts = { Active: 0, Draft: 0, Paused: 0, Closed: 0 };
    jobs.forEach((j) => {
      if (counts[j.status] !== undefined) counts[j.status] += 1;
    });
    sumActive.textContent = String(counts.Active);
    sumDraft.textContent = String(counts.Draft);
    sumPaused.textContent = String(counts.Paused);
    sumClosed.textContent = String(counts.Closed);
    navTotalJobs.textContent = String(jobs.length);

    document.querySelectorAll("[data-status-card]").forEach((card) => {
      card.classList.toggle("is-filtered", state.status === card.dataset.statusCard);
    });
  }

  function getFilteredJobs() {
    const q = state.query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (q && !job.title.toLowerCase().includes(q) && !job.dept.toLowerCase().includes(q)) {
        return false;
      }
      if (state.status !== "all" && job.status !== state.status) {
        return false;
      }
      if (state.dateFilter === "7" && job.daysAgo > 7) return false;
      if (state.dateFilter === "30" && job.daysAgo > 30) return false;
      if (state.dateFilter === "older" && job.daysAgo <= 30) return false;
      return true;
    });
  }

  function renderPagination(totalItems, totalPages) {
    if (totalItems === 0) {
      paginationBarEl.hidden = true;
      return;
    }
    paginationBarEl.hidden = false;
    const startIdx = (state.page - 1) * PAGE_SIZE + 1;
    const endIdx = Math.min(totalItems, state.page * PAGE_SIZE);
    pageInfoEl.textContent = `Showing ${startIdx}–${endIdx} of ${totalItems} job${totalItems === 1 ? "" : "s"}`;

    let btns = `<button type="button" class="rjm-page-btn" data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>Previous</button>`;
    for (let p = 1; p <= totalPages; p += 1) {
      btns += `<button type="button" class="rjm-page-btn ${p === state.page ? "active" : ""}" data-page="${p}">${p}</button>`;
    }
    btns += `<button type="button" class="rjm-page-btn" data-page="${state.page + 1}" ${state.page >= totalPages ? "disabled" : ""}>Next</button>`;
    pageButtonsEl.innerHTML = btns;
  }

  function render() {
    renderSummaryCards();

    const filtered = getFilteredJobs();
    const hasFilters = Boolean(state.query.trim() || state.status !== "all" || state.dateFilter !== "all");
    clearFiltersBtn.hidden = !hasFilters;

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;

    tableCountEl.textContent = `${filtered.length} job posting${filtered.length === 1 ? "" : "s"}`;
    filterLabelEl.textContent =
      state.status === "all" ? "Showing all statuses" : `Filtered: ${state.status}`;

    if (filtered.length === 0) {
      tableScrollEl.hidden = true;
      emptyStateEl.hidden = false;
      paginationBarEl.hidden = true;
      tableBodyEl.innerHTML = "";
      return;
    }

    tableScrollEl.hidden = false;
    emptyStateEl.hidden = true;

    const start = (state.page - 1) * PAGE_SIZE;
    const pageRows = filtered.slice(start, start + PAGE_SIZE);

    tableBodyEl.innerHTML = pageRows
      .map((job) => {
        const pauseLabel =
          job.status === "Paused" ? "Resume" : job.status === "Draft" ? "Publish" : "Pause";
        return `
          <tr>
            <td data-label="Job title">
              <button type="button" class="rjm-job-title-btn" data-view-job="${job.id}">${job.title}</button>
              <span class="rjm-job-salary">${job.salary} • ${job.experience}</span>
            </td>
            <td data-label="Department">${job.dept}</td>
            <td data-label="Location">${job.location} (${job.workMode})</td>
            <td data-label="Employment type">${job.employmentType}</td>
            <td data-label="Applicants" class="mono">
              <strong>${job.applicants}</strong>
              ${job.shortlisted > 0 ? `<span style="font-size:11px;color:var(--ink-muted);"> (${job.shortlisted} shortlisted)</span>` : ""}
            </td>
            <td data-label="Posted date">${job.postedDate}</td>
            <td data-label="Status">
              <span class="rec-status-pill ${STATUS_CLASSES[job.status] || "st-active"}">${job.status}</span>
            </td>
            <td data-label="Actions">
              <div class="rjm-actions-row">
                <button type="button" class="rjm-act-btn" data-view-job="${job.id}">View</button>
                <button type="button" class="rjm-act-btn" data-edit-job="${job.id}">Edit</button>
                <button type="button" class="rjm-act-btn" data-duplicate-job="${job.id}">Duplicate</button>
                ${
                  job.status !== "Closed"
                    ? `<button type="button" class="rjm-act-btn" data-pause-job="${job.id}">${pauseLabel}</button>`
                    : ""
                }
                <button type="button" class="rjm-act-btn rjm-act-danger" data-delete-job="${job.id}">Delete</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    renderPagination(filtered.length, totalPages);
  }

  // Modal Helpers
  function closeAllModals() {
    viewModal.hidden = true;
    formModal.hidden = true;
    confirmModal.hidden = true;
    pendingConfirm = null;
  }

  function openJobFormModal(job = null) {
    editingJobId = job ? job.id : null;
    formModalTitle.textContent = job ? `Edit: ${job.title}` : "Post New Job";
    document.getElementById("jf-submit-btn").textContent = job ? "Save Changes" : "Create Job Posting";

    ["grp-jf-title", "grp-jf-dept", "grp-jf-location"].forEach((id) =>
      document.getElementById(id).classList.remove("has-error")
    );
    ["err-jf-title", "err-jf-dept", "err-jf-location"].forEach((id) => {
      document.getElementById(id).textContent = "";
    });

    if (job) {
      jfTitle.value = job.title;
      jfDept.value = job.dept;
      jfLocation.value = job.location;
      jfWorkmode.value = job.workMode;
      jfEmpType.value = job.employmentType;
      jfStatus.value = job.status;
      jfSalary.value = job.salary;
      jfExp.value = job.experience;
      jfSummary.value = job.summary;
    } else {
      jobForm.reset();
      jfWorkmode.value = "Hybrid";
      jfEmpType.value = "Full-time";
      jfStatus.value = "Active";
    }

    formModal.hidden = false;
    jfTitle.focus();
  }

  function openViewModal(jobId) {
    const job = jobs.find((j) => j.id === jobId);
    if (!job) return;
    viewingJobId = job.id;
    viewTitle.textContent = job.title;
    viewSub.textContent = `${job.dept} • ${job.location} (${job.workMode})`;
    viewSpecs.innerHTML = `
      <div><strong>Status</strong><span>${job.status}</span></div>
      <div><strong>Employment Type</strong><span>${job.employmentType}</span></div>
      <div><strong>Salary Range</strong><span class="mono">${job.salary}</span></div>
      <div><strong>Experience Band</strong><span>${job.experience}</span></div>
      <div><strong>Applicants</strong><span class="mono">${job.applicants} (${job.shortlisted} shortlisted)</span></div>
      <div><strong>Posted Date</strong><span>${job.postedDate}</span></div>
    `;
    viewDesc.textContent = job.summary;
    viewModal.hidden = false;
  }

  function openConfirmDialog({ eyebrow, title, desc, buttonText, onConfirm }) {
    confirmEyebrow.textContent = eyebrow;
    confirmTitle.textContent = title;
    confirmDesc.textContent = desc;
    confirmProceedBtn.textContent = buttonText;
    pendingConfirm = onConfirm;
    confirmModal.hidden = false;
  }

  function resetFilters() {
    state.query = "";
    state.status = "all";
    state.dateFilter = "all";
    state.page = 1;
    searchInput.value = "";
    statusFilter.value = "all";
    dateFilter.value = "all";
    render();
  }

  // Event Listeners
  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    state.page = 1;
    render();
  });

  statusFilter.addEventListener("change", () => {
    state.status = statusFilter.value;
    state.page = 1;
    render();
  });

  dateFilter.addEventListener("change", () => {
    state.dateFilter = dateFilter.value;
    state.page = 1;
    render();
  });

  clearFiltersBtn.addEventListener("click", resetFilters);
  document.getElementById("rjm-empty-reset-btn").addEventListener("click", resetFilters);
  document.getElementById("post-new-job-btn").addEventListener("click", () => openJobFormModal(null));
  document.getElementById("rjm-empty-post-btn").addEventListener("click", () => openJobFormModal(null));

  viewEditTrigger.addEventListener("click", () => {
    if (viewingJobId) {
      window.location.href = `edit-job.html?id=${encodeURIComponent(viewingJobId)}`;
    }
  });

  confirmProceedBtn.addEventListener("click", () => {
    if (typeof pendingConfirm === "function") pendingConfirm();
    closeAllModals();
  });

  jobForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const setErr = (grpId, errId, msg) => {
      document.getElementById(grpId).classList.toggle("has-error", Boolean(msg));
      document.getElementById(errId).textContent = msg;
      return !msg;
    };

    const ok = [
      setErr("grp-jf-title", "err-jf-title", jfTitle.value.trim().length < 3 ? "Enter a job title (min 3 characters)." : ""),
      setErr("grp-jf-dept", "err-jf-dept", !jfDept.value.trim() ? "Enter department name." : ""),
      setErr("grp-jf-location", "err-jf-location", !jfLocation.value.trim() ? "Enter job location." : "")
    ].every(Boolean);

    if (!ok) return;

    const statusVal = jfStatus.value;
    const payload = {
      title: jfTitle.value.trim(),
      dept: jfDept.value.trim(),
      location: jfLocation.value.trim(),
      workMode: jfWorkmode.value,
      employmentType: jfEmpType.value,
      status: statusVal,
      statusClass: STATUS_CLASSES[statusVal] || "st-active",
      salary: jfSalary.value.trim() || "₹24L – ₹38L / yr",
      experience: jfExp.value.trim() || "2–5 yrs",
      summary: jfSummary.value.trim() || "Collaborate with engineering and product teams to ship high-impact releases."
    };

    if (editingJobId) {
      jobs = jobs.map((j) => (j.id === editingJobId ? { ...j, ...payload } : j));
      showToast(`Updated "${payload.title}".`);
    } else {
      const todayLabel = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
      jobs.unshift({
        id: `rj-${Date.now()}`,
        applicants: 0,
        shortlisted: 0,
        postedDate: todayLabel,
        daysAgo: 0,
        ...payload
      });
      state.page = 1;
      showToast(`Created "${payload.title}" (${payload.status}).`);
    }

    saveJobs();
    closeAllModals();
    render();
  });

  document.addEventListener("click", (e) => {
    const statusCard = e.target.closest("[data-status-card]");
    if (statusCard) {
      const chosen = statusCard.dataset.statusCard;
      state.status = state.status === chosen ? "all" : chosen;
      statusFilter.value = state.status;
      state.page = 1;
      render();
      return;
    }

    const pageBtn = e.target.closest("[data-page]");
    if (pageBtn && !pageBtn.disabled) {
      state.page = Number(pageBtn.dataset.page);
      render();
      return;
    }

    const viewBtn = e.target.closest("[data-view-job]");
    if (viewBtn) {
      window.location.href = `recruiter-job-overview.html?id=${encodeURIComponent(viewBtn.dataset.viewJob)}`;
      return;
    }

    const editBtn = e.target.closest("[data-edit-job]");
    if (editBtn) {
      window.location.href = `edit-job.html?id=${encodeURIComponent(editBtn.dataset.editJob)}`;
      return;
    }

    const dupBtn = e.target.closest("[data-duplicate-job]");
    if (dupBtn) {
      const source = jobs.find((j) => j.id === dupBtn.dataset.duplicateJob);
      if (source) {
        const todayLabel = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
        const copy = {
          ...source,
          id: `rj-${Date.now()}`,
          title: `${source.title} (Copy)`,
          applicants: 0,
          shortlisted: 0,
          postedDate: todayLabel,
          daysAgo: 0,
          status: "Draft",
          statusClass: "st-draft"
        };
        jobs.unshift(copy);
        state.page = 1;
        saveJobs();
        render();
        showToast(`Duplicated "${source.title}" as a Draft.`);
      }
      return;
    }

    const pauseBtn = e.target.closest("[data-pause-job]");
    if (pauseBtn) {
      const job = jobs.find((j) => j.id === pauseBtn.dataset.pauseJob);
      if (!job) return;

      if (job.status === "Active") {
        openConfirmDialog({
          eyebrow: "Pause Job Posting",
          title: `Pause "${job.title}"?`,
          desc: `This job currently has ${job.applicants} applicant${job.applicants === 1 ? "" : "s"}. Pausing hides it from public search and pauses new submissions until resumed.`,
          buttonText: "Yes, Pause Job",
          onConfirm: () => {
            job.status = "Paused";
            job.statusClass = "st-paused";
            saveJobs();
            render();
            showToast(`Paused "${job.title}".`);
          }
        });
      } else {
        job.status = "Active";
        job.statusClass = "st-active";
        saveJobs();
        render();
        showToast(`"${job.title}" is now Active.`);
      }
      return;
    }

    const delBtn = e.target.closest("[data-delete-job]");
    if (delBtn) {
      const job = jobs.find((j) => j.id === delBtn.dataset.deleteJob);
      if (!job) return;
      openConfirmDialog({
        eyebrow: "Confirm Deletion",
        title: `Delete "${job.title}"?`,
        desc: `This permanently removes the requisition (${job.applicants} recorded applicant${job.applicants === 1 ? "" : "s"}) from your SmartHire workspace.`,
        buttonText: "Yes, Delete Job",
        onConfirm: () => {
          jobs = jobs.filter((j) => j.id !== job.id);
          saveJobs();
          render();
          showToast(`Deleted "${job.title}".`);
        }
      });
      return;
    }

    if (
      e.target.matches("[data-close-modal]") ||
      e.target === viewModal ||
      e.target === formModal ||
      e.target === confirmModal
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

  saveJobs();
  render();
})();
