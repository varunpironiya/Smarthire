(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const REC_JOBS_KEY = "smarthire_recruiter_jobs_v1";
  const REC_APPS_KEY = "smarthire_recruiter_apps_v1";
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

  const DEFAULT_JOBS = [
    {
      id: "rj-1",
      title: "Staff Frontend Engineer – Design Systems",
      dept: "Frontend Platform",
      location: "Bengaluru",
      workMode: "Hybrid",
      salary: "₹38L – ₹52L / yr",
      experience: "8+ yrs",
      applicants: 68,
      shortlisted: 11,
      status: "Active",
      statusClass: "st-active"
    },
    {
      id: "rj-2",
      title: "Senior Distributed Systems Engineer",
      dept: "Core Payments",
      location: "Bengaluru",
      workMode: "Remote",
      salary: "₹40L – ₹56L / yr",
      experience: "5-8 yrs",
      applicants: 54,
      shortlisted: 8,
      status: "Urgent Hiring",
      statusClass: "st-urgent"
    },
    {
      id: "rj-3",
      title: "Lead Product Manager – Growth",
      dept: "Consumer Product",
      location: "Mumbai",
      workMode: "Hybrid",
      salary: "₹42L – ₹58L / yr",
      experience: "5-8 yrs",
      applicants: 49,
      shortlisted: 6,
      status: "Active",
      statusClass: "st-active"
    },
    {
      id: "rj-4",
      title: "Applied ML Engineer – Search Ranking",
      dept: "AI & Discovery",
      location: "Bengaluru",
      workMode: "Remote",
      salary: "₹34L – ₹48L / yr",
      experience: "2-5 yrs",
      applicants: 41,
      shortlisted: 4,
      status: "Active",
      statusClass: "st-active"
    },
    {
      id: "rj-5",
      title: "Principal Product Designer",
      dept: "Design Craft",
      location: "Mumbai",
      workMode: "On-site",
      salary: "₹36L – ₹48L / yr",
      experience: "8+ yrs",
      applicants: 36,
      shortlisted: 3,
      status: "Paused",
      statusClass: "st-paused"
    }
  ];

  const DEFAULT_APPLICANTS = [
    {
      id: "ra-1",
      name: "Ananya Deshmukh",
      role: "Staff Frontend Engineer – Design Systems",
      match: 94,
      experience: "7 yrs",
      city: "Bengaluru",
      appliedAgo: "2 hrs ago",
      status: "Shortlisted",
      statusClass: "st-shortlisted"
    },
    {
      id: "ra-2",
      name: "Kabir Nair",
      role: "Senior Distributed Systems Engineer",
      match: 91,
      experience: "6 yrs",
      city: "Bengaluru",
      appliedAgo: "5 hrs ago",
      status: "Interviewing",
      statusClass: "st-interview"
    },
    {
      id: "ra-3",
      name: "Meera Krishnan",
      role: "Applied ML Engineer – Search Ranking",
      match: 88,
      experience: "4 yrs",
      city: "Hyderabad",
      appliedAgo: "Yesterday",
      status: "New",
      statusClass: "st-new"
    },
    {
      id: "ra-4",
      name: "Siddharth Verma",
      role: "Lead Product Manager – Growth",
      match: 86,
      experience: "6 yrs",
      city: "Mumbai",
      appliedAgo: "Yesterday",
      status: "Under Review",
      statusClass: "st-review"
    },
    {
      id: "ra-5",
      name: "Divya Iyer",
      role: "Staff Frontend Engineer – Design Systems",
      match: 89,
      experience: "8 yrs",
      city: "Chennai",
      appliedAgo: "2 days ago",
      status: "Offered",
      statusClass: "st-offered"
    },
    {
      id: "ra-6",
      name: "Arjun Malhotra",
      role: "Senior Distributed Systems Engineer",
      match: 83,
      experience: "5 yrs",
      city: "Gurugram",
      appliedAgo: "2 days ago",
      status: "New",
      statusClass: "st-new"
    }
  ];

  const INTERVIEWS = [
    {
      id: "int-1",
      candidate: "Ananya Deshmukh",
      role: "Staff Frontend Engineer",
      round: "Round 2 • UI Architecture",
      time: "Today • 03:30 PM IST",
      panel: "Google Meet • Vikram S."
    },
    {
      id: "int-2",
      candidate: "Kabir Nair",
      role: "Senior Distributed Systems",
      round: "Round 1 • Concurrency & Kafka",
      time: "Tomorrow • 11:00 AM IST",
      panel: "Google Meet • Priya R."
    },
    {
      id: "int-3",
      candidate: "Siddharth Verma",
      role: "Lead Product Manager",
      round: "Hiring Manager Case Study",
      time: "Fri, 04 Dec • 02:00 PM IST",
      panel: "Mumbai HQ • Rohan K."
    }
  ];

  const DEFAULT_ACTIVITY = [
    {
      actor: user.name || "Rohan Kulkarni",
      action: "shortlisted Ananya Deshmukh for Staff Frontend Engineer",
      time: "45 mins ago"
    },
    {
      actor: "Vikram Sethi (Engineering Lead)",
      action: "submitted positive Round 1 feedback for Kabir Nair",
      time: "3 hours ago"
    },
    {
      actor: user.name || "Rohan Kulkarni",
      action: "extended offer package to Divya Iyer (₹46L CTC)",
      time: "Yesterday"
    },
    {
      actor: "Talent Ops",
      action: "marked Senior Distributed Systems Engineer as Urgent Hiring",
      time: "2 days ago"
    }
  ];

  const WEEKLY_VOLUME = [
    { day: "Mon", count: 24 },
    { day: "Tue", count: 38 },
    { day: "Wed", count: 31 },
    { day: "Thu", count: 46 },
    { day: "Fri", count: 42 },
    { day: "Sat", count: 28 },
    { day: "Sun", count: 39 }
  ];

  function loadData(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return fallback.map((x) => ({ ...x }));
  }

  let jobs = loadData(REC_JOBS_KEY, DEFAULT_JOBS);
  let applicants = loadData(REC_APPS_KEY, DEFAULT_APPLICANTS);
  let activities = loadData(REC_ACTIVITY_KEY, DEFAULT_ACTIVITY);

  function saveAll() {
    try {
      localStorage.setItem(REC_JOBS_KEY, JSON.stringify(jobs));
      localStorage.setItem(REC_APPS_KEY, JSON.stringify(applicants));
      localStorage.setItem(REC_ACTIVITY_KEY, JSON.stringify(activities));
    } catch (_) {}
  }

  const TAB_TITLES = {
    overview: "Overview",
    "manage-jobs": "Manage Jobs",
    "post-job": "Post a Job",
    applicants: "Applicants",
    pipeline: "Hiring Pipeline",
    interviews: "Interviews",
    analytics: "Analytics",
    settings: "Settings"
  };

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const backdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");
  const topbarCrumb = document.getElementById("rec-topbar-crumb");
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

  function computeInitials(name) {
    const parts = (name || "SH").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // Hydrate Identity & Welcome Banner
  const displayName = user.name || user.email.split("@")[0];
  const firstName = displayName.split(" ")[0];
  const companyName = user.companyName || "Your Organization";

  document.getElementById("sidebar-user-name").textContent = displayName;
  document.getElementById("sidebar-user-email").textContent = user.email;
  document.getElementById("sidebar-avatar").textContent = computeInitials(displayName);

  const logoEl = document.getElementById("rec-company-logo");
  if (user.companyLogoDataUrl) {
    logoEl.innerHTML = `<img src="${user.companyLogoDataUrl}" alt="${companyName} logo" />`;
  } else {
    logoEl.textContent = computeInitials(companyName);
  }

  const hr = new Date().getHours();
  const greetPrefix = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  document.getElementById("rec-welcome-heading").textContent = `${greetPrefix}, ${firstName}`;
  document.getElementById("rec-welcome-subtext").textContent =
    `${companyName} • ${user.designation || "Talent Acquisition"}${user.hq ? ` • ${user.hq}` : ""}`;

  // Render KPIs & Charts
  function renderMetricsAndCharts() {
    const activeJobs = jobs.filter((j) => j.status === "Active" || j.status === "Urgent Hiring").length;
    const totalApps = jobs.reduce((sum, j) => sum + Number(j.applicants || 0), 0);
    const totalShortlisted = jobs.reduce((sum, j) => sum + Number(j.shortlisted || 0), 0);

    document.getElementById("kpi-active-jobs").textContent = String(activeJobs);
    document.getElementById("kpi-total-applicants").textContent = String(totalApps);
    document.getElementById("kpi-shortlisted").textContent = String(totalShortlisted);
    document.getElementById("kpi-interviews").textContent = String(INTERVIEWS.length);

    document.getElementById("nav-jobs-count").textContent = String(activeJobs);
    document.getElementById("nav-apps-count").textContent = String(totalApps);
    document.getElementById("nav-interviews-count").textContent = String(INTERVIEWS.length);

    const funnelStages = [
      { label: "Total Applicants", count: totalApps, pct: 100, color: "#4f46e5" },
      { label: "Resume Screened", count: Math.round(totalApps * 0.48), pct: 48, color: "#0ea5e9" },
      { label: "Shortlisted Candidates", count: totalShortlisted, pct: Math.max(8, Math.round((totalShortlisted / Math.max(1, totalApps)) * 100)), color: "#10b981" },
      { label: "Interviews Completed / Scheduled", count: Math.max(INTERVIEWS.length, 14), pct: 14, color: "#8b5cf6" },
      { label: "Offers Extended", count: 4, pct: 6, color: "#f59e0b" }
    ];

    const funnelHtml = funnelStages
      .map(
        (s) => `
        <div class="funnel-step-row">
          <div class="funnel-label-line">
            <strong>${s.label}</strong>
            <span>${s.count} (${s.pct}%)</span>
          </div>
          <div class="funnel-bar-track">
            <div class="funnel-bar-fill" style="width:${s.pct}%;background:${s.color};"></div>
          </div>
        </div>
      `
      )
      .join("");

    document.getElementById("overview-funnel-stack").innerHTML = funnelHtml;
    document.getElementById("analytics-funnel-stack").innerHTML = funnelHtml;

    const maxVol = Math.max(...WEEKLY_VOLUME.map((d) => d.count));
    document.getElementById("overview-trend-chart").innerHTML = WEEKLY_VOLUME.map((d) => {
      const hPct = Math.max(14, Math.round((d.count / maxVol) * 100));
      return `
        <div class="trend-col" title="${d.day}: ${d.count} applications">
          <span class="trend-val">${d.count}</span>
          <div class="trend-bar" style="height:${hPct}%;"></div>
          <span class="trend-day">${d.day}</span>
        </div>
      `;
    }).join("");
  }

  function renderJobsTables() {
    document.getElementById("overview-jobs-tbody").innerHTML = jobs
      .slice(0, 4)
      .map(
        (j) => `
        <tr>
          <td>
            <span class="rec-cell-title">${j.title}</span>
            <span class="rec-cell-sub">${j.dept} • ${j.experience}</span>
          </td>
          <td>${j.location} (${j.workMode})</td>
          <td class="mono">${j.applicants}</td>
          <td class="mono">${j.shortlisted}</td>
          <td><span class="rec-status-pill ${j.statusClass}">${j.status}</span></td>
          <td>
            <a href="recruiter-job-overview.html?id=${encodeURIComponent(j.id)}" class="btn btn-outline btn-sm">View</a>
          </td>
        </tr>
      `
      )
      .join("");

    document.getElementById("manage-jobs-tbody").innerHTML = jobs
      .map(
        (j) => `
        <tr>
          <td>
            <span class="rec-cell-title">${j.title}</span>
            <span class="rec-cell-sub">${j.dept} • ${j.salary}</span>
          </td>
          <td>${j.location} (${j.workMode})</td>
          <td class="mono">${j.applicants}</td>
          <td class="mono">${j.shortlisted}</td>
          <td><span class="rec-status-pill ${j.statusClass}">${j.status}</span></td>
          <td>
            <button type="button" class="btn btn-outline btn-sm" data-toggle-job-status="${j.id}">
              ${j.status === "Paused" ? "Reactivate" : "Pause"}
            </button>
          </td>
        </tr>
      `
      )
      .join("");
  }

  function renderApplicantsTables() {
    const buildRows = (list, compact) =>
      list
        .map(
          (a) => `
          <tr>
            <td>
              <div class="rec-cand-flex">
                <span class="rec-cand-avatar">${computeInitials(a.name)}</span>
                <div>
                  <span class="rec-cell-title">${a.name}</span>
                  <span class="rec-cell-sub">${a.city} • ${a.appliedAgo}</span>
                </div>
              </div>
            </td>
            <td>${a.role}</td>
            <td class="mono" style="font-weight:700;color:var(--brand-primary);">~${a.match}% est.</td>
            ${compact ? "" : `<td>${a.experience}</td>`}
            <td><span class="rec-status-pill ${a.statusClass}">${a.status}</span></td>
            <td>
              ${
                a.status === "New" || a.status === "Under Review"
                  ? `<button type="button" class="btn btn-primary btn-sm" data-shortlist-app="${a.id}">Shortlist</button>`
                  : `<button type="button" class="btn btn-outline btn-sm" data-advance-app="${a.id}">Advance</button>`
              }
            </td>
          </tr>
        `
        )
        .join("");

    document.getElementById("overview-apps-tbody").innerHTML = buildRows(applicants.slice(0, 4), true);
    document.getElementById("full-apps-tbody").innerHTML = buildRows(applicants, false);
  }

  function renderPipelineBoard() {
    const stages = [
      { key: "New", title: "New / Under Review", match: (s) => s === "New" || s === "Under Review" },
      { key: "Shortlisted", title: "Shortlisted", match: (s) => s === "Shortlisted" },
      { key: "Interviewing", title: "Interview Stage", match: (s) => s === "Interviewing" },
      { key: "Offered", title: "Offer Extended", match: (s) => s === "Offered" }
    ];

    document.getElementById("pipeline-board").innerHTML = stages
      .map((st) => {
        const items = applicants.filter((a) => st.match(a.status));
        return `
          <div class="rec-pipe-col">
            <div class="rec-pipe-head">
              <span>${st.title}</span>
              <span class="dash-nav-badge dash-nav-badge-muted">${items.length}</span>
            </div>
            ${
              items.length > 0
                ? items
                    .map(
                      (c) => `
                  <div class="rec-pipe-card">
                    <strong>${c.name}</strong>
                    <span>${c.role}</span>
                    <span class="mono" style="color:var(--brand-primary);margin-top:4px;">~${c.match}% est. match</span>
                  </div>
                `
                    )
                    .join("")
                : `<p style="font-size:12.5px;color:var(--ink-muted);">No candidates in this stage.</p>`
            }
          </div>
        `;
      })
      .join("");
  }

  function renderInterviews() {
    const html = INTERVIEWS.map(
      (i) => `
      <div class="rec-schedule-card">
        <div>
          <strong>${i.candidate} — ${i.role}</strong>
          <div class="rec-schedule-meta">${i.round} • ${i.panel}</div>
          <div class="rec-schedule-time">${i.time}</div>
        </div>
        <span class="rec-status-pill st-interview">Confirmed</span>
      </div>
    `
    ).join("");

    document.getElementById("overview-interviews-list").innerHTML = html;
    document.getElementById("full-interviews-list").innerHTML = html;
  }

  function renderActivity() {
    document.getElementById("overview-activity-list").innerHTML = activities
      .slice(0, 5)
      .map(
        (act) => `
        <div class="rec-activity-row">
          <span class="rec-activity-dot" aria-hidden="true"></span>
          <div class="rec-activity-text">
            <strong>${act.actor}</strong> ${act.action}.
            <span class="rec-activity-time">${act.time}</span>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderAll() {
    renderMetricsAndCharts();
    renderJobsTables();
    renderApplicantsTables();
    renderPipelineBoard();
    renderInterviews();
    renderActivity();
  }

  // Tab Switching & Navigation
  function closeMobileSidebar() {
    sidebar.classList.remove("open");
    backdrop.hidden = true;
  }

  function switchTab(tabName) {
    if (!TAB_TITLES[tabName]) return;
    document.querySelectorAll("[data-rec-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.recTab === tabName);
    });
    document.querySelectorAll(".dash-tab-panel").forEach((panel) => {
      panel.hidden = panel.id !== `panel-${tabName}`;
    });
    topbarCrumb.textContent = TAB_TITLES[tabName];
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  mobileMenuBtn.addEventListener("click", () => {
    sidebar.classList.add("open");
    backdrop.hidden = false;
  });
  sidebarCloseBtn.addEventListener("click", closeMobileSidebar);
  backdrop.addEventListener("click", closeMobileSidebar);

  document.getElementById("topbar-quick-post-btn").addEventListener("click", () => switchTab("post-job"));
  document.getElementById("hero-quick-post-btn").addEventListener("click", () => switchTab("post-job"));

  document.getElementById("signout-btn").addEventListener("click", () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.location.href = "login.html";
  });

  // Post a Job Form Submit
  document.getElementById("post-job-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const titleEl = document.getElementById("pj-title");
    const deptEl = document.getElementById("pj-dept");
    const locEl = document.getElementById("pj-location");

    const setErr = (grpId, errId, msg) => {
      document.getElementById(grpId).classList.toggle("has-error", Boolean(msg));
      document.getElementById(errId).textContent = msg;
      return !msg;
    };

    const ok = [
      setErr("grp-pj-title", "err-pj-title", titleEl.value.trim().length < 3 ? "Enter job title." : ""),
      setErr("grp-pj-dept", "err-pj-dept", !deptEl.value.trim() ? "Enter department." : ""),
      setErr("grp-pj-location", "err-pj-location", !locEl.value.trim() ? "Enter location." : "")
    ].every(Boolean);

    if (!ok) return;

    const newJob = {
      id: `rj-${Date.now()}`,
      title: titleEl.value.trim(),
      dept: deptEl.value.trim(),
      location: locEl.value.trim(),
      workMode: document.getElementById("pj-mode").value,
      salary: document.getElementById("pj-salary").value.trim() || "₹28L – ₹42L / yr",
      experience: document.getElementById("pj-exp").value,
      applicants: 0,
      shortlisted: 0,
      status: "Active",
      statusClass: "st-active"
    };

    jobs.unshift(newJob);
    activities.unshift({
      actor: displayName,
      action: `published new job opening: ${newJob.title}`,
      time: "Just now"
    });
    saveAll();
    renderAll();
    e.target.reset();
    showToast(`Published "${newJob.title}" to Active Job Postings!`);
    switchTab("overview");
  });

  document.getElementById("save-rec-settings-btn").addEventListener("click", () => {
    showToast("Recruiter notification preferences saved.");
  });

  document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest("[data-rec-tab]");
    if (tabBtn) {
      switchTab(tabBtn.dataset.recTab);
      return;
    }

    const switchBtn = e.target.closest("[data-switch-rec-tab]");
    if (switchBtn) {
      switchTab(switchBtn.dataset.switchRecTab);
      return;
    }

    const shortlistBtn = e.target.closest("[data-shortlist-app]");
    if (shortlistBtn) {
      const id = shortlistBtn.dataset.shortlistApp;
      const target = applicants.find((a) => a.id === id);
      if (target) {
        target.status = "Shortlisted";
        target.statusClass = "st-shortlisted";
        if (jobs[0]) jobs[0].shortlisted += 1;
        activities.unshift({
          actor: displayName,
          action: `shortlisted ${target.name} for ${target.role}`,
          time: "Just now"
        });
        saveAll();
        renderAll();
        showToast(`${target.name} moved to Shortlisted.`);
      }
      return;
    }

    const advBtn = e.target.closest("[data-advance-app]");
    if (advBtn) {
      const id = advBtn.dataset.advanceApp;
      const target = applicants.find((a) => a.id === id);
      if (target) {
        if (target.status === "Shortlisted") {
          target.status = "Interviewing";
          target.statusClass = "st-interview";
        } else if (target.status === "Interviewing") {
          target.status = "Offered";
          target.statusClass = "st-offered";
        }
        activities.unshift({
          actor: displayName,
          action: `updated ${target.name} status to ${target.status}`,
          time: "Just now"
        });
        saveAll();
        renderAll();
        showToast(`${target.name} status updated to ${target.status}.`);
      }
      return;
    }

    const toggleJobBtn = e.target.closest("[data-toggle-job-status]");
    if (toggleJobBtn) {
      const id = toggleJobBtn.dataset.toggleJobStatus;
      const job = jobs.find((j) => j.id === id);
      if (job) {
        if (job.status === "Paused") {
          job.status = "Active";
          job.statusClass = "st-active";
        } else {
          job.status = "Paused";
          job.statusClass = "st-paused";
        }
        saveAll();
        renderAll();
        showToast(`${job.title} marked ${job.status}.`);
      }
    }
  });

  renderAll();

  const initialHash = window.location.hash.replace("#", "");
  if (initialHash && TAB_TITLES[initialHash]) {
    switchTab(initialHash);
  }
})();
