(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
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
      svg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M14.5 3L6 21h4.2l8.3-18h-4z" fill="#3395FF"/><path d="M10.5 13L7 21h3.5l2.8-6.2L10.5 13z" fill="#072654"/></svg>`
    },
    Swiggy: {
      bg: "#FFF4ED",
      svg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.8 2 5 5 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-4-2.8-7-7-7z" fill="#FC8019"/><circle cx="12" cy="9" r="2.6" fill="#FFFFFF"/></svg>`
    },
    Postman: {
      bg: "#FFF7ED",
      svg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#FF6C37"/><path d="M8 14l7-5-2 7-2-2-3 0z" fill="#FFFFFF"/></svg>`
    },
    BrowserStack: {
      bg: "#FFF7ED",
      svg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#F97316"/><circle cx="12" cy="12" r="4.5" fill="#FFFFFF"/><circle cx="12" cy="12" r="2" fill="#0F172A"/></svg>`
    },
    Flipkart: {
      bg: "#EFF6FF",
      svg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="4" fill="#2874F0"/><path d="M9 16V8h6M9 12h4.5" stroke="#FFE500" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    Zomato: {
      bg: "#FFF1F2",
      svg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#E23744"/><path d="M7.5 8.5h9l-9 7h9" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    }
  };

  const DEFAULT_LOGO = {
    bg: "#EEF2FF",
    svg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#4F46E5"/><path d="M8 12h8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/></svg>`
  };

  const SEEDED_TRACKING_DATA = [
    {
      id: "razorpay-frontend",
      refId: "SH-2026-8412",
      title: "Staff Frontend Engineer – Design Systems",
      company: "Razorpay",
      location: "Bengaluru • Hybrid",
      salary: "₹38L – ₹52L / yr",
      submittedDate: "01 Dec 2026",
      statusUpdatedDate: "02 Dec 2026, 04:15 PM IST",
      status: "Interview",
      resume: "Candidate_Resume_2026.pdf",
      stageDates: {
        Applied: "01 Dec 2026, 10:20 AM IST",
        Shortlisted: "01 Dec 2026, 06:10 PM IST",
        Interview: "02 Dec 2026, 04:15 PM IST"
      },
      recruiterFeedback: {
        author: "Meghna Iyer, Lead Technical Recruiter at Razorpay",
        date: "02 Dec 2026",
        text: "Strong alignment with our Blade Design System architecture and TypeScript component tooling. Moving forward to Round 2 architecture discussion."
      },
      interview: {
        round: "Round 2 — Frontend Architecture & Systems",
        dateTime: "Thu, 04 Dec 2026 • 11:00 AM IST",
        mode: "Video Call (Google Meet)",
        panel: "Staff Frontend Architect & Design Systems Lead",
        prepNote: "Focus on accessible component APIs, design tokens, and performance budgets."
      }
    },
    {
      id: "swiggy-genai",
      refId: "SH-2026-8190",
      title: "Applied Scientist – GenAI & Search",
      company: "Swiggy",
      location: "Bengaluru • Remote",
      salary: "₹45L – ₹64L / yr",
      submittedDate: "29 Nov 2026",
      statusUpdatedDate: "30 Nov 2026, 02:40 PM IST",
      status: "Shortlisted",
      resume: "Candidate_Resume_2026.pdf",
      stageDates: {
        Applied: "29 Nov 2026, 09:45 AM IST",
        Shortlisted: "30 Nov 2026, 02:40 PM IST"
      },
      recruiterFeedback: {
        author: "Karan Verma, Senior Talent Partner at Swiggy",
        date: "30 Nov 2026",
        text: "Your search ranking and RAG retrieval projects have been shortlisted by the Applied Science hiring manager. Scheduling slots will follow once panel availability is confirmed."
      },
      interview: null // Explicitly null: no interview scheduled yet
    },
    {
      id: "browserstack-fe",
      refId: "SH-2026-7745",
      title: "Software Engineer – Frontend Platform",
      company: "BrowserStack",
      location: "Mumbai • Remote",
      salary: "₹16L – ₹24L / yr",
      submittedDate: "22 Nov 2026",
      statusUpdatedDate: "01 Dec 2026, 05:30 PM IST",
      status: "Offered",
      resume: "Candidate_Resume_2026.pdf",
      stageDates: {
        Applied: "22 Nov 2026, 11:15 AM IST",
        Shortlisted: "24 Nov 2026, 01:00 PM IST",
        Interview: "28 Nov 2026, 03:30 PM IST",
        Offered: "01 Dec 2026, 05:30 PM IST"
      },
      recruiterFeedback: {
        author: "Nidhi Shah, Talent Acquisition Lead at BrowserStack",
        date: "01 Dec 2026",
        text: "Excellent problem-solving during the WebRTC UI pairing round. Formal INR compensation offer details have been sent to your registered email."
      },
      interview: {
        round: "Completed — Technical & Cultural Loop",
        dateTime: "Completed on 28 Nov 2026",
        mode: "Video Call",
        panel: "Engineering Manager & Principal Frontend Engineer",
        prepNote: "All interview rounds completed."
      }
    },
    {
      id: "flipkart-sde2",
      refId: "SH-2026-7512",
      title: "Software Development Engineer II – Supply Chain",
      company: "Flipkart",
      location: "Bengaluru • Hybrid",
      salary: "₹26L – ₹36L / yr",
      submittedDate: "20 Nov 2026",
      statusUpdatedDate: "23 Nov 2026, 11:50 AM IST",
      status: "Shortlisted",
      resume: "Candidate_Resume_2026.pdf",
      stageDates: {
        Applied: "20 Nov 2026, 03:10 PM IST",
        Shortlisted: "23 Nov 2026, 11:50 AM IST"
      },
      recruiterFeedback: null,
      interview: null
    },
    {
      id: "postman-backend",
      refId: "SH-2026-7320",
      title: "Senior Distributed Systems Engineer",
      company: "Postman",
      location: "Bengaluru • Remote",
      salary: "₹40L – ₹56L / yr",
      submittedDate: "18 Nov 2026",
      statusUpdatedDate: "18 Nov 2026, 04:05 PM IST",
      status: "Applied",
      resume: "Candidate_Resume_2026.pdf",
      stageDates: {
        Applied: "18 Nov 2026, 04:05 PM IST"
      },
      recruiterFeedback: null,
      interview: null
    },
    {
      id: "zomato-analyst",
      refId: "SH-2026-6984",
      title: "Data Analyst – Marketplace Intelligence",
      company: "Zomato",
      location: "Gurugram • Hybrid",
      salary: "₹19L – ₹28L / yr",
      submittedDate: "12 Nov 2026",
      statusUpdatedDate: "16 Nov 2026, 06:20 PM IST",
      status: "Rejected",
      rejectedAfterStage: "Applied",
      resume: "Candidate_Resume_2026.pdf",
      stageDates: {
        Applied: "12 Nov 2026, 01:15 PM IST",
        Rejected: "16 Nov 2026, 06:20 PM IST"
      },
      recruiterFeedback: {
        author: "Zomato Recruiting Team",
        date: "16 Nov 2026",
        text: "Thank you for applying. We closed this requisition after finalizing an internal transfer; no interview round took place for this opening."
      },
      interview: null
    }
  ];

  // Resolve requested application from URL ?ref=... or ?id=... or localStorage records
  const params = new URLSearchParams(window.location.search);
  const refParam = params.get("ref");
  const idParam = params.get("id");

  let customRecords = [];
  try {
    const rawRecs = localStorage.getItem(APP_RECORDS_STORAGE_KEY);
    if (rawRecs) {
      const parsed = JSON.parse(rawRecs);
      if (Array.isArray(parsed)) customRecords = parsed;
    }
  } catch (_) {}

  const customMatch =
    (refParam && customRecords.find((r) => r.refId === refParam)) ||
    (idParam && customRecords.find((r) => r.id === idParam));

  let appRecord =
    (refParam && SEEDED_TRACKING_DATA.find((a) => a.refId === refParam)) ||
    (idParam && SEEDED_TRACKING_DATA.find((a) => a.id === idParam));

  if (!appRecord && customMatch) {
    const dt = customMatch.submittedAt ? new Date(customMatch.submittedAt) : new Date();
    const formattedDt = dt.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
    appRecord = {
      id: customMatch.id,
      refId: customMatch.refId,
      title: customMatch.title,
      company: customMatch.company,
      location: customMatch.location || "India",
      salary: "INR Disclosed",
      submittedDate: formattedDt,
      statusUpdatedDate: formattedDt,
      status: "Applied",
      resume: customMatch.resume || "Profile Resume",
      stageDates: {
        Applied: formattedDt
      },
      recruiterFeedback: null,
      interview: null
    };
  }

  if (!appRecord) {
    appRecord = SEEDED_TRACKING_DATA[0];
  }

  // Apply live stage updates synced from Recruiter ATS Kanban (smarthire_app_stage_overrides_v1)
  try {
    const rawOv = localStorage.getItem("smarthire_app_stage_overrides_v1");
    if (rawOv) {
      const overrides = JSON.parse(rawOv) || {};
      const ov = overrides[appRecord.id];
      if (ov) {
        appRecord = {
          ...appRecord,
          status: ov.status || appRecord.status,
          statusUpdatedDate: ov.statusUpdatedDate || appRecord.statusUpdatedDate,
          stageDates: { ...(appRecord.stageDates || {}), ...(ov.stageDates || {}) },
          rejectedAfterStage: ov.rejectedAfterStage || appRecord.rejectedAfterStage,
          recruiterFeedback: ov.recruiterFeedback || appRecord.recruiterFeedback
        };
      }
    }
  } catch (_) {}

  document.title = `${appRecord.title} (${appRecord.refId}) — SmartHire`;

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const backdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");

  const trackHeroCard = document.getElementById("track-hero-card");
  const timelineEl = document.getElementById("vertical-timeline");
  const sideColEl = document.getElementById("track-side-col");

  const supportModal = document.getElementById("support-modal");
  const supportForm = document.getElementById("support-form");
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

  const STATUS_PILL_CLASSES = {
    Applied: "pill-applied",
    Shortlisted: "pill-shortlisted",
    Interview: "pill-interview",
    Offered: "pill-offered",
    Rejected: "pill-rejected"
  };

  // Render Hero & Metadata Strip
  const logo = COMPANY_SVGS[appRecord.company] || DEFAULT_LOGO;
  const statusPillClass = STATUS_PILL_CLASSES[appRecord.status] || "pill-applied";

  document.getElementById("track-ref-crumb").textContent = `Application ID: ${appRecord.refId}`;

  trackHeroCard.innerHTML = `
    <div class="track-hero-top">
      <div class="track-hero-identity">
        <div class="track-company-logo" style="background:${logo.bg}" aria-hidden="true">${logo.svg}</div>
        <div>
          <span style="font-size:14px;font-weight:700;color:var(--brand-primary);">${appRecord.company} • Verified Employer</span>
          <h1 class="track-role-title">${appRecord.title}</h1>
          <p class="track-company-sub">${appRecord.location} • <strong class="mono">${appRecord.salary}</strong></p>
        </div>
      </div>

      <div class="track-hero-status-box">
        <span class="app-status-pill ${statusPillClass}" style="font-size:13px;padding:6px 14px;">
          Current Status: ${appRecord.status}
        </span>
        <a href="seeker-job-details.html?id=${encodeURIComponent(appRecord.id)}" class="card-link-action">
          View Job Posting →
        </a>
      </div>
    </div>

    <div class="track-meta-strip">
      <div class="track-meta-cell">
        <span>Application ID</span>
        <strong class="mono">${appRecord.refId}</strong>
      </div>
      <div class="track-meta-cell">
        <span>Submitted Date</span>
        <strong>${appRecord.submittedDate}</strong>
      </div>
      <div class="track-meta-cell">
        <span>Last Status Update</span>
        <strong>${appRecord.statusUpdatedDate}</strong>
      </div>
      <div class="track-meta-cell">
        <span>Attached Resume</span>
        <strong>${appRecord.resume}</strong>
      </div>
    </div>
  `;

  // Build Honest Vertical Timeline (Clearly distinguishing completed, current, pending, skipped/rejected)
  function buildTimelineSteps() {
    const st = appRecord.status;
    const dates = appRecord.stageDates || {};

    if (st === "Rejected") {
      const reachedShortlist = Boolean(dates.Shortlisted);
      const reachedInterview = Boolean(dates.Interview);

      return [
        {
          name: "Applied",
          state: "completed",
          tag: "Completed",
          date: dates.Applied || appRecord.submittedDate,
          desc: "Your application and resume were submitted to the hiring team."
        },
        {
          name: "Shortlisted",
          state: reachedShortlist ? "completed" : "skipped",
          tag: reachedShortlist ? "Completed" : "Not Reached",
          date: reachedShortlist ? dates.Shortlisted : "Stage not reached",
          desc: reachedShortlist
            ? "Profile passed initial recruiter screening."
            : "The application was closed prior to shortlisting."
        },
        {
          name: "Interview",
          state: reachedInterview ? "completed" : "skipped",
          tag: reachedInterview ? "Completed" : "Not Reached",
          date: reachedInterview ? dates.Interview : "No interview occurred",
          desc: reachedInterview
            ? "Interview round completed."
            : "No interview was scheduled for this application."
        },
        {
          name: "Rejected",
          state: "rejected",
          tag: "Closed",
          date: dates.Rejected || appRecord.statusUpdatedDate,
          desc: "The hiring team closed this application."
        }
      ];
    }

    // Normal progression: Applied -> Shortlisted -> Interview -> Offered
    const order = ["Applied", "Shortlisted", "Interview", "Offered"];
    const currentIdx = Math.max(0, order.indexOf(st));

    const stageCopy = {
      Applied: {
        done: "Your application and resume were delivered to the hiring team.",
        pending: "Awaiting initial submission."
      },
      Shortlisted: {
        done: "The recruiting team reviewed your profile and shortlisted your application.",
        current: "Your application passed initial screening and is shortlisted by the hiring team.",
        pending: "Pending employer review — not yet shortlisted."
      },
      Interview: {
        done: "Interview rounds have been completed.",
        current: "An interview has been scheduled by the hiring team.",
        pending: "No interview scheduled yet."
      },
      Offered: {
        current: "The employer has extended an offer for this role.",
        pending: "Pending completion of earlier stages."
      }
    };

    return order.map((stageName, idx) => {
      if (idx < currentIdx) {
        return {
          name: stageName,
          state: "completed",
          tag: "Completed",
          date: dates[stageName] || "Completed",
          desc: stageCopy[stageName].done
        };
      }
      if (idx === currentIdx) {
        return {
          name: stageName,
          state: "current",
          tag: "Current Stage",
          date: dates[stageName] || appRecord.statusUpdatedDate,
          desc: stageCopy[stageName].current || stageCopy[stageName].done
        };
      }
      return {
        name: stageName,
        state: "pending",
        tag: "Pending",
        date: "Not yet reached",
        desc: stageCopy[stageName].pending
      };
    });
  }

  const timelineSteps = buildTimelineSteps();
  timelineEl.innerHTML = timelineSteps
    .map((step) => {
      let liClass = "is-pending";
      let icon = "○";
      let tagClass = "tag-pending";

      if (step.state === "completed") {
        liClass = "is-completed";
        icon = "✓";
        tagClass = "tag-completed";
      } else if (step.state === "current") {
        liClass = "is-current";
        icon = "●";
        tagClass = "tag-current";
      } else if (step.state === "rejected") {
        liClass = "is-rejected";
        icon = "✕";
        tagClass = "tag-rejected";
      } else if (step.state === "skipped") {
        liClass = "is-skipped";
        icon = "–";
        tagClass = "tag-pending";
      }

      return `
        <li class="timeline-step ${liClass}">
          <span class="timeline-node" aria-hidden="true">${icon}</span>
          <div class="timeline-content">
            <div class="timeline-title-row">
              <span class="timeline-stage-name">${step.name}</span>
              <span class="stage-state-tag ${tagClass}">${step.tag}</span>
            </div>
            <span class="timeline-date">${step.date}</span>
            <p class="timeline-desc">${step.desc}</p>
          </div>
        </li>
      `;
    })
    .join("");

  // Render Right Column: Interview Details (ONLY when applicable) + Recruiter Feedback + Support
  const sidePanels = [];

  // Never imply an interview exists unless recruiter updated status & interview object exists
  if (appRecord.interview && (appRecord.status === "Interview" || appRecord.status === "Offered")) {
    const iv = appRecord.interview;
    sidePanels.push(`
      <section class="track-panel interview-card" aria-label="Interview details">
        <h2>Interview Details</h2>
        <p class="track-panel-sub" style="margin-bottom:0;">Scheduled directly by ${appRecord.company}.</p>
        <div class="interview-kv-list">
          <div class="interview-kv-row"><span>Round</span><strong>${iv.round}</strong></div>
          <div class="interview-kv-row"><span>Date &amp; Time</span><strong>${iv.dateTime}</strong></div>
          <div class="interview-kv-row"><span>Format</span><strong>${iv.mode}</strong></div>
          <div class="interview-kv-row"><span>Panel</span><strong>${iv.panel}</strong></div>
        </div>
        <p style="margin-top:12px;font-size:13px;color:var(--ink-secondary);line-height:1.5;">
          <strong>Note:</strong> ${iv.prepNote}
        </p>
      </section>
    `);
  }

  // Recruiter Feedback Card
  if (appRecord.recruiterFeedback) {
    const fb = appRecord.recruiterFeedback;
    sidePanels.push(`
      <section class="track-panel" aria-label="Recruiter feedback">
        <h2>Recruiter Feedback</h2>
        <div class="feedback-quote-box">
          “${fb.text}”
          <span class="feedback-author">— ${fb.author} • ${fb.date}</span>
        </div>
      </section>
    `);
  } else {
    sidePanels.push(`
      <section class="track-panel" aria-label="Recruiter feedback">
        <h2>Recruiter Feedback</h2>
        <p style="font-size:13.5px;color:var(--ink-muted);line-height:1.55;">
          No recruiter feedback has been shared yet. Notes from the hiring team will appear here if provided.
        </p>
      </section>
    `);
  }

  // Contact or Support Card
  sidePanels.push(`
    <section class="track-panel" aria-label="Contact and support">
      <h2>Need Help With This Application?</h2>
      <p style="font-size:13.5px;color:var(--ink-muted);line-height:1.55;">
        Have questions about status updates, scheduling, or withdrawing? Reach our Candidate Support desk with your Application ID.
      </p>
      <div class="support-actions">
        <button type="button" class="btn btn-outline btn-full" id="open-support-btn">
          Contact Support
        </button>
        <a href="mailto:support@smarthire.in?subject=${encodeURIComponent(`Application ${appRecord.refId} Inquiry`)}" class="btn btn-ghost btn-sm btn-full">
          Email support@smarthire.in
        </a>
      </div>
    </section>
  `);

  sideColEl.innerHTML = sidePanels.join("");

  // Support Modal Handlers
  document.getElementById("open-support-btn").addEventListener("click", () => {
    document.getElementById("sup-ref").value = appRecord.refId;
    supportModal.hidden = false;
  });

  supportForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const topic = document.getElementById("sup-topic").value;
    supportModal.hidden = true;
    supportForm.reset();
    showToast(`Support ticket created for ${appRecord.refId} (${topic}).`);
  });

  document.addEventListener("click", (e) => {
    if (e.target.matches("[data-close-modal]") || e.target === supportModal) {
      supportModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") supportModal.hidden = true;
  });
})();
