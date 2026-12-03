(() => {
  "use strict";

  const ACCOUNTS_STORAGE_KEY = "smarthire_accounts_v1";

  const emailEntryView = document.getElementById("email-entry-view");
  const emailSentView = document.getElementById("email-sent-view");
  const resetFormView = document.getElementById("reset-form-view");
  const expiredLinkView = document.getElementById("expired-link-view");
  const resetSuccessView = document.getElementById("reset-success-view");

  const requestResetForm = document.getElementById("request-reset-form");
  const reqEmailInput = document.getElementById("req-email");
  const sentEmailDisplay = document.getElementById("sent-email-display");
  const resendBtn = document.getElementById("resend-link-btn");
  const simValidBtn = document.getElementById("sim-valid-link-btn");
  const simExpiredBtn = document.getElementById("sim-expired-link-btn");
  const requestNewLinkBtn = document.getElementById("request-new-link-btn");

  const resetForm = document.getElementById("reset-password-form");
  const resetAccountSubtext = document.getElementById("reset-account-subtext");
  const newPwdInput = document.getElementById("new-password");
  const confirmPwdInput = document.getElementById("confirm-new-password");
  const strengthMeter = document.getElementById("strength-meter");
  const strengthLabelText = document.getElementById("strength-label-text");
  const ruleLength = document.getElementById("rule-length");
  const ruleCase = document.getElementById("rule-case");
  const ruleNumber = document.getElementById("rule-number");
  const ruleSymbol = document.getElementById("rule-symbol");
  const toastEl = document.getElementById("toast");

  const EYE_OPEN_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
  const EYE_OFF_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;

  let activeEmail = "";
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function showView(name) {
    emailEntryView.hidden = name !== "entry";
    emailSentView.hidden = name !== "sent";
    resetFormView.hidden = name !== "reset";
    expiredLinkView.hidden = name !== "expired";
    resetSuccessView.hidden = name !== "success";
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  // Step 1: Email Entry Validation & Submit
  function validateRequestEmail() {
    const val = reqEmailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!val) {
      return setFieldError("group-req-email", "err-req-email", reqEmailInput, "Please enter your email address.");
    }
    if (!emailRegex.test(val)) {
      return setFieldError("group-req-email", "err-req-email", reqEmailInput, "Enter a valid email address (e.g. name@domain.in).");
    }
    return setFieldError("group-req-email", "err-req-email", reqEmailInput, "");
  }

  reqEmailInput.addEventListener("input", () => {
    if (document.getElementById("group-req-email").classList.contains("has-error")) {
      validateRequestEmail();
    }
  });

  requestResetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateRequestEmail()) {
      reqEmailInput.focus();
      return;
    }
    activeEmail = reqEmailInput.value.trim();
    sentEmailDisplay.textContent = activeEmail;
    showView("sent");
    showToast(`Reset instructions sent to ${activeEmail}.`);
  });

  // Step 2: Sent Confirmation Actions
  resendBtn.addEventListener("click", () => {
    showToast(`A fresh reset link was sent to ${activeEmail || "your email"}.`);
  });

  simValidBtn.addEventListener("click", () => {
    if (activeEmail) {
      resetAccountSubtext.textContent = `Choose a strong new password for ${activeEmail}.`;
    }
    showView("reset");
  });

  simExpiredBtn.addEventListener("click", () => {
    showView("expired");
  });

  // Expired Link Action
  requestNewLinkBtn.addEventListener("click", () => {
    showView("entry");
    reqEmailInput.focus();
  });

  // Step 3: Password Strength Meter & Reset Form Validation
  function evaluateStrength(pwd) {
    const hasLength = pwd.length >= 8;
    const hasCase = /[a-z]/.test(pwd) && /[A-Z]/.test(pwd);
    const hasNumber = /\d/.test(pwd);
    const hasSymbol = /[^A-Za-z0-9]/.test(pwd);

    updateRule(ruleLength, hasLength, "8+ characters");
    updateRule(ruleCase, hasCase, "Upper & lowercase");
    updateRule(ruleNumber, hasNumber, "At least 1 number");
    updateRule(ruleSymbol, hasSymbol, "Special character");

    if (!pwd) {
      strengthMeter.setAttribute("data-strength", "0");
      strengthLabelText.textContent = "Not entered";
      return 0;
    }

    const score = [hasLength, hasCase, hasNumber, hasSymbol].filter(Boolean).length;
    const normalized = Math.max(1, score);
    const labels = ["Not entered", "Weak", "Fair", "Good", "Strong"];
    strengthMeter.setAttribute("data-strength", String(normalized));
    strengthLabelText.textContent = labels[normalized];
    return normalized;
  }

  function updateRule(el, met, text) {
    el.classList.toggle("met", met);
    el.textContent = `${met ? "✓" : "○"} ${text}`;
  }

  function validateNewPassword() {
    const val = newPwdInput.value;
    if (!val) {
      return setFieldError("group-new-pwd", "err-new-pwd", newPwdInput, "Please enter a new password.");
    }
    if (val.length < 8) {
      return setFieldError("group-new-pwd", "err-new-pwd", newPwdInput, "Password must be at least 8 characters.");
    }
    if (!/[A-Za-z]/.test(val) || !/\d/.test(val)) {
      return setFieldError("group-new-pwd", "err-new-pwd", newPwdInput, "Include at least one letter and one number.");
    }
    return setFieldError("group-new-pwd", "err-new-pwd", newPwdInput, "");
  }

  function validateConfirmNewPassword() {
    const val = confirmPwdInput.value;
    if (!val) {
      return setFieldError("group-confirm-new-pwd", "err-confirm-new-pwd", confirmPwdInput, "Please confirm your new password.");
    }
    if (val !== newPwdInput.value) {
      return setFieldError("group-confirm-new-pwd", "err-confirm-new-pwd", confirmPwdInput, "Passwords do not match.");
    }
    return setFieldError("group-confirm-new-pwd", "err-confirm-new-pwd", confirmPwdInput, "");
  }

  newPwdInput.addEventListener("input", () => {
    evaluateStrength(newPwdInput.value);
    if (document.getElementById("group-new-pwd").classList.contains("has-error")) {
      validateNewPassword();
    }
    if (confirmPwdInput.value) {
      validateConfirmNewPassword();
    }
  });

  confirmPwdInput.addEventListener("input", () => {
    if (document.getElementById("group-confirm-new-pwd").classList.contains("has-error")) {
      validateConfirmNewPassword();
    }
  });

  // Visibility toggles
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

  // Reset Password Submit
  resetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const pwdOk = validateNewPassword();
    const confirmOk = validateConfirmNewPassword();
    if (!pwdOk || !confirmOk) {
      (!pwdOk ? newPwdInput : confirmPwdInput).focus();
      return;
    }

    // Update local registered account password if email matches
    if (activeEmail) {
      try {
        const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
        if (raw) {
          const accounts = JSON.parse(raw);
          if (Array.isArray(accounts)) {
            const updated = accounts.map((acc) =>
              acc.email.toLowerCase() === activeEmail.toLowerCase()
                ? { ...acc, password: newPwdInput.value }
                : acc
            );
            localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(updated));
          }
        }
      } catch (_) {}
    }

    resetForm.reset();
    evaluateStrength("");
    showView("success");
    showToast("Password updated successfully!");
  });

  // Hydrate initial view from URL query params (?token=valid | ?token=expired)
  const params = new URLSearchParams(window.location.search);
  const emailParam = params.get("email");
  if (emailParam) {
    reqEmailInput.value = emailParam;
    activeEmail = emailParam;
  }

  const token = params.get("token");
  if (token === "expired") {
    showView("expired");
  } else if (token === "valid") {
    if (activeEmail) {
      resetAccountSubtext.textContent = `Choose a strong new password for ${activeEmail}.`;
    }
    showView("reset");
  } else {
    showView("entry");
  }
})();
