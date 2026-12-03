(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";

  const form = document.getElementById("rec-signup-form");
  const fullnameInput = document.getElementById("rec-fullname");
  const emailInput = document.getElementById("rec-email");
  const mobileInput = document.getElementById("rec-mobile");
  const designationInput = document.getElementById("rec-designation");
  const companyInput = document.getElementById("rec-company");
  const websiteInput = document.getElementById("rec-website");
  const passwordInput = document.getElementById("rec-password");
  const confirmInput = document.getElementById("rec-confirm");
  const termsInput = document.getElementById("rec-terms");
  const toastEl = document.getElementById("toast");

  const EYE_OPEN_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
  const EYE_OFF_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;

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
    if (message) {
      group.classList.add("has-error");
      errEl.textContent = message;
      inputEl.setAttribute("aria-invalid", "true");
      inputEl.setAttribute("aria-describedby", errId);
      return false;
    } else {
      group.classList.remove("has-error");
      errEl.textContent = "";
      inputEl.removeAttribute("aria-invalid");
      return true;
    }
  }

  function validateFullname() {
    const val = fullnameInput.value.trim();
    if (!val) return setFieldError("group-rec-name", "err-rec-name", fullnameInput, "Please enter your full name.");
    if (val.length < 2) return setFieldError("group-rec-name", "err-rec-name", fullnameInput, "Name must be at least 2 characters.");
    return setFieldError("group-rec-name", "err-rec-name", fullnameInput, "");
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!val) return setFieldError("group-rec-email", "err-rec-email", emailInput, "Please enter your work email.");
    if (!emailRegex.test(val)) return setFieldError("group-rec-email", "err-rec-email", emailInput, "Enter a valid work email (e.g. name@company.in).");
    return setFieldError("group-rec-email", "err-rec-email", emailInput, "");
  }

  function normalizeIndianDigits(raw) {
    let digits = raw.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
    return digits;
  }

  function validateMobile() {
    const digits = normalizeIndianDigits(mobileInput.value);
    if (!digits) return setFieldError("group-rec-mobile", "err-rec-mobile", mobileInput, "Please enter your mobile number.");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      return setFieldError("group-rec-mobile", "err-rec-mobile", mobileInput, "Enter a valid 10-digit Indian mobile number.");
    }
    return setFieldError("group-rec-mobile", "err-rec-mobile", mobileInput, "");
  }

  function validateDesignation() {
    const val = designationInput.value.trim();
    if (!val) return setFieldError("group-rec-designation", "err-rec-designation", designationInput, "Please enter your designation.");
    if (val.length < 2) return setFieldError("group-rec-designation", "err-rec-designation", designationInput, "Enter a valid designation.");
    return setFieldError("group-rec-designation", "err-rec-designation", designationInput, "");
  }

  function validateCompany() {
    const val = companyInput.value.trim();
    if (!val) return setFieldError("group-rec-company", "err-rec-company", companyInput, "Please enter your company name.");
    if (val.length < 2) return setFieldError("group-rec-company", "err-rec-company", companyInput, "Company name must be at least 2 characters.");
    return setFieldError("group-rec-company", "err-rec-company", companyInput, "");
  }

  function normalizeWebsiteUrl(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  }

  function validateWebsite() {
    const raw = websiteInput.value.trim();
    if (!raw) return setFieldError("group-rec-website", "err-rec-website", websiteInput, "Please enter your company website.");
    const candidate = normalizeWebsiteUrl(raw);
    try {
      const parsed = new URL(candidate);
      if (!parsed.hostname.includes(".")) {
        return setFieldError("group-rec-website", "err-rec-website", websiteInput, "Enter a valid website domain (e.g. https://company.in).");
      }
      return setFieldError("group-rec-website", "err-rec-website", websiteInput, "");
    } catch (_) {
      return setFieldError("group-rec-website", "err-rec-website", websiteInput, "Enter a valid website URL (e.g. https://company.in).");
    }
  }

  function validatePassword() {
    const val = passwordInput.value;
    if (!val) return setFieldError("group-rec-password", "err-rec-password", passwordInput, "Please create a password.");
    if (val.length < 8) return setFieldError("group-rec-password", "err-rec-password", passwordInput, "Password must be at least 8 characters.");
    if (!/[A-Za-z]/.test(val) || !/\d/.test(val)) {
      return setFieldError("group-rec-password", "err-rec-password", passwordInput, "Include at least one letter and one number.");
    }
    return setFieldError("group-rec-password", "err-rec-password", passwordInput, "");
  }

  function validateConfirmPassword() {
    const val = confirmInput.value;
    if (!val) return setFieldError("group-rec-confirm", "err-rec-confirm", confirmInput, "Please confirm your password.");
    if (val !== passwordInput.value) return setFieldError("group-rec-confirm", "err-rec-confirm", confirmInput, "Passwords do not match.");
    return setFieldError("group-rec-confirm", "err-rec-confirm", confirmInput, "");
  }

  function validateTerms() {
    if (!termsInput.checked) {
      return setFieldError("group-rec-terms", "err-rec-terms", termsInput, "Please accept the Employer Terms and Privacy Policy.");
    }
    return setFieldError("group-rec-terms", "err-rec-terms", termsInput, "");
  }

  // Blur & Live Validation Listeners
  fullnameInput.addEventListener("blur", validateFullname);
  emailInput.addEventListener("blur", validateEmail);
  mobileInput.addEventListener("blur", validateMobile);
  designationInput.addEventListener("blur", validateDesignation);
  companyInput.addEventListener("blur", validateCompany);
  websiteInput.addEventListener("blur", validateWebsite);
  passwordInput.addEventListener("blur", validatePassword);
  confirmInput.addEventListener("blur", validateConfirmPassword);
  termsInput.addEventListener("change", validateTerms);

  const livePairs = [
    [fullnameInput, "group-rec-name", validateFullname],
    [emailInput, "group-rec-email", validateEmail],
    [mobileInput, "group-rec-mobile", validateMobile],
    [designationInput, "group-rec-designation", validateDesignation],
    [companyInput, "group-rec-company", validateCompany],
    [websiteInput, "group-rec-website", validateWebsite]
  ];

  livePairs.forEach(([inputEl, groupId, fn]) => {
    inputEl.addEventListener("input", () => {
      if (document.getElementById(groupId).classList.contains("has-error")) fn();
    });
  });

  passwordInput.addEventListener("input", () => {
    if (document.getElementById("group-rec-password").classList.contains("has-error")) validatePassword();
    if (confirmInput.value) validateConfirmPassword();
  });

  confirmInput.addEventListener("input", () => {
    if (document.getElementById("group-rec-confirm").classList.contains("has-error")) validateConfirmPassword();
  });

  // Password Visibility Toggles
  document.querySelectorAll("[data-toggle-visibility]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.toggleVisibility);
      if (!input) return;
      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      btn.setAttribute("aria-pressed", String(isHidden));
      btn.setAttribute(
        "aria-label",
        isHidden
          ? btn.getAttribute("aria-label").replace("Show", "Hide")
          : btn.getAttribute("aria-label").replace("Hide", "Show")
      );
      btn.innerHTML = isHidden ? EYE_OFF_SVG : EYE_OPEN_SVG;
    });
  });

  // Form Submission -> Redirect to Company Profile Setup
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const results = [
      { ok: validateFullname(), el: fullnameInput },
      { ok: validateEmail(), el: emailInput },
      { ok: validateMobile(), el: mobileInput },
      { ok: validateDesignation(), el: designationInput },
      { ok: validateCompany(), el: companyInput },
      { ok: validateWebsite(), el: websiteInput },
      { ok: validatePassword(), el: passwordInput },
      { ok: validateConfirmPassword(), el: confirmInput },
      { ok: validateTerms(), el: termsInput }
    ];

    const firstInvalid = results.find((r) => !r.ok);
    if (firstInvalid) {
      firstInvalid.el.focus();
      return;
    }

    const digits = normalizeIndianDigits(mobileInput.value);
    const recruiterPayload = {
      accountType: "recruiter",
      name: fullnameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: `+91 ${digits}`,
      designation: designationInput.value.trim(),
      companyName: companyInput.value.trim(),
      companyWebsite: normalizeWebsiteUrl(websiteInput.value),
      registeredAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(recruiterPayload));
      const rawAccounts = localStorage.getItem("smarthire_accounts_v1");
      const accounts = rawAccounts ? JSON.parse(rawAccounts) : [];
      const filtered = Array.isArray(accounts)
        ? accounts.filter((a) => a.email.toLowerCase() !== recruiterPayload.email.toLowerCase())
        : [];
      filtered.push({ ...recruiterPayload, password: passwordInput.value });
      localStorage.setItem("smarthire_accounts_v1", JSON.stringify(filtered));
    } catch (_) {}

    showToast("Recruiter account created! Redirecting to company profile setup...");
    setTimeout(() => {
      window.location.href = "company-profile-setup.html";
    }, 350);
  });

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-toast]");
    if (t) {
      e.preventDefault();
      showToast(t.dataset.toast);
    }
  });
})();
