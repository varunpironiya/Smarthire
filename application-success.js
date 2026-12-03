(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const APP_RECORDS_STORAGE_KEY = "smarthire_application_records_v1";

  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user || user.accountType !== "seeker") {
    window.location.href = "login.html";
    return;
  }

  const FALLBACK_JOBS = {
    "swiggy-genai": { title: "Applied Scientist – GenAI & Search", company: "Swiggy" },
    "razorpay-frontend": { title: "Staff Frontend Engineer – Design Systems", company: "Razorpay" },
    "postman-backend": { title: "Senior Distributed Systems Engineer", company: "Postman" },
    "zepto-pm": { title: "Lead Product Manager – Quick Commerce", company: "Zepto" },
    "zerodha-go": { title: "Senior Systems Engineer (Go & Postgres)", company: "Zerodha" },
    "cred-design": { title: "Principal Product Designer", company: "CRED" },
    "freshworks-sre": { title: "Staff Platform & Cloud Security Engineer", company: "Freshworks" },
    "browserstack-fe": { title: "Software Engineer – Frontend Platform", company: "BrowserStack" },
    "flipkart-sde2": { title: "Software Development Engineer II – Supply Chain", company: "Flipkart" },
    "zomato-analyst": { title: "Data Analyst – Marketplace Intelligence", company: "Zomato" },
    "phonepe-ops": { title: "Lead Merchant Operations & Strategy", company: "PhonePe" },
    "ather-embedded": { title: "Firmware & Embedded Systems Engineer", company: "Ather Energy" },
    "groww-ml-intern": { title: "AI & Quantitative Engineering Intern", company: "Groww" },
    "meesho-contract-ui": { title: "Contract Product Designer – Seller App", company: "Meesho" }
  };

  // Sidebar User Info & Drawer
  const sidebar = document.getElementById("dash-sidebar");
  const backdrop = document.getElementById("dash-backdrop");
  const mobileMenuBtn = document.getElementById("dash-mobile-menu-btn");
  const sidebarCloseBtn = document.getElementById("dash-sidebar-close");

  function computeInitials(name) {
    const parts = (name || "SH").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  const displayName = user.name || user.email.split("@")[0];
  document.getElementById("sidebar-user-name").textContent = displayName;
  document.getElementById("sidebar-user-email").textContent = user.email;
  const sidebarAvatar = document.getElementById("sidebar-avatar");
  if (user.photoDataUrl) {
    sidebarAvatar.innerHTML = `<img src="${user.photoDataUrl}" alt="${displayName}" />`;
  } else {
    sidebarAvatar.textContent = computeInitials(displayName);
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

  // Resolve Submitted Application Record
  const params = new URLSearchParams(window.location.search);
  const jobId = params.get("id");
  const refParam = params.get("ref");

  let records = [];
  try {
    const rawRec = localStorage.getItem(APP_RECORDS_STORAGE_KEY);
    if (rawRec) {
      const parsed = JSON.parse(rawRec);
      if (Array.isArray(parsed)) records = parsed;
    }
  } catch (_) {}

  const matchedRecord =
    (refParam && records.find((r) => r.refId === refParam)) ||
    (jobId && records.find((r) => r.id === jobId)) ||
    records[0];

  const jobMeta = (jobId && FALLBACK_JOBS[jobId]) || FALLBACK_JOBS["swiggy-genai"];
  const finalTitle = matchedRecord?.title || jobMeta.title;
  const finalCompany = matchedRecord?.company || jobMeta.company;
  const finalRef = matchedRecord?.refId || refParam || "SH-2026-4821";
  const rawDate = matchedRecord?.submittedAt ? new Date(matchedRecord.submittedAt) : new Date();

  const formattedDate = rawDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  document.getElementById("succ-job-title").textContent = finalTitle;
  document.getElementById("succ-company-name").textContent = finalCompany;
  document.getElementById("succ-ref-id").textContent = finalRef;
  document.getElementById("succ-date").textContent = formattedDate;
  document.getElementById("success-lead").textContent =
    `Thank you for applying to ${finalCompany}. Your application for ${finalTitle} has been received.`;
})();
