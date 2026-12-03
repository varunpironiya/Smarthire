(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const ACCOUNTS_STORAGE_KEY = "smarthire_accounts_v1";
  const REMEMBER_EMAIL_KEY = "smarthire_remember_email_v1";

  const SEEDED_ACCOUNTS = [
    {
      email: "ananya@tech.in",
      password: "SmartHire123",
      name: "Ananya Deshmukh",
      accountType: "seeker",
      targetRole: "Staff Frontend Engineer"
    },
    {
      email: "rohan@zepto.in",
      password: "SmartHire123",
      name: "Rohan Kulkarni",
      accountType: "recruiter",
      companyName: "Zepto",
      designation: "VP of Talent & Product"
    },
    {
      email: "admin@smarthire.in",
      password: "AdminHire#2026",
      name: "SmartHire Operations Admin",
      accountType: "admin"
    }
  ];

  const ROLE_DASHBOARDS = {
    seeker: "seeker-dashboard.html",
    recruiter: "recruiter-dashboard.html",
    admin: "admin-dashboard.html"
  };

  const form = document.getElementById("login-form");
  const emailInput = document.getElementById("login-email");
  const passwordInput = document.getElementById("login-password");
  const togglePwdBtn = document.getElementById("toggle-login-password");
  const rememberCheckbox = document.getElementById("login-remember");
  const errorBanner = document.getElementById("login-error-banner");
  const errorText = document.getElementById("login-error-text");
  const googleLoginBtn = document.getElementById("google-login-btn");

  const forgotBtn = document.getElementById("forgot-password-btn");
  const forgotModal = document.getElementById("forgot-modal");
  const forgotForm = document.getElementById("forgot-form");
  const forgotEmailInput = document.getElementById("forgot-email");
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
    }, 3200);
  }

  function setFieldError(groupId, errId, inputEl, message) {
    const group = document.getElementById(groupId);
    const errEl = document.getElementById(errId);
    if (message) {
      group.classList.add("has-error");
      errEl.textContent = message;
      inputEl.setAttribute("aria-invalid", "true");
      return false;
    } else {
      group.classList.remove("has-error");
      errEl.textContent = "";
      inputEl.removeAttribute("aria-invalid");
      return true;
    }
  }

  function hideBanner() {
    errorBanner.hidden = true;
  }

  function showInvalidCredentials(msg) {
    errorText.textContent = msg;
    errorBanner.hidden = false;
  }

  function getRegisteredAccounts() {
    try {
      const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [];
  }

  function authenticate(email, password) {
    const normalized = email.trim().toLowerCase();
    const registered = getRegisteredAccounts();
    const override = registered.find((acc) => acc.email.toLowerCase() === normalized);
    if (override) {
      if (override.deactivated) return { deactivated: true };
      return override.password === password ? override : null;
    }
    return SEEDED_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === normalized && acc.password === password
    );
  }

  function redirectByRole(account) {
    const { password: _omit, ...safeSession } = account;
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(safeSession));
    } catch (_) {}

    const target = ROLE_DASHBOARDS[account.accountType] || "seeker-dashboard.html";
    showToast(`Signed in as ${account.name || account.email}. Redirecting...`);
    setTimeout(() => {
      window.location.href = target;
    }, 300);
  }

  // Hydrate remembered email
  try {
    const remembered = localStorage.getItem(REMEMBER_EMAIL_KEY);
    if (remembered) {
      emailInput.value = remembered;
      rememberCheckbox.checked = true;
    }
  } catch (_) {}

  // Field validators
  function validateEmail() {
    const val = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!val) return setFieldError("group-login-email", "err-login-email", emailInput, "Please enter your email address.");
    if (!emailRegex.test(val)) return setFieldError("group-login-email", "err-login-email", emailInput, "Enter a valid email address.");
    return setFieldError("group-login-email", "err-login-email", emailInput, "");
  }

  function validatePassword() {
    const val = passwordInput.value;
    if (!val) return setFieldError("group-login-password", "err-login-password", passwordInput, "Please enter your password.");
    if (val.length < 6) return setFieldError("group-login-password", "err-login-password", passwordInput, "Password must be at least 6 characters.");
    return setFieldError("group-login-password", "err-login-password", passwordInput, "");
  }

  emailInput.addEventListener("input", () => {
    hideBanner();
    if (document.getElementById("group-login-email").classList.contains("has-error")) validateEmail();
  });

  passwordInput.addEventListener("input", () => {
    hideBanner();
    if (document.getElementById("group-login-password").classList.contains("has-error")) validatePassword();
  });

  // Show/hide password toggle
  togglePwdBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePwdBtn.setAttribute("aria-pressed", String(isHidden));
    togglePwdBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    togglePwdBtn.innerHTML = isHidden ? EYE_OFF_SVG : EYE_OPEN_SVG;
  });

  // Demo quick fill buttons (Job Seeker & Recruiter only)
  document.querySelectorAll("[data-demo-role]").forEach((btn) => {
    btn.addEventListener("click", () => {
      hideBanner();
      const role = btn.dataset.demoRole;
      const sample = SEEDED_ACCOUNTS.find((a) => a.accountType === role);
      if (!sample) return;
      emailInput.value = sample.email;
      passwordInput.value = sample.password;
      validateEmail();
      validatePassword();
      showToast(`Filled sample ${role === "seeker" ? "Job Seeker" : "Recruiter"} credentials.`);
    });
  });

  // Optional Google Login
  googleLoginBtn.addEventListener("click", () => {
    redirectByRole({
      email: "aarav.mehta@gmail.com",
      name: "Aarav Mehta",
      accountType: "seeker",
      targetRole: "Software Engineer",
      authProvider: "google"
    });
  });

  // Login Form Submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    hideBanner();

    const emailOk = validateEmail();
    const pwdOk = validatePassword();
    if (!emailOk || !pwdOk) {
      (!emailOk ? emailInput : passwordInput).focus();
      return;
    }

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    try {
      if (rememberCheckbox.checked) {
        localStorage.setItem(REMEMBER_EMAIL_KEY, email);
      } else {
        localStorage.removeItem(REMEMBER_EMAIL_KEY);
      }
    } catch (_) {}

    const matched = authenticate(email, password);
    if (matched && matched.deactivated) {
      showInvalidCredentials(
        "This SmartHire account has been deactivated. Contact support@smarthire.in to reactivate."
      );
      passwordInput.focus();
      return;
    }
    if (!matched) {
      showInvalidCredentials(
        "Invalid email or password. Please verify your credentials or create an account."
      );
      passwordInput.focus();
      return;
    }

    redirectByRole(matched);
  });

  // Forgot Password Link (carries entered email if present)
  if (forgotBtn) {
    forgotBtn.addEventListener("click", (e) => {
      const entered = emailInput.value.trim();
      if (entered && forgotBtn.tagName === "A") {
        e.preventDefault();
        window.location.href = `forgot-password.html?email=${encodeURIComponent(entered)}`;
      }
    });
  }

  forgotForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = forgotEmailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!val || !emailRegex.test(val)) {
      setFieldError("group-forgot-email", "err-forgot-email", forgotEmailInput, "Enter a valid email address.");
      forgotEmailInput.focus();
      return;
    }
    forgotModal.hidden = true;
    forgotForm.reset();
    showToast(`If an account exists for ${val}, a password reset link has been sent.`);
  });

  document.addEventListener("click", (e) => {
    if (e.target.matches("[data-close-modal]") || e.target === forgotModal) {
      forgotModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      forgotModal.hidden = true;
    }
  });
})();
