(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const APPLIED_STORAGE_KEY = "smarthire_applied_jobs_v1";
  const APP_RECORDS_STORAGE_KEY = "smarthire_application_records_v1";

  // Auth Session Guard
  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user || user.accountType !== "seeker") {
    window.location.href = "login.html";
    return;
  }

  const JOBS_CATALOG = [
    {
      id: "swiggy-genai",
      title: "Applied Scientist – GenAI & Search",
      company: "Swiggy",
      location: "Bengaluru",
      workMode: "Remote",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryDisplay: "₹45L – ₹64L / yr",
      sla: "18 hrs avg. response",
      logoBg: "#FFF4ED",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.8 2 5 5 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-4-2.8-7-7-7z" fill="#FC8019"/><circle cx="12" cy="9" r="2.6" fill="#FFFFFF"/></svg>`
    },
    {
      id: "razorpay-frontend",
      title: "Staff Frontend Engineer – Design Systems",
      company: "Razorpay",
      location: "Bengaluru",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "8+ yrs",
      salaryDisplay: "₹38L – ₹52L / yr",
      sla: "24 hrs avg. response",
      logoBg: "#EEF6FF",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M14.5 3L6 21h4.2l8.3-18h-4z" fill="#3395FF"/><path d="M10.5 13L7 21h3.5l2.8-6.2L10.5 13z" fill="#072654"/></svg>`
    },
    {
      id: "postman-backend",
      title: "Senior Distributed Systems Engineer",
      company: "Postman",
      location: "Bengaluru",
      workMode: "Remote",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryDisplay: "₹40L – ₹56L / yr",
      sla: "24 hrs avg. response",
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#FF6C37"/><path d="M8 14l7-5-2 7-2-2-3 0z" fill="#FFFFFF"/></svg>`
    },
    {
      id: "zepto-pm",
      title: "Lead Product Manager – Quick Commerce",
      company: "Zepto",
      location: "Mumbai",
      workMode: "On-site",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryDisplay: "₹42L – ₹58L / yr",
      sla: "36 hrs avg. response",
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#4C1D95"/><path d="M8 8.5h8L8.5 15.5H16" stroke="#FF3269" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "zerodha-go",
      title: "Senior Systems Engineer (Go & Postgres)",
      company: "Zerodha",
      location: "Bengaluru",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "5-8 yrs",
      salaryDisplay: "₹28L – ₹42L / yr",
      sla: "48 hrs avg. response",
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M4 6h16L8 18h12" stroke="#387ED1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "cred-design",
      title: "Principal Product Designer",
      company: "CRED",
      location: "Bengaluru",
      workMode: "On-site",
      jobType: "Full-time",
      experience: "8+ yrs",
      salaryDisplay: "₹36L – ₹48L / yr",
      sla: "24 hrs avg. response",
      logoBg: "#F1F5F9",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M5 4h14v9c0 4.2-3 7.5-7 8.8C8 20.5 5 17.2 5 13V4z" stroke="#0F172A" stroke-width="2.2"/><path d="M9 10.5L12 13l4-4" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      id: "freshworks-sre",
      title: "Staff Platform & Cloud Security Engineer",
      company: "Freshworks",
      location: "Chennai",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "8+ yrs",
      salaryDisplay: "₹34L – ₹49L / yr",
      sla: "48 hrs avg. response",
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 3a9 9 0 1 0 9 9V3h-9z" fill="#10B981"/><circle cx="12" cy="12" r="3.2" fill="#FFFFFF"/></svg>`
    },
    {
      id: "browserstack-fe",
      title: "Software Engineer – Frontend Platform",
      company: "BrowserStack",
      location: "Mumbai",
      workMode: "Remote",
      jobType: "Full-time",
      experience: "0-2 yrs",
      salaryDisplay: "₹16L – ₹24L / yr",
      sla: "48 hrs avg. response",
      logoBg: "#FFF7ED",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#F97316"/><circle cx="12" cy="12" r="4.5" fill="#FFFFFF"/><circle cx="12" cy="12" r="2" fill="#0F172A"/></svg>`
    },
    {
      id: "flipkart-sde2",
      title: "Software Development Engineer II – Supply Chain",
      company: "Flipkart",
      location: "Bengaluru",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "2-5 yrs",
      salaryDisplay: "₹26L – ₹36L / yr",
      sla: "48 hrs avg. response",
      logoBg: "#EFF6FF",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="4" fill="#2874F0"/><path d="M9 16V8h6M9 12h4.5" stroke="#FFE500" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    {
      id: "zomato-analyst",
      title: "Data Analyst – Marketplace Intelligence",
      company: "Zomato",
      location: "Gurugram",
      workMode: "Hybrid",
      jobType: "Full-time",
      experience: "2-5 yrs",
      salaryDisplay: "₹19L – ₹28L / yr",
      sla: "36 hrs avg. response",
      logoBg: "#FFF1F2",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#E23744"/><path d="M7.5 8.5h9l-9 7h9" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "phonepe-ops",
      title: "Lead Merchant Operations & Strategy",
      company: "PhonePe",
      location: "Pune",
      workMode: "Remote",
      jobType: "Contract",
      experience: "2-5 yrs",
      salaryDisplay: "₹18L – ₹26L / yr",
      sla: "48 hrs avg. response",
      logoBg: "#F5F3FF",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#5F259F"/><path d="M10 17V7.5h3.2a2.8 2.8 0 0 1 0 5.6H10" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      id: "ather-embedded",
      title: "Firmware & Embedded Systems Engineer",
      company: "Ather Energy",
      location: "Bengaluru",
      workMode: "On-site",
      jobType: "Full-time",
      experience: "2-5 yrs",
      salaryDisplay: "₹20L – ₹30L / yr",
      sla: "48 hrs avg. response",
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" fill="#059669"/></svg>`
    },
    {
      id: "groww-ml-intern",
      title: "AI & Quantitative Engineering Intern",
      company: "Groww",
      location: "Bengaluru",
      workMode: "On-site",
      jobType: "Internship",
      experience: "0-2 yrs",
      salaryDisplay: "₹6L – ₹10L / yr (₹65k/mo)",
      sla: "24 hrs avg. response",
      logoBg: "#ECFDF5",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#00D09C"/><path d="M7 14l4-4 3 3 4-5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "meesho-contract-ui",
      title: "Contract Product Designer – Seller App",
      company: "Meesho",
      location: "Hyderabad",
      workMode: "Remote",
      jobType: "Contract",
      experience: "2-5 yrs",
      salaryDisplay: "₹15L – ₹22L / yr",
      sla: "48 hrs avg. response",
      logoBg: "#FDF2F8",
      logoSvg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#F43397"/><path d="M7 16V8l5 5 5-5v8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    }
  ];

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const currentJob = JOBS_CATALOG.find((j) => j.id === requestedId) || JOBS_CATALOG[0];

  document.title = `Apply: ${currentJob.title} at ${currentJob.company} — SmartHire`;

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const backdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");

  const summaryBanner = document.getElementById("apply-job-summary");
  const alreadyAppliedCard = document.getElementById("already-applied-card");
  const applyFormCard = document.getElementById("apply-form-card");
  const successCard = document.getElementById("apply-success-card");

  const form = document.getElementById("job-apply-form");
  const nameInput = document.getElementById("app-name");
  const emailInput = document.getElementById("app-email");
  const phoneInput = document.getElementById("app-phone");
  const coverInput = document.getElementById("app-cover-letter");
  const coverCounter = document.getElementById("cover-char-counter");
  const termsInput = document.getElementById("app-terms");
  const submitBtn = document.getElementById("submit-application-btn");

  const srcExistingRadio = document.getElementById("src-existing");
  const srcUploadRadio = document.getElementById("src-upload");
  const savedResumeOptionSub = document.getElementById("saved-resume-option-sub");
  const existingResumeBox = document.getElementById("existing-resume-box");
  const existingResumeName = document.getElementById("existing-resume-name");
  const existingResumeSize = document.getElementById("existing-resume-size");
  const uploadResumeBox = document.getElementById("upload-resume-box");

  const dropzone = document.getElementById("apply-dropzone");
  const fileInput = document.getElementById("apply-resume-input");
  const previewCard = document.getElementById("apply-resume-preview");
  const fileExtBadge = document.getElementById("apply-file-ext");
  const fileNameEl = document.getElementById("apply-file-name");
  const fileSizeEl = document.getElementById("apply-file-size");
  const removeFileBtn = document.getElementById("apply-remove-file-btn");
  const uploadFillEl = document.getElementById("apply-upload-fill");
  const uploadStatusEl = document.getElementById("apply-upload-status");
  const uploadPctEl = document.getElementById("apply-upload-pct");
  const errResumeEl = document.getElementById("err-app-resume");

  const confirmModal = document.getElementById("confirm-submit-modal");
  const confirmSummaryList = document.getElementById("confirm-summary-list");
  const finalConfirmBtn = document.getElementById("final-confirm-submit-btn");
  const toastEl = document.getElementById("toast");

  const appState = {
    uploadedFileName: "",
    uploadedFileSize: "",
    uploadProgress: 0,
    uploadTimer: null,
    isSubmitting: false
  };

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function loadAppliedIds() {
    try {
      const raw = localStorage.getItem(APPLIED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (_) {}
    return new Set(["razorpay-frontend"]);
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

  // Mobile sidebar drawer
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

  // Wire back links to exact job details
  const detailsHref = `seeker-job-details.html?id=${encodeURIComponent(currentJob.id)}`;
  document.getElementById("topbar-back-link").href = detailsHref;
  document.getElementById("back-details-link").href = detailsHref;
  document.getElementById("cancel-apply-link").href = detailsHref;

  // Render Top Job Summary
  summaryBanner.innerHTML = `
    <div class="apply-summary-left">
      <div class="apply-summary-logo" style="background:${currentJob.logoBg}" aria-hidden="true">
        ${currentJob.logoSvg}
      </div>
      <div>
        <span style="font-size:13.5px;font-weight:700;color:var(--brand-primary);">${currentJob.company} • Verified Employer</span>
        <h1 class="apply-summary-title">${currentJob.title}</h1>
        <div class="apply-summary-meta">
          <strong class="mono">${currentJob.salaryDisplay}</strong>
          <span>${currentJob.location} (${currentJob.workMode})</span>
          <span>${currentJob.experience}</span>
          <span>${currentJob.jobType}</span>
        </div>
      </div>
    </div>
    <span class="badge badge-verified">${currentJob.sla}</span>
  `;

  // Check Duplicate Submission on Load
  const appliedSet = loadAppliedIds();
  if (appliedSet.has(currentJob.id)) {
    applyFormCard.hidden = true;
    alreadyAppliedCard.hidden = false;
    document.getElementById("already-applied-msg").textContent =
      `You have already submitted an application for ${currentJob.title} at ${currentJob.company}. Duplicate submissions are disabled.`;
    return;
  }

  // Pre-fill Candidate Contact Info & Saved Resume
  nameInput.value = user.name || "";
  emailInput.value = user.email || "";
  if (user.phone) {
    phoneInput.value = user.phone.replace(/^\+?91\s*/, "");
  }
  if (user.expectedSalary) {
    document.getElementById("app-expected-ctc").value = user.expectedSalary;
  }

  const hasSavedResume = Boolean(user.resumeFileName);
  if (hasSavedResume) {
    srcExistingRadio.disabled = false;
    srcExistingRadio.checked = true;
    savedResumeOptionSub.textContent = user.resumeFileName;
    existingResumeName.textContent = user.resumeFileName;
    existingResumeSize.textContent = user.resumeFileSize || "Processed profile resume";
    existingResumeBox.hidden = false;
    uploadResumeBox.hidden = true;
  } else {
    srcExistingRadio.disabled = true;
    srcUploadRadio.checked = true;
    savedResumeOptionSub.textContent = "No saved resume on profile yet";
    existingResumeBox.hidden = true;
    uploadResumeBox.hidden = false;
  }

  function updateResumeSourceUI() {
    errResumeEl.textContent = "";
    if (srcExistingRadio.checked) {
      existingResumeBox.hidden = false;
      uploadResumeBox.hidden = true;
    } else {
      existingResumeBox.hidden = true;
      uploadResumeBox.hidden = false;
    }
  }

  srcExistingRadio.addEventListener("change", updateResumeSourceUI);
  srcUploadRadio.addEventListener("change", updateResumeSourceUI);

  // Resume Upload & Validation
  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function handleResumeFile(file) {
    errResumeEl.textContent = "";
    if (!file) return;

    const lower = file.name.toLowerCase();
    const isPdf = lower.endsWith(".pdf") || file.type === "application/pdf";
    const isDocx =
      lower.endsWith(".docx") ||
      file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

    if (!isPdf && !isDocx) {
      errResumeEl.textContent = "Invalid file format. Please upload a PDF or DOCX document.";
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      errResumeEl.textContent = "File exceeds the 10 MB size limit.";
      return;
    }

    appState.uploadedFileName = file.name;
    appState.uploadedFileSize = formatBytes(file.size);
    appState.uploadProgress = 15;

    fileExtBadge.textContent = isPdf ? "PDF" : "DOCX";
    fileNameEl.textContent = appState.uploadedFileName;
    fileSizeEl.textContent = appState.uploadedFileSize;
    previewCard.hidden = false;

    clearInterval(appState.uploadTimer);
    uploadFillEl.style.width = "15%";
    uploadPctEl.textContent = "15%";
    uploadStatusEl.textContent = "Uploading resume...";

    appState.uploadTimer = setInterval(() => {
      appState.uploadProgress = Math.min(100, appState.uploadProgress + 25);
      uploadFillEl.style.width = `${appState.uploadProgress}%`;
      uploadPctEl.textContent = `${appState.uploadProgress}%`;
      if (appState.uploadProgress >= 100) {
        clearInterval(appState.uploadTimer);
        uploadStatusEl.textContent = "Uploaded & ready ✓";
      }
    }, 90);
  }

  dropzone.addEventListener("click", () => fileInput.click());
  dropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });
  fileInput.addEventListener("change", () => handleResumeFile(fileInput.files && fileInput.files[0]));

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
    handleResumeFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]);
  });

  removeFileBtn.addEventListener("click", () => {
    clearInterval(appState.uploadTimer);
    appState.uploadedFileName = "";
    appState.uploadedFileSize = "";
    appState.uploadProgress = 0;
    fileInput.value = "";
    previewCard.hidden = true;
    uploadFillEl.style.width = "0%";
    errResumeEl.textContent = "";
  });

  // Field Validators
  function setFieldError(groupId, errId, inputEl, message) {
    const group = document.getElementById(groupId);
    const errEl = document.getElementById(errId);
    if (message) {
      group.classList.add("has-error");
      errEl.textContent = message;
      if (inputEl) inputEl.setAttribute("aria-invalid", "true");
      return false;
    } else {
      group.classList.remove("has-error");
      errEl.textContent = "";
      if (inputEl) inputEl.removeAttribute("aria-invalid");
      return true;
    }
  }

  function validateName() {
    const v = nameInput.value.trim();
    if (!v) return setFieldError("group-app-name", "err-app-name", nameInput, "Please enter your full name.");
    if (v.length < 2) return setFieldError("group-app-name", "err-app-name", nameInput, "Name must be at least 2 characters.");
    return setFieldError("group-app-name", "err-app-name", nameInput, "");
  }

  function validateEmail() {
    const v = emailInput.value.trim();
    if (!v) return setFieldError("group-app-email", "err-app-email", emailInput, "Please enter your email address.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      return setFieldError("group-app-email", "err-app-email", emailInput, "Enter a valid email address.");
    }
    return setFieldError("group-app-email", "err-app-email", emailInput, "");
  }

  function normalizeDigits(raw) {
    let d = raw.replace(/\D/g, "");
    if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
    else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
    return d;
  }

  function validatePhone() {
    const d = normalizeDigits(phoneInput.value);
    if (!d) return setFieldError("group-app-phone", "err-app-phone", phoneInput, "Please enter your mobile number.");
    if (!/^[6-9]\d{9}$/.test(d)) {
      return setFieldError("group-app-phone", "err-app-phone", phoneInput, "Enter a valid 10-digit Indian mobile number.");
    }
    return setFieldError("group-app-phone", "err-app-phone", phoneInput, "");
  }

  function validateResume() {
    if (srcExistingRadio.checked && hasSavedResume) {
      errResumeEl.textContent = "";
      return true;
    }
    if (!appState.uploadedFileName) {
      errResumeEl.textContent = "Please upload a PDF or DOCX resume to attach to your application.";
      return false;
    }
    if (appState.uploadProgress < 100) {
      errResumeEl.textContent = "Please wait for your resume upload to reach 100%.";
      return false;
    }
    errResumeEl.textContent = "";
    return true;
  }

  function validateCoverLetter() {
    const v = coverInput.value.trim();
    if (!v) return setFieldError("group-app-cover", "err-app-cover", coverInput, "Please write a brief cover letter.");
    if (v.length < 20) {
      return setFieldError("group-app-cover", "err-app-cover", coverInput, "Cover letter should be at least 20 characters.");
    }
    return setFieldError("group-app-cover", "err-app-cover", coverInput, "");
  }

  function validateTerms() {
    if (!termsInput.checked) {
      return setFieldError("group-app-terms", "err-app-terms", termsInput, "Please confirm accuracy and accept application terms.");
    }
    return setFieldError("group-app-terms", "err-app-terms", termsInput, "");
  }

  // Live Character Counter & Inline Listeners
  coverInput.addEventListener("input", () => {
    coverCounter.textContent = `${coverInput.value.length} / 1,500`;
    if (document.getElementById("group-app-cover").classList.contains("has-error")) {
      validateCoverLetter();
    }
  });

  nameInput.addEventListener("blur", validateName);
  emailInput.addEventListener("blur", validateEmail);
  phoneInput.addEventListener("blur", validatePhone);
  coverInput.addEventListener("blur", validateCoverLetter);
  termsInput.addEventListener("change", validateTerms);

  // Form Submit -> Open Submission Confirmation Modal
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (appState.isSubmitting) return;

    const checks = [
      { ok: validateName(), el: nameInput },
      { ok: validateEmail(), el: emailInput },
      { ok: validatePhone(), el: phoneInput },
      { ok: validateResume(), el: dropzone },
      { ok: validateCoverLetter(), el: coverInput },
      { ok: validateTerms(), el: termsInput }
    ];

    const firstBad = checks.find((c) => !c.ok);
    if (firstBad) {
      firstBad.el.focus();
      return;
    }

    const attachedResume = srcExistingRadio.checked
      ? user.resumeFileName
      : `${appState.uploadedFileName} (${appState.uploadedFileSize})`;

    confirmSummaryList.innerHTML = `
      <div class="confirm-summary-row"><span>Role</span><strong>${currentJob.title}</strong></div>
      <div class="confirm-summary-row"><span>Company</span><strong>${currentJob.company}</strong></div>
      <div class="confirm-summary-row"><span>Candidate</span><strong>${nameInput.value.trim()}</strong></div>
      <div class="confirm-summary-row"><span>Contact</span><strong>${emailInput.value.trim()} • +91 ${normalizeDigits(phoneInput.value)}</strong></div>
      <div class="confirm-summary-row"><span>Resume</span><strong>${attachedResume}</strong></div>
    `;

    confirmModal.hidden = false;
  });

  // Final Confirm & Persist (Prevent Duplicate Submissions)
  finalConfirmBtn.addEventListener("click", () => {
    if (appState.isSubmitting) return;

    // Re-check storage to prevent duplicate multi-tab/repeat submission
    const currentApplied = loadAppliedIds();
    if (currentApplied.has(currentJob.id)) {
      confirmModal.hidden = true;
      applyFormCard.hidden = true;
      alreadyAppliedCard.hidden = false;
      return;
    }

    appState.isSubmitting = true;
    finalConfirmBtn.disabled = true;
    finalConfirmBtn.textContent = "Submitting...";
    submitBtn.disabled = true;

    const attachedResume = srcExistingRadio.checked
      ? user.resumeFileName
      : appState.uploadedFileName;

    const refId = `SH-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    currentApplied.add(currentJob.id);
    try {
      localStorage.setItem(APPLIED_STORAGE_KEY, JSON.stringify(Array.from(currentApplied)));

      const rawRecords = localStorage.getItem(APP_RECORDS_STORAGE_KEY);
      const records = rawRecords ? JSON.parse(rawRecords) : [];
      const nextRecords = Array.isArray(records) ? records : [];
      nextRecords.unshift({
        id: currentJob.id,
        refId,
        title: currentJob.title,
        company: currentJob.company,
        location: currentJob.location,
        resume: attachedResume,
        noticePeriod: document.getElementById("app-notice").value,
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem(APP_RECORDS_STORAGE_KEY, JSON.stringify(nextRecords));

      if (!srcExistingRadio.checked && appState.uploadedFileName) {
        user.resumeFileName = appState.uploadedFileName;
        user.resumeFileSize = appState.uploadedFileSize;
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      }
    } catch (_) {}

    confirmModal.hidden = true;
    showToast("Application submitted! Redirecting to confirmation...");
    setTimeout(() => {
      window.location.href = `application-success.html?id=${encodeURIComponent(currentJob.id)}&ref=${encodeURIComponent(refId)}`;
    }, 250);
  });

  document.addEventListener("click", (e) => {
    if (e.target.matches("[data-close-modal]") || e.target === confirmModal) {
      confirmModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") confirmModal.hidden = true;
  });
})();
