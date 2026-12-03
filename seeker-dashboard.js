(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const SAVED_STORAGE_KEY = "smarthire_saved_jobs_v1";
  const APPLIED_STORAGE_KEY = "smarthire_applied_jobs_v1";

  // Auth Guard
  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user || user.accountType !== "seeker") {
    window.location.href = "login.html";
    return;
  }

  // Realistic Indian Sample Data
  const RECOMMENDED_JOBS = [
    {
      id: "razorpay-frontend",
      title: "Staff Frontend Engineer – Design Systems",
      company: "Razorpay",
      location: "Bengaluru",
      workMode: "Hybrid",
      salary: "₹38L – ₹52L / yr",
      skills: ["React", "TypeScript", "Design Systems"],
      logoBg: "#EEF6FF",
      logoSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M14.5 3L6 21h4.2l8.3-18h-4z" fill="#3395FF"/><path d="M10.5 13L7 21h3.5l2.8-6.2L10.5 13z" fill="#072654"/></svg>`
    },
    {
      id: "swiggy-genai",
      title: "Applied Scientist – GenAI & Search",
      company: "Swiggy",
      location: "Bengaluru",
      workMode: "Remote",
      salary: "₹45L – ₹64L / yr",
      skills: ["Python", "PyTorch", "Semantic Search"],
      logoBg: "#FFF4ED",
      logoSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.8 2 5 5 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-4-2.8-7-7-7z" fill="#FC8019"/><circle cx="12" cy="9" r="2.6" fill="#FFFFFF"/></svg>`
    },
    {
      id: "zerodha-go",
      title: "Senior Systems Engineer (Go & Postgres)",
      company: "Zerodha",
      location: "Bengaluru",
      workMode: "Hybrid",
      salary: "₹28L – ₹42L / yr",
      skills: ["Go", "PostgreSQL", "Linux"],
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 6h16L8 18h12" stroke="#387ED1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "postman-backend",
      title: "Senior Distributed Systems Engineer",
      company: "Postman",
      location: "Bengaluru",
      workMode: "Remote",
      salary: "₹40L – ₹56L / yr",
      skills: ["Node.js", "TypeScript", "Kafka"],
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#FF6C37"/><path d="M8 14l7-5-2 7-2-2-3 0z" fill="#FFFFFF"/></svg>`
    }
  ];

  const RECENTLY_VIEWED = [
    {
      id: "cred-design",
      title: "Principal Product Designer",
      company: "CRED",
      location: "Bengaluru • On-site",
      salary: "₹36L – ₹48L / yr"
    },
    {
      id: "zepto-pm",
      title: "Lead Product Manager – Quick Commerce",
      company: "Zepto",
      location: "Mumbai • On-site",
      salary: "₹42L – ₹58L / yr"
    },
    {
      id: "browserstack-fe",
      title: "Software Engineer – Frontend Platform",
      company: "BrowserStack",
      location: "Mumbai • Remote",
      salary: "₹16L – ₹24L / yr"
    }
  ];

  const APPLICATION_ACTIVITY = [
    {
      id: "razorpay-frontend",
      title: "Staff Frontend Engineer – Design Systems",
      company: "Razorpay • Bengaluru",
      date: "Updated 3h ago • Round 2 System Design",
      status: "Interview Scheduled",
      statusClass: "status-interview"
    },
    {
      id: "swiggy-genai",
      title: "Applied Scientist – GenAI & Search",
      company: "Swiggy • Remote (India)",
      date: "Updated yesterday • Hiring Manager Review",
      status: "Shortlisted",
      statusClass: "status-shortlisted"
    },
    {
      id: "postman-backend",
      title: "Senior Distributed Systems Engineer",
      company: "Postman • Remote",
      date: "Applied 3 days ago",
      status: "Under Review",
      statusClass: "status-review"
    },
    {
      id: "browserstack-fe",
      title: "Software Engineer – Frontend Platform",
      company: "BrowserStack • Mumbai",
      date: "Updated 2 days ago • Compensation Discussion",
      status: "Offer Extended",
      statusClass: "status-offer"
    },
    {
      id: "flipkart-sde2",
      title: "Software Development Engineer II – Supply Chain",
      company: "Flipkart • Bengaluru",
      date: "Applied 5 days ago",
      status: "Shortlisted",
      statusClass: "status-shortlisted"
    },
    {
      id: "zomato-analyst",
      title: "Data Analyst – Marketplace Intelligence",
      company: "Zomato • Gurugram",
      date: "Applied 6 days ago",
      status: "Under Review",
      statusClass: "status-review"
    }
  ];

  const NOTIFICATIONS = [
    {
      id: "n1",
      title: "Interview Invite from Razorpay",
      body: "Your Round 2 Frontend Architecture session is scheduled for Thursday at 11:00 AM IST.",
      time: "3 hours ago",
      unread: true
    },
    {
      id: "n2",
      title: "Shortlisted by Swiggy Search AI Team",
      body: "The hiring lead reviewed your skill profile and moved your application to Shortlisted.",
      time: "Yesterday",
      unread: true
    },
    {
      id: "n3",
      title: "Offer Letter Ready — BrowserStack",
      body: "Your compensation breakdown and ESOP details have been shared for review.",
      time: "2 days ago",
      unread: true
    }
  ];

  const TAB_TITLES = {
    overview: "Overview",
    recommended: "Recommended Jobs",
    applications: "My Applications",
    resume: "My Resume",
    profile: "My Profile",
    notifications: "Notifications",
    settings: "Settings"
  };

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const backdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");
  const topbarCrumb = document.getElementById("topbar-crumb");
  const topbarNotifBtn = document.getElementById("topbar-notif-btn");
  const topbarNotifDot = document.getElementById("topbar-notif-dot");
  const navNotifCount = document.getElementById("nav-notif-count");
  const navAppsCount = document.getElementById("nav-apps-count");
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

  function loadSavedSet() {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) return new Set(JSON.parse(raw));
    } catch (_) {}
    return new Set(["swiggy-genai"]);
  }

  const savedSet = loadSavedSet();

  // Compute time-of-day greeting
  function getGreetingPrefix() {
    const hr = new Date().getHours();
    if (hr < 12) return "Good morning";
    if (hr < 17) return "Good afternoon";
    return "Good evening";
  }

  function computeInitials(name) {
    const parts = (name || "SH").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // Hydrate Sidebar User Card & Welcome Banner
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

  document.getElementById("welcome-heading").textContent = `${getGreetingPrefix()}, ${firstName}`;
  const roleDesc = user.preferredRoles || user.targetRole || user.designation || "Software & Product Roles";
  const locDesc = user.preferredLocations || user.location || user.city || "Bengaluru / Remote";
  document.getElementById("welcome-subtext").textContent = `Tracking matches for ${roleDesc} in ${locDesc}.`;

  // Profile Completion Progress
  function renderProfileCompletion() {
    const checks = [
      { label: "Personal details", done: Boolean(user.name && (user.location || user.city)) },
      { label: "Professional background", done: Boolean(user.designation || user.experience) },
      { label: "Job & INR preferences", done: Boolean(user.preferredRoles || user.targetRole || user.expectedSalary) },
      { label: "Resume uploaded", done: Boolean(user.resumeFileName) },
      { label: "Profile photo", done: Boolean(user.photoDataUrl) }
    ];

    const completedCount = checks.filter((c) => c.done).length;
    const pct = Math.max(40, Math.round((completedCount / checks.length) * 100));

    document.getElementById("completion-pct").textContent = `${pct}%`;
    document.getElementById("completion-bar-fill").style.width = `${pct}%`;

    const checklistEl = document.getElementById("completion-checklist");
    checklistEl.innerHTML = checks
      .map(
        (c) => `
        <span class="check-pill ${c.done ? "done" : "pending"}">
          <span>${c.done ? "✓" : "○"}</span>
          <span>${c.label}</span>
        </span>
      `
      )
      .join("");
  }

  // Render Recommended Job Item
  function buildRecommendedJobHtml(job) {
    const isSaved = savedSet.has(job.id);
    return `
      <article class="rec-job-item">
        <div class="rec-job-top">
          <div class="rec-job-identity">
            <div class="rec-logo-sm" style="background:${job.logoBg}" aria-hidden="true">${job.logoSvg}</div>
            <div>
              <h3 class="rec-job-title">${job.title}</h3>
              <p class="rec-job-company">${job.company} • ${job.location} (${job.workMode})</p>
            </div>
          </div>
          <button
            type="button"
            class="btn btn-outline btn-sm"
            data-save-rec="${job.id}"
          >
            ${isSaved ? "Saved ✓" : "Save"}
          </button>
        </div>
        <div class="rec-job-meta">
          <div class="rec-job-specs">
            <strong class="mono">${job.salary}</strong>
            <span>${job.skills.join(" • ")}</span>
          </div>
          <a href="seeker-job-details.html?id=${encodeURIComponent(job.id)}" class="card-link-action">View Details →</a>
        </div>
      </article>
    `;
  }

  function renderRecommendedLists() {
    document.getElementById("overview-recommended-list").innerHTML = RECOMMENDED_JOBS.slice(0, 3)
      .map(buildRecommendedJobHtml)
      .join("");

    document.getElementById("full-recommended-list").innerHTML = RECOMMENDED_JOBS.map(buildRecommendedJobHtml).join("");
  }

  // Render Application Activity (merged with any localStorage applications)
  function renderApplications() {
    let extraApplied = [];
    let appRecords = [];
    try {
      const raw = localStorage.getItem(APPLIED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) extraApplied = parsed;
      }
      const rawRec = localStorage.getItem("smarthire_application_records_v1");
      if (rawRec) {
        const parsedRec = JSON.parse(rawRec);
        if (Array.isArray(parsedRec)) appRecords = parsedRec;
      }
    } catch (_) {}

    const baseIds = new Set(APPLICATION_ACTIVITY.map((a) => a.id));
    const merged = [...APPLICATION_ACTIVITY];
    const recordsById = new Map(appRecords.map((r) => [r.id, r]));

    extraApplied.forEach((id) => {
      if (!baseIds.has(id)) {
        const rec = recordsById.get(id);
        merged.unshift({
          id,
          title: rec ? rec.title : `Submitted Role (${id})`,
          company: rec ? `${rec.company} • ${rec.location}` : "Verified SmartHire Employer",
          date: rec ? `Ref ${rec.refId} • Submitted just now` : "Applied just now",
          status: "Under Review",
          statusClass: "status-review"
        });
      }
    });

    document.getElementById("kpi-applied").textContent = String(merged.length);
    navAppsCount.textContent = String(merged.length);

    const rowHtml = (item) => `
      <div class="activity-row">
        <div class="activity-info">
          <strong>${item.title}</strong>
          <span>${item.company} • ${item.date}</span>
        </div>
        <span class="status-badge ${item.statusClass}">${item.status}</span>
      </div>
    `;

    document.getElementById("overview-activity-list").innerHTML = merged.slice(0, 4).map(rowHtml).join("");
    document.getElementById("full-applications-list").innerHTML = merged.map(rowHtml).join("");
  }

  // Render Resume Matching Insights (Overview + My Resume tab)
  function renderResumeInsights() {
    const fileName = user.resumeFileName || "Ananya_Deshmukh_Resume.pdf (Sample)";
    const fileSize = user.resumeFileSize || "380 KB";
    const skillsList = (user.skills || "React, TypeScript, Design Systems, Node.js, SQL")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 6);

    const html = `
      <div class="resume-file-bar">
        <div class="resume-file-meta">
          <strong>${fileName}</strong>
          <span>${user.resumeFileName ? `${fileSize} • Active for matching` : "Upload your own PDF/DOCX in onboarding"}</span>
        </div>
        <a href="job-seeker-onboarding.html" class="btn btn-outline btn-sm">${user.resumeFileName ? "Replace" : "Upload"}</a>
      </div>

      <span class="insights-subhead">Detected Skill Signals</span>
      <div class="job-tags" style="margin-top: 0;">
        ${skillsList.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
      </div>

      <span class="insights-subhead">Actionable Resume Tips</span>
      <ul class="insight-bullets">
        <li>
          <span class="insight-dot" aria-hidden="true"></span>
          <span>Highlight quantifiable scale outcomes (latency, conversion, or team size) in your top two roles.</span>
        </li>
        <li>
          <span class="insight-dot" aria-hidden="true"></span>
          <span>Ensure your expected INR band and preferred cities match your current onboarding preferences.</span>
        </li>
      </ul>
    `;

    document.getElementById("overview-resume-insights").innerHTML = html;
    document.getElementById("full-resume-panel").innerHTML = html;
  }

  // Render Recently Viewed Jobs
  function renderRecentlyViewed() {
    document.getElementById("overview-recent-viewed").innerHTML = RECENTLY_VIEWED.map(
      (job) => `
      <div class="recent-viewed-item">
        <div>
          <strong>${job.title}</strong>
          <span>${job.company} • ${job.location} • <strong class="mono" style="display:inline;font-size:12px;">${job.salary}</strong></span>
        </div>
        <a href="seeker-job-details.html?id=${encodeURIComponent(job.id)}" class="card-link-action">View →</a>
      </div>
    `
    ).join("");
  }

  // Render My Profile tab
  function renderProfileTab() {
    document.getElementById("full-profile-list").innerHTML = `
      <div class="activity-row"><div class="activity-info"><strong>Full Name</strong><span>${displayName}</span></div></div>
      <div class="activity-row"><div class="activity-info"><strong>Email</strong><span>${user.email}</span></div></div>
      <div class="activity-row"><div class="activity-info"><strong>Current Designation</strong><span>${user.designation || "Not specified yet"}</span></div></div>
      <div class="activity-row"><div class="activity-info"><strong>Total Experience</strong><span>${user.experience || "Not specified yet"}</span></div></div>
      <div class="activity-row"><div class="activity-info"><strong>Preferred Roles</strong><span>${roleDesc}</span></div></div>
      <div class="activity-row"><div class="activity-info"><strong>Expected Salary (INR)</strong><span>${user.expectedSalary || "Open"}</span></div></div>
      <div class="activity-row"><div class="activity-info"><strong>Preferred Work Mode &amp; Locations</strong><span>${user.workMode || "Hybrid"} • ${locDesc}</span></div></div>
    `;
  }

  // Render Notifications
  function renderNotifications() {
    const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;
    navNotifCount.textContent = String(unreadCount);
    navNotifCount.hidden = unreadCount === 0;
    topbarNotifDot.hidden = unreadCount === 0;

    document.getElementById("notifications-list").innerHTML = NOTIFICATIONS.map(
      (n) => `
      <div class="notif-row ${n.unread ? "unread" : ""}">
        <div>
          <strong style="display:block;font-size:14.5px;color:var(--ink-primary);">${n.title}</strong>
          <p style="margin-top:3px;font-size:13.5px;color:var(--ink-secondary);">${n.body}</p>
        </div>
        <span style="font-size:12px;color:var(--ink-muted);white-space:nowrap;">${n.time}</span>
      </div>
    `
    ).join("");
  }

  // Tab Switching
  function switchTab(tabName) {
    if (!TAB_TITLES[tabName]) return;

    document.querySelectorAll(".dash-nav-item[data-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });

    document.querySelectorAll(".dash-tab-panel").forEach((panel) => {
      panel.hidden = panel.id !== `panel-${tabName}`;
    });

    topbarCrumb.textContent = TAB_TITLES[tabName];
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) {
      switchTab(tabBtn.dataset.tab);
      return;
    }

    const switchBtn = e.target.closest("[data-switch-tab]");
    if (switchBtn) {
      switchTab(switchBtn.dataset.switchTab);
      return;
    }

    const saveBtn = e.target.closest("[data-save-rec]");
    if (saveBtn) {
      const id = saveBtn.dataset.saveRec;
      if (savedSet.has(id)) {
        savedSet.delete(id);
        showToast("Removed from saved jobs.");
      } else {
        savedSet.add(id);
        showToast("Saved role to your shortlist.");
      }
      try {
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(Array.from(savedSet)));
      } catch (_) {}
      renderRecommendedLists();
    }
  });

  topbarNotifBtn.addEventListener("click", () => switchTab("notifications"));

  document.getElementById("mark-all-read-btn").addEventListener("click", () => {
    NOTIFICATIONS.forEach((n) => {
      n.unread = false;
    });
    renderNotifications();
    showToast("All notifications marked as read.");
  });

  document.getElementById("save-settings-btn").addEventListener("click", () => {
    showToast("Privacy and notification preferences saved.");
  });

  // Mobile Sidebar Drawer
  function openMobileSidebar() {
    sidebar.classList.add("open");
    backdrop.hidden = false;
  }

  function closeMobileSidebar() {
    sidebar.classList.remove("open");
    backdrop.hidden = true;
  }

  mobileMenuBtn.addEventListener("click", openMobileSidebar);
  sidebarCloseBtn.addEventListener("click", closeMobileSidebar);
  backdrop.addEventListener("click", closeMobileSidebar);

  // Sign Out
  document.getElementById("signout-btn").addEventListener("click", () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.location.href = "login.html";
  });

  // Initial Renders
  renderProfileCompletion();
  renderRecommendedLists();
  renderApplications();
  renderResumeInsights();
  renderRecentlyViewed();
  renderProfileTab();
  renderNotifications();

  // Open hash tab if navigated from seeker-jobs.html
  const initialHash = window.location.hash.replace("#", "");
  if (initialHash && TAB_TITLES[initialHash]) {
    switchTab(initialHash);
  }
})();
