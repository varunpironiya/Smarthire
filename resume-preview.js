(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const REC_APPS_KEY = "smarthire_recruiter_applicants_v2";

  // Auth Session Guard (allows authenticated recruiter or seeker)
  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const STATUS_CLASSES = {
    New: "st-new",
    "Under Review": "st-review",
    Shortlisted: "st-shortlisted",
    Interview: "st-interview",
    Offered: "st-offered",
    Rejected: "st-rejected"
  };

  const FALLBACK_CANDIDATE = {
    id: "cand-1",
    jobTitle: "Staff Frontend Engineer – Design Systems",
    name: "Ananya Deshmukh",
    email: "ananya@tech.in",
    city: "Bengaluru, Karnataka",
    designation: "Senior Frontend Architect",
    experience: "7 yrs",
    skills: ["React", "TypeScript", "Design Systems", "Web Perf", "CSS"],
    match: 95,
    appliedDate: "02 Dec 2026",
    status: "Shortlisted",
    avatarColor: "#4F46E5",
    education: "B.Tech CS, NIT Surathkal",
    resumeFile: "Ananya_Deshmukh_Staff_FE_2026.pdf",
    bio: "Led multi-brand React & TypeScript design systems serving 14 engineering squads and cut checkout bundle size by 38% at FinStack India."
  };

  const ENRICHMENTS = {
    "cand-1": {
      workHistory: [
        {
          role: "Senior Frontend Architect",
          company: "FinStack India Pvt. Ltd.",
          duration: "2022 – Present",
          summary: "Architected shared design tokens and React primitives used by 14 product teams across UPI & card checkouts."
        },
        {
          role: "Software Engineer II – Web Platform",
          company: "ClearLedger Tech",
          duration: "2019 – 2022",
          summary: "Led TypeScript migration and cut Largest Contentful Paint from 3.4s to 1.6s on 4G mobile networks."
        }
      ],
      educationList: [
        { degree: "B.Tech in Computer Science & Engineering", institution: "NIT Surathkal", year: "2019" }
      ],
      certifications: [
        { title: "Web Accessibility Specialist (WAS)", issuer: "IAAP", year: "2025" },
        { title: "AWS Certified Developer – Associate", issuer: "Amazon Web Services", year: "2023" }
      ],
      requiredJobSkills: ["React", "TypeScript", "Design Systems", "Web Perf", "Accessibility", "CSS"]
    }
  };

  function loadCandidates() {
    try {
      const raw = localStorage.getItem(REC_APPS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return [FALLBACK_CANDIDATE];
  }

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const forcedState = params.get("state");
  const candidates = loadCandidates();
  const candidate =
    (requestedId && candidates.find((c) => c.id === requestedId)) || candidates[0] || FALLBACK_CANDIDATE;

  const enrichment = ENRICHMENTS[candidate.id] || {
    workHistory: [
      {
        role: candidate.designation,
        company: "Verified Technology Organization",
        duration: "2022 – Present",
        summary: candidate.bio
      },
      {
        role: "Software / Domain Specialist",
        company: "Previous Product Team",
        duration: "2019 – 2022",
        summary: `Shipped production deliverables utilizing ${candidate.skills.slice(0, 3).join(", ")}.`
      }
    ],
    educationList: [
      { degree: candidate.education || "B.Tech in Computer Science", institution: "Technical University", year: "2019" }
    ],
    certifications: [
      { title: "Verified SmartHire Practitioner", issuer: "SmartHire Credentials", year: "2025" }
    ],
    requiredJobSkills: [...candidate.skills.slice(0, 3), "System Design", "Testing"]
  };

  const totalPages = 2;
  let currentPage = 1;
  let zoomPct = 100;

  // DOM References
  const filenameEl = document.getElementById("rp-filename");
  const profileLinkEl = document.getElementById("rp-profile-link");
  const sideProfileLinkEl = document.getElementById("rp-side-profile-link");
  const closeBtn = document.getElementById("rp-close-btn");

  const prevPageBtn = document.getElementById("rp-prev-page");
  const nextPageBtn = document.getElementById("rp-next-page");
  const pageReadout = document.getElementById("rp-page-readout");
  const zoomOutBtn = document.getElementById("rp-zoom-out");
  const zoomInBtn = document.getElementById("rp-zoom-in");
  const zoomFitBtn = document.getElementById("rp-zoom-fit");
  const zoomReadout = document.getElementById("rp-zoom-readout");
  const downloadBtn = document.getElementById("rp-download-btn");

  const loadingBox = document.getElementById("rp-loading-box");
  const unsupportedBox = document.getElementById("rp-unsupported-box");
  const unsupportedText = document.getElementById("rp-unsupported-text");
  const unsupportedDlBtn = document.getElementById("rp-unsupported-dl-btn");
  const forceStructuredBtn = document.getElementById("rp-force-structured-btn");
  const errorBox = document.getElementById("rp-error-box");
  const retryBtn = document.getElementById("rp-retry-btn");
  const errorDlBtn = document.getElementById("rp-error-dl-btn");
  const pdfFrameWrap = document.getElementById("rp-pdf-frame-wrap");
  const pdfIframe = document.getElementById("rp-pdf-iframe");

  const avatarEl = document.getElementById("rp-avatar");
  const candNameEl = document.getElementById("rp-cand-name");
  const candStatusEl = document.getElementById("rp-cand-status");
  const candDesigEl = document.getElementById("rp-cand-designation");
  const candMetaEl = document.getElementById("rp-cand-meta");
  const candEmailEl = document.getElementById("rp-cand-email");

  const aiScoreEl = document.getElementById("rp-ai-score");
  const matchedSkillsEl = document.getElementById("rp-matched-skills");
  const missingSkillsEl = document.getElementById("rp-missing-skills");
  const extractedSkillsEl = document.getElementById("rp-extracted-skills");
  const workListEl = document.getElementById("rp-work-list");
  const eduListEl = document.getElementById("rp-edu-list");
  const certListEl = document.getElementById("rp-cert-list");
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

  // Generate minimal valid multi-line PDF Blob for authentic Download
  function buildPdfBlob() {
    const clean = (str) => String(str || "").replace(/[()\\]/g, "");
    const lines = [
      `${clean(candidate.name)} - ${clean(candidate.designation)}`,
      `${clean(candidate.email)} | ${clean(candidate.city)} | Exp: ${clean(candidate.experience)}`,
      `Applied Role: ${clean(candidate.jobTitle)}`,
      `Skills: ${clean(candidate.skills.join(", "))}`,
      `Summary: ${clean(candidate.bio).slice(0, 90)}`,
      `Education: ${clean(enrichment.educationList[0] ? `${enrichment.educationList[0].degree} (${enrichment.educationList[0].institution})` : "")}`
    ];

    const streamOps = [
      "BT",
      "/F1 14 Tf",
      "50 760 Td",
      `(${lines[0]}) Tj`,
      "/F1 10 Tf",
      ...lines.slice(1).map((ln) => `0 -20 Td (${ln}) Tj`),
      "ET"
    ].join("\n");

    const pdf = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length ${streamOps.length} >> stream
${streamOps}
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000550 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
620
%%EOF`;

    return new Blob([pdf], { type: "application/pdf" });
  }

  function downloadResumeFile() {
    const fileName = candidate.resumeFile || `${candidate.name.replace(/\s+/g, "_")}.pdf`;
    const isPdf = fileName.toLowerCase().endsWith(".pdf");
    const blob = isPdf
      ? buildPdfBlob()
      : new Blob(
          [
            `${candidate.name} — ${candidate.designation}\n${candidate.email} | ${candidate.city}\nSkills: ${candidate.skills.join(", ")}\n\n${candidate.bio}`
          ],
          { type: "text/plain;charset=utf-8" }
        );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast(`Downloading ${fileName}...`);
  }

  // Build Embedded Readable 2-Page Document inside iframe
  function buildEmbeddedDocumentHtml(pageNum, zoom) {
    const page1Html = `
      <div class="page">
        <div class="doc-head">
          <div>
            <h1>${candidate.name}</h1>
            <p class="role">${candidate.designation} • ${candidate.experience}</p>
          </div>
          <div class="contact">
            <span>${candidate.email}</span>
            <span>${candidate.city}</span>
          </div>
        </div>
        <section>
          <h2>Professional Summary</h2>
          <p>${candidate.bio}</p>
        </section>
        <section>
          <h2>Core Skills</h2>
          <p class="skills">${candidate.skills.join("  •  ")}</p>
        </section>
        <section>
          <h2>Work Experience</h2>
          ${enrichment.workHistory
            .map(
              (w) => `
            <div class="exp-item">
              <div class="exp-row"><strong>${w.role}</strong><span>${w.duration}</span></div>
              <div class="exp-org">${w.company}</div>
              <p>${w.summary}</p>
            </div>
          `
            )
            .join("")}
        </section>
        <div class="page-foot">Page 1 of 2 • ${candidate.resumeFile}</div>
      </div>
    `;

    const page2Html = `
      <div class="page">
        <section style="margin-top:0;">
          <h2>Education</h2>
          ${enrichment.educationList
            .map(
              (e) => `
            <div class="exp-item">
              <div class="exp-row"><strong>${e.degree}</strong><span>Class of ${e.year}</span></div>
              <div class="exp-org">${e.institution}</div>
            </div>
          `
            )
            .join("")}
        </section>
        <section>
          <h2>Certifications &amp; Credentials</h2>
          ${enrichment.certifications
            .map(
              (c) => `
            <div class="exp-item">
              <div class="exp-row"><strong>${c.title}</strong><span>${c.year}</span></div>
              <div class="exp-org">${c.issuer}</div>
            </div>
          `
            )
            .join("")}
        </section>
        <section>
          <h2>Application Context</h2>
          <p>Submitted for <strong>${candidate.jobTitle}</strong> on ${candidate.appliedDate} via SmartHire Verified Candidate Portal.</p>
        </section>
        <div class="page-foot">Page 2 of 2 • ${candidate.resumeFile}</div>
      </div>
    `;

    return `<!DOCTYPE html>
<html>
<head>
<style>
  body { margin: 0; padding: 28px; font-family: Inter, -apple-system, sans-serif; color: #0f172a; background: #ffffff; zoom: ${zoom / 100}; }
  .page { max-width: 680px; margin: 0 auto; }
  .doc-head { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #4f46e5; padding-bottom: 14px; margin-bottom: 18px; gap: 16px; }
  h1 { margin: 0; font-size: 22px; color: #0f172a; }
  .role { margin: 4px 0 0; font-size: 13px; font-weight: 600; color: #4f46e5; }
  .contact { text-align: right; font-size: 12px; color: #475569; display: flex; flex-direction: column; gap: 2px; }
  section { margin-top: 18px; }
  h2 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #475569; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px; margin-bottom: 10px; }
  p { font-size: 13px; line-height: 1.55; margin: 0 0 8px; color: #334155; }
  .skills { font-weight: 600; color: #0f172a; }
  .exp-item { margin-bottom: 12px; }
  .exp-row { display: flex; justify-content: space-between; font-size: 13.5px; color: #0f172a; }
  .exp-row span { font-size: 12px; color: #64748b; }
  .exp-org { font-size: 12.5px; font-weight: 600; color: #475569; margin: 2px 0 4px; }
  .page-foot { margin-top: 34px; padding-top: 10px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; text-align: right; }
</style>
</head>
<body>${pageNum === 1 ? page1Html : page2Html}</body>
</html>`;
  }

  function updateViewerControls() {
    pageReadout.textContent = `Page ${currentPage} of ${totalPages}`;
    prevPageBtn.disabled = currentPage <= 1;
    nextPageBtn.disabled = currentPage >= totalPages;

    zoomReadout.textContent = `${zoomPct}%`;
    zoomOutBtn.disabled = zoomPct <= 70;
    zoomInBtn.disabled = zoomPct >= 150;
    pdfFrameWrap.style.maxWidth = `${Math.round(780 * (zoomPct / 100))}px`;
  }

  function renderEmbeddedFrame() {
    updateViewerControls();
    pdfIframe.srcdoc = buildEmbeddedDocumentHtml(currentPage, zoomPct);
  }

  function loadPreviewDocument(forceStructured = false) {
    loadingBox.hidden = false;
    unsupportedBox.hidden = true;
    errorBox.hidden = true;
    pdfFrameWrap.hidden = true;

    const fileName = candidate.resumeFile || "Resume.pdf";
    const isPdf = fileName.toLowerCase().endsWith(".pdf");

    setTimeout(() => {
      loadingBox.hidden = true;

      if (!forceStructured && forcedState === "error") {
        errorBox.hidden = false;
        return;
      }

      if (!forceStructured && (forcedState === "unsupported" || !isPdf)) {
        unsupportedText.textContent = `"${fileName}" is not a .pdf document. Embedded PDF previews only support PDF files—download the original file or inspect the extracted resume sheet.`;
        unsupportedBox.hidden = false;
        return;
      }

      pdfFrameWrap.hidden = false;
      renderEmbeddedFrame();
    }, 220);
  }

  function hydrateRightInspector() {
    const fileName = candidate.resumeFile || "Resume.pdf";
    filenameEl.textContent = fileName;
    const profileHref = `recruiter-candidate-profile.html?id=${encodeURIComponent(candidate.id)}`;
    profileLinkEl.href = profileHref;
    sideProfileLinkEl.href = profileHref;

    avatarEl.style.background = candidate.avatarColor || "#4F46E5";
    avatarEl.textContent = computeInitials(candidate.name);
    candNameEl.textContent = candidate.name;
    candStatusEl.textContent = candidate.status;
    candStatusEl.className = `rec-status-pill ${STATUS_CLASSES[candidate.status] || "st-new"}`;
    candDesigEl.textContent = candidate.designation;
    candMetaEl.textContent = `${candidate.city} • ${candidate.experience} • ${candidate.jobTitle}`;
    candEmailEl.textContent = candidate.email;

    aiScoreEl.textContent = `~${candidate.match}%`;

    const candLower = candidate.skills.map((s) => s.toLowerCase());
    const matched = [];
    const missing = [];
    enrichment.requiredJobSkills.forEach((req) => {
      if (candLower.some((cs) => cs === req.toLowerCase() || cs.includes(req.toLowerCase()))) {
        matched.push(req);
      } else {
        missing.push(req);
      }
    });

    matchedSkillsEl.innerHTML =
      matched.length > 0
        ? matched.map((s) => `<span class="rp-tag rp-tag-match">✓ ${s}</span>`).join("")
        : `<span style="font-size:12px;color:var(--ink-muted);">None matched directly</span>`;

    missingSkillsEl.innerHTML =
      missing.length > 0
        ? missing.map((s) => `<span class="rp-tag rp-tag-missing">○ ${s}</span>`).join("")
        : `<span class="rp-tag rp-tag-match">✓ All required skills covered</span>`;

    extractedSkillsEl.innerHTML = candidate.skills
      .map((s) => `<span class="rp-tag">${s}</span>`)
      .join("");

    workListEl.innerHTML = enrichment.workHistory
      .map(
        (w) => `
        <div class="rp-entry">
          <strong>${w.role}</strong>
          <span>${w.company} • ${w.duration}</span>
          <p>${w.summary}</p>
        </div>
      `
      )
      .join("");

    eduListEl.innerHTML = enrichment.educationList
      .map(
        (e) => `
        <div class="rp-entry">
          <strong>${e.degree}</strong>
          <span>${e.institution} • Class of ${e.year}</span>
        </div>
      `
      )
      .join("");

    certListEl.innerHTML = enrichment.certifications
      .map(
        (c) => `
        <div class="rp-entry">
          <strong>${c.title}</strong>
          <span>${c.issuer} • ${c.year}</span>
        </div>
      `
      )
      .join("");
  }

  // Controls & Events
  prevPageBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage -= 1;
      renderEmbeddedFrame();
    }
  });

  nextPageBtn.addEventListener("click", () => {
    if (currentPage < totalPages) {
      currentPage += 1;
      renderEmbeddedFrame();
    }
  });

  zoomOutBtn.addEventListener("click", () => {
    zoomPct = Math.max(70, zoomPct - 15);
    renderEmbeddedFrame();
  });

  zoomInBtn.addEventListener("click", () => {
    zoomPct = Math.min(150, zoomPct + 15);
    renderEmbeddedFrame();
  });

  zoomFitBtn.addEventListener("click", () => {
    zoomPct = 100;
    renderEmbeddedFrame();
  });

  downloadBtn.addEventListener("click", downloadResumeFile);
  unsupportedDlBtn.addEventListener("click", downloadResumeFile);
  errorDlBtn.addEventListener("click", downloadResumeFile);

  forceStructuredBtn.addEventListener("click", () => {
    loadPreviewDocument(true);
  });

  retryBtn.addEventListener("click", () => {
    window.history.replaceState({}, "", `?id=${encodeURIComponent(candidate.id)}`);
    loadPreviewDocument(true);
  });

  closeBtn.addEventListener("click", () => {
    if (window.history.length > 1 && document.referrer.includes("127.0.0.1")) {
      window.history.back();
    } else {
      window.location.href = `recruiter-applicants.html`;
    }
  });

  hydrateRightInspector();
  loadPreviewDocument(false);
})();
