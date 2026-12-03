(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";

  const roleSelectionView = document.getElementById("role-selection-view");
  const seekerFlowView = document.getElementById("seeker-flow-view");
  const recruiterFlowView = document.getElementById("recruiter-flow-view");
  const signinView = document.getElementById("signin-view");
  const successView = document.getElementById("success-view");

  const headerSigninBtn = document.getElementById("header-signin-btn");
  const inlineSigninBtn = document.getElementById("inline-signin-btn");

  const seekerForm = document.getElementById("seeker-register-form");
  const recruiterForm = document.getElementById("recruiter-register-form");
  const signinForm = document.getElementById("signin-form");

  const successEyebrow = document.getElementById("success-eyebrow");
  const successTitle = document.getElementById("success-title");
  const successMessage = document.getElementById("success-message");
  const successActions = document.getElementById("success-actions");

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

  function saveUser(user) {
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } catch (_) {}
  }

  function showView(viewName) {
    roleSelectionView.hidden = viewName !== "roles";
    seekerFlowView.hidden = viewName !== "seeker";
    recruiterFlowView.hidden = viewName !== "recruiter";
    signinView.hidden = viewName !== "signin";
    successView.hidden = viewName !== "success";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function enterRoleFlow(role) {
    if (role === "seeker") {
      window.location.href = "job-seeker-signup.html";
    } else if (role === "recruiter") {
      window.location.href = "recruiter-signup.html";
    }
  }

  function openSignIn() {
    showView("signin");
    const url = new URL(window.location.href);
    url.searchParams.set("mode", "signin");
    url.searchParams.delete("role");
    window.history.replaceState({}, "", url);
  }

  function backToRoleSelection() {
    showView("roles");
    const url = new URL(window.location.href);
    url.searchParams.delete("role");
    url.searchParams.delete("mode");
    window.history.replaceState({}, "", url);
  }

  // Role Selection Buttons
  document.querySelectorAll("[data-select-role]").forEach((btn) => {
    btn.addEventListener("click", () => {
      enterRoleFlow(btn.dataset.selectRole);
    });
  });

  // Back buttons
  document.querySelectorAll("[data-back-to-roles]").forEach((btn) => {
    btn.addEventListener("click", backToRoleSelection);
  });

  // Sign In triggers
  if (headerSigninBtn) headerSigninBtn.addEventListener("click", openSignIn);
  if (inlineSigninBtn) inlineSigninBtn.addEventListener("click", openSignIn);

  // Job Seeker Registration Submit
  seekerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("seeker-name").value.trim();
    const email = document.getElementById("seeker-email").value.trim();
    const targetRole = document.getElementById("seeker-role").value.trim();
    const experience = document.getElementById("seeker-experience").value;
    const location = document.getElementById("seeker-location").value.trim();
    const skills = document.getElementById("seeker-skills").value.trim();

    saveUser({
      accountType: "seeker",
      name,
      email,
      targetRole,
      experience,
      location,
      skills
    });

    successEyebrow.textContent = "Job Seeker Account Created";
    successTitle.textContent = `Welcome, ${name}`;
    successMessage.textContent = `Your candidate profile (${targetRole}, ${experience}) is ready. Explore verified roles in ${location} with upfront INR salary bands.`;
    successActions.innerHTML = `
      <a href="jobs.html?q=${encodeURIComponent(targetRole)}" class="btn btn-primary btn-lg">Explore Matching Jobs →</a>
      <a href="index.html" class="btn btn-outline">Return to Homepage</a>
    `;

    seekerForm.reset();
    showView("success");
    showToast("Candidate profile created!");
  });

  // Recruiter Registration Submit
  recruiterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rec-name").value.trim();
    const email = document.getElementById("rec-work-email").value.trim();
    const companyName = document.getElementById("rec-company-name").value.trim();
    const roleTitle = document.getElementById("rec-title").value;
    const companySize = document.getElementById("rec-company-size").value;
    const hq = document.getElementById("rec-hq").value.trim();

    saveUser({
      accountType: "recruiter",
      name,
      email,
      companyName,
      roleTitle,
      companySize,
      hq
    });

    successEyebrow.textContent = "Employer Workspace Created";
    successTitle.textContent = `Workspace Ready for ${companyName}`;
    successMessage.textContent = `Signed in as ${name} (${roleTitle}). Your employer verification for ${hq} is underway.`;
    successActions.innerHTML = `
      <a href="about.html#how-it-works" class="btn btn-primary btn-lg">Review Recruiter Workflow →</a>
      <a href="jobs.html" class="btn btn-outline">Browse Public Job Board</a>
    `;

    recruiterForm.reset();
    showView("success");
    showToast(`Employer workspace created for ${companyName}!`);
  });

  // Sign In Submit
  signinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("signin-email").value.trim();
    saveUser({
      accountType: "seeker",
      name: email.split("@")[0],
      email
    });

    successEyebrow.textContent = "Signed In";
    successTitle.textContent = "Welcome Back to SmartHire";
    successMessage.textContent = `Signed in as ${email}. Continue exploring verified roles or manage your shortlist.`;
    successActions.innerHTML = `
      <a href="jobs.html" class="btn btn-primary btn-lg">Browse Open Jobs →</a>
      <a href="index.html" class="btn btn-outline">Go to Homepage</a>
    `;

    signinForm.reset();
    showView("success");
    showToast(`Signed in as ${email}.`);
  });

  // Hydrate initial view from URL params (?role=seeker | ?role=recruiter | ?mode=signin)
  const params = new URLSearchParams(window.location.search);
  const initialRole = params.get("role");
  const initialMode = params.get("mode");
  if (initialMode === "signin") {
    showView("signin");
  } else if (initialRole === "seeker" || initialRole === "recruiter") {
    showView(initialRole);
  } else {
    showView("roles");
  }
})();
