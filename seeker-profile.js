(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const ACCOUNTS_STORAGE_KEY = "smarthire_accounts_v1";

  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user || user.accountType !== "seeker") {
    window.location.href = "login.html";
    return;
  }

  // Hydrate structured profile defaults cleanly from existing user data
  const profile = {
    name: user.name || "Ananya Deshmukh",
    email: user.email || "ananya@tech.in",
    phone: (user.phone || "+91 9876543210").replace(/^\+?91\s*/, ""),
    city: user.location || user.city || "Bengaluru, Karnataka",
    photoDataUrl: user.photoDataUrl || "",
    headline:
      user.headline ||
      `${user.designation || "Staff Frontend Engineer"} • React, TypeScript & Design Systems`,
    about:
      user.about ||
      "Frontend engineer with 7+ years building accessible, high-performance fintech and consumer web platforms across India. Passionate about component architecture, Core Web Vitals, and mentoring product squads.",
    workExperience: Array.isArray(user.workExperience)
      ? user.workExperience
      : [
          {
            role: user.designation || "Senior Frontend Engineer",
            company: "FinStack India Pvt. Ltd.",
            duration: "2022 – Present",
            summary:
              "Led checkout UI performance optimization and shared React/TypeScript component library across 8 product squads."
          },
          {
            role: "Software Engineer II",
            company: "CloudCart Technologies",
            duration: "2019 – 2022",
            summary:
              "Built merchant analytics dashboards and real-time order tracking interfaces."
          }
        ],
    educationList: Array.isArray(user.educationList)
      ? user.educationList
      : [
          {
            degree: user.education || "B.Tech in Computer Science & Engineering",
            institution: "NIT Surathkal",
            year: "2019"
          }
        ],
    technicalSkills:
      user.skills || "React, TypeScript, Design Systems, JavaScript, Node.js, CSS",
    softSkills:
      user.softSkills || "Technical Mentoring, Cross-Functional Collaboration, System Thinking",
    certifications: Array.isArray(user.certifications)
      ? user.certifications
      : [
          {
            name: "AWS Certified Solutions Architect – Associate",
            issuer: "Amazon Web Services",
            year: "2024"
          }
        ],
    languages: Array.isArray(user.languages)
      ? user.languages
      : [
          { name: "English", proficiency: "Fluent" },
          { name: "Hindi", proficiency: "Native" },
          { name: "Marathi", proficiency: "Native" }
        ],
    preferredLocations:
      user.preferredLocations || "Bengaluru, Pune, Remote India",
    workMode: user.workMode || "Hybrid",
    expectedSalary: user.expectedSalary || "₹32L – ₹48L / yr",
    currentSalary: user.currentSalary || "₹28L / yr",
    noticePeriod: user.noticePeriod || "30 days",
    visibility: user.visibility || "stealth",
    blockedDomains: user.blockedDomains || "finstack.in"
  };

  const editingSection = new Set();
  const recentlySaved = new Set();

  const sidebar = document.getElementById("dash-sidebar");
  const backdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");
  const stackEl = document.getElementById("profile-sections-stack");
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

  function computeInitials(name) {
    const parts = (name || "SH").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function syncSidebarUser() {
    document.getElementById("sidebar-user-name").textContent = profile.name;
    document.getElementById("sidebar-user-email").textContent = profile.email;
    const avatar = document.getElementById("sidebar-avatar");
    if (profile.photoDataUrl) {
      avatar.innerHTML = `<img src="${profile.photoDataUrl}" alt="${profile.name}" />`;
    } else {
      avatar.textContent = computeInitials(profile.name);
    }
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    backdrop.hidden = true;
  }

  mobileMenuBtn.addEventListener("click", () => {
    sidebar.classList.add("open");
    backdrop.hidden = false;
  });
  sidebarCloseBtn.addEventListener("click", closeSidebar);
  backdrop.addEventListener("click", closeSidebar);

  document.getElementById("signout-btn").addEventListener("click", () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.location.href = "login.html";
  });

  function persistProfile() {
    const updatedUser = {
      ...user,
      accountType: "seeker",
      name: profile.name,
      email: profile.email,
      phone: `+91 ${profile.phone}`,
      location: profile.city,
      city: profile.city,
      photoDataUrl: profile.photoDataUrl,
      headline: profile.headline,
      about: profile.about,
      workExperience: profile.workExperience,
      educationList: profile.educationList,
      skills: profile.technicalSkills,
      softSkills: profile.softSkills,
      certifications: profile.certifications,
      languages: profile.languages,
      preferredLocations: profile.preferredLocations,
      workMode: profile.workMode,
      expectedSalary: profile.expectedSalary,
      currentSalary: profile.currentSalary,
      noticePeriod: profile.noticePeriod,
      visibility: profile.visibility,
      blockedDomains: profile.blockedDomains
    };

    user = updatedUser;
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updatedUser));
      const rawAcc = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (rawAcc) {
        const list = JSON.parse(rawAcc);
        if (Array.isArray(list)) {
          const next = list.map((a) =>
            a.email.toLowerCase() === updatedUser.email.toLowerCase()
              ? { ...a, ...updatedUser, password: a.password }
              : a
          );
          localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(next));
        }
      }
    } catch (_) {}
  }

  // Profile Completion Calculator across all 11 sections
  function renderCompletion() {
    const checks = [
      { label: "Personal info & photo", done: Boolean(profile.name && profile.city && profile.photoDataUrl) },
      { label: "Headline", done: Boolean(profile.headline.trim()) },
      { label: "About me", done: Boolean(profile.about.trim()) },
      { label: "Work experience", done: profile.workExperience.length > 0 },
      { label: "Education", done: profile.educationList.length > 0 },
      { label: "Skills", done: Boolean(profile.technicalSkills.trim()) },
      { label: "Certifications", done: profile.certifications.length > 0 },
      { label: "Languages", done: profile.languages.length > 0 },
      { label: "Preferred locations", done: Boolean(profile.preferredLocations.trim()) },
      { label: "Salary expectations", done: Boolean(profile.expectedSalary.trim()) },
      { label: "Visibility", done: Boolean(profile.visibility) }
    ];

    const doneCount = checks.filter((c) => c.done).length;
    const pct = Math.round((doneCount / checks.length) * 100);
    document.getElementById("prof-completion-pct").textContent = `${pct}%`;
    document.getElementById("prof-completion-fill").style.width = `${pct}%`;
    document.getElementById("prof-completion-hint").textContent =
      pct === 100
        ? "All 11 profile sections completed ✓"
        : `${doneCount} of ${checks.length} sections complete`;

    document.getElementById("prof-completion-checklist").innerHTML = checks
      .map(
        (c) => `
        <span class="check-pill ${c.done ? "done" : "pending"}">
          <span>${c.done ? "✓" : "○"}</span>
          <span>${c.label}</span>
        </span>
      `
      )
      .join("");
  }

  function markSaved(sectionKey, label) {
    editingSection.delete(sectionKey);
    recentlySaved.add(sectionKey);
    persistProfile();
    syncSidebarUser();
    renderCompletion();
    renderAllSections();
    showToast(`${label} saved successfully.`);
    setTimeout(() => {
      recentlySaved.delete(sectionKey);
      const pill = document.getElementById(`saved-pill-${sectionKey}`);
      if (pill) pill.hidden = true;
    }, 3500);
  }

  function cardWrapper(key, title, bodyHtml) {
    const isEditing = editingSection.has(key);
    const isSaved = recentlySaved.has(key);
    return `
      <section class="prof-card ${isEditing ? "is-editing" : ""}" id="section-${key}" aria-label="${title}">
        <div class="prof-card-head">
          <div class="prof-title-wrap">
            <h2>${title}</h2>
            <span class="prof-saved-pill" id="saved-pill-${key}" ${isSaved ? "" : "hidden"}>Saved ✓</span>
          </div>
          ${
            !isEditing
              ? `<button type="button" class="btn btn-outline btn-sm" data-edit-section="${key}">Edit</button>`
              : ""
          }
        </div>
        ${bodyHtml}
      </section>
    `;
  }

  // 1. Personal Info + Photo
  function buildPersonalSection() {
    if (!editingSection.has("personal")) {
      const avatarHtml = profile.photoDataUrl
        ? `<img src="${profile.photoDataUrl}" alt="${profile.name}" />`
        : `<span>${computeInitials(profile.name)}</span>`;
      return cardWrapper(
        "personal",
        "Profile Photo & Personal Information",
        `
        <div class="personal-view-row">
          <div class="avatar-preview-circle">${avatarHtml}</div>
          <div class="personal-meta-grid">
            <div class="personal-meta-item"><span>Full Name</span><strong>${profile.name}</strong></div>
            <div class="personal-meta-item"><span>Email Address</span><strong>${profile.email}</strong></div>
            <div class="personal-meta-item"><span>Mobile Number</span><strong class="mono">+91 ${profile.phone}</strong></div>
            <div class="personal-meta-item"><span>Current City</span><strong>${profile.city}</strong></div>
          </div>
        </div>
        `
      );
    }

    const avatarHtml = profile.photoDataUrl
      ? `<img src="${profile.photoDataUrl}" alt="${profile.name}" />`
      : `<span>${computeInitials(profile.name)}</span>`;

    return cardWrapper(
      "personal",
      "Profile Photo & Personal Information",
      `
      <form class="prof-edit-form" id="form-personal" novalidate>
        <div class="photo-upload-row">
          <div class="avatar-preview-circle" id="edit-avatar-circle">${avatarHtml}</div>
          <div class="photo-upload-actions">
            <div class="photo-btn-group">
              <label for="edit-photo-input" class="btn btn-outline btn-sm" style="cursor:pointer;">Upload Photo</label>
              <button type="button" class="btn btn-ghost btn-sm" id="edit-remove-photo" ${profile.photoDataUrl ? "" : "hidden"}>Remove</button>
            </div>
            <input type="file" id="edit-photo-input" accept="image/png,image/jpeg,image/webp" class="sr-only" />
            <span class="field-hint">PNG, JPG, or WEBP up to 5 MB</span>
            <p class="field-error" id="err-p-photo"></p>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group" id="grp-p-name">
            <label for="inp-p-name">Full name</label>
            <input type="text" id="inp-p-name" value="${escapeAttr(profile.name)}" required />
            <p class="field-error" id="err-p-name"></p>
          </div>
          <div class="form-group" id="grp-p-email">
            <label for="inp-p-email">Email address</label>
            <input type="email" id="inp-p-email" value="${escapeAttr(profile.email)}" required />
            <p class="field-error" id="err-p-email"></p>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group" id="grp-p-phone">
            <label for="inp-p-phone">Mobile number</label>
            <div class="phone-input-wrap">
              <span class="phone-prefix">🇮🇳 +91</span>
              <input type="tel" id="inp-p-phone" maxlength="12" value="${escapeAttr(profile.phone)}" required />
            </div>
            <p class="field-error" id="err-p-phone"></p>
          </div>
          <div class="form-group" id="grp-p-city">
            <label for="inp-p-city">Current city</label>
            <input type="text" id="inp-p-city" value="${escapeAttr(profile.city)}" required />
            <p class="field-error" id="err-p-city"></p>
          </div>
        </div>

        <div class="prof-edit-actions">
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-section="personal">Cancel</button>
        </div>
      </form>
      `
    );
  }

  // 2. Professional Headline
  function buildHeadlineSection() {
    if (!editingSection.has("headline")) {
      return cardWrapper(
        "headline",
        "Professional Headline",
        `<p class="headline-display">${profile.headline}</p>`
      );
    }
    return cardWrapper(
      "headline",
      "Professional Headline",
      `
      <form class="prof-edit-form" id="form-headline" novalidate>
        <div class="form-group" id="grp-headline">
          <label for="inp-headline">Headline (max 120 chars)</label>
          <input type="text" id="inp-headline" maxlength="120" value="${escapeAttr(profile.headline)}" required />
          <p class="field-error" id="err-headline"></p>
        </div>
        <div class="prof-edit-actions">
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-section="headline">Cancel</button>
        </div>
      </form>
      `
    );
  }

  // 3. About Me
  function buildAboutSection() {
    if (!editingSection.has("about")) {
      return cardWrapper(
        "about",
        "About Me",
        `<div class="prof-view-body"><p>${profile.about}</p></div>`
      );
    }
    return cardWrapper(
      "about",
      "About Me",
      `
      <form class="prof-edit-form" id="form-about" novalidate>
        <div class="form-group" id="grp-about">
          <label for="inp-about">Career summary (min 20 characters)</label>
          <textarea id="inp-about" rows="4" maxlength="800" class="flow-textarea" required>${escapeHtml(profile.about)}</textarea>
          <p class="field-error" id="err-about"></p>
        </div>
        <div class="prof-edit-actions">
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-section="about">Cancel</button>
        </div>
      </form>
      `
    );
  }

  // 4. Work Experience
  function buildExperienceSection() {
    if (!editingSection.has("experience")) {
      const itemsHtml = profile.workExperience.length
        ? profile.workExperience
            .map(
              (exp) => `
            <div class="prof-entry-item">
              <div class="prof-entry-top">
                <div>
                  <h3>${exp.role}</h3>
                  <div class="prof-entry-sub">${exp.company}</div>
                </div>
                <span class="prof-entry-date">${exp.duration}</span>
              </div>
              ${exp.summary ? `<p class="prof-entry-desc">${exp.summary}</p>` : ""}
            </div>
          `
            )
            .join("")
        : `<p class="prof-view-body">No work experience added yet.</p>`;

      return cardWrapper("experience", "Work Experience", `<div class="prof-entries-list">${itemsHtml}</div>`);
    }

    const editorsHtml = profile.workExperience
      .map(
        (exp, idx) => `
        <div class="entry-editor-box" data-exp-row="${idx}">
          <div class="entry-editor-head">
            <span>Role #${idx + 1}</span>
            <button type="button" class="remove-entry-btn" data-remove-exp="${idx}">Remove</button>
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label>Job title</label>
              <input type="text" class="exp-role-inp" value="${escapeAttr(exp.role)}" required />
            </div>
            <div class="form-group">
              <label>Company</label>
              <input type="text" class="exp-company-inp" value="${escapeAttr(exp.company)}" required />
            </div>
          </div>
          <div class="form-group">
            <label>Duration</label>
            <input type="text" class="exp-duration-inp" placeholder="e.g. 2022 – Present" value="${escapeAttr(exp.duration)}" required />
          </div>
          <div class="form-group">
            <label>Key achievements (Optional)</label>
            <textarea rows="2" class="flow-textarea exp-summary-inp">${escapeHtml(exp.summary || "")}</textarea>
          </div>
        </div>
      `
      )
      .join("");

    return cardWrapper(
      "experience",
      "Work Experience",
      `
      <form class="prof-edit-form" id="form-experience" novalidate>
        <div class="prof-entries-list" id="exp-editor-list">${editorsHtml}</div>
        <div>
          <button type="button" class="btn btn-outline btn-sm" id="add-exp-btn">+ Add Experience</button>
        </div>
        <p class="field-error" id="err-experience"></p>
        <div class="prof-edit-actions">
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-section="experience">Cancel</button>
        </div>
      </form>
      `
    );
  }

  // 5. Education
  function buildEducationSection() {
    if (!editingSection.has("education")) {
      const itemsHtml = profile.educationList.length
        ? profile.educationList
            .map(
              (ed) => `
            <div class="prof-entry-item">
              <div class="prof-entry-top">
                <div>
                  <h3>${ed.degree}</h3>
                  <div class="prof-entry-sub">${ed.institution}</div>
                </div>
                <span class="prof-entry-date">${ed.year}</span>
              </div>
            </div>
          `
            )
            .join("")
        : `<p class="prof-view-body">No education details added yet.</p>`;
      return cardWrapper("education", "Education", `<div class="prof-entries-list">${itemsHtml}</div>`);
    }

    const editorsHtml = profile.educationList
      .map(
        (ed, idx) => `
        <div class="entry-editor-box" data-ed-row="${idx}">
          <div class="entry-editor-head">
            <span>Education #${idx + 1}</span>
            <button type="button" class="remove-entry-btn" data-remove-ed="${idx}">Remove</button>
          </div>
          <div class="form-group">
            <label>Degree / Program</label>
            <input type="text" class="ed-degree-inp" value="${escapeAttr(ed.degree)}" required />
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label>Institution</label>
              <input type="text" class="ed-inst-inp" value="${escapeAttr(ed.institution)}" required />
            </div>
            <div class="form-group">
              <label>Graduation Year</label>
              <input type="text" class="ed-year-inp" value="${escapeAttr(ed.year)}" required />
            </div>
          </div>
        </div>
      `
      )
      .join("");

    return cardWrapper(
      "education",
      "Education",
      `
      <form class="prof-edit-form" id="form-education" novalidate>
        <div class="prof-entries-list" id="ed-editor-list">${editorsHtml}</div>
        <div>
          <button type="button" class="btn btn-outline btn-sm" id="add-ed-btn">+ Add Education</button>
        </div>
        <p class="field-error" id="err-education"></p>
        <div class="prof-edit-actions">
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-section="education">Cancel</button>
        </div>
      </form>
      `
    );
  }

  // 6. Technical & Soft Skills
  function buildSkillsSection() {
    const techList = profile.technicalSkills.split(",").map((s) => s.trim()).filter(Boolean);
    const softList = profile.softSkills.split(",").map((s) => s.trim()).filter(Boolean);

    if (!editingSection.has("skills")) {
      return cardWrapper(
        "skills",
        "Technical & Soft Skills",
        `
        <div class="skills-split-view">
          <div>
            <span class="skills-sub-label">Technical Skills</span>
            <div class="pill-cloud">
              ${techList.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
            </div>
          </div>
          <div>
            <span class="skills-sub-label">Soft Skills</span>
            <div class="pill-cloud">
              ${softList.map((s) => `<span class="soft-skill-tag">${s}</span>`).join("")}
            </div>
          </div>
        </div>
        `
      );
    }

    return cardWrapper(
      "skills",
      "Technical & Soft Skills",
      `
      <form class="prof-edit-form" id="form-skills" novalidate>
        <div class="form-group" id="grp-tech-skills">
          <label for="inp-tech-skills">Technical skills (comma-separated)</label>
          <input type="text" id="inp-tech-skills" value="${escapeAttr(profile.technicalSkills)}" required />
          <p class="field-error" id="err-tech-skills"></p>
        </div>
        <div class="form-group" id="grp-soft-skills">
          <label for="inp-soft-skills">Soft skills (comma-separated)</label>
          <input type="text" id="inp-soft-skills" value="${escapeAttr(profile.softSkills)}" />
        </div>
        <div class="prof-edit-actions">
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-section="skills">Cancel</button>
        </div>
      </form>
      `
    );
  }

  // 7. Certifications
  function buildCertificationsSection() {
    if (!editingSection.has("certifications")) {
      const itemsHtml = profile.certifications.length
        ? profile.certifications
            .map(
              (c) => `
            <div class="prof-entry-item">
              <div class="prof-entry-top">
                <div>
                  <h3>${c.name}</h3>
                  <div class="prof-entry-sub">${c.issuer}</div>
                </div>
                <span class="prof-entry-date">${c.year}</span>
              </div>
            </div>
          `
            )
            .join("")
        : `<p class="prof-view-body">No certifications added yet.</p>`;
      return cardWrapper("certifications", "Certifications", `<div class="prof-entries-list">${itemsHtml}</div>`);
    }

    const editorsHtml = profile.certifications
      .map(
        (c, idx) => `
        <div class="entry-editor-box" data-cert-row="${idx}">
          <div class="entry-editor-head">
            <span>Certification #${idx + 1}</span>
            <button type="button" class="remove-entry-btn" data-remove-cert="${idx}">Remove</button>
          </div>
          <div class="form-group">
            <label>Certification name</label>
            <input type="text" class="cert-name-inp" value="${escapeAttr(c.name)}" required />
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label>Issuing organization</label>
              <input type="text" class="cert-issuer-inp" value="${escapeAttr(c.issuer)}" required />
            </div>
            <div class="form-group">
              <label>Year</label>
              <input type="text" class="cert-year-inp" value="${escapeAttr(c.year)}" required />
            </div>
          </div>
        </div>
      `
      )
      .join("");

    return cardWrapper(
      "certifications",
      "Certifications",
      `
      <form class="prof-edit-form" id="form-certifications" novalidate>
        <div class="prof-entries-list" id="cert-editor-list">${editorsHtml}</div>
        <div>
          <button type="button" class="btn btn-outline btn-sm" id="add-cert-btn">+ Add Certification</button>
        </div>
        <p class="field-error" id="err-certifications"></p>
        <div class="prof-edit-actions">
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-section="certifications">Cancel</button>
        </div>
      </form>
      `
    );
  }

  // 8. Languages
  function buildLanguagesSection() {
    if (!editingSection.has("languages")) {
      const pills = profile.languages.length
        ? profile.languages
            .map((l) => `<span class="skill-tag">${l.name} (${l.proficiency})</span>`)
            .join("")
        : `<p class="prof-view-body">No languages added yet.</p>`;
      return cardWrapper("languages", "Languages", `<div class="pill-cloud">${pills}</div>`);
    }

    const editorsHtml = profile.languages
      .map(
        (l, idx) => `
        <div class="entry-editor-box" data-lang-row="${idx}">
          <div class="entry-editor-head">
            <span>Language #${idx + 1}</span>
            <button type="button" class="remove-entry-btn" data-remove-lang="${idx}">Remove</button>
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label>Language</label>
              <input type="text" class="lang-name-inp" value="${escapeAttr(l.name)}" required />
            </div>
            <div class="form-group">
              <label>Proficiency</label>
              <select class="flow-select lang-prof-inp">
                ${["Native", "Fluent", "Conversational", "Basic"]
                  .map((lvl) => `<option value="${lvl}" ${l.proficiency === lvl ? "selected" : ""}>${lvl}</option>`)
                  .join("")}
              </select>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    return cardWrapper(
      "languages",
      "Languages",
      `
      <form class="prof-edit-form" id="form-languages" novalidate>
        <div class="prof-entries-list" id="lang-editor-list">${editorsHtml}</div>
        <div>
          <button type="button" class="btn btn-outline btn-sm" id="add-lang-btn">+ Add Language</button>
        </div>
        <p class="field-error" id="err-languages"></p>
        <div class="prof-edit-actions">
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-section="languages">Cancel</button>
        </div>
      </form>
      `
    );
  }

  // 9. Preferred Job Locations
  function buildLocationsSection() {
    const locs = profile.preferredLocations.split(",").map((s) => s.trim()).filter(Boolean);
    if (!editingSection.has("locations")) {
      return cardWrapper(
        "locations",
        "Preferred Job Locations",
        `
        <div class="prof-view-body">
          <div class="pill-cloud" style="margin-bottom: 10px;">
            ${locs.map((l) => `<span class="skill-tag">${l}</span>`).join("")}
          </div>
          <span>Preferred work mode: <strong>${profile.workMode}</strong></span>
        </div>
        `
      );
    }

    return cardWrapper(
      "locations",
      "Preferred Job Locations",
      `
      <form class="prof-edit-form" id="form-locations" novalidate>
        <div class="form-row-2">
          <div class="form-group" id="grp-pref-locs">
            <label for="inp-pref-locs">Preferred cities (comma-separated)</label>
            <input type="text" id="inp-pref-locs" value="${escapeAttr(profile.preferredLocations)}" required />
            <p class="field-error" id="err-pref-locs"></p>
          </div>
          <div class="form-group">
            <label for="inp-workmode">Work mode</label>
            <select id="inp-workmode" class="flow-select">
              ${["Hybrid", "Remote", "On-site", "Open to All"]
                .map((m) => `<option value="${m}" ${profile.workMode === m ? "selected" : ""}>${m}</option>`)
                .join("")}
            </select>
          </div>
        </div>
        <div class="prof-edit-actions">
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-section="locations">Cancel</button>
        </div>
      </form>
      `
    );
  }

  // 10. Salary Expectations
  function buildSalarySection() {
    if (!editingSection.has("salary")) {
      return cardWrapper(
        "salary",
        "Salary Expectations",
        `
        <div class="personal-meta-grid">
          <div class="personal-meta-item"><span>Expected Annual CTC (INR)</span><strong class="mono">${profile.expectedSalary}</strong></div>
          <div class="personal-meta-item"><span>Current Annual CTC</span><strong class="mono">${profile.currentSalary || "Not disclosed"}</strong></div>
          <div class="personal-meta-item"><span>Notice Period</span><strong>${profile.noticePeriod}</strong></div>
        </div>
        `
      );
    }

    return cardWrapper(
      "salary",
      "Salary Expectations",
      `
      <form class="prof-edit-form" id="form-salary" novalidate>
        <div class="form-row-2">
          <div class="form-group" id="grp-exp-sal">
            <label for="inp-exp-sal">Expected annual CTC (INR)</label>
            <input type="text" id="inp-exp-sal" placeholder="e.g. ₹32L – ₹48L / yr" value="${escapeAttr(profile.expectedSalary)}" required />
            <p class="field-error" id="err-exp-sal"></p>
          </div>
          <div class="form-group">
            <label for="inp-cur-sal">Current annual CTC (Optional)</label>
            <input type="text" id="inp-cur-sal" placeholder="e.g. ₹28L / yr" value="${escapeAttr(profile.currentSalary)}" />
          </div>
        </div>
        <div class="form-group">
          <label for="inp-notice">Notice period</label>
          <select id="inp-notice" class="flow-select">
            ${["Immediate", "15 days", "30 days", "60 days", "90 days"]
              .map((n) => `<option value="${n}" ${profile.noticePeriod === n ? "selected" : ""}>${n}</option>`)
              .join("")}
          </select>
        </div>
        <div class="prof-edit-actions">
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-section="salary">Cancel</button>
        </div>
      </form>
      `
    );
  }

  // 11. Profile Visibility
  function buildVisibilitySection() {
    const labels = {
      public: "Public to Verified Employers",
      stealth: "Stealth Mode (Hide from current employer)",
      private: "Private (Visible only when you apply)"
    };

    if (!editingSection.has("visibility")) {
      return cardWrapper(
        "visibility",
        "Profile Visibility",
        `
        <div class="prof-view-body">
          <p><strong>Current Visibility:</strong> ${labels[profile.visibility] || labels.stealth}</p>
          ${
            profile.visibility === "stealth" && profile.blockedDomains
              ? `<p style="margin-top:6px;font-size:13.5px;color:var(--ink-muted);">Blocked employer domains: <span class="mono">${profile.blockedDomains}</span></p>`
              : ""
          }
        </div>
        `
      );
    }

    return cardWrapper(
      "visibility",
      "Profile Visibility",
      `
      <form class="prof-edit-form" id="form-visibility" novalidate>
        <div class="visibility-options">
          <label class="vis-option-label">
            <input type="radio" name="visMode" value="public" ${profile.visibility === "public" ? "checked" : ""} />
            <div>
              <strong>Public to Verified Employers</strong>
              <span>Allow verified Indian hiring teams to discover your skill profile.</span>
            </div>
          </label>
          <label class="vis-option-label">
            <input type="radio" name="visMode" value="stealth" ${profile.visibility === "stealth" ? "checked" : ""} />
            <div>
              <strong>Stealth Mode (Recommended)</strong>
              <span>Hide your profile from recruiters matching your blocked company domain(s).</span>
            </div>
          </label>
          <label class="vis-option-label">
            <input type="radio" name="visMode" value="private" ${profile.visibility === "private" ? "checked" : ""} />
            <div>
              <strong>Private (Applications Only)</strong>
              <span>Employers only view your profile when you explicitly submit an application.</span>
            </div>
          </label>
        </div>

        <div class="form-group" id="grp-blocked-domains">
          <label for="inp-blocked-domains">Blocked company domains (for Stealth Mode)</label>
          <input type="text" id="inp-blocked-domains" placeholder="e.g. currentcompany.in" value="${escapeAttr(profile.blockedDomains)}" />
          <p class="field-error" id="err-blocked-domains"></p>
        </div>

        <div class="prof-edit-actions">
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-section="visibility">Cancel</button>
        </div>
      </form>
      `
    );
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, "&quot;");
  }

  function renderAllSections() {
    stackEl.innerHTML = [
      buildPersonalSection(),
      buildHeadlineSection(),
      buildAboutSection(),
      buildExperienceSection(),
      buildEducationSection(),
      buildSkillsSection(),
      buildCertificationsSection(),
      buildLanguagesSection(),
      buildLocationsSection(),
      buildSalarySection(),
      buildVisibilitySection()
    ].join("");

    attachSectionFormHandlers();
  }

  function attachSectionFormHandlers() {
    // 1. Personal Info Form
    const formPersonal = document.getElementById("form-personal");
    if (formPersonal) {
      const photoInp = document.getElementById("edit-photo-input");
      const removePhoto = document.getElementById("edit-remove-photo");
      let draftPhoto = profile.photoDataUrl;

      photoInp.addEventListener("change", () => {
        const file = photoInp.files && photoInp.files[0];
        const err = document.getElementById("err-p-photo");
        err.textContent = "";
        if (!file) return;
        if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
          err.textContent = "Please choose a PNG, JPG, or WEBP image under 5 MB.";
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          draftPhoto = String(reader.result || "");
          document.getElementById("edit-avatar-circle").innerHTML = `<img src="${draftPhoto}" alt="Preview" />`;
          removePhoto.hidden = false;
        };
        reader.readAsDataURL(file);
      });

      removePhoto.addEventListener("click", () => {
        draftPhoto = "";
        photoInp.value = "";
        document.getElementById("edit-avatar-circle").innerHTML = `<span>${computeInitials(profile.name)}</span>`;
        removePhoto.hidden = true;
      });

      formPersonal.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameVal = document.getElementById("inp-p-name").value.trim();
        const emailVal = document.getElementById("inp-p-email").value.trim();
        const phoneRaw = document.getElementById("inp-p-phone").value.replace(/\D/g, "").replace(/^91/, "");
        const cityVal = document.getElementById("inp-p-city").value.trim();

        let ok = true;
        if (nameVal.length < 2) {
          document.getElementById("err-p-name").textContent = "Enter your full name (min 2 chars).";
          document.getElementById("grp-p-name").classList.add("has-error");
          ok = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
          document.getElementById("err-p-email").textContent = "Enter a valid email address.";
          document.getElementById("grp-p-email").classList.add("has-error");
          ok = false;
        }
        if (!/^[6-9]\d{9}$/.test(phoneRaw)) {
          document.getElementById("err-p-phone").textContent = "Enter a valid 10-digit Indian mobile number.";
          document.getElementById("grp-p-phone").classList.add("has-error");
          ok = false;
        }
        if (!cityVal) {
          document.getElementById("err-p-city").textContent = "Enter your current city.";
          document.getElementById("grp-p-city").classList.add("has-error");
          ok = false;
        }
        if (!ok) return;

        profile.name = nameVal;
        profile.email = emailVal;
        profile.phone = phoneRaw;
        profile.city = cityVal;
        profile.photoDataUrl = draftPhoto;
        markSaved("personal", "Personal information");
      });
    }

    // 2. Headline Form
    const formHeadline = document.getElementById("form-headline");
    if (formHeadline) {
      formHeadline.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = document.getElementById("inp-headline").value.trim();
        if (val.length < 10) {
          document.getElementById("err-headline").textContent = "Headline must be at least 10 characters.";
          document.getElementById("grp-headline").classList.add("has-error");
          return;
        }
        profile.headline = val;
        markSaved("headline", "Professional headline");
      });
    }

    // 3. About Me Form
    const formAbout = document.getElementById("form-about");
    if (formAbout) {
      formAbout.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = document.getElementById("inp-about").value.trim();
        if (val.length < 20) {
          document.getElementById("err-about").textContent = "Please write at least 20 characters about your background.";
          document.getElementById("grp-about").classList.add("has-error");
          return;
        }
        profile.about = val;
        markSaved("about", "About me");
      });
    }

    // 4. Work Experience Form
    const formExp = document.getElementById("form-experience");
    if (formExp) {
      document.getElementById("add-exp-btn").addEventListener("click", () => {
        syncExpDraftFromDom();
        profile.workExperience.push({ role: "", company: "", duration: "", summary: "" });
        renderAllSections();
      });
      formExp.addEventListener("submit", (e) => {
        e.preventDefault();
        const items = readExpFromDom();
        const invalid = items.some((x) => !x.role || !x.company || !x.duration);
        if (invalid) {
          document.getElementById("err-experience").textContent = "Each role requires job title, company, and duration.";
          return;
        }
        profile.workExperience = items;
        markSaved("experience", "Work experience");
      });
    }

    // 5. Education Form
    const formEd = document.getElementById("form-education");
    if (formEd) {
      document.getElementById("add-ed-btn").addEventListener("click", () => {
        profile.educationList = readEdFromDom();
        profile.educationList.push({ degree: "", institution: "", year: "" });
        renderAllSections();
      });
      formEd.addEventListener("submit", (e) => {
        e.preventDefault();
        const items = readEdFromDom();
        if (items.some((x) => !x.degree || !x.institution || !x.year)) {
          document.getElementById("err-education").textContent = "Each education entry requires degree, institution, and year.";
          return;
        }
        profile.educationList = items;
        markSaved("education", "Education");
      });
    }

    // 6. Skills Form
    const formSkills = document.getElementById("form-skills");
    if (formSkills) {
      formSkills.addEventListener("submit", (e) => {
        e.preventDefault();
        const tech = document.getElementById("inp-tech-skills").value.trim();
        const soft = document.getElementById("inp-soft-skills").value.trim();
        if (!tech) {
          document.getElementById("err-tech-skills").textContent = "Enter at least one technical skill.";
          document.getElementById("grp-tech-skills").classList.add("has-error");
          return;
        }
        profile.technicalSkills = tech;
        profile.softSkills = soft;
        markSaved("skills", "Technical & soft skills");
      });
    }

    // 7. Certifications Form
    const formCert = document.getElementById("form-certifications");
    if (formCert) {
      document.getElementById("add-cert-btn").addEventListener("click", () => {
        profile.certifications = readCertFromDom();
        profile.certifications.push({ name: "", issuer: "", year: "" });
        renderAllSections();
      });
      formCert.addEventListener("submit", (e) => {
        e.preventDefault();
        const items = readCertFromDom();
        if (items.some((x) => !x.name || !x.issuer || !x.year)) {
          document.getElementById("err-certifications").textContent = "Each certification requires name, issuer, and year.";
          return;
        }
        profile.certifications = items;
        markSaved("certifications", "Certifications");
      });
    }

    // 8. Languages Form
    const formLang = document.getElementById("form-languages");
    if (formLang) {
      document.getElementById("add-lang-btn").addEventListener("click", () => {
        profile.languages = readLangFromDom();
        profile.languages.push({ name: "", proficiency: "Conversational" });
        renderAllSections();
      });
      formLang.addEventListener("submit", (e) => {
        e.preventDefault();
        const items = readLangFromDom();
        if (items.some((x) => !x.name)) {
          document.getElementById("err-languages").textContent = "Enter a language name for each row.";
          return;
        }
        profile.languages = items;
        markSaved("languages", "Languages");
      });
    }

    // 9. Locations Form
    const formLocs = document.getElementById("form-locations");
    if (formLocs) {
      formLocs.addEventListener("submit", (e) => {
        e.preventDefault();
        const locs = document.getElementById("inp-pref-locs").value.trim();
        const wm = document.getElementById("inp-workmode").value;
        if (!locs) {
          document.getElementById("err-pref-locs").textContent = "Enter at least one preferred city or Remote.";
          document.getElementById("grp-pref-locs").classList.add("has-error");
          return;
        }
        profile.preferredLocations = locs;
        profile.workMode = wm;
        markSaved("locations", "Preferred job locations");
      });
    }

    // 10. Salary Form
    const formSalary = document.getElementById("form-salary");
    if (formSalary) {
      formSalary.addEventListener("submit", (e) => {
        e.preventDefault();
        const expSal = document.getElementById("inp-exp-sal").value.trim();
        const curSal = document.getElementById("inp-cur-sal").value.trim();
        const notice = document.getElementById("inp-notice").value;
        if (!expSal) {
          document.getElementById("err-exp-sal").textContent = "Enter your expected annual CTC.";
          document.getElementById("grp-exp-sal").classList.add("has-error");
          return;
        }
        profile.expectedSalary = expSal;
        profile.currentSalary = curSal;
        profile.noticePeriod = notice;
        markSaved("salary", "Salary expectations");
      });
    }

    // 11. Visibility Form
    const formVis = document.getElementById("form-visibility");
    if (formVis) {
      formVis.addEventListener("submit", (e) => {
        e.preventDefault();
        const vis = document.querySelector('input[name="visMode"]:checked')?.value || "stealth";
        const domains = document.getElementById("inp-blocked-domains").value.trim();
        if (vis === "stealth" && !domains) {
          document.getElementById("err-blocked-domains").textContent =
            "Enter at least one company domain to block in Stealth Mode.";
          document.getElementById("grp-blocked-domains").classList.add("has-error");
          return;
        }
        profile.visibility = vis;
        profile.blockedDomains = domains;
        markSaved("visibility", "Profile visibility");
      });
    }
  }

  function readExpFromDom() {
    return Array.from(document.querySelectorAll("[data-exp-row]")).map((row) => ({
      role: row.querySelector(".exp-role-inp").value.trim(),
      company: row.querySelector(".exp-company-inp").value.trim(),
      duration: row.querySelector(".exp-duration-inp").value.trim(),
      summary: row.querySelector(".exp-summary-inp").value.trim()
    }));
  }

  function syncExpDraftFromDom() {
    profile.workExperience = readExpFromDom();
  }

  function readEdFromDom() {
    return Array.from(document.querySelectorAll("[data-ed-row]")).map((row) => ({
      degree: row.querySelector(".ed-degree-inp").value.trim(),
      institution: row.querySelector(".ed-inst-inp").value.trim(),
      year: row.querySelector(".ed-year-inp").value.trim()
    }));
  }

  function readCertFromDom() {
    return Array.from(document.querySelectorAll("[data-cert-row]")).map((row) => ({
      name: row.querySelector(".cert-name-inp").value.trim(),
      issuer: row.querySelector(".cert-issuer-inp").value.trim(),
      year: row.querySelector(".cert-year-inp").value.trim()
    }));
  }

  function readLangFromDom() {
    return Array.from(document.querySelectorAll("[data-lang-row]")).map((row) => ({
      name: row.querySelector(".lang-name-inp").value.trim(),
      proficiency: row.querySelector(".lang-prof-inp").value
    }));
  }

  // Delegated Edit / Cancel / Remove Entry Handlers
  document.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-section]");
    if (editBtn) {
      editingSection.add(editBtn.dataset.editSection);
      renderAllSections();
      return;
    }

    const cancelBtn = e.target.closest("[data-cancel-section]");
    if (cancelBtn) {
      editingSection.delete(cancelBtn.dataset.cancelSection);
      renderAllSections();
      return;
    }

    const remExp = e.target.closest("[data-remove-exp]");
    if (remExp) {
      const idx = Number(remExp.dataset.removeExp);
      profile.workExperience = readExpFromDom().filter((_, i) => i !== idx);
      renderAllSections();
      return;
    }

    const remEd = e.target.closest("[data-remove-ed]");
    if (remEd) {
      const idx = Number(remEd.dataset.removeEd);
      profile.educationList = readEdFromDom().filter((_, i) => i !== idx);
      renderAllSections();
      return;
    }

    const remCert = e.target.closest("[data-remove-cert]");
    if (remCert) {
      const idx = Number(remCert.dataset.removeCert);
      profile.certifications = readCertFromDom().filter((_, i) => i !== idx);
      renderAllSections();
      return;
    }

    const remLang = e.target.closest("[data-remove-lang]");
    if (remLang) {
      const idx = Number(remLang.dataset.removeLang);
      profile.languages = readLangFromDom().filter((_, i) => i !== idx);
      renderAllSections();
    }
  });

  syncSidebarUser();
  renderCompletion();
  renderAllSections();
})();
