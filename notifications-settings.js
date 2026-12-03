(() => {
  "use strict";

  const USER_STORAGE_KEY = "smarthire_user_v1";
  const ACCOUNTS_STORAGE_KEY = "smarthire_accounts_v1";
  const NOTIFS_STORAGE_KEY = "smarthire_notifications_v1";
  const SETTINGS_STORAGE_KEY = "smarthire_settings_v1";

  // Auth Session Guard
  let user = null;
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (_) {}

  if (!user || user.accountType !== "seeker") {
    window.location.href = "login.html";
    return;
  }

  const DEFAULT_NOTIFICATIONS = [
    {
      id: "notif-interview-1",
      type: "interview",
      typeLabel: "Interview Scheduled",
      badgeClass: "type-interview",
      title: "Interview Scheduled with Razorpay",
      body: "Round 2 Frontend Architecture session is confirmed for Thursday, 11:00 AM IST with the Core UI engineering lead.",
      time: "2 hours ago",
      unread: true,
      actionHref: "application-details.html?id=razorpay-frontend",
      actionLabel: "View Interview Details →"
    },
    {
      id: "notif-shortlisted-1",
      type: "shortlisted",
      typeLabel: "Application Shortlisted",
      badgeClass: "type-shortlisted",
      title: "Shortlisted by Swiggy Search & AI Team",
      body: "Your application for Applied Scientist – GenAI & Search has been shortlisted for hiring manager evaluation.",
      time: "Yesterday",
      unread: true,
      actionHref: "application-details.html?id=swiggy-genai",
      actionLabel: "Track Application →"
    },
    {
      id: "notif-match-1",
      type: "match",
      typeLabel: "New Matching Jobs",
      badgeClass: "type-match",
      title: "3 New Matching Jobs in Bengaluru & Remote",
      body: "Fresh openings at Razorpay, Postman, and CRED align closely with your React, TypeScript, and Design Systems skills.",
      time: "Yesterday",
      unread: true,
      actionHref: "recommended-jobs.html",
      actionLabel: "View Recommendations →"
    },
    {
      id: "notif-status-1",
      type: "status",
      typeLabel: "Application Status Changed",
      badgeClass: "type-status",
      title: "Status Updated: Offer Letter Ready — BrowserStack",
      body: "BrowserStack People Ops updated your Software Engineer – Frontend Platform status to Offered with compensation details.",
      time: "2 days ago",
      unread: false,
      actionHref: "application-details.html?id=browserstack-fe",
      actionLabel: "View Status Timeline →"
    },
    {
      id: "notif-received-1",
      type: "received",
      typeLabel: "Application Received",
      badgeClass: "type-received",
      title: "Application Received by Postman",
      body: "Your application for Senior Distributed Systems Engineer (Ref SH-2026-4190) was delivered to the hiring team.",
      time: "4 days ago",
      unread: false,
      actionHref: "my-applications.html",
      actionLabel: "Open My Applications →"
    }
  ];

  const DEFAULT_SETTINGS = {
    emailReceived: true,
    emailShortlisted: true,
    emailInterview: true,
    emailStatus: true,
    emailMatches: true,
    visibility: user.visibility || "public",
    sharePhone: true,
    aiMatching: true
  };

  function loadNotifications() {
    try {
      const raw = localStorage.getItem(NOTIFS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return DEFAULT_NOTIFICATIONS.map((n) => ({ ...n }));
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
      }
    } catch (_) {}
    return { ...DEFAULT_SETTINGS };
  }

  let notifications = loadNotifications();
  let settings = loadSettings();
  let activeFilter = "all";

  function saveNotifications() {
    try {
      localStorage.setItem(NOTIFS_STORAGE_KEY, JSON.stringify(notifications));
    } catch (_) {}
  }

  function saveSettings() {
    user.visibility = settings.visibility;
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      syncUserIntoAccounts(user);
    } catch (_) {}
  }

  function syncUserIntoAccounts(updatedUser) {
    try {
      const rawAcc = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (!rawAcc) return;
      const list = JSON.parse(rawAcc);
      if (!Array.isArray(list)) return;
      const next = list.map((a) =>
        a.email.toLowerCase() === updatedUser.email.toLowerCase()
          ? { ...a, ...updatedUser, password: updatedUser.password || a.password }
          : a
      );
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(next));
    } catch (_) {}
  }

  // DOM References
  const sidebar = document.getElementById("dash-sidebar");
  const dashBackdrop = document.getElementById("dash-backdrop");
  const dashMobileBtn = document.getElementById("dash-mobile-menu-btn");
  const dashCloseBtn = document.getElementById("dash-sidebar-close");

  const navNotifLink = document.getElementById("nav-notifications-link");
  const navSettingsLink = document.getElementById("nav-settings-link");
  const navNotifCount = document.getElementById("nav-notif-count");
  const headerUnreadPill = document.getElementById("header-unread-pill");
  const jumpNotifications = document.getElementById("jump-notifications");
  const jumpSettings = document.getElementById("jump-settings");
  const topbarCrumb = document.getElementById("ns-topbar-crumb");

  const notifSummarySub = document.getElementById("notif-summary-sub");
  const notifListEl = document.getElementById("ns-notif-list");
  const markAllReadBtn = document.getElementById("mark-all-read-btn");
  const clearReadBtn = document.getElementById("clear-read-btn");
  const clearPrefsBtn = document.getElementById("clear-prefs-btn");

  const accountDetailsForm = document.getElementById("account-details-form");
  const accNameInput = document.getElementById("acc-name");
  const accEmailInput = document.getElementById("acc-email");
  const accPhoneInput = document.getElementById("acc-phone");
  const accCityInput = document.getElementById("acc-city");
  const badgeAccountSaved = document.getElementById("badge-account-saved");

  const passwordChangeForm = document.getElementById("password-change-form");
  const pwdCurrentInput = document.getElementById("pwd-current");
  const pwdNewInput = document.getElementById("pwd-new");
  const pwdConfirmInput = document.getElementById("pwd-confirm");
  const badgePwdSaved = document.getElementById("badge-pwd-saved");

  const prefEmailReceived = document.getElementById("pref-email-received");
  const prefEmailShortlisted = document.getElementById("pref-email-shortlisted");
  const prefEmailInterview = document.getElementById("pref-email-interview");
  const prefEmailStatus = document.getElementById("pref-email-status");
  const prefEmailMatches = document.getElementById("pref-email-matches");
  const saveEmailPrefsBtn = document.getElementById("save-email-prefs-btn");
  const clearEmailPrefsBtn = document.getElementById("clear-email-prefs-btn");
  const badgeEmailSaved = document.getElementById("badge-email-saved");

  const prefSharePhone = document.getElementById("pref-share-phone");
  const prefAiMatching = document.getElementById("pref-ai-matching");
  const savePrivacyBtn = document.getElementById("save-privacy-btn");
  const resetPrivacyBtn = document.getElementById("reset-privacy-btn");
  const badgePrivacySaved = document.getElementById("badge-privacy-saved");

  const deactivateConfirmCheck = document.getElementById("deactivate-confirm-check");
  const errDeactivateEl = document.getElementById("err-deactivate");
  const openDeactivateModalBtn = document.getElementById("open-deactivate-modal-btn");
  const deactivateModal = document.getElementById("deactivate-modal");
  const confirmDeactivateBtn = document.getElementById("confirm-deactivate-btn");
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
    const parts = (name || "SH").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function hydrateSidebarUser() {
    const displayName = user.name || user.email.split("@")[0];
    document.getElementById("sidebar-user-name").textContent = displayName;
    document.getElementById("sidebar-user-email").textContent = user.email;
    const avatar = document.getElementById("sidebar-avatar");
    if (user.photoDataUrl) {
      avatar.innerHTML = `<img src="${user.photoDataUrl}" alt="${displayName}" />`;
    } else {
      avatar.textContent = computeInitials(displayName);
    }
  }

  function closeDashSidebar() {
    sidebar.classList.remove("open");
    dashBackdrop.hidden = true;
  }

  dashMobileBtn.addEventListener("click", () => {
    sidebar.classList.add("open");
    dashBackdrop.hidden = false;
  });
  dashCloseBtn.addEventListener("click", closeDashSidebar);
  dashBackdrop.addEventListener("click", closeDashSidebar);

  document.getElementById("signout-btn").addEventListener("click", () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.location.href = "login.html";
  });

  // Active Section Highlight by Hash (#notifications vs #settings)
  function syncSectionHighlight() {
    const isSettings = window.location.hash === "#settings";
    navNotifLink.classList.toggle("active", !isSettings);
    navSettingsLink.classList.toggle("active", isSettings);
    jumpNotifications.classList.toggle("active", !isSettings);
    jumpSettings.classList.toggle("active", isSettings);
    topbarCrumb.textContent = isSettings ? "Settings & Privacy" : "Notifications & Settings";
  }

  window.addEventListener("hashchange", syncSectionHighlight);

  // Render Notifications
  function renderNotifications() {
    const unreadCount = notifications.filter((n) => n.unread).length;
    navNotifCount.textContent = String(unreadCount);
    navNotifCount.hidden = unreadCount === 0;
    headerUnreadPill.textContent = String(unreadCount);
    headerUnreadPill.hidden = unreadCount === 0;
    markAllReadBtn.disabled = unreadCount === 0;

    notifSummarySub.textContent =
      unreadCount > 0
        ? `You have ${unreadCount} unread alert${unreadCount === 1 ? "" : "s"} across applications and matching jobs.`
        : "You're all caught up—no unread notifications.";

    const filtered = notifications.filter((n) => {
      if (activeFilter === "all") return true;
      if (activeFilter === "unread") return n.unread;
      return n.type === activeFilter;
    });

    if (filtered.length === 0) {
      notifListEl.innerHTML = `
        <div class="ns-notif-empty">
          <p style="margin-bottom:10px;">No notifications in this view.</p>
          <button type="button" class="btn btn-outline btn-sm" id="restore-notifs-btn">Restore Sample Alerts</button>
        </div>
      `;
      return;
    }

    notifListEl.innerHTML = filtered
      .map(
        (n) => `
        <article class="ns-notif-item ${n.unread ? "is-unread" : ""}">
          <div class="ns-notif-left">
            <span class="ns-notif-dot" aria-hidden="true"></span>
            <div>
              <span class="ns-type-badge ${n.badgeClass}">${n.typeLabel}</span>
              <h3 class="ns-notif-title">${n.title}</h3>
              <p class="ns-notif-body">${n.body}</p>
              <div class="ns-notif-meta">
                <span>${n.time}</span>
                <span>•</span>
                <span>${n.unread ? "Unread" : "Read"}</span>
                <a href="${n.actionHref}">${n.actionLabel}</a>
              </div>
            </div>
          </div>

          <div class="ns-notif-controls">
            <button
              type="button"
              class="ns-read-toggle"
              data-toggle-read="${n.id}"
            >
              ${n.unread ? "Mark as Read" : "Mark Unread"}
            </button>
          </div>
        </article>
      `
      )
      .join("");
  }

  // Hydrate Settings Inputs
  function hydrateSettingsForms() {
    accNameInput.value = user.name || "";
    accEmailInput.value = user.email || "";
    accPhoneInput.value = (user.phone || "+91 9876543210").replace(/^\+?91\s*/, "");
    accCityInput.value = user.location || user.city || "Bengaluru, Karnataka";

    prefEmailReceived.checked = Boolean(settings.emailReceived);
    prefEmailShortlisted.checked = Boolean(settings.emailShortlisted);
    prefEmailInterview.checked = Boolean(settings.emailInterview);
    prefEmailStatus.checked = Boolean(settings.emailStatus);
    prefEmailMatches.checked = Boolean(settings.emailMatches);

    const radio = document.querySelector(`input[name="privacy-visibility"][value="${settings.visibility}"]`);
    if (radio) radio.checked = true;
    prefSharePhone.checked = Boolean(settings.sharePhone);
    prefAiMatching.checked = Boolean(settings.aiMatching);
  }

  function setErr(groupId, errId, msg) {
    const grp = document.getElementById(groupId);
    const err = document.getElementById(errId);
    if (msg) {
      grp.classList.add("has-error");
      err.textContent = msg;
      return false;
    } else {
      grp.classList.remove("has-error");
      err.textContent = "";
      return true;
    }
  }

  // 1. Personal Account Details Form
  accountDetailsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cleanPhone = accPhoneInput.value.replace(/\D/g, "").replace(/^91/, "");
    const ok = [
      setErr("grp-acc-name", "err-acc-name", accNameInput.value.trim().length < 2 ? "Enter your full name." : ""),
      setErr("grp-acc-email", "err-acc-email", !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(accEmailInput.value.trim()) ? "Enter a valid email address." : ""),
      setErr("grp-acc-phone", "err-acc-phone", !/^[6-9]\d{9}$/.test(cleanPhone) ? "Enter a valid 10-digit Indian mobile number." : ""),
      setErr("grp-acc-city", "err-acc-city", !accCityInput.value.trim() ? "Enter your city/location." : "")
    ].every(Boolean);

    if (!ok) return;

    const prevEmail = user.email;
    user.name = accNameInput.value.trim();
    user.email = accEmailInput.value.trim();
    user.phone = `+91 ${cleanPhone}`;
    user.location = accCityInput.value.trim();
    user.city = accCityInput.value.trim();

    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      const rawAcc = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (rawAcc) {
        const list = JSON.parse(rawAcc);
        if (Array.isArray(list)) {
          const synced = list.map((a) =>
            a.email.toLowerCase() === prevEmail.toLowerCase()
              ? { ...a, ...user, password: a.password }
              : a
          );
          localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(synced));
        }
      }
    } catch (_) {}

    hydrateSidebarUser();
    badgeAccountSaved.hidden = false;
    showToast("Personal account details saved.");
  });

  // 2. Password Change Form
  passwordChangeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let storedPassword = user.email === "ananya@tech.in" ? "SmartHire123" : "";
    try {
      const rawAcc = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (rawAcc) {
        const list = JSON.parse(rawAcc);
        const match = Array.isArray(list)
          ? list.find((a) => a.email.toLowerCase() === user.email.toLowerCase())
          : null;
        if (match && match.password) storedPassword = match.password;
      }
    } catch (_) {}

    const cur = pwdCurrentInput.value;
    const next = pwdNewInput.value;
    const conf = pwdConfirmInput.value;

    const curErr = !cur
      ? "Enter your current password."
      : storedPassword && cur !== storedPassword
      ? "Current password does not match your account."
      : "";

    const newErr =
      next.length < 8
        ? "New password must be at least 8 characters."
        : !/[A-Za-z]/.test(next) || !/\d/.test(next)
        ? "Include at least one letter and one number."
        : "";

    const confErr = conf !== next ? "Passwords do not match." : "";

    const ok = [
      setErr("grp-pwd-current", "err-pwd-current", curErr),
      setErr("grp-pwd-new", "err-pwd-new", newErr),
      setErr("grp-pwd-confirm", "err-pwd-confirm", confErr)
    ].every(Boolean);

    if (!ok) return;

    try {
      const rawAcc = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      const list = rawAcc ? JSON.parse(rawAcc) : [];
      if (Array.isArray(list)) {
        const idx = list.findIndex((a) => a.email.toLowerCase() === user.email.toLowerCase());
        if (idx >= 0) {
          list[idx].password = next;
        } else {
          list.push({ ...user, password: next });
        }
        localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(list));
      }
    } catch (_) {}

    passwordChangeForm.reset();
    badgePwdSaved.hidden = false;
    showToast("Password updated successfully.");
  });

  // 3. Email Notification Preferences
  saveEmailPrefsBtn.addEventListener("click", () => {
    settings.emailReceived = prefEmailReceived.checked;
    settings.emailShortlisted = prefEmailShortlisted.checked;
    settings.emailInterview = prefEmailInterview.checked;
    settings.emailStatus = prefEmailStatus.checked;
    settings.emailMatches = prefEmailMatches.checked;
    saveSettings();
    badgeEmailSaved.hidden = false;
    showToast("Email notification preferences saved.");
  });

  clearEmailPrefsBtn.addEventListener("click", () => {
    settings.emailReceived = false;
    settings.emailShortlisted = false;
    settings.emailInterview = false;
    settings.emailStatus = false;
    settings.emailMatches = false;
    hydrateSettingsForms();
    saveSettings();
    badgeEmailSaved.hidden = false;
    showToast("All email notification alerts turned off.");
  });

  // 4. Privacy & Profile Visibility
  savePrivacyBtn.addEventListener("click", () => {
    const selectedVis = document.querySelector('input[name="privacy-visibility"]:checked');
    settings.visibility = selectedVis ? selectedVis.value : "public";
    settings.sharePhone = prefSharePhone.checked;
    settings.aiMatching = prefAiMatching.checked;
    saveSettings();
    badgePrivacySaved.hidden = false;
    showToast("Privacy and profile visibility updated.");
  });

  resetPrivacyBtn.addEventListener("click", () => {
    settings.visibility = "private";
    settings.sharePhone = false;
    settings.aiMatching = false;
    hydrateSettingsForms();
    saveSettings();
    badgePrivacySaved.hidden = false;
    showToast("Privacy controls set to Private / Stealth Mode.");
  });

  // Clear / Reset All Preference Controls
  clearPrefsBtn.addEventListener("click", () => {
    settings = {
      emailReceived: false,
      emailShortlisted: false,
      emailInterview: false,
      emailStatus: false,
      emailMatches: false,
      visibility: "private",
      sharePhone: false,
      aiMatching: false
    };
    hydrateSettingsForms();
    saveSettings();
    badgeEmailSaved.hidden = false;
    badgePrivacySaved.hidden = false;
    showToast("Cleared optional alerts and switched profile to Private.");
  });

  // 5. Account Deactivation
  openDeactivateModalBtn.addEventListener("click", () => {
    if (!deactivateConfirmCheck.checked) {
      errDeactivateEl.textContent = "Please check the confirmation box before deactivating your account.";
      return;
    }
    errDeactivateEl.textContent = "";
    deactivateModal.hidden = false;
  });

  confirmDeactivateBtn.addEventListener("click", () => {
    settings.visibility = "private";
    saveSettings();
    try {
      const rawAcc = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      const list = rawAcc ? JSON.parse(rawAcc) : [];
      if (Array.isArray(list)) {
        const idx = list.findIndex((a) => a.email.toLowerCase() === user.email.toLowerCase());
        if (idx >= 0) {
          list[idx] = { ...list[idx], deactivated: true, visibility: "private" };
        } else {
          list.push({ ...user, deactivated: true, visibility: "private" });
        }
        localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(list));
      }
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch (_) {}
    window.location.href = "login.html";
  });

  // Notification Controls
  markAllReadBtn.addEventListener("click", () => {
    notifications = notifications.map((n) => ({ ...n, unread: false }));
    saveNotifications();
    renderNotifications();
    showToast("All notifications marked as read.");
  });

  clearReadBtn.addEventListener("click", () => {
    const before = notifications.length;
    notifications = notifications.filter((n) => n.unread);
    saveNotifications();
    renderNotifications();
    showToast(
      before === notifications.length
        ? "No read notifications to clear."
        : "Cleared read notifications."
    );
  });

  document.addEventListener("click", (e) => {
    const filterBtn = e.target.closest("[data-notif-filter]");
    if (filterBtn) {
      activeFilter = filterBtn.dataset.notifFilter;
      document.querySelectorAll("[data-notif-filter]").forEach((b) => {
        b.classList.toggle("active", b === filterBtn);
      });
      renderNotifications();
      return;
    }

    const readToggle = e.target.closest("[data-toggle-read]");
    if (readToggle) {
      const id = readToggle.dataset.toggleRead;
      notifications = notifications.map((n) =>
        n.id === id ? { ...n, unread: !n.unread } : n
      );
      saveNotifications();
      renderNotifications();
      return;
    }

    if (e.target.id === "restore-notifs-btn") {
      notifications = DEFAULT_NOTIFICATIONS.map((n) => ({ ...n }));
      activeFilter = "all";
      document.querySelectorAll("[data-notif-filter]").forEach((b) => {
        b.classList.toggle("active", b.dataset.notifFilter === "all");
      });
      saveNotifications();
      renderNotifications();
      showToast("Sample alerts restored.");
      return;
    }

    if (e.target.matches("[data-close-modal]") || e.target === deactivateModal) {
      deactivateModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      deactivateModal.hidden = true;
      closeDashSidebar();
    }
  });

  hydrateSidebarUser();
  syncSectionHighlight();
  renderNotifications();
  hydrateSettingsForms();
})();
