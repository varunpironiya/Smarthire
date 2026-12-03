(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const RESUMES_STORAGE_KEY = "smarthire_resumes_v1";
  const ACCOUNTS_STORAGE_KEY = "smarthire_accounts_v1";

  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user || user.accountType !== "seeker") {
    window.location.href = "login.html";
    return;
  }

  // Load or seed resumes list
  function loadResumes() {
    try {
      const raw = localStorage.getItem(RESUMES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}

    const primaryName = user.resumeFileName || "Ananya_Deshmukh_Staff_FE_2026.pdf";
    const primaryExt = primaryName.toLowerCase().endsWith(".docx") ? "DOCX" : "PDF";

    return [
      {
        id: "res-1",
        name: primaryName,
        ext: primaryExt,
        size: user.resumeFileSize || "390 KB",
        uploadedDate: "01 Dec 2026",
        isPrimary: true,
        dataUrl: ""
      },
      {
        id: "res-2",
        name: "Ananya_Deshmukh_Fullstack_2025.docx",
        ext: "DOCX",
        size: "285 KB",
        uploadedDate: "14 Nov 2026",
        isPrimary: false,
        dataUrl: ""
      }
    ];
  }

  let resumes = loadResumes();

  function saveResumes() {
    const primary = resumes.find((r) => r.isPrimary) || resumes[0];
    if (primary) {
      user.resumeFileName = primary.name;
      user.resumeFileSize = primary.size;
    } else {
      delete user.resumeFileName;
      delete user.resumeFileSize;
    }
    try {
      localStorage.setItem(RESUMES_STORAGE_KEY, JSON.stringify(resumes));
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } catch (_) {}
  }

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const backdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");

  const dropzone = document.getElementById("res-dropzone");
  const fileInput = document.getElementById("res-file-input");
  const replaceInput = document.getElementById("res-replace-input");
  const headerUploadTrigger = document.getElementById("header-upload-trigger");
  const errUploadEl = document.getElementById("err-res-upload");
  const progressWrap = document.getElementById("res-upload-progress");
  const progressFill = document.getElementById("res-upload-fill");
  const progressStatus = document.getElementById("res-upload-status");
  const progressPct = document.getElementById("res-upload-pct");

  const resListEl = document.getElementById("res-list");
  const resTotalLabel = document.getElementById("res-total-label");
  const parsingSourceLabel = document.getElementById("parsing-source-label");
  const parsedSavedPill = document.getElementById("parsed-saved-pill");

  const parsedForm = document.getElementById("parsed-review-form");
  const prName = document.getElementById("pr-name");
  const prEmail = document.getElementById("pr-email");
  const prPhone = document.getElementById("pr-phone");
  const prCity = document.getElementById("pr-city");
  const prSkills = document.getElementById("pr-skills");
  const prSkillsPreview = document.getElementById("pr-skills-preview");
  const prRole = document.getElementById("pr-role");
  const prCompany = document.getElementById("pr-company");
  const prExpYears = document.getElementById("pr-exp-years");
  const prExpDuration = document.getElementById("pr-exp-duration");
  const prExpSummary = document.getElementById("pr-exp-summary");
  const prDegree = document.getElementById("pr-degree");
  const prInstitution = document.getElementById("pr-institution");
  const prGradYear = document.getElementById("pr-grad-year");

  const previewModal = document.getElementById("preview-resume-modal");
  const previewTitle = document.getElementById("preview-modal-title");
  const previewMeta = document.getElementById("preview-modal-meta");
  const previewBody = document.getElementById("preview-modal-body");
  const previewDownloadBtn = document.getElementById("preview-download-btn");

  const deleteModal = document.getElementById("delete-resume-modal");
  const deleteModalText = document.getElementById("delete-modal-text");
  const confirmDeleteBtn = document.getElementById("confirm-delete-btn");
  const toastEl = document.getElementById("toast");

  let replaceTargetId = null;
  let deleteTargetId = null;
  let previewTargetId = null;
  let uploadTimer = null;
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // Hydrate Sidebar User Info
  function computeInitials(name) {
    const parts = (name || "SH").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function syncSidebarUser() {
    const displayName = user.name || user.email.split("@")[0];
    document.getElementById("sidebar-user-name").textContent = displayName;
    document.getElementById("sidebar-user-email").textContent = user.email;
    const avatar = document.getElementById("sidebar-avatar");
    if (user.photoDataUrl) {
      avatar.innerHTML = `<img src="${user.photoDataUrl}" alt="${displayName}" />`;
    } else {
      avatar.textContent = computeInitials(displayName);
    }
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

  // Render Resume List
  function renderResumeList() {
    resTotalLabel.textContent = `${resumes.length} file${resumes.length === 1 ? "" : "s"}`;
    resListEl.innerHTML = "";

    const primary = resumes.find((r) => r.isPrimary);
    parsingSourceLabel.textContent = primary
      ? `Parsed from primary resume: ${primary.name}`
      : "No primary resume selected — upload a resume to parse";

    if (resumes.length === 0) {
      resListEl.innerHTML = `
        <div class="res-item-card" style="text-align:center;padding:28px;">
          <p style="color:var(--ink-muted);font-size:14px;">No resumes uploaded yet. Drag and drop a PDF or DOCX above.</p>
        </div>
      `;
      return;
    }

    resumes.forEach((res) => {
      const card = document.createElement("article");
      card.className = `res-item-card ${res.isPrimary ? "is-primary" : ""}`;
      card.innerHTML = `
        <div class="res-item-top">
          <div class="res-item-identity">
            <span class="res-ext-badge">${res.ext}</span>
            <div>
              <div class="res-item-name">${res.name}</div>
              <div class="res-item-meta">${res.size} • Uploaded ${res.uploadedDate}</div>
            </div>
          </div>
          ${res.isPrimary ? `<span class="primary-badge">Primary</span>` : ""}
        </div>

        <div class="res-item-actions">
          ${
            !res.isPrimary
              ? `<button type="button" class="btn btn-primary btn-sm" data-set-primary="${res.id}">Set Primary</button>`
              : ""
          }
          <button type="button" class="btn btn-outline btn-sm" data-preview-res="${res.id}">Preview</button>
          <button type="button" class="btn btn-outline btn-sm" data-download-res="${res.id}">Download</button>
          <button type="button" class="btn btn-outline btn-sm" data-replace-res="${res.id}">Replace</button>
          <button type="button" class="res-btn-danger" data-delete-res="${res.id}">Delete</button>
        </div>
      `;
      resListEl.appendChild(card);
    });
  }

  // Hydrate AI Parsed Form
  function hydrateParsedForm(overrideName = "") {
    const firstExp = Array.isArray(user.workExperience) && user.workExperience[0]
      ? user.workExperience[0]
      : {
          role: user.designation || "Senior Frontend Engineer",
          company: "FinStack India Pvt. Ltd.",
          duration: "2022 – Present",
          summary: "Led React/TypeScript checkout UI performance and component design system architecture."
        };

    const firstEd = Array.isArray(user.educationList) && user.educationList[0]
      ? user.educationList[0]
      : {
          degree: user.education || "B.Tech in Computer Science",
          institution: "NIT Surathkal",
          year: "2019"
        };

    prName.value = user.name || "Ananya Deshmukh";
    prEmail.value = user.email || "ananya@tech.in";
    prPhone.value = (user.phone || "+91 9876543210").replace(/^\+?91\s*/, "");
    prCity.value = user.location || user.city || "Bengaluru, Karnataka";
    prSkills.value =
      overrideName && overrideName.toLowerCase().includes("fullstack")
        ? "React, TypeScript, Node.js, PostgreSQL, Docker, AWS"
        : user.skills || "React, TypeScript, Design Systems, JavaScript, Node.js, CSS";

    prRole.value = firstExp.role;
    prCompany.value = firstExp.company;
    prExpYears.value = user.experience || "5–8 years";
    prExpDuration.value = firstExp.duration;
    prExpSummary.value = firstExp.summary || "";

    prDegree.value = firstEd.degree;
    prInstitution.value = firstEd.institution;
    prGradYear.value = firstEd.year;

    renderSkillsPreview();
  }

  function renderSkillsPreview() {
    const list = prSkills.value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    prSkillsPreview.innerHTML = list.map((s) => `<span class="skill-tag">${s}</span>`).join("");
  }

  prSkills.addEventListener("input", renderSkillsPreview);

  // Upload & Replace File Handling
  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function processUploadedFile(file, targetReplaceId = null) {
    errUploadEl.textContent = "";
    if (!file) return;

    const lower = file.name.toLowerCase();
    const isPdf = lower.endsWith(".pdf") || file.type === "application/pdf";
    const isDocx =
      lower.endsWith(".docx") ||
      file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

    if (!isPdf && !isDocx) {
      errUploadEl.textContent = "Unsupported file format. Only PDF or DOCX files are accepted.";
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      errUploadEl.textContent = "File exceeds the 10 MB limit.";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" && reader.result.length < 2 * 1024 * 1024
        ? reader.result
        : "";
      animateUploadAndCommit(
        {
          name: file.name,
          ext: isPdf ? "PDF" : "DOCX",
          size: formatBytes(file.size),
          uploadedDate: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
          dataUrl
        },
        targetReplaceId
      );
    };
    reader.readAsDataURL(file);
  }

  function animateUploadAndCommit(meta, targetReplaceId) {
    clearInterval(uploadTimer);
    progressWrap.hidden = false;
    let pct = 20;
    progressFill.style.width = `${pct}%`;
    progressPct.textContent = `${pct}%`;
    progressStatus.textContent = targetReplaceId ? "Replacing resume & re-parsing..." : "Uploading & parsing resume...";

    uploadTimer = setInterval(() => {
      pct = Math.min(100, pct + 20);
      progressFill.style.width = `${pct}%`;
      progressPct.textContent = `${pct}%`;

      if (pct >= 100) {
        clearInterval(uploadTimer);
        progressStatus.textContent = "Parsed & ready for review ✓";

        if (targetReplaceId) {
          resumes = resumes.map((r) =>
            r.id === targetReplaceId ? { ...r, ...meta } : r
          );
          showToast(`Replaced resume with ${meta.name}. Review parsed fields on the right.`);
        } else {
          const isFirst = resumes.length === 0;
          resumes.unshift({
            id: `res-${Date.now()}`,
            ...meta,
            isPrimary: isFirst
          });
          showToast(`Uploaded ${meta.name}. Review parsed fields on the right.`);
        }

        saveResumes();
        renderResumeList();
        hydrateParsedForm(meta.name);
        setTimeout(() => {
          progressWrap.hidden = true;
        }, 1800);
      }
    }, 95);
  }

  dropzone.addEventListener("click", () => fileInput.click());
  headerUploadTrigger.addEventListener("click", () => fileInput.click());
  dropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });

  fileInput.addEventListener("change", () => {
    processUploadedFile(fileInput.files && fileInput.files[0], null);
    fileInput.value = "";
  });

  replaceInput.addEventListener("change", () => {
    if (replaceTargetId) {
      processUploadedFile(replaceInput.files && replaceInput.files[0], replaceTargetId);
    }
    replaceTargetId = null;
    replaceInput.value = "";
  });

  ["dragenter", "dragover"].forEach((ev) => {
    dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add("drag-over");
    });
  });

  ["dragleave", "drop"].forEach((ev) => {
    dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove("drag-over");
    });
  });

  dropzone.addEventListener("drop", (e) => {
    processUploadedFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0], null);
  });

  // Preview & Download Helpers
  function buildResumeTextSummary(res) {
    return [
      `${prName.value} — ${prRole.value}`,
      `${prEmail.value} | +91 ${prPhone.value} | ${prCity.value}`,
      "",
      "SKILLS",
      prSkills.value,
      "",
      "EXPERIENCE",
      `${prRole.value} at ${prCompany.value} (${prExpDuration.value})`,
      prExpSummary.value,
      "",
      "EDUCATION",
      `${prDegree.value}, ${prInstitution.value} (${prGradYear.value})`,
      "",
      `File: ${res.name} (${res.size})`
    ].join("\n");
  }

  function openPreview(resId) {
    const res = resumes.find((r) => r.id === resId);
    if (!res) return;
    previewTargetId = res.id;
    previewTitle.textContent = res.name;
    previewMeta.textContent = `${res.ext} • ${res.size} • Uploaded ${res.uploadedDate}${res.isPrimary ? " • Primary Resume" : ""}`;

    if (res.dataUrl && res.ext === "PDF") {
      previewBody.innerHTML = `<iframe class="preview-doc-frame" src="${res.dataUrl}" title="PDF Preview"></iframe>`;
    } else {
      previewBody.innerHTML = `
        <div class="preview-doc-sheet">
          <h4>${prName.value}</h4>
          <p class="preview-doc-sub">${prEmail.value} • +91 ${prPhone.value} • ${prCity.value}</p>
          <div class="preview-doc-sec">
            <strong>Technical Skills</strong>
            <p>${prSkills.value}</p>
          </div>
          <div class="preview-doc-sec">
            <strong>Experience (${prExpYears.value})</strong>
            <p><strong>${prRole.value}</strong> — ${prCompany.value} (${prExpDuration.value})</p>
            <p>${prExpSummary.value}</p>
          </div>
          <div class="preview-doc-sec">
            <strong>Education</strong>
            <p>${prDegree.value} • ${prInstitution.value} (${prGradYear.value})</p>
          </div>
        </div>
      `;
    }

    previewModal.hidden = false;
  }

  function downloadResume(resId) {
    const res = resumes.find((r) => r.id === resId);
    if (!res) return;
    const link = document.createElement("a");
    if (res.dataUrl) {
      link.href = res.dataUrl;
    } else {
      const blob = new Blob([buildResumeTextSummary(res)], { type: "text/plain;charset=utf-8" });
      link.href = URL.createObjectURL(blob);
    }
    link.download = res.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast(`Downloading ${res.name}...`);
  }

  previewDownloadBtn.addEventListener("click", () => {
    if (previewTargetId) downloadResume(previewTargetId);
  });

  // Delete Resume Confirmation
  confirmDeleteBtn.addEventListener("click", () => {
    if (!deleteTargetId) return;
    const removed = resumes.find((r) => r.id === deleteTargetId);
    resumes = resumes.filter((r) => r.id !== deleteTargetId);

    if (removed && removed.isPrimary && resumes.length > 0) {
      resumes[0].isPrimary = true;
    }

    deleteTargetId = null;
    deleteModal.hidden = true;
    saveResumes();
    renderResumeList();
    showToast(`Deleted ${removed ? removed.name : "resume"}.`);
  });

  // Save Reviewed & Corrected Parsed Data to Candidate Profile
  function setErr(groupId, errId, msg) {
    const grp = document.getElementById(groupId);
    const err = document.getElementById(errId);
    if (msg) {
      grp.classList.add("has-error");
      err.textContent = msg;
      return false;
    } else {
      grp.classList.remove("has-error");
      err.textContent = "";
      return true;
    }
  }

  parsedForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cleanPhone = prPhone.value.replace(/\D/g, "").replace(/^91/, "");

    const ok = [
      setErr("grp-pr-name", "err-pr-name", prName.value.trim().length < 2 ? "Enter full name." : ""),
      setErr("grp-pr-email", "err-pr-email", !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(prEmail.value.trim()) ? "Enter valid email." : ""),
      setErr("grp-pr-phone", "err-pr-phone", !/^[6-9]\d{9}$/.test(cleanPhone) ? "Enter 10-digit Indian mobile." : ""),
      setErr("grp-pr-city", "err-pr-city", !prCity.value.trim() ? "Enter location." : ""),
      setErr("grp-pr-skills", "err-pr-skills", !prSkills.value.trim() ? "Enter at least one skill." : ""),
      setErr("grp-pr-role", "err-pr-role", !prRole.value.trim() ? "Enter most recent role." : ""),
      setErr("grp-pr-company", "err-pr-company", !prCompany.value.trim() ? "Enter company name." : "")
    ].every(Boolean);

    if (!ok) return;

    user.name = prName.value.trim();
    user.email = prEmail.value.trim();
    user.phone = `+91 ${cleanPhone}`;
    user.location = prCity.value.trim();
    user.city = prCity.value.trim();
    user.skills = prSkills.value.trim();
    user.designation = prRole.value.trim();
    user.experience = prExpYears.value.trim();
    user.workExperience = [
      {
        role: prRole.value.trim(),
        company: prCompany.value.trim(),
        duration: prExpDuration.value.trim() || "Present",
        summary: prExpSummary.value.trim()
      },
      ...(Array.isArray(user.workExperience) ? user.workExperience.slice(1) : [])
    ];
    if (prDegree.value.trim()) {
      user.education = prDegree.value.trim();
      user.educationList = [
        {
          degree: prDegree.value.trim(),
          institution: prInstitution.value.trim() || "University",
          year: prGradYear.value.trim() || "2020"
        }
      ];
    }

    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      const rawAcc = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (rawAcc) {
        const list = JSON.parse(rawAcc);
        if (Array.isArray(list)) {
          const synced = list.map((a) =>
            a.email.toLowerCase() === user.email.toLowerCase()
              ? { ...a, ...user, password: a.password }
              : a
          );
          localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(synced));
        }
      }
    } catch (_) {}

    syncSidebarUser();
    parsedSavedPill.hidden = false;
    showToast("Verified resume data saved to your profile!");
  });

  // Global Click Delegation
  document.addEventListener("click", (e) => {
    const primaryBtn = e.target.closest("[data-set-primary]");
    if (primaryBtn) {
      const id = primaryBtn.dataset.setPrimary;
      resumes = resumes.map((r) => ({ ...r, isPrimary: r.id === id }));
      const selected = resumes.find((r) => r.id === id);
      saveResumes();
      renderResumeList();
      if (selected) hydrateParsedForm(selected.name);
      showToast(`${selected ? selected.name : "Resume"} set as primary.`);
      return;
    }

    const prevBtn = e.target.closest("[data-preview-res]");
    if (prevBtn) {
      openPreview(prevBtn.dataset.previewRes);
      return;
    }

    const dlBtn = e.target.closest("[data-download-res]");
    if (dlBtn) {
      downloadResume(dlBtn.dataset.downloadRes);
      return;
    }

    const repBtn = e.target.closest("[data-replace-res]");
    if (repBtn) {
      replaceTargetId = repBtn.dataset.replaceRes;
      replaceInput.click();
      return;
    }

    const delBtn = e.target.closest("[data-delete-res]");
    if (delBtn) {
      deleteTargetId = delBtn.dataset.deleteRes;
      const target = resumes.find((r) => r.id === deleteTargetId);
      deleteModalText.textContent = `Are you sure you want to delete “${target ? target.name : "this resume"}”?`;
      deleteModal.hidden = false;
      return;
    }

    if (
      e.target.matches("[data-close-modal]") ||
      e.target === previewModal ||
      e.target === deleteModal
    ) {
      previewModal.hidden = true;
      deleteModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      previewModal.hidden = true;
      deleteModal.hidden = true;
    }
  });

  syncSidebarUser();
  saveResumes();
  renderResumeList();
  hydrateParsedForm();
})();
