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

  let currentSection = 1;
  let requiredSkills = ["React", "TypeScript", "Design Systems"];
  let preferredSkills = ["Accessibility", "Web Perf"];
  let screeningQuestions = [
    {
      id: "sq-1",
      prompt: "How many years of production React & TypeScript architecture experience do you have?",
      answerType: "text",
      required: true
    },
    {
      id: "sq-2",
      prompt: "Are you comfortable joining in our Bengaluru hybrid schedule (3 days/week)?",
      answerType: "yesno",
      required: false
    }
  ];

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const dashBackdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");

  const progressBar = document.getElementById("pj-progressbar");
  const progressFill = document.getElementById("pj-progress-fill");
  const form = document.getElementById("create-job-form");

  // Inputs
  const titleInput = document.getElementById("cjp-title");
  const deptInput = document.getElementById("cjp-dept");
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
  const prevStatusLabel = document.getElementById("prev-status-label");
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

  // Hydrate Sidebar & Company Preview Identity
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

  // Default deadline to +30 days
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 30);
  deadlineInput.value = futureDate.toISOString().split("T")[0];
  cityInput.value = (user.hq || "Bengaluru").split(",")[0].trim();
  stateInput.value = (user.hq && user.hq.includes(",")) ? user.hq.split(",")[1].trim() : "Karnataka";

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

  // Safe HTML Sanitizer for Rich Text Preview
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
    if (cur === "INR") {
      return `₹${min || "?"}L – ₹${max || min || "?"}L / yr`;
    }
    const sym = cur === "USD" ? "$" : cur === "EUR" ? "€" : "£";
    return `${sym}${min || "?"}k – ${sym}${max || min || "?"}k / yr`;
  }

  function updateCurrencyLabels() {
    const cur = currencySelect.value;
    if (cur === "INR") {
      lblSalMin.textContent = "Salary minimum (LPA)";
      lblSalMax.textContent = "Salary maximum (LPA)";
      salMinInput.placeholder = "e.g. 32";
      salMaxInput.placeholder = "e.g. 48";
    } else {
      lblSalMin.textContent = `Salary minimum (${cur} thousands/yr)`;
      lblSalMax.textContent = `Salary maximum (${cur} thousands/yr)`;
      salMinInput.placeholder = "e.g. 90";
      salMaxInput.placeholder = "e.g. 130";
    }
  }

  // Render Skill Chips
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
    updatePreview();
  }

  // Render Screening Questions
  function renderScreeningQuestions() {
    if (screeningQuestions.length === 0) {
      questionsListEl.innerHTML = `<p class="field-hint">No screening questions added yet. Click "+ Add Question" to include custom candidate prompts.</p>`;
      return;
    }

    questionsListEl.innerHTML = screeningQuestions
      .map(
        (q, idx) => `
        <div class="pj-q-card">
          <div class="pj-q-top">
            <input
              type="text"
              value="${q.prompt.replace(/"/g, "&quot;")}"
              placeholder="Enter screening question..."
              data-q-prompt="${idx}"
              aria-label="Screening question ${idx + 1}"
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

  // Live Job Preview Updater
  function updatePreview() {
    const titleVal = titleInput.value.trim() || "Job Title Preview";
    const deptVal = deptInput.value.trim() || "Department";
    const cityVal = cityInput.value.trim() || "City";
    const stateVal = stateInput.value.trim();
    const locDisplay = stateVal ? `${cityVal}, ${stateVal}` : cityVal;

    prevTitle.textContent = titleVal;
    prevCompanyDept.textContent = `${companyName} • ${deptVal}`;
    prevSalary.textContent = formatSalaryDisplay();
    prevLocation.textContent = `${locDisplay} (${modeSelect.value})`;
    prevTypeExp.textContent = `${typeSelect.value} • ${expSelect.value}`;

    const sanitizedHtml = sanitizeRichHtml(richEditor.innerHTML);
    prevDesc.innerHTML =
      sanitizedHtml && richEditor.innerText.trim().length > 0
        ? sanitizedHtml
        : "Start typing in Section 3 to preview your formatted role overview here.";

    const respLines = respTextarea.value
      .split("\n")
      .map((l) => l.trim().replace(/^[•\-*]\s*/, ""))
      .filter(Boolean);
    prevRespWrap.hidden = respLines.length === 0;
    prevRespList.innerHTML = respLines.map((l) => `<li>${l}</li>`).join("");

    const qualLines = qualTextarea.value
      .split("\n")
      .map((l) => l.trim().replace(/^[•\-*]\s*/, ""))
      .filter(Boolean);
    prevQualWrap.hidden = qualLines.length === 0;
    prevQualList.innerHTML = qualLines.map((l) => `<li>${l}</li>`).join("");

    const reqHtml = requiredSkills.map((s) => `<span class="pj-skill-chip">${s}</span>`).join("");
    const prefHtml = preferredSkills.map((s) => `<span class="pj-skill-chip is-pref">${s} (Pref)</span>`).join("");
    prevSkillsWrap.innerHTML =
      reqHtml || prefHtml
        ? `${reqHtml}${prefHtml}`
        : `<span class="field-hint">Add required skills in Section 4.</span>`;

    prevEduText.textContent = `Education: ${eduSelect.value}`;

    const qCount = screeningQuestions.filter((q) => q.prompt.trim().length > 0).length;
    const dlText = deadlineInput.value
      ? new Date(deadlineInput.value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      : "No deadline";
    prevAppSettings.textContent = `Openings: ${openingsInput.value || 1} • Deadline: ${dlText} • Screening questions: ${qCount}`;
  }

  // Error Helpers
  function setErr(grpId, errId, msg) {
    const grp = document.getElementById(grpId);
    const err = document.getElementById(errId);
    if (grp) grp.classList.toggle("has-error", Boolean(msg));
    if (err) err.textContent = msg;
    return !msg;
  }

  function validateSection(sec) {
    if (sec === 1) {
      const okTitle = setErr("grp-cjp-title", "err-cjp-title", titleInput.value.trim().length < 3 ? "Enter a clear job title (min 3 characters)." : "");
      const okDept = setErr("grp-cjp-dept", "err-cjp-dept", deptInput.value.trim().length < 2 ? "Enter the hiring department." : "");
      return okTitle && okDept;
    }
    if (sec === 2) {
      const okCity = setErr("grp-cjp-city", "err-cjp-city", !cityInput.value.trim() ? "Enter a city." : "");
      const okState = setErr("grp-cjp-state", "err-cjp-state", !stateInput.value.trim() ? "Enter a state." : "");
      const minVal = Number(salMinInput.value);
      const maxVal = Number(salMaxInput.value);
      const okMin = setErr("grp-cjp-sal-min", "err-cjp-sal-min", !minVal || minVal <= 0 ? "Enter minimum salary." : "");
      const okMax = setErr(
        "grp-cjp-sal-max",
        "err-cjp-sal-max",
        !maxVal || maxVal <= 0 ? "Enter maximum salary." : minVal && maxVal < minVal ? "Maximum must be >= minimum." : ""
      );
      return okCity && okState && okMin && okMax;
    }
    if (sec === 3) {
      const okRte = setErr(
        "grp-cjp-rte",
        "err-cjp-rte",
        richEditor.innerText.trim().length < 25 ? "Write at least 25 characters in the job description." : ""
      );
      const okResp = setErr(
        "grp-cjp-resp",
        "err-cjp-resp",
        respTextarea.value.trim().length < 10 ? "List at least one key responsibility." : ""
      );
      const okQual = setErr(
        "grp-cjp-qual",
        "err-cjp-qual",
        qualTextarea.value.trim().length < 10 ? "List at least one qualification." : ""
      );
      return okRte && okResp && okQual;
    }
    if (sec === 4) {
      return setErr(
        "grp-cjp-req-skills",
        "err-cjp-req-skills",
        requiredSkills.length === 0 ? "Add at least one required skill." : ""
      );
    }
    if (sec === 5) {
      const today = new Date().toISOString().split("T")[0];
      const okDate = setErr(
        "grp-cjp-deadline",
        "err-cjp-deadline",
        !deadlineInput.value ? "Select an application deadline." : deadlineInput.value < today ? "Deadline cannot be in the past." : ""
      );
      const opVal = Number(openingsInput.value);
      const okOpen = setErr(
        "grp-cjp-openings",
        "err-cjp-openings",
        !opVal || opVal < 1 ? "Number of openings must be at least 1." : ""
      );
      return okDate && okOpen;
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

    const pct = sec * 20;
    progressBar.setAttribute("aria-valuenow", String(sec));
    progressFill.style.width = `${pct}%`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Persist Job Posting (Draft or Active)
  function savePosting(status) {
    const todayLabel = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    const record = {
      id: `rj-${Date.now()}`,
      title: titleInput.value.trim(),
      dept: deptInput.value.trim() || "Engineering",
      location: cityInput.value.trim() || "Bengaluru",
      state: stateInput.value.trim(),
      workMode: modeSelect.value,
      employmentType: typeSelect.value,
      currency: currencySelect.value,
      salaryMin: Number(salMinInput.value) || 0,
      salaryMax: Number(salMaxInput.value) || 0,
      salary: formatSalaryDisplay(),
      experience: expSelect.value,
      education: eduSelect.value,
      descriptionHtml: sanitizeRichHtml(richEditor.innerHTML),
      summary: richEditor.innerText.trim() || "New role opening.",
      responsibilities: respTextarea.value.split("\n").map((l) => l.trim()).filter(Boolean),
      qualifications: qualTextarea.value.split("\n").map((l) => l.trim()).filter(Boolean),
      requiredSkills: [...requiredSkills],
      preferredSkills: [...preferredSkills],
      deadline: deadlineInput.value,
      openings: Number(openingsInput.value) || 1,
      screeningQuestions: screeningQuestions.filter((q) => q.prompt.trim().length > 0),
      applicants: 0,
      shortlisted: 0,
      postedDate: todayLabel,
      daysAgo: 0,
      status,
      statusClass: status === "Draft" ? "st-draft" : "st-active"
    };

    try {
      const rawJobs = localStorage.getItem(REC_JOBS_KEY);
      const list = rawJobs ? JSON.parse(rawJobs) : [];
      const nextList = Array.isArray(list) ? [record, ...list] : [record];
      localStorage.setItem(REC_JOBS_KEY, JSON.stringify(nextList));

      if (status === "Active") {
        const rawAct = localStorage.getItem(REC_ACTIVITY_KEY);
        const acts = rawAct ? JSON.parse(rawAct) : [];
        if (Array.isArray(acts)) {
          acts.unshift({
            actor: displayName,
            action: `published new job posting: ${record.title}`,
            time: "Just now"
          });
          localStorage.setItem(REC_ACTIVITY_KEY, JSON.stringify(acts));
        }
      }
    } catch (_) {}

    return record;
  }

  function handleSaveDraft() {
    if (titleInput.value.trim().length < 3) {
      goToSection(1);
      validateSection(1);
      titleInput.focus();
      showToast("Enter a job title before saving a draft.");
      return;
    }
    const saved = savePosting("Draft");
    prevStatusLabel.textContent = "Saved as Draft";
    showToast(`Draft "${saved.title}" saved to Manage Jobs.`);
  }

  function handlePublish() {
    for (let s = 1; s <= 5; s += 1) {
      if (!validateSection(s)) {
        goToSection(s);
        showToast(`Please complete required fields in Section ${s}.`);
        return;
      }
    }

    const published = savePosting("Active");
    prevStatusLabel.textContent = "Published ✓";
    showToast(`Published "${published.title}"! Redirecting to Job Management...`);
    setTimeout(() => {
      window.location.href = "recruiter-jobs.html";
    }, 550);
  }

  // Rich Text Editor Commands
  document.querySelectorAll("[data-rte-cmd]").forEach((btn) => {
    btn.addEventListener("click", () => {
      richEditor.focus();
      document.execCommand(btn.dataset.rteCmd, false, null);
      updatePreview();
    });
  });

  // Live Input Sync
  form.addEventListener("input", () => {
    updatePreview();
  });
  currencySelect.addEventListener("change", () => {
    updateCurrencyLabels();
    updatePreview();
  });
  [typeSelect, modeSelect, expSelect, eduSelect].forEach((sel) =>
    sel.addEventListener("change", updatePreview)
  );

  // Skill Adders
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

  // Screening Questions Events
  document.getElementById("add-screening-q-btn").addEventListener("click", () => {
    screeningQuestions.push({
      id: `sq-${Date.now()}`,
      prompt: "",
      answerType: "text",
      required: false
    });
    renderScreeningQuestions();
    updatePreview();
  });

  questionsListEl.addEventListener("input", (e) => {
    if (e.target.dataset.qPrompt !== undefined) {
      const idx = Number(e.target.dataset.qPrompt);
      if (screeningQuestions[idx]) screeningQuestions[idx].prompt = e.target.value;
      updatePreview();
    }
  });

  questionsListEl.addEventListener("change", (e) => {
    if (e.target.dataset.qType !== undefined) {
      const idx = Number(e.target.dataset.qType);
      if (screeningQuestions[idx]) screeningQuestions[idx].answerType = e.target.value;
    }
    if (e.target.dataset.qReq !== undefined) {
      const idx = Number(e.target.dataset.qReq);
      if (screeningQuestions[idx]) screeningQuestions[idx].required = e.target.checked;
    }
  });

  // Delegation for Tabs, Next/Back, Skills Remove, Questions Remove, Save Draft
  document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest("[data-pj-tab]");
    if (tabBtn) {
      goToSection(Number(tabBtn.dataset.pjTab));
      return;
    }

    const nextBtn = e.target.closest("[data-next-sec]");
    if (nextBtn) {
      const next = Number(nextBtn.dataset.nextSec);
      if (validateSection(currentSection)) {
        goToSection(next);
      }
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
      updatePreview();
      return;
    }

    const rmPref = e.target.closest("[data-remove-pref-skill]");
    if (rmPref) {
      preferredSkills.splice(Number(rmPref.dataset.removePrefSkill), 1);
      renderSkillChips();
      updatePreview();
      return;
    }

    const rmQ = e.target.closest("[data-remove-q]");
    if (rmQ) {
      screeningQuestions.splice(Number(rmQ.dataset.removeQ), 1);
      renderScreeningQuestions();
      updatePreview();
      return;
    }

    if (e.target.closest("[data-save-draft]")) {
      handleSaveDraft();
    }
  });

  document.getElementById("header-save-draft-btn").addEventListener("click", handleSaveDraft);
  document.getElementById("header-publish-btn").addEventListener("click", handlePublish);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    handlePublish();
  });

  updateCurrencyLabels();
  renderSkillChips();
  renderScreeningQuestions();
  updatePreview();
})();
