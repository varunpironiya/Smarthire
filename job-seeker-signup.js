(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";

  const form = document.getElementById("js-signup-form");
  const fullnameInput = document.getElementById("js-fullname");
  const emailInput = document.getElementById("js-email");
  const mobileInput = document.getElementById("js-mobile");
  const passwordInput = document.getElementById("js-password");
  const confirmInput = document.getElementById("js-confirm");
  const termsInput = document.getElementById("js-terms");
  const googleBtn = document.getElementById("google-signup-btn");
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

  // Validators
  function validateFullname() {
    const val = fullnameInput.value.trim();
    if (!val) {
      return setFieldError("group-fullname", "err-fullname", fullnameInput, "Please enter your full name.");
    }
    if (val.length < 2) {
      return setFieldError("group-fullname", "err-fullname", fullnameInput, "Full name must be at least 2 characters.");
    }
    return setFieldError("group-fullname", "err-fullname", fullnameInput, "");
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!val) {
      return setFieldError("group-email", "err-email", emailInput, "Please enter your email address.");
    }
    if (!emailRegex.test(val)) {
      return setFieldError("group-email", "err-email", emailInput, "Enter a valid email address (e.g. name@domain.in).");
    }
    return setFieldError("group-email", "err-email", emailInput, "");
  }

  function normalizeIndianDigits(raw) {
    let digits = raw.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.startsWith("0")) {
      digits = digits.slice(1);
    }
    return digits;
  }

  function validateMobile() {
    const digits = normalizeIndianDigits(mobileInput.value);
    if (!digits) {
      return setFieldError("group-mobile", "err-mobile", mobileInput, "Please enter your 10-digit Indian mobile number.");
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      return setFieldError(
        "group-mobile",
        "err-mobile",
        mobileInput,
        "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
      );
    }
    return setFieldError("group-mobile", "err-mobile", mobileInput, "");
  }

  function validatePassword() {
    const val = passwordInput.value;
    if (!val) {
      return setFieldError("group-password", "err-password", passwordInput, "Please create a password.");
    }
    if (val.length < 8) {
      return setFieldError("group-password", "err-password", passwordInput, "Password must be at least 8 characters long.");
    }
    if (!/[A-Za-z]/.test(val) || !/\d/.test(val)) {
      return setFieldError(
        "group-password",
        "err-password",
        passwordInput,
        "Include at least one letter and one number."
      );
    }
    return setFieldError("group-password", "err-password", passwordInput, "");
  }

  function validateConfirmPassword() {
    const val = confirmInput.value;
    if (!val) {
      return setFieldError("group-confirm", "err-confirm", confirmInput, "Please confirm your password.");
    }
    if (val !== passwordInput.value) {
      return setFieldError("group-confirm", "err-confirm", confirmInput, "Passwords do not match.");
    }
    return setFieldError("group-confirm", "err-confirm", confirmInput, "");
  }

  function validateTerms() {
    if (!termsInput.checked) {
      return setFieldError(
        "group-terms",
        "err-terms",
        termsInput,
        "You must agree to the Terms and Conditions to create an account."
      );
    }
    return setFieldError("group-terms", "err-terms", termsInput, "");
  }

  // Live blur/input validation
  fullnameInput.addEventListener("blur", validateFullname);
  emailInput.addEventListener("blur", validateEmail);
  mobileInput.addEventListener("blur", validateMobile);
  passwordInput.addEventListener("blur", validatePassword);
  confirmInput.addEventListener("blur", validateConfirmPassword);
  termsInput.addEventListener("change", validateTerms);

  // Clear errors quickly as user types fixes
  fullnameInput.addEventListener("input", () => {
    if (document.getElementById("group-fullname").classList.contains("has-error")) validateFullname();
  });
  emailInput.addEventListener("input", () => {
    if (document.getElementById("group-email").classList.contains("has-error")) validateEmail();
  });
  mobileInput.addEventListener("input", () => {
    if (document.getElementById("group-mobile").classList.contains("has-error")) validateMobile();
  });
  passwordInput.addEventListener("input", () => {
    if (document.getElementById("group-password").classList.contains("has-error")) validatePassword();
    if (confirmInput.value) validateConfirmPassword();
  });
  confirmInput.addEventListener("input", () => {
    if (document.getElementById("group-confirm").classList.contains("has-error")) validateConfirmPassword();
  });

  // Password Visibility Toggles
  document.querySelectorAll("[data-toggle-visibility]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.toggleVisibility;
      const input = document.getElementById(targetId);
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

  // Save & Redirect to Job Seeker Onboarding
  function completeSignupAndRedirect(userPayload, passwordValue = "") {
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userPayload));
      if (passwordValue) {
        const rawAccounts = localStorage.getItem("smarthire_accounts_v1");
        const accounts = rawAccounts ? JSON.parse(rawAccounts) : [];
        const filtered = Array.isArray(accounts)
          ? accounts.filter((a) => a.email.toLowerCase() !== userPayload.email.toLowerCase())
          : [];
        filtered.push({ ...userPayload, password: passwordValue });
        localStorage.setItem("smarthire_accounts_v1", JSON.stringify(filtered));
      }
    } catch (_) {}

    showToast("Account created! Redirecting to Job Seeker onboarding...");
    setTimeout(() => {
      window.location.href = "job-seeker-onboarding.html";
    }, 350);
  }

  // Optional Google Sign-Up UI Action
  googleBtn.addEventListener("click", () => {
    completeSignupAndRedirect({
      accountType: "seeker",
      authProvider: "google",
      name: "Aarav Mehta",
      email: "aarav.mehta@gmail.com",
      phone: "+91 9876543210",
      registeredAt: new Date().toISOString()
    });
  });

  // Form Submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const results = [
      { ok: validateFullname(), el: fullnameInput },
      { ok: validateEmail(), el: emailInput },
      { ok: validateMobile(), el: mobileInput },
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
    completeSignupAndRedirect(
      {
        accountType: "seeker",
        authProvider: "email",
        name: fullnameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: `+91 ${digits}`,
        registeredAt: new Date().toISOString()
      },
      passwordInput.value
    );
  });

  // Toast links (Terms/Privacy preview)
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-toast]");
    if (t) {
      e.preventDefault();
      showToast(t.dataset.toast);
    }
  });
})();
