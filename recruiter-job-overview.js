(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const REC_JOBS_KEY = "smarthire_recruiter_jobs_v1";
  const REC_ACTIVITY_KEY = "smarthire_recruiter_activity_v1";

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

  const FALLBACK_JOB = {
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
    status: "Active"
  };

  function loadJobsList() {
    try {
      const raw = localStorage.getItem(REC_JOBS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return [FALLBACK_JOB];
  }

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  let jobsList = loadJobsList();
  let currentJob = (requestedId && jobsList.find((j) => j.id === requestedId)) || jobsList[0] || FALLBACK_JOB;

  // Derive realistic per-campaign funnel counts from total applicants & shortlisted
  function computeCampaignCounts(job) {
    const total = Number(job.applicants || 0);
    if (total === 0) {
      return { total: 0, newCount: 0, shortlisted: 0, interview: 0, offered: 0, rejected: 0 };
    }
    const shortlisted = Math.min(total, Number(job.shortlisted || Math.max(2, Math.round(total * 0.16))));
    const interview = Math.min(total - shortlisted, Math.max(1, Math.round(total * 0.1)));
    const offered = total >= 20 ? Math.max(1, Math.round(total * 0.03)) : 0;
    const rejected = Math.min(total - shortlisted - interview - offered, Math.max(1, Math.round(total * 0.28)));
    const newCount = Math.max(0, total - shortlisted - interview - offered - rejected);
    return { total, newCount, shortlisted, interview, offered, rejected };
  }

  let counts = computeCampaignCounts(currentJob);

  const topCandidates =
    counts.total > 0
      ? [
          {
            id: "tc-1",
            name: "Ananya Deshmukh",
            role: "Lead UI Platform Engineer",
            city: "Bengaluru",
            exp: "7 yrs",
            match: 95,
            skills: ["React", "TypeScript", "Design Systems"],
            stage: "Shortlisted",
            stageClass: "st-shortlisted"
          },
          {
            id: "tc-2",
            name: "Kabir Nair",
            role: "Senior Frontend Architect",
            city: "Bengaluru",
            exp: "6 yrs",
            match: 91,
            skills: ["React", "Web Perf", "CSS"],
            stage: "Interview",
            stageClass: "st-interview"
          },
          {
            id: "tc-3",
            name: "Meera Krishnan",
            role: "Staff UI Engineer",
            city: "Hyderabad",
            exp: "8 yrs",
            match: 88,
            skills: ["TypeScript", "Accessibility", "React"],
            stage: "New",
            stageClass: "st-new"
          },
          {
            id: "tc-4",
            name: "Divya Iyer",
            role: "Principal Frontend Engineer",
            city: "Chennai",
            exp: "8+ yrs",
            match: 86,
            skills: ["Design Systems", "Storybook", "TypeScript"],
            stage: "Offered",
            stageClass: "st-offered"
          }
        ]
      : [];

  const campaignActivities =
    counts.total > 0
      ? [
          { actor: "Meera Krishnan", detail: `applied for ${currentJob.title} with portfolio`, time: "35 mins ago" },
          { actor: user.name || "Rohan Kulkarni", detail: "shortlisted Ananya Deshmukh after portfolio review", time: "2 hours ago" },
          { actor: "Vikram Sethi (Panelist)", detail: "confirmed Technical Architecture interview with Kabir Nair", time: "Yesterday" },
          { actor: user.name || "Rohan Kulkarni", detail: "extended offer package to Divya Iyer", time: "2 days ago" }
        ]
      : [
          { actor: user.name || "Hiring Team", detail: `created requisition "${currentJob.title}" (${currentJob.status})`, time: "Recently" }
        ];

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const dashBackdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");

  const companyLogoEl = document.getElementById("jo-company-logo");
  const titleEl = document.getElementById("jo-title");
  const statusPillEl = document.getElementById("jo-status-pill");
  const companyMetaEl = document.getElementById("jo-company-meta");
  const specsStripEl = document.getElementById("jo-specs-strip");
  const editJobBtn = document.getElementById("jo-edit-job-btn");
  const closeJobBtn = document.getElementById("jo-close-job-btn");

  const kpiTotal = document.getElementById("kpi-total");
  const kpiNew = document.getElementById("kpi-new");
  const kpiShortlisted = document.getElementById("kpi-shortlisted");
  const kpiInterview = document.getElementById("kpi-interview");
  const kpiOffered = document.getElementById("kpi-offered");
  const kpiRejected = document.getElementById("kpi-rejected");

  const donutSvg = document.getElementById("jo-dist-donut");
  const donutTotalEl = document.getElementById("jo-donut-total");
  const distBarsEl = document.getElementById("jo-dist-bars");
  const topCandidatesEl = document.getElementById("jo-top-candidates");
  const activityListEl = document.getElementById("jo-activity-list");

  const closeModal = document.getElementById("close-job-modal");
  const closeJobDesc = document.getElementById("close-job-desc");
  const confirmCloseJobBtn = document.getElementById("confirm-close-job-btn");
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
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  // Hydrate Sidebar Identity
  const displayName = user.name || user.email.split("@")[0];
  const companyName = user.companyName || "SmartHire Partner";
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

  function renderHeader() {
    if (user.companyLogoDataUrl) {
      companyLogoEl.innerHTML = `<img src="${user.companyLogoDataUrl}" alt="${companyName} logo" />`;
    } else {
      companyLogoEl.textContent = computeInitials(companyName);
    }

    const st = currentJob.status || "Active";
    titleEl.textContent = currentJob.title;
    statusPillEl.textContent = st;
    statusPillEl.className = `rec-status-pill ${STATUS_CLASSES[st] || "st-active"}`;

    companyMetaEl.textContent = `${companyName} • ${currentJob.dept || "Engineering"} • Posted ${currentJob.postedDate || "01 Dec 2026"}`;

    specsStripEl.innerHTML = `
      <span class="rjo-spec-pill">${currentJob.location || "Bengaluru"} (${currentJob.workMode || "Hybrid"})</span>
      <span class="rjo-spec-pill">${currentJob.employmentType || "Full-time"}</span>
      <span class="rjo-spec-pill mono">${currentJob.salary || "₹32L – ₹48L / yr"}</span>
      <span class="rjo-spec-pill">${currentJob.experience || "5–8 yrs"}</span>
      ${currentJob.openings ? `<span class="rjo-spec-pill">${currentJob.openings} Opening${currentJob.openings === 1 ? "" : "s"}</span>` : ""}
    `;

    editJobBtn.href = `edit-job.html?id=${encodeURIComponent(currentJob.id)}`;
    document.getElementById("jo-view-applicants-btn").href = `recruiter-applicants.html?jobId=${encodeURIComponent(currentJob.id)}`;
    if (st === "Closed") {
      closeJobBtn.textContent = "Job Closed";
      closeJobBtn.disabled = true;
    } else {
      closeJobBtn.textContent = "Close Job";
      closeJobBtn.disabled = false;
    }
  }

  function renderMetricsAndDistribution() {
    kpiTotal.textContent = String(counts.total);
    kpiNew.textContent = String(counts.newCount);
    kpiShortlisted.textContent = String(counts.shortlisted);
    kpiInterview.textContent = String(counts.interview);
    kpiOffered.textContent = String(counts.offered);
    kpiRejected.textContent = String(counts.rejected);
    donutTotalEl.textContent = String(counts.total);

    const segments = [
      { label: "New Applicants", count: counts.newCount, color: "#3b82f6" },
      { label: "Shortlisted", count: counts.shortlisted, color: "#10b981" },
      { label: "Interview", count: counts.interview, color: "#8b5cf6" },
      { label: "Offered", count: counts.offered, color: "#4f46e5" },
      { label: "Rejected", count: counts.rejected, color: "#ef4444" }
    ];

    // SVG Donut Ring
    const radius = 44;
    const circumference = 2 * Math.PI * radius;
    if (counts.total === 0) {
      donutSvg.innerHTML = `<circle cx="60" cy="60" r="${radius}" fill="none" stroke="#e2e8f0" stroke-width="14" />`;
    } else {
      let offset = 0;
      const circles = segments
        .filter((s) => s.count > 0)
        .map((s) => {
          const slice = (s.count / counts.total) * circumference;
          const arc = `<circle cx="60" cy="60" r="${radius}" fill="none" stroke="${s.color}" stroke-width="14" stroke-dasharray="${slice} ${circumference}" stroke-dashoffset="${-offset}" transform="rotate(-90 60 60)" />`;
          offset += slice;
          return arc;
        })
        .join("");
      donutSvg.innerHTML = `<circle cx="60" cy="60" r="${radius}" fill="none" stroke="#f1f5f9" stroke-width="14" />${circles}`;
    }

    // Horizontal Stage Bars
    distBarsEl.innerHTML = segments
      .map((s) => {
        const pct = counts.total > 0 ? Math.round((s.count / counts.total) * 100) : 0;
        return `
          <div class="funnel-step-row">
            <div class="funnel-label-line">
              <strong>${s.label}</strong>
              <span>${s.count} (${pct}%)</span>
            </div>
            <div class="funnel-bar-track">
              <div class="funnel-bar-fill" style="width:${pct}%;background:${s.color};"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderTopCandidates() {
    if (topCandidates.length === 0) {
      topCandidatesEl.innerHTML = `
        <div style="padding:20px;border:1px dashed var(--border-strong);border-radius:var(--radius-md);text-align:center;">
          <p style="font-size:13.5px;color:var(--ink-muted);">No applicants yet for this posting. Top matching candidates will appear here once applications arrive.</p>
        </div>
      `;
      return;
    }

    topCandidatesEl.innerHTML = topCandidates
      .map(
        (c) => `
        <article class="rjo-cand-card">
          <div class="rjo-cand-left">
            <span class="rec-cand-avatar">${computeInitials(c.name)}</span>
            <div class="rjo-cand-meta">
              <strong>${c.name}</strong>
              <span class="rjo-cand-sub">${c.role} • ${c.city} • ${c.exp}</span>
              <div class="rjo-cand-skills">
                ${c.skills.map((sk) => `<span class="rjo-skill-mini">${sk}</span>`).join("")}
              </div>
            </div>
          </div>

          <div class="rjo-cand-right">
            <span class="rjo-match-badge">~${c.match}% Est. Match</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="rec-status-pill ${c.stageClass}">${c.stage}</span>
              ${
                c.stage === "New"
                  ? `<button type="button" class="btn btn-primary btn-sm" data-cand-shortlist="${c.id}">Shortlist</button>`
                  : ""
              }
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderActivity() {
    activityListEl.innerHTML = campaignActivities
      .map(
        (act) => `
        <div class="rec-activity-row">
          <span class="rec-activity-dot" aria-hidden="true"></span>
          <div class="rec-activity-text">
            <strong>${act.actor}</strong> ${act.detail}.
            <span class="rec-activity-time">${act.time}</span>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderAll() {
    renderHeader();
    renderMetricsAndDistribution();
    renderTopCandidates();
    renderActivity();
  }

  // Close Job Flow
  closeJobBtn.addEventListener("click", () => {
    closeJobDesc.textContent = `Closing "${currentJob.title}" immediately stops new applications while keeping ${counts.total} existing applicant record${counts.total === 1 ? "" : "s"} accessible.`;
    closeModal.hidden = false;
  });

  confirmCloseJobBtn.addEventListener("click", () => {
    currentJob.status = "Closed";
    currentJob.statusClass = "st-closed";
    const idx = jobsList.findIndex((j) => j.id === currentJob.id);
    if (idx >= 0) jobsList[idx] = currentJob;
    else jobsList.unshift(currentJob);

    try {
      localStorage.setItem(REC_JOBS_KEY, JSON.stringify(jobsList));
      const rawAct = localStorage.getItem(REC_ACTIVITY_KEY);
      const acts = rawAct ? JSON.parse(rawAct) : [];
      if (Array.isArray(acts)) {
        acts.unshift({
          actor: displayName,
          action: `closed job campaign: ${currentJob.title}`,
          time: "Just now"
        });
        localStorage.setItem(REC_ACTIVITY_KEY, JSON.stringify(acts));
      }
    } catch (_) {}

    campaignActivities.unshift({
      actor: displayName,
      detail: `closed recruitment campaign for ${currentJob.title}`,
      time: "Just now"
    });

    closeModal.hidden = true;
    renderAll();
    showToast(`"${currentJob.title}" is now Closed.`);
  });

  document.addEventListener("click", (e) => {
    const slBtn = e.target.closest("[data-cand-shortlist]");
    if (slBtn) {
      const cand = topCandidates.find((c) => c.id === slBtn.dataset.candShortlist);
      if (cand && cand.stage === "New") {
        cand.stage = "Shortlisted";
        cand.stageClass = "st-shortlisted";
        if (counts.newCount > 0) counts.newCount -= 1;
        counts.shortlisted += 1;
        campaignActivities.unshift({
          actor: displayName,
          detail: `shortlisted ${cand.name} for ${currentJob.title}`,
          time: "Just now"
        });
        renderAll();
        showToast(`${cand.name} shortlisted!`);
      }
      return;
    }

    if (e.target.matches("[data-close-modal]") || e.target === closeModal) {
      closeModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal.hidden = true;
      closeSidebar();
    }
  });

  renderAll();
})();
