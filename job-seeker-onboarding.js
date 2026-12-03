(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const ACCOUNTS_STORAGE_KEY = "smarthire_accounts_v1";

  let currentStep = 1;
  const TOTAL_STEPS = 4;

  // Onboarding state
  const onboardingState = {
    photoDataUrl: "",
    resumeFileName: "",
    resumeFileSize: "",
    resumeType: "",
    uploadInterval: null
  };

  // DOM Elements
  const headerStepPill = document.getElementById("header-step-pill");
  const progressBar = document.getElementById("stepper-progressbar");
  const progressFill = document.getElementById("stepper-track-fill");
  const stepIndicators = document.querySelectorAll("[data-step-indicator]");
  const stepSections = [
    document.getElementById("step-1"),
    document.getElementById("step-2"),
    document.getElementById("step-3"),
    document.getElementById("step-4")
  ];

  const form = document.getElementById("onboarding-wizard-form");
  const backBtn = document.getElementById("wizard-back-btn");
  const skipBtn = document.getElementById("wizard-skip-btn");
  const nextBtn = document.getElementById("wizard-next-btn");
  const finishBtn = document.getElementById("wizard-finish-btn");

  // Step 1
  const greetingBadge = document.getElementById("candidate-greeting-badge");
  const fullnameInput = document.getElementById("ob-fullname");
  const photoInput = document.getElementById("ob-photo-input");
  const avatarCircle = document.getElementById("avatar-preview-circle");
  const avatarInitials = document.getElementById("avatar-initials");
  const removePhotoBtn = document.getElementById("remove-photo-btn");
  const locationInput = document.getElementById("ob-location");

  // Step 2
  const designationInput = document.getElementById("ob-designation");
  const experienceSelect = document.getElementById("ob-experience");
  const industrySelect = document.getElementById("ob-industry");
  const educationInput = document.getElementById("ob-education");

  // Step 3
  const rolesInput = document.getElementById("ob-roles");
  const salarySelect = document.getElementById("ob-salary");
  const prefLocationsInput = document.getElementById("ob-pref-locations");

  // Step 4
  const dropzone = document.getElementById("resume-dropzone");
  const resumeInput = document.getElementById("resume-file-input");
  const resumePreviewCard = document.getElementById("resume-preview-card");
  const resumeExtBadge = document.getElementById("resume-ext-badge");
  const resumeFileNameEl = document.getElementById("resume-file-name");
  const resumeFileSizeEl = document.getElementById("resume-file-size");
  const removeResumeBtn = document.getElementById("remove-resume-btn");
  const uploadProgressFill = document.getElementById("upload-progress-fill");
  const uploadStatusLabel = document.getElementById("upload-status-label");
  const uploadPercentLabel = document.getElementById("upload-percent-label");
  const errResumeEl = document.getElementById("err-ob-resume");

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

  function setFieldError(groupId, errId, inputEl, message) {
    const group = document.getElementById(groupId);
    const errEl = document.getElementById(errId);
    if (!group || !errEl) return !message;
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

  function computeInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "SH";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function renderAvatar() {
    if (onboardingState.photoDataUrl) {
      avatarCircle.innerHTML = `<img src="${onboardingState.photoDataUrl}" alt="Profile preview" />`;
      removePhotoBtn.hidden = false;
    } else {
      avatarCircle.innerHTML = "";
      avatarInitials.textContent = computeInitials(fullnameInput.value || "SH");
      avatarCircle.appendChild(avatarInitials);
      removePhotoBtn.hidden = true;
    }
  }

  // Hydrate existing user session
  let existingUser = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) existingUser = JSON.parse(raw);
  } catch (_) {}

  if (existingUser) {
    if (existingUser.name) {
      fullnameInput.value = existingUser.name;
      greetingBadge.textContent = `Welcome, ${existingUser.name}`;
    }
    if (existingUser.location || existingUser.city) {
      locationInput.value = existingUser.location || existingUser.city;
    }
    if (existingUser.designation) designationInput.value = existingUser.designation;
    if (existingUser.experience) experienceSelect.value = existingUser.experience;
    if (existingUser.industry) industrySelect.value = existingUser.industry;
    if (existingUser.education) educationInput.value = existingUser.education;
    if (existingUser.preferredRoles || existingUser.targetRole) {
      rolesInput.value = existingUser.preferredRoles || existingUser.targetRole;
    }
    if (existingUser.expectedSalary) salarySelect.value = existingUser.expectedSalary;
    if (existingUser.preferredLocations) prefLocationsInput.value = existingUser.preferredLocations;
    if (existingUser.photoDataUrl) onboardingState.photoDataUrl = existingUser.photoDataUrl;
  }
  renderAvatar();

  fullnameInput.addEventListener("input", () => {
    if (!onboardingState.photoDataUrl) renderAvatar();
    if (document.getElementById("group-ob-fullname").classList.contains("has-error")) {
      validateStep(1);
    }
  });

  // Profile Photo Upload
  photoInput.addEventListener("change", () => {
    const file = photoInput.files && photoInput.files[0];
    const errEl = document.getElementById("err-ob-photo");
    errEl.textContent = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      errEl.textContent = "Please select a PNG, JPG, or WEBP image file.";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      errEl.textContent = "Image file must be 5 MB or smaller.";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      onboardingState.photoDataUrl = String(reader.result || "");
      renderAvatar();
      showToast("Profile photo added.");
    };
    reader.readAsDataURL(file);
  });

  removePhotoBtn.addEventListener("click", () => {
    onboardingState.photoDataUrl = "";
    photoInput.value = "";
    renderAvatar();
  });

  // Quick-add role chips in Step 3
  document.querySelectorAll("[data-add-role]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const role = chip.dataset.addRole;
      const current = rolesInput.value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (!current.includes(role)) {
        current.push(role);
        rolesInput.value = current.join(", ");
      }
      if (document.getElementById("group-ob-roles").classList.contains("has-error")) {
        validateStep(3);
      }
    });
  });

  // Resume Upload & Drag-and-Drop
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
      errResumeEl.textContent = "Only PDF or DOCX resume files are supported.";
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      errResumeEl.textContent = "Resume file must be 10 MB or smaller.";
      return;
    }

    onboardingState.resumeFileName = file.name;
    onboardingState.resumeFileSize = formatBytes(file.size);
    onboardingState.resumeType = isPdf ? "PDF" : "DOCX";

    resumeExtBadge.textContent = onboardingState.resumeType;
    resumeFileNameEl.textContent = onboardingState.resumeFileName;
    resumeFileSizeEl.textContent = onboardingState.resumeFileSize;
    resumePreviewCard.hidden = false;

    // Animated upload progress simulation
    clearInterval(onboardingState.uploadInterval);
    let pct = 15;
    uploadProgressFill.style.width = `${pct}%`;
    uploadPercentLabel.textContent = `${pct}%`;
    uploadStatusLabel.textContent = "Uploading & extracting skills...";

    onboardingState.uploadInterval = setInterval(() => {
      pct = Math.min(100, pct + 25);
      uploadProgressFill.style.width = `${pct}%`;
      uploadPercentLabel.textContent = `${pct}%`;
      if (pct >= 100) {
        clearInterval(onboardingState.uploadInterval);
        uploadStatusLabel.textContent = "Uploaded & ready ✓";
      }
    }, 110);
  }

  dropzone.addEventListener("click", () => resumeInput.click());
  dropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      resumeInput.click();
    }
  });

  resumeInput.addEventListener("change", () => {
    const file = resumeInput.files && resumeInput.files[0];
    handleResumeFile(file);
  });

  ["dragenter", "dragover"].forEach((evtName) => {
    dropzone.addEventListener(evtName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add("drag-over");
    });
  });

  ["dragleave", "drop"].forEach((evtName) => {
    dropzone.addEventListener(evtName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove("drag-over");
    });
  });

  dropzone.addEventListener("drop", (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    handleResumeFile(file);
  });

  removeResumeBtn.addEventListener("click", () => {
    clearInterval(onboardingState.uploadInterval);
    onboardingState.resumeFileName = "";
    onboardingState.resumeFileSize = "";
    onboardingState.resumeType = "";
    resumeInput.value = "";
    resumePreviewCard.hidden = true;
    uploadProgressFill.style.width = "0%";
    errResumeEl.textContent = "";
  });

  // Step Validation
  function validateStep(step) {
    if (step === 1) {
      const nameVal = fullnameInput.value.trim();
      const locVal = locationInput.value.trim();

      const okName = !nameVal
        ? setFieldError("group-ob-fullname", "err-ob-fullname", fullnameInput, "Please enter your full name.")
        : nameVal.length < 2
        ? setFieldError("group-ob-fullname", "err-ob-fullname", fullnameInput, "Name must be at least 2 characters.")
        : setFieldError("group-ob-fullname", "err-ob-fullname", fullnameInput, "");

      const okLoc = !locVal
        ? setFieldError("group-ob-location", "err-ob-location", locationInput, "Please enter your current city.")
        : setFieldError("group-ob-location", "err-ob-location", locationInput, "");

      if (!okName) fullnameInput.focus();
      else if (!okLoc) locationInput.focus();

      return okName && okLoc;
    }

    if (step === 2) {
      const okDesig = !designationInput.value.trim()
        ? setFieldError("group-ob-designation", "err-ob-designation", designationInput, "Please enter your current or most recent designation.")
        : setFieldError("group-ob-designation", "err-ob-designation", designationInput, "");

      const okExp = !experienceSelect.value
        ? setFieldError("group-ob-experience", "err-ob-experience", experienceSelect, "Select your total experience.")
        : setFieldError("group-ob-experience", "err-ob-experience", experienceSelect, "");

      const okInd = !industrySelect.value
        ? setFieldError("group-ob-industry", "err-ob-industry", industrySelect, "Select a preferred industry.")
        : setFieldError("group-ob-industry", "err-ob-industry", industrySelect, "");

      if (!okDesig) designationInput.focus();
      else if (!okExp) experienceSelect.focus();
      else if (!okInd) industrySelect.focus();

      return okDesig && okExp && okInd;
    }

    if (step === 3) {
      const okRoles = !rolesInput.value.trim()
        ? setFieldError("group-ob-roles", "err-ob-roles", rolesInput, "Enter at least one preferred job role.")
        : setFieldError("group-ob-roles", "err-ob-roles", rolesInput, "");

      const okSal = !salarySelect.value
        ? setFieldError("group-ob-salary", "err-ob-salary", salarySelect, "Select your expected INR salary range.")
        : setFieldError("group-ob-salary", "err-ob-salary", salarySelect, "");

      const okPrefLoc = !prefLocationsInput.value.trim()
        ? setFieldError("group-ob-pref-locations", "err-ob-pref-locations", prefLocationsInput, "Enter your preferred work locations.")
        : setFieldError("group-ob-pref-locations", "err-ob-pref-locations", prefLocationsInput, "");

      if (!okRoles) rolesInput.focus();
      else if (!okSal) salarySelect.focus();
      else if (!okPrefLoc) prefLocationsInput.focus();

      return okRoles && okSal && okPrefLoc;
    }

    return true;
  }

  // Render Step UI
  function updateWizardUI() {
    stepSections.forEach((sec, idx) => {
      sec.hidden = idx + 1 !== currentStep;
    });

    const pct = (currentStep / TOTAL_STEPS) * 100;
    progressFill.style.width = `${pct}%`;
    progressBar.setAttribute("aria-valuenow", String(currentStep));
    headerStepPill.textContent = `Step ${currentStep} of ${TOTAL_STEPS} • Candidate Onboarding`;

    stepIndicators.forEach((ind) => {
      const stepNum = Number(ind.dataset.stepIndicator);
      ind.classList.toggle("active", stepNum === currentStep);
      ind.classList.toggle("completed", stepNum < currentStep);
      const dot = ind.querySelector(".step-dot");
      dot.textContent = stepNum < currentStep ? "✓" : String(stepNum);
    });

    backBtn.hidden = currentStep === 1;
    skipBtn.hidden = currentStep === 1; // Steps 2, 3, 4 can be skipped cleanly
    if (currentStep === 4) {
      skipBtn.textContent = "Skip resume for now";
    } else {
      skipBtn.textContent = "Skip this step";
    }

    nextBtn.hidden = currentStep === TOTAL_STEPS;
    finishBtn.hidden = currentStep !== TOTAL_STEPS;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  nextBtn.addEventListener("click", () => {
    if (!validateStep(currentStep)) return;
    if (currentStep < TOTAL_STEPS) {
      currentStep += 1;
      updateWizardUI();
    }
  });

  backBtn.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep -= 1;
      updateWizardUI();
    }
  });

  skipBtn.addEventListener("click", () => {
    if (currentStep < TOTAL_STEPS) {
      currentStep += 1;
      updateWizardUI();
      showToast("Step skipped—you can update this anytime in your profile.");
    } else {
      completeOnboarding();
    }
  });

  function completeOnboarding() {
    const selectedWorkMode =
      document.querySelector('input[name="workMode"]:checked')?.value || "Hybrid";

    const updatedUser = {
      ...(existingUser || {}),
      accountType: "seeker",
      name: fullnameInput.value.trim() || existingUser?.name || "SmartHire Candidate",
      email: existingUser?.email || "candidate@smarthire.in",
      photoDataUrl: onboardingState.photoDataUrl,
      location: locationInput.value.trim(),
      city: locationInput.value.trim(),
      designation: designationInput.value.trim(),
      experience: experienceSelect.value,
      industry: industrySelect.value,
      education: educationInput.value.trim(),
      preferredRoles: rolesInput.value.trim(),
      targetRole: rolesInput.value.trim() || designationInput.value.trim(),
      expectedSalary: salarySelect.value,
      preferredLocations: prefLocationsInput.value.trim(),
      workMode: selectedWorkMode,
      resumeFileName: onboardingState.resumeFileName,
      resumeFileSize: onboardingState.resumeFileSize,
      onboardingCompleted: true
    };

    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updatedUser));
      const rawAccounts = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (rawAccounts) {
        const accounts = JSON.parse(rawAccounts);
        if (Array.isArray(accounts)) {
          const synced = accounts.map((acc) =>
            acc.email.toLowerCase() === updatedUser.email.toLowerCase()
              ? { ...acc, ...updatedUser, password: acc.password }
              : acc
          );
          localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(synced));
        }
      }
    } catch (_) {}

    showToast("Onboarding complete! Redirecting to your Job Seeker dashboard...");
    setTimeout(() => {
      window.location.href = "seeker-dashboard.html";
    }, 350);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    completeOnboarding();
  });

  // Initialize
  updateWizardUI();
})();
