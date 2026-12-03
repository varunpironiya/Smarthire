(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const REC_JOBS_KEY = "smarthire_recruiter_jobs_v1";
  const REC_ACTIVITY_KEY = "smarthire_recruiter_activity_v1";

  // Auth Session Guard
  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user || user.accountType !== "recruiter") {
    window.location.href = "login.html";
    return;
  }

  const STATUS_CLASSES = {
    Active: "st-active",
    Draft: "st-draft",
    Paused: "st-paused",
    Closed: "st-closed"
  };

  const FALLBACK_JOB = {
    id: "rj-1",
    title: "Staff Frontend Engineer – Design Systems",
    dept: "Frontend Platform",
    location: "Bengaluru",
    state: "Karnataka",
    workMode: "Hybrid",
    employmentType: "Full-time",
    currency: "INR",
    salaryMin: 38,
    salaryMax: 52,
    salary: "₹38L – ₹52L / yr",
    experience: "8+ yrs",
    education: "B.Tech / B.E. in CS or equivalent experience",
    summary:
      "Lead architectural evolution for our core design system and high-conversion web checkout flows across desktop and mobile web.",
    responsibilities: [
      "Architect accessible React and TypeScript component primitives used by 12+ product squads",
      "Partner with design leads to maintain strict design-token parity and visual regression checks",
      "Drive Core Web Vitals optimization across 3G/4G Indian mobile networks"
    ],
    qualifications: [
      "8+ years building production React and TypeScript web applications",
      "Proven track record scaling shared frontend infrastructure or design systems",
      "Strong command of WCAG 2.1 AA accessibility and browser performance profiling"
    ],
    requiredSkills: ["React", "TypeScript", "Design Systems", "CSS"],
    preferredSkills: ["Web Perf", "Accessibility", "Storybook"],
    openings: 2,
    status: "Active"
  };

  function loadJobsList() {
    try {
      const raw = localStorage.getItem(REC_JOBS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return [FALLBACK_JOB];
  }

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  let jobsList = loadJobsList();
  let targetJob =
    (requestedId && jobsList.find((j) => j.id === requestedId)) || jobsList[0] || FALLBACK_JOB;

  // Parse salary numbers from string if missing numeric min/max
  function deriveSalaryBounds(job) {
    if (job.salaryMin && job.salaryMax) {
      return { min: Number(job.salaryMin), max: Number(job.salaryMax) };
    }
    const nums = String(job.salary || "28–42").match(/\d+/g);
    if (nums && nums.length >= 2) return { min: Number(nums[0]), max: Number(nums[1]) };
    if (nums && nums.length === 1) return { min: Number(nums[0]), max: Number(nums[0]) + 10 };
    return { min: 28, max: 42 };
  }

  let currentSection = 1;
  let requiredSkills = Array.isArray(targetJob.requiredSkills) && targetJob.requiredSkills.length
    ? [...targetJob.requiredSkills]
    : [...FALLBACK_JOB.requiredSkills];
  let preferredSkills = Array.isArray(targetJob.preferredSkills)
    ? [...targetJob.preferredSkills]
    : [...FALLBACK_JOB.preferredSkills];
  let screeningQuestions = Array.isArray(targetJob.screeningQuestions)
    ? targetJob.screeningQuestions.map((q) => ({ ...q }))
    : [
        {
          id: "sq-1",
          prompt: "How many years of production architecture experience do you have?",
          answerType: "text",
          required: true
        }
      ];

  let isDirty = false;
  let pendingLeaveHref = "recruiter-jobs.html";
  let originalSnapshot = {};

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const dashBackdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");

  const progressBar = document.getElementById("pj-progressbar");
  const progressFill = document.getElementById("pj-progress-fill");
  const form = document.getElementById("edit-job-form");
  const unsavedPill = document.getElementById("unsaved-pill");
  const successBanner = document.getElementById("ej-success-banner");
  const successText = document.getElementById("ej-success-text");

  // Inputs
  const titleInput = document.getElementById("cjp-title");
  const deptInput = document.getElementById("cjp-dept");
  const statusSelect = document.getElementById("ej-status");
  const typeSelect = document.getElementById("cjp-type");
  const modeSelect = document.getElementById("cjp-mode");

  const cityInput = document.getElementById("cjp-city");
  const stateInput = document.getElementById("cjp-state");
  const currencySelect = document.getElementById("cjp-currency");
  const salMinInput = document.getElementById("cjp-sal-min");
  const salMaxInput = document.getElementById("cjp-sal-max");
  const lblSalMin = document.getElementById("lbl-sal-min");
  const lblSalMax = document.getElementById("lbl-sal-max");

  const richEditor = document.getElementById("cjp-rich-editor");
  const respTextarea = document.getElementById("cjp-resp");
  const qualTextarea = document.getElementById("cjp-qual");

  const reqSkillInput = document.getElementById("cjp-req-skill-input");
  const reqChipsWrap = document.getElementById("cjp-req-skills-chips");
  const prefSkillInput = document.getElementById("cjp-pref-skill-input");
  const prefChipsWrap = document.getElementById("cjp-pref-skills-chips");
  const expSelect = document.getElementById("cjp-exp");
  const eduSelect = document.getElementById("cjp-education");

  const deadlineInput = document.getElementById("cjp-deadline");
  const openingsInput = document.getElementById("cjp-openings");
  const questionsListEl = document.getElementById("cjp-questions-list");

  // Preview DOM
  const prevStatusPill = document.getElementById("prev-status-pill");
  const prevCompanyLogo = document.getElementById("prev-company-logo");
  const prevTitle = document.getElementById("prev-title");
  const prevCompanyDept = document.getElementById("prev-company-dept");
  const prevSalary = document.getElementById("prev-salary");
  const prevLocation = document.getElementById("prev-location");
  const prevTypeExp = document.getElementById("prev-type-exp");
  const prevDesc = document.getElementById("prev-desc");
  const prevRespWrap = document.getElementById("prev-resp-wrap");
  const prevRespList = document.getElementById("prev-resp-list");
  const prevQualWrap = document.getElementById("prev-qual-wrap");
  const prevQualList = document.getElementById("prev-qual-list");
  const prevSkillsWrap = document.getElementById("prev-skills-wrap");
  const prevEduText = document.getElementById("prev-edu-text");
  const prevAppSettings = document.getElementById("prev-app-settings");

  // Modals
  const previewModal = document.getElementById("preview-changes-modal");
  const previewChangesBody = document.getElementById("preview-changes-body");
  const unsavedModal = document.getElementById("unsaved-modal");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function computeInitials(name) {
    const parts = (name || "CO").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  // Hydrate Sidebar & Company Preview
  const displayName = user.name || user.email.split("@")[0];
  const companyName = user.companyName || "SmartHire Partner";
  document.getElementById("sidebar-user-name").textContent = displayName;
  document.getElementById("sidebar-user-email").textContent = user.email;
  document.getElementById("sidebar-avatar").textContent = computeInitials(displayName);

  if (user.companyLogoDataUrl) {
    prevCompanyLogo.innerHTML = `<img src="${user.companyLogoDataUrl}" alt="${companyName} logo" />`;
  } else {
    prevCompanyLogo.textContent = computeInitials(companyName);
  }

  // Mobile Sidebar
  function closeSidebar() {
    sidebar.classList.remove("open");
    dashBackdrop.hidden = true;
  }
  mobileMenuBtn.addEventListener("click", () => {
    sidebar.classList.add("open");
    dashBackdrop.hidden = false;
  });
  sidebarCloseBtn.addEventListener("click", closeSidebar);
  dashBackdrop.addEventListener("click", closeSidebar);

  document.getElementById("signout-btn").addEventListener("click", () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.location.href = "login.html";
  });

  function sanitizeRichHtml(rawHtml) {
    const doc = new DOMParser().parseFromString(rawHtml || "", "text/html");
    const allowed = new Set(["B", "STRONG", "I", "EM", "U", "UL", "OL", "LI", "P", "BR", "DIV"]);
    function clean(node) {
      Array.from(node.children).forEach((el) => {
        if (!allowed.has(el.tagName)) {
          el.replaceWith(document.createTextNode(el.textContent || ""));
          return;
        }
        Array.from(el.attributes).forEach((attr) => el.removeAttribute(attr.name));
        clean(el);
      });
    }
    clean(doc.body);
    return doc.body.innerHTML.trim();
  }

  function formatSalaryDisplay() {
    const min = Number(salMinInput.value);
    const max = Number(salMaxInput.value);
    const cur = currencySelect.value;
    if (!min && !max) return "Salary range not set";
    if (cur === "INR") return `₹${min || "?"}L – ₹${max || min || "?"}L / yr`;
    const sym = cur === "USD" ? "$" : cur === "EUR" ? "€" : "£";
    return `${sym}${min || "?"}k – ${sym}${max || min || "?"}k / yr`;
  }

  function updateCurrencyLabels() {
    const cur = currencySelect.value;
    if (cur === "INR") {
      lblSalMin.textContent = "Salary minimum (LPA)";
      lblSalMax.textContent = "Salary maximum (LPA)";
    } else {
      lblSalMin.textContent = `Salary minimum (${cur} thousands/yr)`;
      lblSalMax.textContent = `Salary maximum (${cur} thousands/yr)`;
    }
  }

  function populateFormFromTarget() {
    document.getElementById("ej-page-heading").textContent = `Edit: ${targetJob.title}`;
    titleInput.value = targetJob.title || "";
    deptInput.value = targetJob.dept || "Engineering";
    statusSelect.value = STATUS_CLASSES[targetJob.status] ? targetJob.status : "Active";
    typeSelect.value = targetJob.employmentType || "Full-time";
    modeSelect.value = targetJob.workMode || "Hybrid";

    cityInput.value = targetJob.location || "Bengaluru";
    stateInput.value = targetJob.state || (cityInput.value === "Mumbai" ? "Maharashtra" : "Karnataka");
    currencySelect.value = targetJob.currency || "INR";

    const bounds = deriveSalaryBounds(targetJob);
    salMinInput.value = bounds.min;
    salMaxInput.value = bounds.max;

    richEditor.innerHTML =
      targetJob.descriptionHtml || `<p>${targetJob.summary || FALLBACK_JOB.summary}</p>`;

    const respArr = Array.isArray(targetJob.responsibilities) && targetJob.responsibilities.length
      ? targetJob.responsibilities
      : FALLBACK_JOB.responsibilities;
    respTextarea.value = respArr.join("\n");

    const qualArr = Array.isArray(targetJob.qualifications) && targetJob.qualifications.length
      ? targetJob.qualifications
      : FALLBACK_JOB.qualifications;
    qualTextarea.value = qualArr.join("\n");

    expSelect.value = ["0-2 yrs", "2-5 yrs", "5-8 yrs", "8+ yrs"].includes(targetJob.experience)
      ? targetJob.experience
      : "5-8 yrs";
    eduSelect.value = targetJob.education || FALLBACK_JOB.education;

    if (targetJob.deadline) {
      deadlineInput.value = targetJob.deadline;
    } else {
      const d = new Date();
      d.setDate(d.getDate() + 25);
      deadlineInput.value = d.toISOString().split("T")[0];
    }
    openingsInput.value = targetJob.openings || 2;

    updateCurrencyLabels();
    renderSkillChips();
    renderScreeningQuestions();
    originalSnapshot = captureSnapshot();
    updatePreview();
  }

  function captureSnapshot() {
    return {
      title: titleInput.value.trim(),
      dept: deptInput.value.trim(),
      status: statusSelect.value,
      employmentType: typeSelect.value,
      workMode: modeSelect.value,
      location: `${cityInput.value.trim()}, ${stateInput.value.trim()}`,
      salary: formatSalaryDisplay(),
      description: richEditor.innerText.trim(),
      responsibilities: respTextarea.value.trim(),
      qualifications: qualTextarea.value.trim(),
      requiredSkills: requiredSkills.join(", "),
      preferredSkills: preferredSkills.join(", "),
      experience: expSelect.value,
      education: eduSelect.value,
      deadline: deadlineInput.value,
      openings: String(openingsInput.value)
    };
  }

  function setDirty(flag) {
    isDirty = flag;
    unsavedPill.hidden = !flag;
    if (flag) successBanner.hidden = true;
  }

  function markDirty() {
    const snap = captureSnapshot();
    const changed = Object.keys(snap).some((k) => snap[k] !== originalSnapshot[k]);
    setDirty(changed);
    updatePreview();
  }

  function renderSkillChips() {
    reqChipsWrap.innerHTML = requiredSkills
      .map(
        (skill, idx) => `
        <span class="pj-skill-chip">
          <span>${skill}</span>
          <button type="button" data-remove-req-skill="${idx}" aria-label="Remove ${skill}">×</button>
        </span>
      `
      )
      .join("");

    prefChipsWrap.innerHTML = preferredSkills
      .map(
        (skill, idx) => `
        <span class="pj-skill-chip is-pref">
          <span>${skill}</span>
          <button type="button" data-remove-pref-skill="${idx}" aria-label="Remove ${skill}">×</button>
        </span>
      `
      )
      .join("");
  }

  function addSkill(list, inputEl) {
    const raw = inputEl.value.trim();
    if (!raw) return;
    raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((item) => {
        if (!list.some((existing) => existing.toLowerCase() === item.toLowerCase())) {
          list.push(item);
        }
      });
    inputEl.value = "";
    renderSkillChips();
    markDirty();
  }

  function renderScreeningQuestions() {
    if (screeningQuestions.length === 0) {
      questionsListEl.innerHTML = `<p class="field-hint">No screening questions configured.</p>`;
      return;
    }
    questionsListEl.innerHTML = screeningQuestions
      .map(
        (q, idx) => `
        <div class="pj-q-card">
          <div class="pj-q-top">
            <input
              type="text"
              value="${(q.prompt || "").replace(/"/g, "&quot;")}"
              placeholder="Enter screening question..."
              data-q-prompt="${idx}"
            />
            <button type="button" class="btn btn-ghost btn-sm" data-remove-q="${idx}" style="color:#dc2626;">Remove</button>
          </div>
          <div class="pj-q-meta">
            <div style="display:flex;align-items:center;gap:12px;">
              <select class="flow-select" style="padding:5px 10px;font-size:12px;" data-q-type="${idx}">
                <option value="text" ${q.answerType === "text" ? "selected" : ""}>Short text answer</option>
                <option value="yesno" ${q.answerType === "yesno" ? "selected" : ""}>Yes / No</option>
              </select>
              <label>
                <input type="checkbox" ${q.required ? "checked" : ""} data-q-req="${idx}" />
                <span>Required</span>
              </label>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  }

  function updatePreview() {
    prevTitle.textContent = titleInput.value.trim() || "Job Title";
    prevCompanyDept.textContent = `${companyName} • ${deptInput.value.trim() || "Department"}`;
    prevSalary.textContent = formatSalaryDisplay();
    prevLocation.textContent = `${cityInput.value.trim() || "City"}, ${stateInput.value.trim() || "State"} (${modeSelect.value})`;
    prevTypeExp.textContent = `${typeSelect.value} • ${expSelect.value}`;

    const st = statusSelect.value;
    prevStatusPill.textContent = st;
    prevStatusPill.className = `rec-status-pill ${STATUS_CLASSES[st] || "st-active"}`;

    const cleanHtml = sanitizeRichHtml(richEditor.innerHTML);
    prevDesc.innerHTML = cleanHtml || "<p>No description provided.</p>";

    const respLines = respTextarea.value.split("\n").map((l) => l.trim().replace(/^[•\-*]\s*/, "")).filter(Boolean);
    prevRespWrap.hidden = respLines.length === 0;
    prevRespList.innerHTML = respLines.map((l) => `<li>${l}</li>`).join("");

    const qualLines = qualTextarea.value.split("\n").map((l) => l.trim().replace(/^[•\-*]\s*/, "")).filter(Boolean);
    prevQualWrap.hidden = qualLines.length === 0;
    prevQualList.innerHTML = qualLines.map((l) => `<li>${l}</li>`).join("");

    prevSkillsWrap.innerHTML =
      requiredSkills.map((s) => `<span class="pj-skill-chip">${s}</span>`).join("") +
      preferredSkills.map((s) => `<span class="pj-skill-chip is-pref">${s} (Pref)</span>`).join("");

    prevEduText.textContent = `Education: ${eduSelect.value}`;
    const qCount = screeningQuestions.filter((q) => q.prompt.trim().length > 0).length;
    const dlText = deadlineInput.value
      ? new Date(deadlineInput.value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      : "No deadline";
    prevAppSettings.textContent = `Openings: ${openingsInput.value || 1} • Deadline: ${dlText} • Screening questions: ${qCount}`;
  }

  function setErr(grpId, errId, msg) {
    const grp = document.getElementById(grpId);
    const err = document.getElementById(errId);
    if (grp) grp.classList.toggle("has-error", Boolean(msg));
    if (err) err.textContent = msg;
    return !msg;
  }

  function validateSection(sec) {
    if (sec === 1) {
      return (
        setErr("grp-cjp-title", "err-cjp-title", titleInput.value.trim().length < 3 ? "Enter a clear job title." : "") &&
        setErr("grp-cjp-dept", "err-cjp-dept", deptInput.value.trim().length < 2 ? "Enter department." : "")
      );
    }
    if (sec === 2) {
      const minVal = Number(salMinInput.value);
      const maxVal = Number(salMaxInput.value);
      return (
        setErr("grp-cjp-city", "err-cjp-city", !cityInput.value.trim() ? "Enter a city." : "") &&
        setErr("grp-cjp-state", "err-cjp-state", !stateInput.value.trim() ? "Enter a state." : "") &&
        setErr("grp-cjp-sal-min", "err-cjp-sal-min", !minVal || minVal <= 0 ? "Enter valid minimum." : "") &&
        setErr("grp-cjp-sal-max", "err-cjp-sal-max", !maxVal || maxVal < minVal ? "Max must be >= minimum." : "")
      );
    }
    if (sec === 3) {
      return (
        setErr("grp-cjp-rte", "err-cjp-rte", richEditor.innerText.trim().length < 20 ? "Description must be at least 20 characters." : "") &&
        setErr("grp-cjp-resp", "err-cjp-resp", respTextarea.value.trim().length < 10 ? "List at least one responsibility." : "") &&
        setErr("grp-cjp-qual", "err-cjp-qual", qualTextarea.value.trim().length < 10 ? "List at least one qualification." : "")
      );
    }
    if (sec === 4) {
      return setErr("grp-cjp-req-skills", "err-cjp-req-skills", requiredSkills.length === 0 ? "Add at least one required skill." : "");
    }
    if (sec === 5) {
      const op = Number(openingsInput.value);
      return (
        setErr("grp-cjp-deadline", "err-cjp-deadline", !deadlineInput.value ? "Select application deadline." : "") &&
        setErr("grp-cjp-openings", "err-cjp-openings", !op || op < 1 ? "Openings must be at least 1." : "")
      );
    }
    return true;
  }

  function goToSection(sec) {
    currentSection = sec;
    [1, 2, 3, 4, 5].forEach((n) => {
      document.getElementById(`pj-sec-${n}`).hidden = n !== sec;
    });
    document.querySelectorAll("[data-pj-tab]").forEach((tab) => {
      const n = Number(tab.dataset.pjTab);
      tab.classList.toggle("active", n === sec);
      tab.classList.toggle("completed", n < sec);
      const numEl = tab.querySelector(".pj-tab-num");
      if (numEl) numEl.textContent = n < sec ? "✓" : String(n);
    });
    progressBar.setAttribute("aria-valuenow", String(sec));
    progressFill.style.width = `${sec * 20}%`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openPreviewChangesModal() {
    const snap = captureSnapshot();
    const fieldLabels = {
      title: "Job Title",
      dept: "Department",
      status: "Job Status",
      employmentType: "Employment Type",
      workMode: "Work Mode",
      location: "Location",
      salary: "Salary Range",
      description: "Job Description",
      responsibilities: "Responsibilities",
      qualifications: "Qualifications",
      requiredSkills: "Required Skills",
      preferredSkills: "Preferred Skills",
      experience: "Experience Range",
      education: "Education",
      deadline: "Application Deadline",
      openings: "Number of Openings"
    };

    const diffs = Object.keys(fieldLabels).filter((k) => snap[k] !== originalSnapshot[k]);

    if (diffs.length === 0) {
      previewChangesBody.innerHTML = `
        <div class="cs-review-section">
          <p style="font-size:13.5px;color:var(--ink-muted);">
            No field changes made yet compared to the saved requisition. Edit any section to preview updates.
          </p>
        </div>
      `;
    } else {
      previewChangesBody.innerHTML = diffs
        .map(
          (k) => `
          <div class="cs-review-section">
            <div class="cs-review-head">
              <h3>${fieldLabels[k]}</h3>
            </div>
            <div class="cs-review-grid">
              <div class="cs-review-item">
                <strong>Previous Value</strong>
                <span style="color:var(--ink-muted);text-decoration:line-through;">${originalSnapshot[k] || "Empty"}</span>
              </div>
              <div class="cs-review-item">
                <strong>Updated Value</strong>
                <span style="color:#047857;">${snap[k] || "Empty"}</span>
              </div>
            </div>
          </div>
        `
        )
        .join("");
    }
    previewModal.hidden = false;
  }

  function handleSaveChanges() {
    for (let s = 1; s <= 5; s += 1) {
      if (!validateSection(s)) {
        goToSection(s);
        showToast(`Please fix validation issues in Section ${s}.`);
        return;
      }
    }

    const updatedRecord = {
      ...targetJob,
      title: titleInput.value.trim(),
      dept: deptInput.value.trim(),
      status: statusSelect.value,
      statusClass: STATUS_CLASSES[statusSelect.value] || "st-active",
      employmentType: typeSelect.value,
      workMode: modeSelect.value,
      location: cityInput.value.trim(),
      state: stateInput.value.trim(),
      currency: currencySelect.value,
      salaryMin: Number(salMinInput.value),
      salaryMax: Number(salMaxInput.value),
      salary: formatSalaryDisplay(),
      experience: expSelect.value,
      education: eduSelect.value,
      descriptionHtml: sanitizeRichHtml(richEditor.innerHTML),
      summary: richEditor.innerText.trim(),
      responsibilities: respTextarea.value.split("\n").map((l) => l.trim()).filter(Boolean),
      qualifications: qualTextarea.value.split("\n").map((l) => l.trim()).filter(Boolean),
      requiredSkills: [...requiredSkills],
      preferredSkills: [...preferredSkills],
      deadline: deadlineInput.value,
      openings: Number(openingsInput.value) || 1,
      screeningQuestions: screeningQuestions.filter((q) => q.prompt.trim().length > 0)
    };

    targetJob = updatedRecord;
    const idx = jobsList.findIndex((j) => j.id === updatedRecord.id);
    if (idx >= 0) jobsList[idx] = updatedRecord;
    else jobsList.unshift(updatedRecord);

    try {
      localStorage.setItem(REC_JOBS_KEY, JSON.stringify(jobsList));
      const rawAct = localStorage.getItem(REC_ACTIVITY_KEY);
      const acts = rawAct ? JSON.parse(rawAct) : [];
      if (Array.isArray(acts)) {
        acts.unshift({
          actor: displayName,
          action: `updated job requisition: ${updatedRecord.title} (${updatedRecord.status})`,
          time: "Just now"
        });
        localStorage.setItem(REC_ACTIVITY_KEY, JSON.stringify(acts));
      }
    } catch (_) {}

    originalSnapshot = captureSnapshot();
    setDirty(false);
    previewModal.hidden = true;
    document.getElementById("ej-page-heading").textContent = `Edit: ${updatedRecord.title}`;
    successText.textContent = `"${updatedRecord.title}" (${updatedRecord.status}) has been updated.`;
    successBanner.hidden = false;
    showToast(`Saved changes to "${updatedRecord.title}"!`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function requestLeave(href) {
    if (!isDirty) {
      window.location.href = href;
      return;
    }
    pendingLeaveHref = href;
    unsavedModal.hidden = false;
  }

  // Unsaved Changes Browser Guard
  window.addEventListener("beforeunload", (e) => {
    if (!isDirty) return;
    e.preventDefault();
    e.returnValue = "";
  });

  // Toolbar & Form Events
  document.querySelectorAll("[data-rte-cmd]").forEach((btn) => {
    btn.addEventListener("click", () => {
      richEditor.focus();
      document.execCommand(btn.dataset.rteCmd, false, null);
      markDirty();
    });
  });

  form.addEventListener("input", markDirty);
  form.addEventListener("change", () => {
    updateCurrencyLabels();
    markDirty();
  });

  document.getElementById("add-req-skill-btn").addEventListener("click", () => addSkill(requiredSkills, reqSkillInput));
  reqSkillInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill(requiredSkills, reqSkillInput);
    }
  });

  document.getElementById("add-pref-skill-btn").addEventListener("click", () => addSkill(preferredSkills, prefSkillInput));
  prefSkillInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill(preferredSkills, prefSkillInput);
    }
  });

  document.getElementById("add-screening-q-btn").addEventListener("click", () => {
    screeningQuestions.push({ id: `sq-${Date.now()}`, prompt: "", answerType: "text", required: false });
    renderScreeningQuestions();
    setDirty(true);
    updatePreview();
  });

  questionsListEl.addEventListener("input", (e) => {
    if (e.target.dataset.qPrompt !== undefined) {
      const idx = Number(e.target.dataset.qPrompt);
      if (screeningQuestions[idx]) screeningQuestions[idx].prompt = e.target.value;
      setDirty(true);
      updatePreview();
    }
  });

  questionsListEl.addEventListener("change", (e) => {
    if (e.target.dataset.qType !== undefined) {
      const idx = Number(e.target.dataset.qType);
      if (screeningQuestions[idx]) screeningQuestions[idx].answerType = e.target.value;
      setDirty(true);
    }
    if (e.target.dataset.qReq !== undefined) {
      const idx = Number(e.target.dataset.qReq);
      if (screeningQuestions[idx]) screeningQuestions[idx].required = e.target.checked;
      setDirty(true);
    }
  });

  document.getElementById("header-preview-btn").addEventListener("click", openPreviewChangesModal);
  document.getElementById("footer-preview-btn").addEventListener("click", openPreviewChangesModal);
  document.getElementById("header-save-btn").addEventListener("click", handleSaveChanges);
  document.getElementById("modal-save-changes-btn").addEventListener("click", handleSaveChanges);
  document.getElementById("header-cancel-btn").addEventListener("click", () => requestLeave("recruiter-jobs.html"));

  document.getElementById("confirm-discard-btn").addEventListener("click", () => {
    setDirty(false);
    unsavedModal.hidden = true;
    window.location.href = pendingLeaveHref;
  });

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (link && isDirty) {
      const href = link.getAttribute("href");
      if (href && !href.startsWith("#") && !link.closest("#ej-success-banner")) {
        e.preventDefault();
        requestLeave(href);
        return;
      }
    }

    if (e.target.closest("[data-cancel-edit]")) {
      requestLeave("recruiter-jobs.html");
      return;
    }

    const tabBtn = e.target.closest("[data-pj-tab]");
    if (tabBtn) {
      goToSection(Number(tabBtn.dataset.pjTab));
      return;
    }

    const nextBtn = e.target.closest("[data-next-sec]");
    if (nextBtn) {
      if (validateSection(currentSection)) goToSection(Number(nextBtn.dataset.nextSec));
      return;
    }

    const prevBtn = e.target.closest("[data-prev-sec]");
    if (prevBtn) {
      goToSection(Number(prevBtn.dataset.prevSec));
      return;
    }

    const rmReq = e.target.closest("[data-remove-req-skill]");
    if (rmReq) {
      requiredSkills.splice(Number(rmReq.dataset.removeReqSkill), 1);
      renderSkillChips();
      markDirty();
      return;
    }

    const rmPref = e.target.closest("[data-remove-pref-skill]");
    if (rmPref) {
      preferredSkills.splice(Number(rmPref.dataset.removePrefSkill), 1);
      renderSkillChips();
      markDirty();
      return;
    }

    const rmQ = e.target.closest("[data-remove-q]");
    if (rmQ) {
      screeningQuestions.splice(Number(rmQ.dataset.removeQ), 1);
      renderScreeningQuestions();
      setDirty(true);
      updatePreview();
      return;
    }

    if (
      e.target.matches("[data-close-modal]") ||
      e.target === previewModal ||
      e.target === unsavedModal
    ) {
      previewModal.hidden = true;
      unsavedModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      previewModal.hidden = true;
      unsavedModal.hidden = true;
      closeSidebar();
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    handleSaveChanges();
  });

  populateFormFromTarget();
})();
