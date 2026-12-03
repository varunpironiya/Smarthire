(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const ACCOUNTS_STORAGE_KEY = "smarthire_accounts_v1";

  let user = {};
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw) || {};
  } catch (_) {}

  const STEP_LABELS = {
    1: "Step 1 of 4 • Company Identity",
    2: "Step 2 of 4 • Overview & HQ",
    3: "Step 3 of 4 • Recruiter Contact",
    4: "Step 4 of 4 • Final Review"
  };

  let currentStep = 1;
  let logoDataUrl = user.companyLogoDataUrl || "";
  let logoFileName = user.companyLogoName || "";

  // DOM References
  const stepPill = document.getElementById("rec-step-pill");
  const progressBar = document.getElementById("rec-progressbar");
  const progressFill = document.getElementById("rec-progress-fill");
  const greetingBadge = document.getElementById("recruiter-greeting-badge");
  const form = document.getElementById("recruiter-onboarding-form");

  const logoInput = document.getElementById("cs-logo-input");
  const logoPreview = document.getElementById("cs-logo-preview");
  const logoInitials = document.getElementById("cs-logo-initials");
  const removeLogoBtn = document.getElementById("cs-remove-logo-btn");
  const logoFilenameLabel = document.getElementById("cs-logo-filename");
  const errLogoEl = document.getElementById("err-cs-logo");

  const companyNameInput = document.getElementById("cs-company-name");
  const industryInput = document.getElementById("cs-industry");
  const sizeInput = document.getElementById("cs-size");
  const websiteInput = document.getElementById("cs-website");
  const hqInput = document.getElementById("cs-hq");
  const aboutInput = document.getElementById("cs-about");
  const aboutCountEl = document.getElementById("cs-about-count");

  const recNameInput = document.getElementById("cs-rec-name");
  const designationInput = document.getElementById("cs-designation");
  const emailInput = document.getElementById("cs-email");
  const phoneInput = document.getElementById("cs-phone");
  const careersEmailInput = document.getElementById("cs-careers-email");
  const reviewContainer = document.getElementById("cs-review-container");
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

  function setErr(groupId, errId, inputEl, msg) {
    const grp = document.getElementById(groupId);
    const err = document.getElementById(errId);
    if (msg) {
      if (grp) grp.classList.add("has-error");
      if (err) err.textContent = msg;
      if (inputEl) inputEl.setAttribute("aria-invalid", "true");
      return false;
    } else {
      if (grp) grp.classList.remove("has-error");
      if (err) err.textContent = "";
      if (inputEl) inputEl.removeAttribute("aria-invalid");
      return true;
    }
  }

  function computeCompanyInitials(name) {
    const parts = (name || "CO").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function renderLogoPreview() {
    if (logoDataUrl) {
      logoPreview.innerHTML = `<img src="${logoDataUrl}" alt="Company logo preview" />`;
      removeLogoBtn.hidden = false;
      logoFilenameLabel.textContent = logoFileName || "Company logo ready ✓";
    } else {
      const initials = computeCompanyInitials(companyNameInput.value || user.companyName);
      logoPreview.innerHTML = `<span id="cs-logo-initials">${initials}</span>`;
      removeLogoBtn.hidden = true;
      logoFilenameLabel.textContent = "Shown next to your job listings and recruiter messages.";
    }
  }

  function updateAboutCounter() {
    const len = aboutInput.value.trim().length;
    aboutCountEl.textContent = `${len} character${len === 1 ? "" : "s"} (min 30)`;
  }

  // Hydrate existing user values
  function hydrateFromUser() {
    if (user.name) {
      greetingBadge.textContent = `Step 1 • Welcome, ${user.name}`;
      recNameInput.value = user.name;
    }
    if (user.companyName) companyNameInput.value = user.companyName;
    if (user.industry) industryInput.value = user.industry;
    if (user.companySize) sizeInput.value = user.companySize;
    if (user.companyWebsite) websiteInput.value = user.companyWebsite;
    if (user.hq || user.location) hqInput.value = user.hq || user.location;
    if (user.about) aboutInput.value = user.about;
    if (user.designation) designationInput.value = user.designation;
    if (user.email) emailInput.value = user.email;
    if (user.phone) phoneInput.value = String(user.phone).replace(/^\+?91\s*/, "");
    if (user.careersEmail) careersEmailInput.value = user.careersEmail;

    renderLogoPreview();
    updateAboutCounter();
  }

  function normalizeWebsite(raw) {
    const t = raw.trim();
    if (!t) return "";
    return /^https?:\/\//i.test(t) ? t : `https://${t}`;
  }

  function normalizeDigits(raw) {
    let d = raw.replace(/\D/g, "");
    if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
    else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
    return d;
  }

  // Step Validators
  function validateStep1() {
    const nameOk = setErr(
      "group-cs-name",
      "err-cs-name",
      companyNameInput,
      companyNameInput.value.trim().length < 2 ? "Enter your company name (at least 2 characters)." : ""
    );
    const indOk = setErr(
      "group-cs-industry",
      "err-cs-industry",
      industryInput,
      !industryInput.value ? "Please select your primary industry." : ""
    );
    const sizeOk = setErr(
      "group-cs-size",
      "err-cs-size",
      sizeInput,
      !sizeInput.value ? "Please select your company size." : ""
    );
    return nameOk && indOk && sizeOk;
  }

  function validateStep2() {
    const rawSite = websiteInput.value.trim();
    let siteErr = "";
    if (!rawSite) {
      siteErr = "Enter your company website.";
    } else {
      try {
        const u = new URL(normalizeWebsite(rawSite));
        if (!u.hostname.includes(".")) siteErr = "Enter a valid website domain (e.g. https://company.in).";
      } catch (_) {
        siteErr = "Enter a valid website URL (e.g. https://company.in).";
      }
    }

    const siteOk = setErr("group-cs-website", "err-cs-website", websiteInput, siteErr);
    const hqOk = setErr(
      "group-cs-hq",
      "err-cs-hq",
      hqInput,
      hqInput.value.trim().length < 2 ? "Enter headquarters city & state." : ""
    );
    const aboutOk = setErr(
      "group-cs-about",
      "err-cs-about",
      aboutInput,
      aboutInput.value.trim().length < 30 ? "Write at least 30 characters describing your company." : ""
    );
    return siteOk && hqOk && aboutOk;
  }

  function validateStep3() {
    const nameOk = setErr(
      "group-cs-rec-name",
      "err-cs-rec-name",
      recNameInput,
      recNameInput.value.trim().length < 2 ? "Enter recruiter full name." : ""
    );
    const desOk = setErr(
      "group-cs-designation",
      "err-cs-designation",
      designationInput,
      designationInput.value.trim().length < 2 ? "Enter your designation/title." : ""
    );
    const emailOk = setErr(
      "group-cs-email",
      "err-cs-email",
      emailInput,
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim()) ? "Enter a valid work email address." : ""
    );
    const digits = normalizeDigits(phoneInput.value);
    const phoneOk = setErr(
      "group-cs-phone",
      "err-cs-phone",
      phoneInput,
      !/^[6-9]\d{9}$/.test(digits) ? "Enter a valid 10-digit Indian mobile number." : ""
    );
    const optCareers = careersEmailInput.value.trim();
    const careersOk = setErr(
      "group-cs-careers-email",
      "err-cs-careers-email",
      careersEmailInput,
      optCareers && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(optCareers) ? "Enter a valid careers email or leave blank." : ""
    );
    return nameOk && desOk && emailOk && phoneOk && careersOk;
  }

  function persistDraft(completed = false) {
    const digits = normalizeDigits(phoneInput.value);
    const updated = {
      ...user,
      accountType: "recruiter",
      name: recNameInput.value.trim() || user.name || "",
      email: emailInput.value.trim() || user.email || "",
      phone: digits ? `+91 ${digits}` : user.phone || "",
      designation: designationInput.value.trim() || user.designation || "",
      companyName: companyNameInput.value.trim(),
      industry: industryInput.value,
      companySize: sizeInput.value,
      companyWebsite: normalizeWebsite(websiteInput.value),
      hq: hqInput.value.trim(),
      about: aboutInput.value.trim(),
      careersEmail: careersEmailInput.value.trim(),
      companyLogoDataUrl: logoDataUrl,
      companyLogoName: logoFileName,
      companyProfileCompleted: completed || Boolean(user.companyProfileCompleted)
    };
    user = updated;

    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updated));
      const rawAcc = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (rawAcc && updated.email) {
        const list = JSON.parse(rawAcc);
        if (Array.isArray(list)) {
          const synced = list.map((a) =>
            a.email.toLowerCase() === updated.email.toLowerCase()
              ? { ...a, ...updated, password: a.password }
              : a
          );
          localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(synced));
        }
      }
    } catch (_) {}
  }

  function renderReviewStep() {
    const websiteFormatted = normalizeWebsite(websiteInput.value) || "Not provided";
    const digits = normalizeDigits(phoneInput.value);
    const phoneFormatted = digits ? `+91 ${digits}` : "Not provided";

    reviewContainer.innerHTML = `
      <div class="cs-review-section">
        <div class="cs-review-head">
          <h3>1. Company Identity &amp; Logo</h3>
          <button type="button" class="cs-edit-step-btn" data-jump-step="1">Edit</button>
        </div>
        <div class="cs-review-grid">
          <div class="cs-review-item cs-review-full" style="display:flex;align-items:center;gap:12px;">
            <div class="company-logo-preview-sq" style="width:48px;height:48px;font-size:1rem;">
              ${logoDataUrl ? `<img src="${logoDataUrl}" alt="Company logo" />` : computeCompanyInitials(companyNameInput.value)}
            </div>
            <div>
              <strong>Company Name</strong>
              <span>${companyNameInput.value.trim()}</span>
            </div>
          </div>
          <div class="cs-review-item">
            <strong>Industry</strong>
            <span>${industryInput.value}</span>
          </div>
          <div class="cs-review-item">
            <strong>Company Size</strong>
            <span>${sizeInput.value}</span>
          </div>
        </div>
      </div>

      <div class="cs-review-section">
        <div class="cs-review-head">
          <h3>2. Overview &amp; Headquarters</h3>
          <button type="button" class="cs-edit-step-btn" data-jump-step="2">Edit</button>
        </div>
        <div class="cs-review-grid">
          <div class="cs-review-item">
            <strong>Website</strong>
            <span>${websiteFormatted}</span>
          </div>
          <div class="cs-review-item">
            <strong>Headquarters Location</strong>
            <span>${hqInput.value.trim()}</span>
          </div>
          <div class="cs-review-item cs-review-full">
            <strong>Company Description</strong>
            <span>${aboutInput.value.trim()}</span>
          </div>
        </div>
      </div>

      <div class="cs-review-section">
        <div class="cs-review-head">
          <h3>3. Recruiter &amp; Contact Information</h3>
          <button type="button" class="cs-edit-step-btn" data-jump-step="3">Edit</button>
        </div>
        <div class="cs-review-grid">
          <div class="cs-review-item">
            <strong>Recruiter Name</strong>
            <span>${recNameInput.value.trim()}</span>
          </div>
          <div class="cs-review-item">
            <strong>Recruiter Designation</strong>
            <span>${designationInput.value.trim()}</span>
          </div>
          <div class="cs-review-item">
            <strong>Work Email</strong>
            <span>${emailInput.value.trim()}</span>
          </div>
          <div class="cs-review-item">
            <strong>Contact Mobile</strong>
            <span>${phoneFormatted}</span>
          </div>
          ${
            careersEmailInput.value.trim()
              ? `<div class="cs-review-item cs-review-full">
                  <strong>Careers / Public Email</strong>
                  <span>${careersEmailInput.value.trim()}</span>
                </div>`
              : ""
          }
        </div>
      </div>
    `;
  }

  function goToStep(stepNum) {
    currentStep = stepNum;
    if (stepNum === 4) renderReviewStep();

    [1, 2, 3, 4].forEach((n) => {
      document.getElementById(`rec-step-${n}`).hidden = n !== stepNum;
    });

    document.querySelectorAll("[data-rec-step]").forEach((ind) => {
      const s = Number(ind.dataset.recStep);
      ind.classList.toggle("active", s === stepNum);
      ind.classList.toggle("completed", s < stepNum);
      const dot = ind.querySelector(".step-dot");
      if (dot) dot.textContent = s < stepNum ? "✓" : String(s);
    });

    const pct = stepNum * 25;
    progressBar.setAttribute("aria-valuenow", String(stepNum));
    progressFill.style.width = `${pct}%`;
    stepPill.textContent = STEP_LABELS[stepNum];
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Logo Upload Handling
  logoInput.addEventListener("change", () => {
    errLogoEl.textContent = "";
    const file = logoInput.files && logoInput.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      errLogoEl.textContent = "Please upload a PNG, JPG, WEBP, or SVG logo image.";
      logoInput.value = "";
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      errLogoEl.textContent = "Logo image must be under 2 MB.";
      logoInput.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      logoDataUrl = typeof reader.result === "string" ? reader.result : "";
      logoFileName = file.name;
      renderLogoPreview();
      showToast(`Logo "${file.name}" attached.`);
    };
    reader.readAsDataURL(file);
  });

  removeLogoBtn.addEventListener("click", () => {
    logoDataUrl = "";
    logoFileName = "";
    logoInput.value = "";
    renderLogoPreview();
  });

  companyNameInput.addEventListener("input", () => {
    if (!logoDataUrl) renderLogoPreview();
  });

  aboutInput.addEventListener("input", updateAboutCounter);

  // Navigation Button Events
  document.getElementById("rec-next-1").addEventListener("click", () => {
    if (!validateStep1()) return;
    persistDraft(false);
    showToast("Company identity saved.");
    goToStep(2);
  });

  document.getElementById("rec-back-2").addEventListener("click", () => goToStep(1));
  document.getElementById("rec-next-2").addEventListener("click", () => {
    if (!validateStep2()) return;
    persistDraft(false);
    showToast("Overview & HQ saved.");
    goToStep(3);
  });

  document.getElementById("rec-back-3").addEventListener("click", () => goToStep(2));
  document.getElementById("rec-next-3").addEventListener("click", () => {
    if (!validateStep3()) return;
    persistDraft(false);
    showToast("Contact details saved. Please review before finishing.");
    goToStep(4);
  });

  document.getElementById("rec-back-4").addEventListener("click", () => goToStep(3));

  document.addEventListener("click", (e) => {
    const jump = e.target.closest("[data-jump-step]");
    if (jump) {
      goToStep(Number(jump.dataset.jumpStep));
    }
  });

  // Final Submit -> Redirect to Recruiter Dashboard
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateStep1()) {
      goToStep(1);
      return;
    }
    if (!validateStep2()) {
      goToStep(2);
      return;
    }
    if (!validateStep3()) {
      goToStep(3);
      return;
    }

    persistDraft(true);
    showToast("Company setup complete! Redirecting to Recruiter Dashboard...");
    setTimeout(() => {
      window.location.href = "recruiter-dashboard.html";
    }, 450);
  });

  hydrateFromUser();
  goToStep(1);
})();
