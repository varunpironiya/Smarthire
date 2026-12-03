(() => {
  "use strict";

  const headerEl = document.getElementById("site-header");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const authModal = document.getElementById("auth-modal");
  const authTitle = document.getElementById("auth-modal-title");
  const authSubtitle = document.getElementById("auth-modal-subtitle");
  const authNameGroup = document.getElementById("auth-name-group");
  const authSubmitBtn = document.getElementById("auth-submit-btn");
  const authForm = document.getElementById("auth-form");

  const recruiterModal = document.getElementById("recruiter-modal");
  const recruiterForm = document.getElementById("recruiter-form");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // Header scroll elevation
  window.addEventListener(
    "scroll",
    () => {
      headerEl.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  // Mobile menu drawer
  mobileMenuBtn.addEventListener("click", () => {
    const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
    mobileDrawer.hidden = expanded;
  });

  mobileDrawer.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    });
  });

  // Auth modal
  function setAuthMode(mode, roleLabel = "") {
    const isSignup = mode === "signup";
    document.querySelectorAll(".auth-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.authMode === mode);
    });

    if (roleLabel === "Recruiter") {
      authTitle.textContent = isSignup ? "Create Recruiter Account" : "Recruiter Sign In";
      authSubtitle.textContent = "Access your SmartHire hiring workspace and applicant signals.";
    } else if (roleLabel === "Job Seeker") {
      authTitle.textContent = isSignup ? "Create Candidate Profile" : "Candidate Sign In";
      authSubtitle.textContent = "Build a structured skill profile and track transparent applications.";
    } else {
      authTitle.textContent = isSignup ? "Create Your SmartHire Account" : "Welcome Back";
      authSubtitle.textContent = isSignup
        ? "Get started with structured skill discovery and upfront INR salary bands."
        : "Sign in to access your SmartHire workspace.";
    }

    authNameGroup.hidden = !isSignup;
    authSubmitBtn.textContent = isSignup ? "Create Free Account" : "Sign In to SmartHire";
  }

  function openAuthModal(mode = "login", roleLabel = "") {
    setAuthMode(mode, roleLabel);
    authModal.hidden = false;
  }

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
  });

  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("auth-email").value.trim();
    authModal.hidden = true;
    authForm.reset();
    showToast(`Signed in as ${email}.`);
  });

  // Recruiter Access Modal
  recruiterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const company = document.getElementById("rec-company").value.trim();
    recruiterModal.hidden = true;
    recruiterForm.reset();
    showToast(`Verification request received for ${company}. We’ll reach out within 1 business day.`);
  });

  // Global delegated clicks
  document.addEventListener("click", (event) => {
    const authTrigger = event.target.closest("[data-open-auth]");
    if (authTrigger) {
      openAuthModal(authTrigger.dataset.openAuth, authTrigger.dataset.authRole || "");
      return;
    }

    if (event.target.closest("[data-open-recruiter]")) {
      recruiterModal.hidden = false;
      return;
    }

    const toastTrigger = event.target.closest("[data-toast]");
    if (toastTrigger) {
      event.preventDefault();
      showToast(toastTrigger.dataset.toast);
      return;
    }

    if (
      event.target.matches("[data-close-modal]") ||
      event.target === authModal ||
      event.target === recruiterModal
    ) {
      authModal.hidden = true;
      recruiterModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      authModal.hidden = true;
      recruiterModal.hidden = true;
    }
  });
})();
