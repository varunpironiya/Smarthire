(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const REC_APPS_KEY = "smarthire_recruiter_applicants_v2";
  const REC_NOTES_KEY = "smarthire_recruiter_notes_v1";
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
    New: "st-new",
    "Under Review": "st-review",
    Shortlisted: "st-shortlisted",
    Interview: "st-interview",
    Offered: "st-offered",
    Rejected: "st-rejected"
  };

  const FALLBACK_CANDIDATES = [
    {
      id: "cand-1",
      jobId: "rj-1",
      jobTitle: "Staff Frontend Engineer – Design Systems",
      name: "Ananya Deshmukh",
      email: "ananya@tech.in",
      phone: "+91 9876543210",
      city: "Bengaluru, Karnataka",
      designation: "Senior Frontend Architect",
      experience: "7 yrs",
      skills: ["React", "TypeScript", "Design Systems", "Web Perf", "CSS"],
      requiredJobSkills: ["React", "TypeScript", "Design Systems", "Web Perf", "Accessibility", "CSS"],
      match: 95,
      appliedDate: "02 Dec 2026",
      status: "Shortlisted",
      avatarColor: "#4F46E5",
      education: "B.Tech CS, NIT Surathkal",
      resumeFile: "Ananya_Deshmukh_Staff_FE_2026.pdf",
      bio: "Led multi-brand React & TypeScript design systems serving 14 engineering squads and cut checkout bundle size by 38% at FinStack India."
    }
  ];

  // Rich supplemental details keyed by candidate id
  const PROFILE_ENRICHMENTS = {
    "cand-1": {
      workHistory: [
        {
          role: "Senior Frontend Architect",
          company: "FinStack India Pvt. Ltd.",
          duration: "2022 – Present",
          summary: "Architected shared design tokens and React primitives used by 14 product teams across UPI & card checkouts."
        },
        {
          role: "Software Engineer II – Web Platform",
          company: "ClearLedger Tech",
          duration: "2019 – 2022",
          summary: "Led TypeScript migration and reduced Largest Contentful Paint from 3.4s to 1.6s on 4G mobile devices."
        }
      ],
      educationList: [
        { degree: "B.Tech in Computer Science & Engineering", institution: "NIT Surathkal", year: "2019" }
      ],
      certifications: [
        { title: "Web Accessibility Specialist (WAS)", issuer: "IAAP", year: "2025" },
        { title: "AWS Certified Developer – Associate", issuer: "Amazon Web Services", year: "2023" }
      ],
      requiredJobSkills: ["React", "TypeScript", "Design Systems", "Web Perf", "Accessibility", "CSS"]
    }
  };

  function loadCandidates() {
    try {
      const raw = localStorage.getItem(REC_APPS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return FALLBACK_CANDIDATES;
  }

  function loadNotesMap() {
    try {
      const raw = localStorage.getItem(REC_NOTES_KEY);
      if (raw) return JSON.parse(raw) || {};
    } catch (_) {}
    return {};
  }

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  let candidates = loadCandidates();
  let candidate =
    (requestedId && candidates.find((c) => c.id === requestedId)) || candidates[0] || FALLBACK_CANDIDATES[0];

  let notesMap = loadNotesMap();
  if (!Array.isArray(notesMap[candidate.id])) {
    notesMap[candidate.id] = [
      {
        author: user.name || "Rohan Kulkarni",
        time: "Yesterday • 04:15 PM",
        text: "Strong component architecture background and measurable Core Web Vitals outcomes."
      }
    ];
  }

  function saveCandidates() {
    try {
      localStorage.setItem(REC_APPS_KEY, JSON.stringify(candidates));
    } catch (_) {}
  }

  function saveNotes() {
    try {
      localStorage.setItem(REC_NOTES_KEY, JSON.stringify(notesMap));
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

  const avatarEl = document.getElementById("rcp-avatar");
  const nameEl = document.getElementById("rcp-name");
  const statusPillEl = document.getElementById("rcp-status-pill");
  const designationEl = document.getElementById("rcp-designation");
  const expEl = document.getElementById("rcp-experience");
  const locEl = document.getElementById("rcp-location");
  const roleEl = document.getElementById("rcp-applied-role");
  const emailEl = document.getElementById("rcp-email");
  const phoneEl = document.getElementById("rcp-phone");
  const permBadgeEl = document.getElementById("rcp-perm-badge");

  const shortlistBtn = document.getElementById("rcp-shortlist-btn");
  const interviewBtn = document.getElementById("rcp-interview-btn");
  const rejectBtn = document.getElementById("rcp-reject-btn");

  const bioEl = document.getElementById("rcp-bio");
  const skillsCloudEl = document.getElementById("rcp-skills-cloud");
  const workListEl = document.getElementById("rcp-work-list");
  const eduListEl = document.getElementById("rcp-edu-list");
  const certListEl = document.getElementById("rcp-cert-list");
  const historyListEl = document.getElementById("rcp-history-list");

  const aiScoreEl = document.getElementById("rcp-ai-score");
  const matchingSkillsEl = document.getElementById("rcp-matching-skills");
  const missingSkillsEl = document.getElementById("rcp-missing-skills");

  const resumeFilenameEl = document.getElementById("rcp-resume-filename");
  const resumeMetaEl = document.getElementById("rcp-resume-meta");
  const previewResumeBtn = document.getElementById("rcp-preview-resume-btn");
  const downloadResumeBtn = document.getElementById("rcp-download-resume-btn");

  const noteForm = document.getElementById("rcp-note-form");
  const noteInput = document.getElementById("rcp-note-input");
  const grpNote = document.getElementById("grp-rcp-note");
  const errNote = document.getElementById("err-rcp-note");
  const notesFeedEl = document.getElementById("rcp-notes-feed");

  // Modals
  const resumeModal = document.getElementById("rcp-resume-modal");
  const resModalTitle = document.getElementById("rcp-res-modal-title");
  const resModalSub = document.getElementById("rcp-res-modal-sub");
  const resModalBody = document.getElementById("rcp-res-modal-body");
  const modalDownloadBtn = document.getElementById("rcp-modal-download-btn");

  const interviewModal = document.getElementById("rcp-interview-modal");
  const interviewForm = document.getElementById("rcp-interview-form");
  const rejectModal = document.getElementById("rcp-reject-modal");
  const rejModalDesc = document.getElementById("rcp-rej-modal-desc");
  const confirmRejectBtn = document.getElementById("rcp-confirm-reject-btn");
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

  function getEnrichment() {
    const extra = PROFILE_ENRICHMENTS[candidate.id];
    if (extra) return extra;
    return {
      workHistory: [
        {
          role: candidate.designation,
          company: "Verified Technology Organization",
          duration: "2022 – Present",
          summary: candidate.bio
        },
        {
          role: "Software / Domain Specialist",
          company: "Previous Product Team",
          duration: "2019 – 2022",
          summary: `Applied ${candidate.skills.slice(0, 3).join(", ")} in production systems.`
        }
      ],
      educationList: [
        {
          degree: candidate.education || "B.Tech in Computer Science",
          institution: "Recognized Technical Institute",
          year: "2019"
        }
      ],
      certifications: [
        { title: "Verified Industry Practitioner", issuer: "SmartHire Skill Credential", year: "2025" }
      ],
      requiredJobSkills: [...candidate.skills.slice(0, 3), "System Design", "Testing"]
    };
  }

  function renderProfile() {
    const enrichment = getEnrichment();
    const st = candidate.status || "New";

    avatarEl.style.background = candidate.avatarColor || "#4F46E5";
    avatarEl.textContent = computeInitials(candidate.name);
    nameEl.textContent = candidate.name;
    statusPillEl.textContent = st;
    statusPillEl.className = `rec-status-pill ${STATUS_CLASSES[st] || "st-new"}`;

    designationEl.textContent = candidate.designation;
    expEl.textContent = `Experience: ${candidate.experience}`;
    locEl.textContent = `Location: ${candidate.city}`;
    roleEl.textContent = `Applied: ${candidate.jobTitle}`;

    // Contact Details with Permission Gate
    const phoneUnlocked = ["Shortlisted", "Interview", "Offered"].includes(st);
    emailEl.textContent = candidate.email;
    if (phoneUnlocked) {
      phoneEl.textContent = candidate.phone || "+91 9876543210";
      permBadgeEl.textContent = "Contact Access: Unlocked (Stage Authorized)";
      permBadgeEl.className = "rcp-perm-badge";
    } else {
      const tail = (candidate.phone || "3210").slice(-4);
      phoneEl.textContent = `+91 ••••• •${tail} (Shortlist to reveal full mobile)`;
      permBadgeEl.textContent = "Restricted Until Shortlisted";
      permBadgeEl.className = "rcp-perm-badge is-restricted";
    }

    shortlistBtn.disabled = st === "Shortlisted" || st === "Interview" || st === "Offered";
    shortlistBtn.textContent = st === "Shortlisted" ? "Shortlisted ✓" : "Shortlist";
    interviewBtn.disabled = st === "Interview" || st === "Offered";
    rejectBtn.disabled = st === "Rejected";

    bioEl.textContent = candidate.bio;

    skillsCloudEl.innerHTML = candidate.skills
      .map((s) => `<span class="rcp-skill-pill">${s}</span>`)
      .join("");

    workListEl.innerHTML = enrichment.workHistory
      .map(
        (w) => `
        <div class="rcp-entry-item">
          <div class="rcp-entry-top">
            <div>
              <div class="rcp-entry-title">${w.role}</div>
              <div class="rcp-entry-org">${w.company}</div>
            </div>
            <span class="rcp-entry-date">${w.duration}</span>
          </div>
          <p class="rcp-entry-desc">${w.summary}</p>
        </div>
      `
      )
      .join("");

    eduListEl.innerHTML = enrichment.educationList
      .map(
        (ed) => `
        <div class="rcp-entry-item">
          <div class="rcp-entry-top">
            <div>
              <div class="rcp-entry-title">${ed.degree}</div>
              <div class="rcp-entry-org">${ed.institution}</div>
            </div>
            <span class="rcp-entry-date">Class of ${ed.year}</span>
          </div>
        </div>
      `
      )
      .join("");

    certListEl.innerHTML = enrichment.certifications
      .map(
        (cert) => `
        <div class="rcp-entry-item">
          <div class="rcp-entry-top">
            <div>
              <div class="rcp-entry-title">${cert.title}</div>
              <div class="rcp-entry-org">${cert.issuer}</div>
            </div>
            <span class="rcp-entry-date">${cert.year}</span>
          </div>
        </div>
      `
      )
      .join("");

    historyListEl.innerHTML = `
      <div class="rcp-entry-item">
        <div class="rcp-entry-top">
          <div>
            <div class="rcp-entry-title">${candidate.jobTitle}</div>
            <div class="rcp-entry-org">Applied ${candidate.appliedDate} • Est. Match ~${candidate.match}%</div>
          </div>
          <span class="rec-status-pill ${STATUS_CLASSES[st] || "st-new"}">${st}</span>
        </div>
      </div>
    `;

    // AI Matching Breakdown
    aiScoreEl.textContent = `~${candidate.match}%`;
    const candLower = candidate.skills.map((s) => s.toLowerCase());
    const matching = [];
    const missing = [];
    enrichment.requiredJobSkills.forEach((req) => {
      if (candLower.some((cs) => cs === req.toLowerCase() || cs.includes(req.toLowerCase()))) {
        matching.push(req);
      } else {
        missing.push(req);
      }
    });

    matchingSkillsEl.innerHTML =
      matching.length > 0
        ? matching.map((s) => `<span class="rcp-tag-match">✓ ${s}</span>`).join("")
        : `<span style="font-size:12px;color:var(--ink-muted);">No direct skill match</span>`;

    missingSkillsEl.innerHTML =
      missing.length > 0
        ? missing.map((s) => `<span class="rcp-tag-missing">○ ${s}</span>`).join("")
        : `<span class="rcp-tag-match">✓ All required skills covered</span>`;

    // Resume Card
    resumeFilenameEl.textContent = candidate.resumeFile || `${candidate.name.replace(/\s+/g, "_")}_Resume.pdf`;
    resumeMetaEl.textContent = `${resumeFilenameEl.textContent.toLowerCase().endsWith(".docx") ? "DOCX" : "PDF"} • Uploaded ${candidate.appliedDate}`;

    // Recruiter Notes
    const notes = notesMap[candidate.id] || [];
    notesFeedEl.innerHTML =
      notes.length > 0
        ? notes
            .map(
              (n) => `
            <div class="rcp-note-item">
              <div class="rcp-note-meta">
                <strong>${n.author}</strong>
                <span>${n.time}</span>
              </div>
              <p>${n.text}</p>
            </div>
          `
            )
            .join("")
        : `<p style="font-size:12.5px;color:var(--ink-muted);">No recruiter notes recorded yet.</p>`;
  }

  function downloadCandidateResume() {
    const enrichment = getEnrichment();
    const lines = [
      `${candidate.name} — ${candidate.designation}`,
      `${candidate.email} | ${candidate.city} | Experience: ${candidate.experience}`,
      "",
      "SKILLS",
      candidate.skills.join(", "),
      "",
      "WORK EXPERIENCE",
      ...enrichment.workHistory.map((w) => `- ${w.role} at ${w.company} (${w.duration}): ${w.summary}`),
      "",
      "EDUCATION",
      ...enrichment.educationList.map((e) => `- ${e.degree}, ${e.institution} (${e.year})`)
    ].join("\n");

    const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = resumeFilenameEl.textContent.replace(/\.(pdf|docx)$/i, "") + "_Summary.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(`Downloading resume for ${candidate.name}...`);
  }

  function openResumePreviewModal() {
    const enrichment = getEnrichment();
    resModalTitle.textContent = resumeFilenameEl.textContent;
    resModalSub.textContent = `${candidate.name} • ${candidate.designation}`;
    resModalBody.innerHTML = `
      <h4>${candidate.name}</h4>
      <p>${candidate.email} • ${candidate.city} • ${candidate.experience}</p>
      <div class="am-resume-sec">
        <strong>Summary</strong>
        <p>${candidate.bio}</p>
      </div>
      <div class="am-resume-sec">
        <strong>Skills</strong>
        <p>${candidate.skills.join(", ")}</p>
      </div>
      <div class="am-resume-sec">
        <strong>Experience</strong>
        ${enrichment.workHistory
          .map((w) => `<p style="margin-bottom:6px;"><strong>${w.role}</strong> — ${w.company} (${w.duration})<br/>${w.summary}</p>`)
          .join("")}
      </div>
      <div class="am-resume-sec">
        <strong>Education</strong>
        ${enrichment.educationList.map((e) => `<p>${e.degree} • ${e.institution} (${e.year})</p>`).join("")}
      </div>
    `;
    resumeModal.hidden = false;
  }

  function updateCandidateStage(newStatus, noteMessage = "") {
    candidate.status = newStatus;
    const idx = candidates.findIndex((c) => c.id === candidate.id);
    if (idx >= 0) candidates[idx] = candidate;
    saveCandidates();
    logActivity(`updated ${candidate.name} to ${newStatus} (${candidate.jobTitle})`);

    if (noteMessage) {
      notesMap[candidate.id] = [
        { author: displayName, time: "Just now", text: noteMessage },
        ...(notesMap[candidate.id] || [])
      ];
      saveNotes();
    }

    renderProfile();
  }

  // Evaluation Actions
  shortlistBtn.addEventListener("click", () => {
    updateCandidateStage("Shortlisted");
    showToast(`${candidate.name} shortlisted! Contact phone unlocked.`);
  });

  interviewBtn.addEventListener("click", () => {
    interviewModal.hidden = false;
  });

  interviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const round = document.getElementById("rcp-int-round").value.trim();
    const slot = document.getElementById("rcp-int-slot").value.trim();
    interviewModal.hidden = true;
    updateCandidateStage("Interview", `Moved to Interview: ${round} (${slot})`);
    showToast(`${candidate.name} moved to Interview stage.`);
  });

  rejectBtn.addEventListener("click", () => {
    rejModalDesc.textContent = `Confirm rejecting ${candidate.name} for "${candidate.jobTitle}"?`;
    rejectModal.hidden = false;
  });

  confirmRejectBtn.addEventListener("click", () => {
    rejectModal.hidden = true;
    updateCandidateStage("Rejected");
    showToast(`${candidate.name} marked as Rejected.`);
  });

  // Recruiter Notes Submit
  noteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = noteInput.value.trim();
    if (val.length < 3) {
      grpNote.classList.add("has-error");
      errNote.textContent = "Enter at least 3 characters for your note.";
      return;
    }
    grpNote.classList.remove("has-error");
    errNote.textContent = "";

    notesMap[candidate.id] = [
      { author: displayName, time: "Just now", text: val },
      ...(notesMap[candidate.id] || [])
    ];
    saveNotes();
    noteInput.value = "";
    renderProfile();
    showToast("Recruiter note added.");
  });

  previewResumeBtn.addEventListener("click", () => {
    window.location.href = `resume-preview.html?id=${encodeURIComponent(candidate.id)}`;
  });
  downloadResumeBtn.addEventListener("click", downloadCandidateResume);
  modalDownloadBtn.addEventListener("click", downloadCandidateResume);

  document.addEventListener("click", (e) => {
    if (
      e.target.matches("[data-close-modal]") ||
      e.target === resumeModal ||
      e.target === interviewModal ||
      e.target === rejectModal
    ) {
      resumeModal.hidden = true;
      interviewModal.hidden = true;
      rejectModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      resumeModal.hidden = true;
      interviewModal.hidden = true;
      rejectModal.hidden = true;
      closeSidebar();
    }
  });

  renderProfile();
})();
