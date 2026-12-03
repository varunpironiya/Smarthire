(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const INTERVIEWS_STORAGE_KEY = "smarthire_recruiter_interviews_v1";
  const INTERVIEW_PREFS_KEY = "smarthire_interview_prefs_v1";
  const REC_ACTIVITY_KEY = "smarthire_recruiter_activity_v1";
  const REC_APPS_KEY = "smarthire_recruiter_applicants_v2";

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

  const DEFAULT_INTERVIEWS = [
    {
      id: "iv-1",
      candidateId: "cand-1",
      candidateName: "Ananya Deshmukh",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      round: "Round 2 • UI Architecture & Tokens",
      date: "2026-12-04",
      time: "11:00",
      type: "Online",
      interviewer: "Vikram Sethi (Staff Frontend Architect)",
      venue: "https://meet.google.com/sh-ui-902",
      status: "Upcoming",
      feedback: null
    },
    {
      id: "iv-2",
      candidateId: "cand-2",
      candidateName: "Kabir Nair",
      jobTitle: "Senior Distributed Systems Engineer",
      round: "Round 1 • Kafka & Concurrency",
      date: "2026-12-05",
      time: "15:30",
      type: "Online",
      interviewer: "Priya Ranganathan (Principal Systems Lead)",
      venue: "https://meet.google.com/sh-sys-418",
      status: "Upcoming",
      feedback: null
    },
    {
      id: "iv-3",
      candidateId: "cand-5",
      candidateName: "Siddharth Verma",
      jobTitle: "Lead Product Manager – Growth",
      round: "Hiring Manager Product Case",
      date: "2026-12-08",
      time: "14:00",
      type: "In-person",
      interviewer: "Rohan Kulkarni (VP of Talent & Product)",
      venue: "Bengaluru HQ • Indiranagar 100ft Rd, Room 4B",
      status: "Upcoming",
      feedback: null
    },
    {
      id: "iv-4",
      candidateId: "cand-4",
      candidateName: "Divya Iyer",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      round: "Final Executive & Bar Raiser",
      date: "2026-11-28",
      time: "16:00",
      type: "Online",
      interviewer: "Arvind Narayan (VP Engineering)",
      venue: "https://meet.google.com/sh-fin-221",
      status: "Completed",
      feedback: {
        verdict: "Strong Hire",
        score: "5 / 5",
        notes: "Deep ownership of accessible React component systems and strong mentorship examples."
      }
    },
    {
      id: "iv-5",
      candidateId: "cand-10",
      candidateName: "Tanvi Deshpande",
      jobTitle: "Senior Distributed Systems Engineer",
      round: "Technical Deep Dive",
      date: "2026-12-01",
      time: "10:30",
      type: "In-person",
      interviewer: "Kunal Deshmukh (Director of Infrastructure)",
      venue: "Pune Engineering Hub • Baner Tower A, Floor 6",
      status: "Completed",
      feedback: {
        verdict: "Hire",
        score: "4 / 5",
        notes: "Solid multi-region Postgres failover trade-offs and incident postmortem clarity."
      }
    },
    {
      id: "iv-6",
      candidateId: "cand-9",
      candidateName: "Nikhil Joshi",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      round: "Initial Technical Screen",
      date: "2026-12-03",
      time: "17:00",
      type: "Online",
      interviewer: "Riya Menon (Senior Engineer)",
      venue: "https://meet.google.com/sh-scr-105",
      status: "Cancelled",
      cancelReason: "Role closed for junior experience track after team calibration.",
      feedback: null
    }
  ];

  const DEFAULT_PREFS = {
    candEmail: true,
    istReminder: true,
    panelAlert: true
  };

  function loadInterviews() {
    try {
      const raw = localStorage.getItem(INTERVIEWS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return DEFAULT_INTERVIEWS.map((x) => ({ ...x }));
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(INTERVIEW_PREFS_KEY);
      if (raw) return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
    } catch (_) {}
    return { ...DEFAULT_PREFS };
  }

  let interviews = loadInterviews();
  let prefs = loadPrefs();

  const state = {
    tab: "Upcoming",
    query: "",
    type: "all",
    selectedDate: ""
  };

  let editingId = null;
  let cancelTargetId = null;
  let feedbackTargetId = null;

  function saveInterviews() {
    try {
      localStorage.setItem(INTERVIEWS_STORAGE_KEY, JSON.stringify(interviews));
    } catch (_) {}
  }

  function logActivity(actionText) {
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

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const dashBackdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");
  const navUpcomingBadge = document.getElementById("nav-upcoming-badge");

  const searchInput = document.getElementById("im-search-input");
  const typeFilter = document.getElementById("im-type-filter");
  const clearDateBtn = document.getElementById("im-clear-date-btn");
  const cardsListEl = document.getElementById("im-cards-list");
  const calGridEl = document.getElementById("im-calendar-grid");
  const calSelectedLabel = document.getElementById("im-cal-selected-label");

  const prefCandEmail = document.getElementById("pref-cand-email");
  const prefIstReminder = document.getElementById("pref-ist-reminder");
  const prefPanelAlert = document.getElementById("pref-panel-alert");
  const saveNotifPrefsBtn = document.getElementById("save-notif-prefs-btn");

  // Schedule Modal
  const scheduleModal = document.getElementById("im-schedule-modal");
  const scheduleTitle = document.getElementById("im-schedule-title");
  const scheduleForm = document.getElementById("im-schedule-form");
  const sfCandidate = document.getElementById("sf-candidate");
  const sfJob = document.getElementById("sf-job");
  const sfDate = document.getElementById("sf-date");
  const sfTime = document.getElementById("sf-time");
  const sfType = document.getElementById("sf-type");
  const sfRound = document.getElementById("sf-round");
  const sfInterviewer = document.getElementById("sf-interviewer");
  const sfVenue = document.getElementById("sf-venue");
  const lblSfVenue = document.getElementById("lbl-sf-venue");

  // Cancel & Feedback Modals
  const cancelModal = document.getElementById("im-cancel-modal");
  const cancelDesc = document.getElementById("im-cancel-desc");
  const cancelReason = document.getElementById("im-cancel-reason");
  const confirmCancelBtn = document.getElementById("im-confirm-cancel-btn");

  const feedbackModal = document.getElementById("im-feedback-modal");
  const fbSub = document.getElementById("im-fb-sub");
  const feedbackForm = document.getElementById("im-feedback-form");
  const fbVerdict = document.getElementById("fb-verdict");
  const fbScore = document.getElementById("fb-score");
  const fbNotes = document.getElementById("fb-notes");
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

  // Populate Candidate Datalist
  try {
    const rawApps = localStorage.getItem(REC_APPS_KEY);
    const list = rawApps ? JSON.parse(rawApps) : [];
    const dl = document.getElementById("sf-candidates-list");
    const names = Array.isArray(list) && list.length > 0
      ? list.map((c) => c.name)
      : ["Ananya Deshmukh", "Kabir Nair", "Meera Krishnan", "Siddharth Verma"];
    dl.innerHTML = names.map((n) => `<option value="${n}"></option>`).join("");
  } catch (_) {}

  // Format ISO date + 24h time to readable IST string
  function formatISTDateTime(dateStr, timeStr) {
    if (!dateStr || !timeStr) return "Schedule TBD (IST)";
    const dt = new Date(`${dateStr}T${timeStr}:00+05:30`);
    const datePart = dt.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata"
    });
    const timePart = dt.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata"
    });
    return `${datePart} • ${timePart.toUpperCase()} IST`;
  }

  function renderCalendar() {
    // December 2026 starts on Tuesday (weekday index 1 in Mon..Sun grid)
    const daysInDec = 31;
    const startOffset = 1;
    let html = "";

    for (let i = 0; i < startOffset; i += 1) {
      html += `<button type="button" class="im-cal-day is-pad" disabled></button>`;
    }

    for (let d = 1; d <= daysInDec; d += 1) {
      const iso = `2026-12-${String(d).padStart(2, "0")}`;
      const dayEvents = interviews.filter((iv) => iv.date === iso);
      const isToday = iso === "2026-12-03";
      const isSelected = state.selectedDate === iso;

      const dotsHtml = dayEvents
        .slice(0, 3)
        .map((ev) => {
          const c = ev.status === "Completed" ? "#10b981" : ev.status === "Cancelled" ? "#dc2626" : "#4f46e5";
          return `<span class="im-cal-dot" style="background:${c};"></span>`;
        })
        .join("");

      html += `
        <button
          type="button"
          class="im-cal-day ${isToday ? "is-today" : ""} ${isSelected ? "is-selected" : ""}"
          data-cal-date="${iso}"
          aria-label="December ${d}, 2026 (${dayEvents.length} interviews)"
        >
          <span>${d}</span>
          ${dayEvents.length > 0 ? `<span class="im-cal-dots">${dotsHtml}</span>` : ""}
        </button>
      `;
    }

    calGridEl.innerHTML = html;
    calSelectedLabel.textContent = state.selectedDate
      ? new Date(`${state.selectedDate}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
      : "All dates";
    clearDateBtn.hidden = !state.selectedDate;
  }

  function renderTabsAndCounts() {
    const counts = { Upcoming: 0, Completed: 0, Cancelled: 0, All: interviews.length };
    interviews.forEach((iv) => {
      if (counts[iv.status] !== undefined) counts[iv.status] += 1;
    });
    Object.keys(counts).forEach((k) => {
      document.getElementById(`tab-count-${k}`).textContent = String(counts[k]);
    });
    navUpcomingBadge.textContent = String(counts.Upcoming);

    document.querySelectorAll("[data-im-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.imTab === state.tab);
    });
  }

  function renderInterviewsList() {
    const q = state.query.trim().toLowerCase();
    const filtered = interviews.filter((iv) => {
      if (state.tab !== "All" && iv.status !== state.tab) return false;
      if (state.type !== "all" && iv.type !== state.type) return false;
      if (state.selectedDate && iv.date !== state.selectedDate) return false;
      if (
        q &&
        !iv.candidateName.toLowerCase().includes(q) &&
        !iv.jobTitle.toLowerCase().includes(q) &&
        !iv.interviewer.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      cardsListEl.innerHTML = `
        <div class="im-card" style="text-align:center;padding:34px 20px;">
          <h3 style="font-size:1.05rem;margin-bottom:6px;">No ${state.tab === "All" ? "" : state.tab.toLowerCase() + " "}interviews found</h3>
          <p style="font-size:13.5px;color:var(--ink-muted);margin-bottom:14px;">
            ${state.selectedDate ? "No interviews on this calendar date." : "Schedule a new interview or switch tabs to review other sessions."}
          </p>
          <button type="button" class="btn btn-primary btn-sm" id="im-empty-schedule-btn">+ Schedule Interview</button>
        </div>
      `;
      return;
    }

    cardsListEl.innerHTML = filtered
      .map((iv) => {
        const statusCls =
          iv.status === "Completed" ? "st-completed" : iv.status === "Cancelled" ? "st-cancelled" : "st-upcoming";
        const typeCls = iv.type === "Online" ? "type-online" : "type-inperson";
        const isUrl = iv.type === "Online" && /^https?:\/\//i.test(iv.venue || "");
        const profileHref = iv.candidateId
          ? `recruiter-candidate-profile.html?id=${encodeURIComponent(iv.candidateId)}`
          : "recruiter-applicants.html";

        return `
          <article class="im-card">
            <div class="im-card-top">
              <div>
                <h3 class="im-cand-title">
                  <a href="${profileHref}">${iv.candidateName}</a>
                </h3>
                <p class="im-job-sub">${iv.jobTitle} • ${iv.round}</p>
              </div>
              <div class="im-badges-row">
                <span class="im-type-badge ${typeCls}">${iv.type}</span>
                <span class="rec-status-pill ${statusCls}">${iv.status}</span>
              </div>
            </div>

            <div class="im-details-grid">
              <div class="im-detail-box">
                <strong>Date &amp; Time (IST)</strong>
                <span class="mono" style="font-size:12.5px;">${formatISTDateTime(iv.date, iv.time)}</span>
              </div>
              <div class="im-detail-box">
                <strong>Interviewer</strong>
                <span>${iv.interviewer}</span>
              </div>
              <div class="im-detail-box" style="grid-column: 1 / -1;">
                <strong>${iv.type === "Online" ? "Meeting Link" : "Office Location"}</strong>
                ${
                  isUrl
                    ? `<a href="${iv.venue}" target="_blank" rel="noopener noreferrer">${iv.venue}</a>`
                    : `<span>${iv.venue}</span>`
                }
              </div>
            </div>

            ${
              iv.feedback
                ? `<div class="im-feedback-preview">
                    <strong>Feedback (${iv.feedback.verdict} • ${iv.feedback.score}):</strong> ${iv.feedback.notes}
                   </div>`
                : ""
            }

            ${
              iv.status === "Cancelled" && iv.cancelReason
                ? `<div class="im-feedback-preview" style="background:#fef2f2;border-color:#fecaca;color:#991b1b;">
                    <strong>Cancellation Reason:</strong> ${iv.cancelReason}
                   </div>`
                : ""
            }

            <div class="im-card-footer">
              <div class="im-actions-left">
                ${
                  iv.status === "Upcoming"
                    ? `
                      <button type="button" class="btn btn-outline btn-sm" data-reschedule="${iv.id}">Reschedule</button>
                      <button type="button" class="btn btn-primary btn-sm" data-feedback="${iv.id}">Submit Feedback</button>
                      <button type="button" class="btn btn-ghost btn-sm" data-cancel-int="${iv.id}" style="color:#dc2626;">Cancel</button>
                    `
                    : iv.status === "Completed"
                    ? `<button type="button" class="btn btn-outline btn-sm" data-feedback="${iv.id}">Edit Feedback</button>`
                    : `<button type="button" class="btn btn-outline btn-sm" data-reschedule="${iv.id}">Reschedule Slot</button>`
                }
              </div>
              <a href="${profileHref}" class="card-link-action" style="font-size:12.5px;">View Profile →</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAll() {
    renderTabsAndCounts();
    renderCalendar();
    renderInterviewsList();
  }

  function syncVenueLabel() {
    const isOnline = sfType.value === "Online";
    lblSfVenue.textContent = isOnline ? "Meeting link (URL)" : "Office location / room";
    sfVenue.placeholder = isOnline
      ? "https://meet.google.com/..."
      : "e.g. Bengaluru HQ • HSR Room 3A";
  }

  function setErr(grpId, errId, msg) {
    const grp = document.getElementById(grpId);
    const err = document.getElementById(errId);
    if (grp) grp.classList.toggle("has-error", Boolean(msg));
    if (err) err.textContent = msg;
    return !msg;
  }

  function openScheduleModal(iv = null) {
    editingId = iv ? iv.id : null;
    scheduleTitle.textContent = iv ? `Reschedule: ${iv.candidateName}` : "Schedule New Interview";
    document.getElementById("sf-submit-btn").textContent = iv
      ? "Save Rescheduled Slot (IST)"
      : "Confirm Schedule (IST)";

    [
      "grp-sf-candidate",
      "grp-sf-job",
      "grp-sf-date",
      "grp-sf-time",
      "grp-sf-round",
      "grp-sf-interviewer",
      "grp-sf-venue"
    ].forEach((id) => document.getElementById(id).classList.remove("has-error"));
    [
      "err-sf-candidate",
      "err-sf-job",
      "err-sf-date",
      "err-sf-time",
      "err-sf-round",
      "err-sf-interviewer",
      "err-sf-venue"
    ].forEach((id) => {
      document.getElementById(id).textContent = "";
    });

    if (iv) {
      sfCandidate.value = iv.candidateName;
      sfJob.value = iv.jobTitle;
      sfDate.value = iv.date;
      sfTime.value = iv.time;
      sfType.value = iv.type;
      sfRound.value = iv.round;
      sfInterviewer.value = iv.interviewer;
      sfVenue.value = iv.venue;
    } else {
      scheduleForm.reset();
      sfDate.value = state.selectedDate || "2026-12-06";
      sfTime.value = "11:30";
      sfType.value = "Online";
    }
    syncVenueLabel();
    scheduleModal.hidden = false;
  }

  function closeAllModals() {
    scheduleModal.hidden = true;
    cancelModal.hidden = true;
    feedbackModal.hidden = true;
    editingId = null;
    cancelTargetId = null;
    feedbackTargetId = null;
  }

  // Schedule / Reschedule Validation & Submit
  scheduleForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dateVal = sfDate.value;
    const timeVal = sfTime.value;
    const minValidDateTime = new Date("2026-12-02T19:00:00+05:30");

    let dateErr = !dateVal ? "Select an interview date." : "";
    let timeErr = !timeVal ? "Select an IST time." : "";

    if (!dateErr && !timeErr) {
      const selectedDt = new Date(`${dateVal}T${timeVal}:00+05:30`);
      if (selectedDt < minValidDateTime) {
        dateErr = "Interview slot cannot be scheduled in the past.";
      }
    }

    const isOnline = sfType.value === "Online";
    const venueVal = sfVenue.value.trim();
    const venueErr = !venueVal
      ? isOnline
        ? "Enter meeting link URL."
        : "Enter office location & room."
      : isOnline && !/^https?:\/\/.+\..+/i.test(venueVal)
      ? "Enter a valid meeting URL (https://...)."
      : "";

    const ok = [
      setErr("grp-sf-candidate", "err-sf-candidate", sfCandidate.value.trim().length < 2 ? "Enter candidate name." : ""),
      setErr("grp-sf-job", "err-sf-job", sfJob.value.trim().length < 2 ? "Enter job position." : ""),
      setErr("grp-sf-date", "err-sf-date", dateErr),
      setErr("grp-sf-time", "err-sf-time", timeErr),
      setErr("grp-sf-round", "err-sf-round", !sfRound.value.trim() ? "Enter interview round name." : ""),
      setErr("grp-sf-interviewer", "err-sf-interviewer", !sfInterviewer.value.trim() ? "Enter interviewer details." : ""),
      setErr("grp-sf-venue", "err-sf-venue", venueErr)
    ].every(Boolean);

    if (!ok) return;

    const payload = {
      candidateName: sfCandidate.value.trim(),
      jobTitle: sfJob.value.trim(),
      date: dateVal,
      time: timeVal,
      type: sfType.value,
      round: sfRound.value.trim(),
      interviewer: sfInterviewer.value.trim(),
      venue: venueVal,
      status: "Upcoming",
      cancelReason: ""
    };

    if (editingId) {
      interviews = interviews.map((iv) => (iv.id === editingId ? { ...iv, ...payload } : iv));
      logActivity(`rescheduled interview with ${payload.candidateName} (${formatISTDateTime(dateVal, timeVal)})`);
      showToast(`Rescheduled ${payload.candidateName} for ${formatISTDateTime(dateVal, timeVal)}.`);
    } else {
      interviews.unshift({
        id: `iv-${Date.now()}`,
        candidateId: "",
        feedback: null,
        ...payload
      });
      logActivity(`scheduled ${payload.type} interview with ${payload.candidateName} (${formatISTDateTime(dateVal, timeVal)})`);
      showToast(
        prefs.candEmail
          ? `Interview scheduled (${formatISTDateTime(dateVal, timeVal)}) & invite queued.`
          : `Interview scheduled for ${formatISTDateTime(dateVal, timeVal)}.`
      );
    }

    state.tab = "Upcoming";
    saveInterviews();
    closeAllModals();
    renderAll();
  });

  // Cancel Interview Confirm
  confirmCancelBtn.addEventListener("click", () => {
    if (!cancelTargetId) return;
    const iv = interviews.find((item) => item.id === cancelTargetId);
    if (iv) {
      iv.status = "Cancelled";
      iv.cancelReason = cancelReason.value.trim() || "Cancelled by recruiting team.";
      saveInterviews();
      logActivity(`cancelled interview with ${iv.candidateName}`);
      showToast(`Cancelled interview with ${iv.candidateName}.`);
    }
    closeAllModals();
    renderAll();
  });

  // Interview Feedback Form Submit
  feedbackForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const notes = fbNotes.value.trim();
    if (notes.length < 8) {
      document.getElementById("grp-fb-notes").classList.add("has-error");
      document.getElementById("err-fb-notes").textContent = "Please write at least 8 characters of evaluation feedback.";
      return;
    }
    document.getElementById("grp-fb-notes").classList.remove("has-error");
    document.getElementById("err-fb-notes").textContent = "";

    const iv = interviews.find((item) => item.id === feedbackTargetId);
    if (iv) {
      iv.status = "Completed";
      iv.feedback = {
        verdict: fbVerdict.value,
        score: fbScore.value,
        notes
      };
      saveInterviews();
      logActivity(`submitted ${fbVerdict.value} feedback for ${iv.candidateName}`);
      showToast(`Feedback saved and ${iv.candidateName}'s round marked Completed.`);
    }
    closeAllModals();
    renderAll();
  });

  // Notification Prefs Sync
  function hydratePrefs() {
    prefCandEmail.checked = Boolean(prefs.candEmail);
    prefIstReminder.checked = Boolean(prefs.istReminder);
    prefPanelAlert.checked = Boolean(prefs.panelAlert);
  }

  saveNotifPrefsBtn.addEventListener("click", () => {
    prefs = {
      candEmail: prefCandEmail.checked,
      istReminder: prefIstReminder.checked,
      panelAlert: prefPanelAlert.checked
    };
    try {
      localStorage.setItem(INTERVIEW_PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {}
    showToast("Interview notification preferences saved.");
  });

  // Event Listeners
  sfType.addEventListener("change", syncVenueLabel);
  document.getElementById("open-schedule-btn").addEventListener("click", () => openScheduleModal(null));
  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    renderInterviewsList();
  });
  typeFilter.addEventListener("change", () => {
    state.type = typeFilter.value;
    renderInterviewsList();
  });
  clearDateBtn.addEventListener("click", () => {
    state.selectedDate = "";
    renderAll();
  });

  document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest("[data-im-tab]");
    if (tabBtn) {
      state.tab = tabBtn.dataset.imTab;
      renderAll();
      return;
    }

    const calBtn = e.target.closest("[data-cal-date]");
    if (calBtn) {
      const d = calBtn.dataset.calDate;
      state.selectedDate = state.selectedDate === d ? "" : d;
      state.tab = "All";
      renderAll();
      return;
    }

    if (e.target.id === "im-empty-schedule-btn") {
      openScheduleModal(null);
      return;
    }

    const reschBtn = e.target.closest("[data-reschedule]");
    if (reschBtn) {
      const iv = interviews.find((item) => item.id === reschBtn.dataset.reschedule);
      if (iv) openScheduleModal(iv);
      return;
    }

    const cancelBtn = e.target.closest("[data-cancel-int]");
    if (cancelBtn) {
      const iv = interviews.find((item) => item.id === cancelBtn.dataset.cancelInt);
      if (iv) {
        cancelTargetId = iv.id;
        cancelDesc.textContent = `Cancel "${iv.round}" with ${iv.candidateName} (${formatISTDateTime(iv.date, iv.time)})?`;
        cancelReason.value = "";
        cancelModal.hidden = false;
      }
      return;
    }

    const fbBtn = e.target.closest("[data-feedback]");
    if (fbBtn) {
      const iv = interviews.find((item) => item.id === fbBtn.dataset.feedback);
      if (iv) {
        feedbackTargetId = iv.id;
        fbSub.textContent = `${iv.candidateName} • ${iv.jobTitle} (${iv.round})`;
        document.getElementById("grp-fb-notes").classList.remove("has-error");
        document.getElementById("err-fb-notes").textContent = "";
        if (iv.feedback) {
          fbVerdict.value = iv.feedback.verdict;
          fbScore.value = iv.feedback.score;
          fbNotes.value = iv.feedback.notes;
        } else {
          fbVerdict.value = "Strong Hire";
          fbScore.value = "4 / 5";
          fbNotes.value = "";
        }
        feedbackModal.hidden = false;
      }
      return;
    }

    if (
      e.target.matches("[data-close-modal]") ||
      e.target === scheduleModal ||
      e.target === cancelModal ||
      e.target === feedbackModal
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

  hydratePrefs();
  saveInterviews();
  renderAll();
})();
