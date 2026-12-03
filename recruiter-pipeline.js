(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const REC_JOBS_KEY = "smarthire_recruiter_jobs_v1";
  const REC_APPS_KEY = "smarthire_recruiter_applicants_v2";
  const REC_ACTIVITY_KEY = "smarthire_recruiter_activity_v1";
  const APP_RECORDS_KEY = "smarthire_application_records_v1";
  const STAGE_OVERRIDES_KEY = "smarthire_app_stage_overrides_v1";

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

  const STAGES = ["Applied", "Shortlisted", "Interview", "Offered", "Rejected"];

  const STATUS_CLASSES = {
    Applied: "st-new",
    Shortlisted: "st-shortlisted",
    Interview: "st-interview",
    Offered: "st-offered",
    Rejected: "st-rejected"
  };

  const JOB_TRACKER_MAP = {
    "rj-1": "razorpay-frontend",
    "rj-2": "postman-backend",
    "rj-3": "zepto-pm",
    "rj-4": "swiggy-genai"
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
      trackerId: "razorpay-frontend",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      name: "Ananya Deshmukh",
      email: "ananya@tech.in",
      expYears: 7,
      experience: "7 yrs",
      match: 95,
      appliedDate: "02 Dec 2026",
      status: "Shortlisted",
      avatarColor: "#4F46E5"
    },
    {
      id: "cand-2",
      jobId: "rj-2",
      trackerId: "postman-backend",
      jobTitle: "Senior Distributed Systems Engineer",
      name: "Kabir Nair",
      email: "kabir.nair@systems.in",
      expYears: 6,
      experience: "6 yrs",
      match: 92,
      appliedDate: "02 Dec 2026",
      status: "Interview",
      avatarColor: "#0EA5E9"
    },
    {
      id: "cand-3",
      jobId: "rj-4",
      trackerId: "swiggy-genai",
      jobTitle: "Applied ML Engineer – Search Ranking",
      name: "Meera Krishnan",
      email: "meera.k@mlcraft.in",
      expYears: 4,
      experience: "4 yrs",
      match: 91,
      appliedDate: "01 Dec 2026",
      status: "Applied",
      avatarColor: "#7C3AED"
    },
    {
      id: "cand-4",
      jobId: "rj-1",
      trackerId: "browserstack-fe",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      name: "Divya Iyer",
      email: "divya.iyer@ui.co.in",
      expYears: 9,
      experience: "9 yrs",
      match: 90,
      appliedDate: "01 Dec 2026",
      status: "Offered",
      avatarColor: "#059669"
    },
    {
      id: "cand-5",
      jobId: "rj-3",
      trackerId: "zepto-pm",
      jobTitle: "Lead Product Manager – Growth",
      name: "Siddharth Verma",
      email: "siddharth.v@product.in",
      expYears: 6,
      experience: "6 yrs",
      match: 88,
      appliedDate: "30 Nov 2026",
      status: "Applied",
      avatarColor: "#EA580C"
    },
    {
      id: "cand-6",
      jobId: "rj-2",
      trackerId: "postman-backend",
      jobTitle: "Senior Distributed Systems Engineer",
      name: "Arjun Malhotra",
      email: "arjun.m@cloud.in",
      expYears: 5,
      experience: "5 yrs",
      match: 85,
      appliedDate: "30 Nov 2026",
      status: "Applied",
      avatarColor: "#2563EB"
    },
    {
      id: "cand-7",
      jobId: "rj-1",
      trackerId: "razorpay-frontend",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      name: "Rhea Chatterjee",
      email: "rhea.c@webperf.in",
      expYears: 4,
      experience: "4 yrs",
      match: 82,
      appliedDate: "29 Nov 2026",
      status: "Applied",
      avatarColor: "#DB2777"
    },
    {
      id: "cand-8",
      jobId: "rj-4",
      trackerId: "swiggy-genai",
      jobTitle: "Applied ML Engineer – Search Ranking",
      name: "Vikramaditya Rao",
      email: "vikram.rao@data.in",
      expYears: 3,
      experience: "3 yrs",
      match: 79,
      appliedDate: "28 Nov 2026",
      status: "Shortlisted",
      avatarColor: "#0D9488"
    },
    {
      id: "cand-9",
      jobId: "rj-1",
      trackerId: "zomato-analyst",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      name: "Nikhil Joshi",
      email: "nikhil.joshi@dev.in",
      expYears: 2,
      experience: "2 yrs",
      match: 68,
      appliedDate: "27 Nov 2026",
      status: "Rejected",
      avatarColor: "#64748B"
    },
    {
      id: "cand-10",
      jobId: "rj-2",
      trackerId: "postman-backend",
      jobTitle: "Senior Distributed Systems Engineer",
      name: "Tanvi Deshpande",
      email: "tanvi.d@infra.in",
      expYears: 8,
      experience: "8 yrs",
      match: 89,
      appliedDate: "27 Nov 2026",
      status: "Interview",
      avatarColor: "#4338CA"
    }
  ];

  // Normalize New / Under Review -> Applied for the 5 Kanban columns
  function normalizeKanbanStage(status) {
    if (STAGES.includes(status)) return status;
    return "Applied";
  }

  function loadJobs() {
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
    return DEFAULT_APPLICANTS.map((c) => ({ ...c }));
  }

  const jobsList = loadJobs();
  let applicants = loadApplicants();

  const state = {
    query: "",
    jobId: "all",
    exp: "all",
    minMatch: 0
  };

  let draggedId = null;
  let pendingTransition = null;

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const dashBackdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");
  const navPipeCount = document.getElementById("nav-pipe-count");

  const searchInput = document.getElementById("kb-search-input");
  const jobSelector = document.getElementById("kb-job-selector");
  const expFilter = document.getElementById("kb-exp-filter");
  const matchFilter = document.getElementById("kb-match-filter");
  const clearBtn = document.getElementById("kb-clear-btn");
  const syncTextEl = document.getElementById("kb-sync-text");

  const confirmModal = document.getElementById("kb-confirm-modal");
  const confirmEyebrow = document.getElementById("kb-confirm-eyebrow");
  const confirmTitle = document.getElementById("kb-confirm-title");
  const confirmDesc = document.getElementById("kb-confirm-desc");
  const confirmNote = document.getElementById("kb-confirm-note");
  const confirmProceedBtn = document.getElementById("kb-confirm-proceed-btn");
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

  function hydrateJobSelector() {
    const opts = [`<option value="all">All Job Requisitions</option>`];
    jobsList.forEach((j) => {
      opts.push(`<option value="${j.id}">${j.title}</option>`);
    });
    jobSelector.innerHTML = opts.join("");
  }

  // Persist stage transition to Recruiter store AND Candidate Tracking store
  function persistStageUpdateToBackend(cand, fromStage, toStage, noteText = "") {
    cand.status = toStage;
    const timestamp = new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }) + " IST";

    try {
      // 1. Save recruiter applicants dataset
      localStorage.setItem(REC_APPS_KEY, JSON.stringify(applicants));

      // 2. Sync to candidate tracking overrides (read by my-applications.js & application-details.js)
      const trackerKey = cand.trackerId || JOB_TRACKER_MAP[cand.jobId] || cand.jobId;
      const rawOv = localStorage.getItem(STAGE_OVERRIDES_KEY);
      const overrides = rawOv ? JSON.parse(rawOv) : {};
      const existing = overrides[trackerKey] || {};
      const stageDates = { ...(existing.stageDates || {}) };
      stageDates[toStage] = timestamp;

      const feedbackObj = noteText
        ? {
            author: `${displayName} (${user.companyName || "Recruiting Team"})`,
            date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
            text: noteText
          }
        : existing.recruiterFeedback || {
            author: `${displayName} (${user.companyName || "Recruiting Team"})`,
            date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
            text: `Application status updated from ${fromStage} to ${toStage} via SmartHire ATS.`
          };

      overrides[trackerKey] = {
        ...existing,
        status: toStage,
        statusUpdatedDate: timestamp,
        stageDates,
        rejectedAfterStage: toStage === "Rejected" ? fromStage : undefined,
        note: noteText || feedbackObj.text,
        recruiterFeedback: feedbackObj
      };
      localStorage.setItem(STAGE_OVERRIDES_KEY, JSON.stringify(overrides));

      // 3. Also update matching records in smarthire_application_records_v1 if present
      const rawRecs = localStorage.getItem(APP_RECORDS_KEY);
      if (rawRecs) {
        const recs = JSON.parse(rawRecs);
        if (Array.isArray(recs)) {
          const syncedRecs = recs.map((r) =>
            r.id === trackerKey || r.title === cand.jobTitle
              ? { ...r, status: toStage, statusUpdatedDate: timestamp, note: feedbackObj.text }
              : r
          );
          localStorage.setItem(APP_RECORDS_KEY, JSON.stringify(syncedRecs));
        }
      }

      // 4. Append recruiter activity log
      const rawAct = localStorage.getItem(REC_ACTIVITY_KEY);
      const acts = rawAct ? JSON.parse(rawAct) : [];
      if (Array.isArray(acts)) {
        acts.unshift({
          actor: displayName,
          action: `moved ${cand.name} to ${toStage} (${cand.jobTitle})`,
          time: "Just now"
        });
        localStorage.setItem(REC_ACTIVITY_KEY, JSON.stringify(acts));
      }
    } catch (_) {}

    syncTextEl.textContent = `Saved & synced (${cand.name} → ${toStage})`;
  }

  function matchesExperience(expYears, band) {
    if (band === "all") return true;
    const y = Number(expYears || 0);
    if (band === "0-2") return y <= 2;
    if (band === "2-5") return y >= 2 && y <= 5;
    if (band === "5-8") return y >= 5 && y <= 8;
    if (band === "8+") return y >= 8;
    return true;
  }

  function getFilteredCandidates() {
    const q = state.query.trim().toLowerCase();
    return applicants.filter((c) => {
      if (q && !c.name.toLowerCase().includes(q) && !c.email.toLowerCase().includes(q)) return false;
      if (state.jobId !== "all" && c.jobId !== state.jobId) return false;
      if (!matchesExperience(c.expYears, state.exp)) return false;
      if (state.minMatch > 0 && Number(c.match || 0) < state.minMatch) return false;
      return true;
    });
  }

  function buildCardHtml(c, stage) {
    const badgeClass = STATUS_CLASSES[stage] || "st-new";
    const expText = c.experience || `${c.expYears || 4} yrs`;
    return `
      <article class="kb-card" draggable="true" data-cand-id="${c.id}" aria-label="${c.name}, ${stage}">
        <div class="kb-card-top">
          <div class="kb-cand-id">
            <div class="kb-avatar" style="background:${c.avatarColor || "#4F46E5"};" aria-hidden="true">
              ${computeInitials(c.name)}
            </div>
            <div style="min-width:0;">
              <div class="kb-cand-name">
                <a href="recruiter-candidate-profile.html?id=${encodeURIComponent(c.id)}">${c.name}</a>
              </div>
              <span class="kb-match-chip ${c.match >= 85 ? "is-high" : ""}">~${c.match}% est.</span>
            </div>
          </div>
          <span class="rec-status-pill ${badgeClass}">${stage}</span>
        </div>

        <p class="kb-job-role">${c.jobTitle}</p>

        <div class="kb-meta-row">
          <span>Exp: <strong class="mono">${expText}</strong></span>
          <span>Applied: ${c.appliedDate}</span>
        </div>

        <div class="kb-card-footer">
          <div class="kb-card-links">
            <a href="recruiter-candidate-profile.html?id=${encodeURIComponent(c.id)}">Profile</a>
            <a href="resume-preview.html?id=${encodeURIComponent(c.id)}">Resume</a>
          </div>
          <select class="kb-move-select" data-move-select="${c.id}" aria-label="Change stage for ${c.name}">
            ${STAGES.map((st) => `<option value="${st}" ${st === stage ? "selected" : ""}>${st}</option>`).join("")}
          </select>
        </div>
      </article>
    `;
  }

  function renderBoard() {
    const filtered = getFilteredCandidates();
    navPipeCount.textContent = String(filtered.length);

    const hasFilters = Boolean(
      state.query.trim() || state.jobId !== "all" || state.exp !== "all" || state.minMatch > 0
    );
    clearBtn.hidden = !hasFilters;

    STAGES.forEach((stage) => {
      const colCards = filtered.filter((c) => normalizeKanbanStage(c.status) === stage);
      document.getElementById(`col-count-${stage}`).textContent = String(colCards.length);
      const dropZone = document.getElementById(`col-cards-${stage}`);
      dropZone.innerHTML =
        colCards.length > 0
          ? colCards.map((c) => buildCardHtml(c, stage)).join("")
          : `<div class="kb-col-empty">Drop candidate here for ${stage}</div>`;
    });
  }

  function needsConfirmation(fromStage, toStage) {
    if (toStage === "Offered" || toStage === "Rejected") return true;
    const fromIdx = STAGES.indexOf(fromStage);
    const toIdx = STAGES.indexOf(toStage);
    if (fromStage === "Offered" || fromStage === "Rejected") return true;
    return toIdx < fromIdx; // Backward movement
  }

  function attemptStageTransition(candId, targetStage) {
    const cand = applicants.find((a) => a.id === candId);
    if (!cand) return;
    const fromStage = normalizeKanbanStage(cand.status);
    if (fromStage === targetStage) return;

    if (needsConfirmation(fromStage, targetStage)) {
      pendingTransition = { candId, fromStage, targetStage };
      const isReject = targetStage === "Rejected";
      const isOffer = targetStage === "Offered";

      confirmEyebrow.textContent = isReject
        ? "Final Outcome • Rejection"
        : isOffer
        ? "Final Outcome • Job Offer"
        : "Confirm Stage Rollback";
      confirmEyebrow.style.color = isReject ? "#dc2626" : isOffer ? "#047857" : "var(--brand-primary)";
      confirmTitle.textContent = `Move ${cand.name} to ${targetStage}?`;
      confirmDesc.textContent = isReject
        ? `This final outcome marks ${cand.name}'s application for "${cand.jobTitle}" as Rejected and updates their candidate tracking view.`
        : isOffer
        ? `This final outcome updates ${cand.name}'s status to Offered and notifies their candidate tracking timeline.`
        : `Confirm moving ${cand.name} from ${fromStage} back to ${targetStage}.`;

      confirmNote.value = "";
      confirmProceedBtn.textContent = isReject
        ? "Confirm Reject & Sync"
        : isOffer
        ? "Confirm Offer & Sync"
        : "Confirm Move & Sync";
      confirmProceedBtn.style.background = isReject ? "#dc2626" : "";
      confirmProceedBtn.style.borderColor = isReject ? "#dc2626" : "";
      confirmModal.hidden = false;
    } else {
      persistStageUpdateToBackend(cand, fromStage, targetStage);
      renderBoard();
      showToast(`Moved ${cand.name} to ${targetStage} (synced with candidate tracker).`);
    }
  }

  // Drag & Drop Listeners
  document.addEventListener("dragstart", (e) => {
    const card = e.target.closest(".kb-card[data-cand-id]");
    if (!card) return;
    draggedId = card.dataset.candId;
    card.classList.add("dragging");
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", draggedId);
    }
  });

  document.addEventListener("dragend", (e) => {
    const card = e.target.closest(".kb-card");
    if (card) card.classList.remove("dragging");
    document.querySelectorAll(".kb-column.drag-over").forEach((col) => col.classList.remove("drag-over"));
    draggedId = null;
  });

  document.querySelectorAll(".kb-column").forEach((col) => {
    col.addEventListener("dragover", (e) => {
      e.preventDefault();
      col.classList.add("drag-over");
    });

    col.addEventListener("dragleave", () => {
      col.classList.remove("drag-over");
    });

    col.addEventListener("drop", (e) => {
      e.preventDefault();
      col.classList.remove("drag-over");
      const id = (e.dataTransfer && e.dataTransfer.getData("text/plain")) || draggedId;
      const targetStage = col.dataset.stage;
      if (id && targetStage) {
        attemptStageTransition(id, targetStage);
      }
    });
  });

  // Accessible Select Move Fallback
  document.addEventListener("change", (e) => {
    const moveSel = e.target.closest("[data-move-select]");
    if (moveSel) {
      const id = moveSel.dataset.moveSelect;
      const targetStage = moveSel.value;
      // Revert select UI until confirmed if confirmation modal opens
      renderBoard();
      attemptStageTransition(id, targetStage);
    }
  });

  // Confirm Modal Submit / Cancel
  confirmProceedBtn.addEventListener("click", () => {
    if (!pendingTransition) return;
    const { candId, fromStage, targetStage } = pendingTransition;
    const cand = applicants.find((a) => a.id === candId);
    if (cand) {
      persistStageUpdateToBackend(cand, fromStage, targetStage, confirmNote.value.trim());
      showToast(`${cand.name} updated to ${targetStage} and synced to candidate tracker.`);
    }
    pendingTransition = null;
    confirmModal.hidden = true;
    renderBoard();
  });

  document.addEventListener("click", (e) => {
    if (e.target.matches("[data-close-modal]") || e.target === confirmModal) {
      pendingTransition = null;
      confirmModal.hidden = true;
      renderBoard();
    }
  });

  // Filter Controls
  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    renderBoard();
  });
  jobSelector.addEventListener("change", () => {
    state.jobId = jobSelector.value;
    renderBoard();
  });
  expFilter.addEventListener("change", () => {
    state.exp = expFilter.value;
    renderBoard();
  });
  matchFilter.addEventListener("change", () => {
    state.minMatch = Number(matchFilter.value);
    renderBoard();
  });
  clearBtn.addEventListener("click", () => {
    state.query = "";
    state.jobId = "all";
    state.exp = "all";
    state.minMatch = 0;
    searchInput.value = "";
    jobSelector.value = "all";
    expFilter.value = "all";
    matchFilter.value = "0";
    renderBoard();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      pendingTransition = null;
      confirmModal.hidden = true;
      closeSidebar();
    }
  });

  hydrateJobSelector();
  renderBoard();
})();
