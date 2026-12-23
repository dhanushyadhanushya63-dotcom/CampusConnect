/* =====================================================================
   CampusConnect — Multi-Page Controller
   Handles: login.html, register.html, events.html, announcements.html,
            student-dashboard.html, faculty-dashboard.html, admin-dashboard.html
   ===================================================================== */

(() => {
  "use strict";

  const CC = window.CC;
  if (!CC) return;

  let state = CC.loadState();
  const page = document.body.dataset.page || "";

  const esc = CC.escapeHTML;
  const fmtDate = CC.formatDate;

  /* -------------------------------------------------------------------
     SHARED HELPERS (Brand Logos, Password Toggle, Event/Pass Modals)
  ------------------------------------------------------------------- */
  function injectBrandLogos() {
    document.querySelectorAll("[data-brand-logo]").forEach((el) => {
      el.innerHTML = CC.brandLogoSVG();
    });
  }

  function initPasswordToggles() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-toggle-pw]");
      if (!btn) return;
      const input = document.getElementById(btn.dataset.togglePw);
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "🙈" : "👁️";
    });
  }

  function initSidebarAndTabs(defaultTitle) {
    const sidebar = document.getElementById("dashSidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const menuBtn = document.getElementById("dashMenuBtn");
    const heading = document.getElementById("dashPageHeading");

    const closeSidebar = () => {
      sidebar?.classList.remove("open");
      backdrop?.classList.remove("open");
    };
    menuBtn?.addEventListener("click", () => {
      sidebar?.classList.add("open");
      backdrop?.classList.add("open");
    });
    backdrop?.addEventListener("click", closeSidebar);

    const titles = {
      overview: defaultTitle,
      events: "Browse Events",
      passes: "My Digital Event Passes",
      notices: "Announcements",
      profile: "My Profile",
      create: "Create / Edit Event",
      manage: "Manage Events",
      users: "Manage User Accounts",
      activity: "Platform Activity Log"
    };

    function activateTab(tabName) {
      document.querySelectorAll("[data-dash-tab]").forEach((b) => {
        b.classList.toggle("active", b.dataset.dashTab === tabName);
      });
      document.querySelectorAll(".dash-tab-panel").forEach((p) => {
        p.classList.toggle("active", p.id === `tab-${tabName}`);
      });
      if (heading && titles[tabName]) heading.textContent = titles[tabName];
      closeSidebar();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelectorAll("[data-dash-tab]").forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.dashTab));
    });
    document.querySelectorAll("[data-open-tab]").forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.openTab));
    });

    document.getElementById("logoutBtn")?.addEventListener("click", () => {
      CC.clearSession();
      CC.showToast("Signed Out", "Redirecting to Login page...", "info");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 450);
    });

    return { activateTab };
  }

  function eventCardHTML(evt) {
    const pct = Math.min(100, Math.round((evt.registeredCount / evt.capacity) * 100));
    const isFull = evt.registeredCount >= evt.capacity && !evt.userRegistered;
    return `
      <article class="event-card ${evt.userRegistered ? "registered" : ""}">
        <div class="event-card-top">
          <span class="tag-pill ${CC.categoryColor(evt.category)}">${esc(evt.category)}</span>
          <span class="event-date-chip">${esc(fmtDate(evt.date))}</span>
        </div>
        <h4>${esc(evt.title)}</h4>
        <p class="event-card-desc">${esc(evt.description)}</p>
        <div class="event-meta-row">
          <span>🕒 ${esc(evt.time)}</span>
          <span>📍 ${esc(evt.venue)}</span>
        </div>
        <div class="seat-bar-wrap">
          <div class="seat-bar-label">
            <span>${evt.userRegistered ? "✓ Seat Confirmed" : isFull ? "Seats Full" : "Seats Available"}</span>
            <strong>${evt.registeredCount} / ${evt.capacity}</strong>
          </div>
          <div class="seat-bar-track">
            <div class="seat-bar-fill ${isFull ? "full" : ""}" style="width:${pct}%"></div>
          </div>
        </div>
        <div class="event-card-actions">
          <button type="button" class="btn btn-glass btn-sm" data-view-event="${evt.id}">Details</button>
          ${
            evt.userRegistered
              ? `<button type="button" class="btn btn-sm btn-register-done" data-view-pass="${evt.id}">✓ View Pass</button>`
              : `<button type="button" class="btn btn-primary btn-sm ripple" data-register-event="${evt.id}" ${isFull ? "disabled" : ""}>${isFull ? "Full" : "Register Now"}</button>`
          }
        </div>
      </article>
    `;
  }

  function noticeCardLargeHTML(n, allowDelete = false) {
    const prioClass = n.priority === "URGENT" ? "coral" : n.priority === "EVENT" ? "violet" : "cyan";
    return `
      <article class="notice-card-lg ${n.unread ? "unread" : ""}">
        <div class="notice-top">
          <span class="tag-pill ${prioClass}">${esc(n.priority)}</span>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <span style="font-size:0.75rem;color:var(--text-soft);">${esc(n.audience)}</span>
            ${allowDelete ? `<button type="button" class="mini-btn danger" data-delete-notice="${n.id}">Delete</button>` : ""}
          </div>
        </div>
        <h3>${esc(n.title)}</h3>
        <p>${esc(n.body)}</p>
        <div class="notice-foot">
          <span>Published by <strong>${esc(n.author)}</strong></span>
          <span>${esc(n.time)}</span>
        </div>
      </article>
    `;
  }

  function renderCategoryBarChart(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const cats = ["Tech", "Workshop", "Cultural", "Sports"];
    const totals = cats.map((cat) => ({
      cat,
      count: state.events.filter((e) => e.category === cat).reduce((s, e) => s + e.registeredCount, 0)
    }));
    const maxVal = Math.max(1, ...totals.map((t) => t.count));
    el.innerHTML = totals
      .map(
        (t) => `
        <div class="bar-row">
          <strong>${t.cat}</strong>
          <div class="bar-track">
            <div class="bar-fill c-${t.cat}" style="width:${Math.round((t.count / maxVal) * 100)}%"></div>
          </div>
          <span class="bar-count">${t.count}</span>
        </div>
      `
      )
      .join("");
  }

  function renderActivityList(containerId, limit = 8) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const items = (state.activity || []).slice(0, limit);
    el.innerHTML = items.length
      ? items
          .map(
            (a) => `
          <div class="activity-item">
            <span class="activity-icon">${esc(a.icon)}</span>
            <div>
              <strong>${esc(a.text)}</strong>
              <small>${esc(a.time)}</small>
            </div>
          </div>
        `
          )
          .join("")
      : `<p style="color:var(--text-muted);font-size:0.88rem;">No activity recorded yet.</p>`;
  }

  function openModal(id) {
    document.getElementById(id)?.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function showEventDetailsModal(evtId) {
    const evt = state.events.find((e) => e.id === evtId);
    const box = document.getElementById("eventModalContent");
    if (!evt || !box) return;
    box.innerHTML = `
      <button type="button" class="modal-close" data-close-modal="eventModal" aria-label="Close">✕</button>
      <span class="tag-pill ${CC.categoryColor(evt.category)}">${esc(evt.category)}</span>
      <h3 style="margin:0.65rem 0 0.4rem;font-family:var(--font-display);font-size:1.45rem;">${esc(evt.title)}</h3>
      <p style="margin:0 0 1.1rem;color:var(--text-muted);font-size:0.93rem;">${esc(evt.description)}</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-bottom:1.25rem;">
        <div class="mini-kpi" style="padding:0.75rem;"><span class="kpi-label">Date &amp; Time</span><strong style="display:block;font-size:0.88rem;margin-top:2px;">${esc(fmtDate(evt.date))} • ${esc(evt.time)}</strong></div>
        <div class="mini-kpi" style="padding:0.75rem;"><span class="kpi-label">Venue</span><strong style="display:block;font-size:0.88rem;margin-top:2px;">${esc(evt.venue)}</strong></div>
        <div class="mini-kpi" style="padding:0.75rem;"><span class="kpi-label">Organizer</span><strong style="display:block;font-size:0.88rem;margin-top:2px;">${esc(evt.organizer)}</strong></div>
        <div class="mini-kpi" style="padding:0.75rem;"><span class="kpi-label">Seats</span><strong style="display:block;font-size:0.88rem;margin-top:2px;">${evt.registeredCount} / ${evt.capacity}</strong></div>
      </div>
      ${
        evt.userRegistered
          ? `<button type="button" class="btn btn-register-done btn-block" data-view-pass="${evt.id}">✓ View Digital Event Pass</button>`
          : `<button type="button" class="btn btn-primary btn-block ripple" data-register-event="${evt.id}">Register Now (1-Click)</button>`
      }
    `;
    openModal("eventModal");
  }

  function showPassModal(evtId) {
    const evt = state.events.find((e) => e.id === evtId);
    const box = document.getElementById("eventModalContent");
    if (!evt || !box) return;
    const passCode = `CC-2027-${evt.id.replace(/\D/g, "").slice(-4) || "101"}84`;
    const studentName = state.currentUser?.student?.name || "Student";
    box.innerHTML = `
      <button type="button" class="modal-close" data-close-modal="eventModal" aria-label="Close">✕</button>
      <div style="text-align:center;">
        <span class="tag-pill emerald">CONFIRMED PASS</span>
        <h3 style="margin:0.5rem 0 0.25rem;font-family:var(--font-display);">Digital Event Pass</h3>
        <p style="margin:0;color:var(--text-muted);font-size:0.85rem;">Present this QR pass at check-in.</p>
      </div>
      <div class="ticket-pass">
        <div class="ticket-top"><span>CAMPUSCONNECT</span><strong>#${esc(passCode)}</strong></div>
        <h4>${esc(evt.title)}</h4>
        <div class="ticket-grid">
          <div class="ticket-details">
            <div><span>Attendee:</span> <strong>${esc(studentName)}</strong></div>
            <div><span>Date:</span> <strong>${esc(fmtDate(evt.date))}</strong></div>
            <div><span>Time:</span> <strong>${esc(evt.time)}</strong></div>
            <div><span>Venue:</span> <strong>${esc(evt.venue)}</strong></div>
          </div>
          <div class="qr-box">${CC.generatePseudoQR(passCode + evt.title)}</div>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-block" data-close-modal="eventModal">Done</button>
    `;
    openModal("eventModal");
  }

  function showRegistrantsModal(evtId) {
    const evt = state.events.find((e) => e.id === evtId);
    const box = document.getElementById("infoModalContent");
    if (!evt || !box) return;
    const rows = evt.registrants?.length
      ? evt.registrants
          .map(
            (r) => `
          <div class="registrant-row">
            <div><strong>${esc(r.name)}</strong><br><small>${esc(r.dept)}</small></div>
            <span class="tag-pill emerald">${esc(r.time)}</span>
          </div>
        `
          )
          .join("")
      : `<p style="color:var(--text-muted);font-size:0.88rem;">No registrant entries yet.</p>`;

    box.innerHTML = `
      <button type="button" class="modal-close" data-close-modal="infoModal" aria-label="Close">✕</button>
      <span class="tag-pill violet">EVENT REGISTRANTS</span>
      <h3 style="margin:0.55rem 0 0.2rem;font-family:var(--font-display);">${esc(evt.title)}</h3>
      <p style="margin:0 0 1rem;color:var(--text-muted);font-size:0.86rem;">Total: <strong>${evt.registeredCount} / ${evt.capacity}</strong> students registered</p>
      <div>${rows}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;margin-top:1rem;">
        <button type="button" class="btn btn-glass" data-export-csv="${evt.id}">⬇ Export CSV</button>
        <button type="button" class="btn btn-primary" data-close-modal="infoModal">Close</button>
      </div>
    `;
    openModal("infoModal");
  }

  function exportRegistrantsCSV(evtId) {
    const evt = state.events.find((e) => e.id === evtId);
    if (!evt) return;
    const lines = ["Name,Department,RegisteredAt"];
    (evt.registrants || []).forEach((r) => {
      lines.push(`"${r.name.replace(/"/g, '""')}","${r.dept.replace(/"/g, '""')}","${r.time}"`);
    });
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${evt.id}-registrants.csv`;
    a.click();
    URL.revokeObjectURL(url);
    CC.showToast("CSV Downloaded", `Exported attendee list for ${evt.title}.`, "success");
  }

  function registerForEvent(evtId, rerender) {
    const evt = state.events.find((e) => e.id === evtId);
    if (!evt || evt.userRegistered || evt.registeredCount >= evt.capacity) return;
    evt.userRegistered = true;
    evt.registeredCount += 1;
    const student = state.currentUser.student;
    evt.registrants = evt.registrants || [];
    evt.registrants.unshift({
      name: student.name,
      dept: student.sub || "Student",
      time: "Just now"
    });
    CC.logActivity(state, "🎟️", `${student.name} registered for ${evt.title}`, "emerald");
    CC.saveState(state);
    rerender();
    CC.launchConfetti(80);
    CC.showToast("Registration Confirmed!", `Digital pass ready for ${evt.title}.`, "success");
    showPassModal(evt.id);
  }

  function bindEventDelegation(rerender) {
    document.addEventListener("click", (e) => {
      const viewEvt = e.target.closest("[data-view-event]");
      if (viewEvt) return showEventDetailsModal(viewEvt.dataset.viewEvent);

      const viewPass = e.target.closest("[data-view-pass]");
      if (viewPass) return showPassModal(viewPass.dataset.viewPass);

      const regBtn = e.target.closest("[data-register-event]");
      if (regBtn) return registerForEvent(regBtn.dataset.registerEvent, rerender);

      const csvBtn = e.target.closest("[data-export-csv]");
      if (csvBtn) return exportRegistrantsCSV(csvBtn.dataset.exportCsv);
    });
  }

  /* -------------------------------------------------------------------
     PAGE 1: LOGIN PAGE (login.html)
  ------------------------------------------------------------------- */
  function initLoginPage() {
    let selectedRole = "student";
    const emailEl = document.getElementById("loginEmail");
    const submitBtn = document.getElementById("loginSubmitBtn");

    function setRole(role) {
      selectedRole = role;
      document.querySelectorAll("[data-login-role]").forEach((c) => {
        c.classList.toggle("active", c.dataset.loginRole === role);
      });
      const label = role.charAt(0).toUpperCase() + role.slice(1);
      if (emailEl) emailEl.value = state.currentUser[role].email;
      if (submitBtn) submitBtn.querySelector("span").textContent = `Sign In to ${label} Dashboard`;
    }

    document.querySelectorAll("[data-login-role]").forEach((chip) => {
      chip.addEventListener("click", () => setRole(chip.dataset.loginRole));
    });
    document.querySelectorAll("[data-autofill]").forEach((chip) => {
      chip.addEventListener("click", () => {
        setRole(chip.dataset.autofill);
        document.getElementById("loginPassword").value = "Campus@2027";
        CC.showToast("Demo Filled", `Loaded ${chip.dataset.autofill} credentials.`, "info");
      });
    });

    document.getElementById("forgotPwLink")?.addEventListener("click", (e) => {
      e.preventDefault();
      CC.showToast("Reset Demo", "In production, a reset email link will be sent via Spring Boot Mail.", "info");
    });

    document.getElementById("loginPageForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.querySelector("span").textContent = "Authenticating...";
      state.currentRole = selectedRole;
      const enteredEmail = emailEl.value.trim();
      if (enteredEmail) state.currentUser[selectedRole].email = enteredEmail;
      CC.setSession(selectedRole, state.currentUser[selectedRole]);
      CC.logActivity(state, "🔐", `${state.currentUser[selectedRole].name} logged in as ${selectedRole}`, "cyan");
      CC.saveState(state);
      CC.launchConfetti(45);
      setTimeout(() => {
        window.location.href = CC.dashboardUrlFor(selectedRole);
      }, 650);
    });
  }

  /* -------------------------------------------------------------------
     PAGE 2: REGISTER PAGE (register.html)
  ------------------------------------------------------------------- */
  function initRegisterPage() {
    let selectedRole = "student";
    const idLabel = document.getElementById("regIdLabel");
    const yearLabel = document.getElementById("regYearLabel");
    const submitBtn = document.getElementById("regSubmitBtn");
    const pwInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("regConfirm");
    const pwErr = document.getElementById("regPwError");
    const barFill = document.getElementById("pwStrengthFill");
    const barText = document.getElementById("pwStrengthText");

    document.querySelectorAll("[data-reg-role]").forEach((chip) => {
      chip.addEventListener("click", () => {
        selectedRole = chip.dataset.regRole;
        document.querySelectorAll("[data-reg-role]").forEach((c) => c.classList.toggle("active", c === chip));
        const label = selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1);
        submitBtn.querySelector("span").textContent = `Create ${label} Account`;
        if (idLabel) idLabel.textContent = selectedRole === "student" ? "Register / Roll No." : "Employee / Staff ID";
        if (yearLabel) yearLabel.textContent = selectedRole === "student" ? "Year / Semester" : "Experience / Level";
      });
    });

    pwInput?.addEventListener("input", () => {
      const v = pwInput.value;
      let score = 0;
      if (v.length >= 6) score++;
      if (/[A-Z]/.test(v) || /\d/.test(v)) score++;
      if (/[^A-Za-z0-9]/.test(v) || v.length >= 10) score++;
      const colors = ["#fb7185", "#f59e0b", "#10b981"];
      const labels = ["Weak", "Good", "Strong"];
      barFill.style.width = `${v ? (score / 3) * 100 : 0}%`;
      barFill.style.background = colors[Math.max(0, score - 1)] || "#fb7185";
      barText.textContent = `Password strength: ${v ? labels[Math.max(0, score - 1)] : "—"}`;
    });

    document.getElementById("registerPageForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (pwInput.value !== confirmInput.value) {
        pwErr.classList.remove("hidden");
        return;
      }
      pwErr.classList.add("hidden");

      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const dept = document.getElementById("regDept").value;
      const rollId = document.getElementById("regIdCode").value.trim();
      const semester = document.getElementById("regYear").value;
      const roleCap = selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1);
      const colors = { student: "#06b6d4", faculty: "#8b5cf6", admin: "#f59e0b" };

      state.currentRole = selectedRole;
      state.currentUser[selectedRole] = {
        name,
        email,
        dept,
        rollId,
        semester,
        initials: CC.initialsOf(name),
        sub: `${dept.split(" ")[0]} • ${semester}`
      };

      state.users.unshift({
        id: `u-${Date.now()}`,
        name,
        email,
        role: roleCap,
        status: "Active",
        color: colors[selectedRole] || "#6366f1",
        dept
      });

      CC.logActivity(state, "✨", `New ${roleCap} account created: ${name}`, "emerald");
      CC.setSession(selectedRole, state.currentUser[selectedRole]);
      CC.saveState(state);

      submitBtn.disabled = true;
      submitBtn.querySelector("span").textContent = "Creating account...";
      CC.launchConfetti(85);
      CC.showToast("Account Created!", `Welcome to CampusConnect, ${name}!`, "success");
      setTimeout(() => {
        window.location.href = CC.dashboardUrlFor(selectedRole);
      }, 850);
    });
  }

  /* -------------------------------------------------------------------
     PAGE 3: EVENTS DIRECTORY (events.html)
  ------------------------------------------------------------------- */
  function initEventsPage() {
    let cat = "All";
    let q = "";
    const grid = document.getElementById("catalogEventsGrid");
    const countText = document.getElementById("catalogCountText");

    function render() {
      const filtered = state.events.filter((evt) => {
        const mCat = cat === "All" || (cat === "Registered" ? evt.userRegistered : evt.category === cat);
        const ql = q.trim().toLowerCase();
        const mSearch = !ql || evt.title.toLowerCase().includes(ql) || evt.venue.toLowerCase().includes(ql) || evt.category.toLowerCase().includes(ql);
        return mCat && mSearch;
      });
      if (countText) countText.textContent = `Showing ${filtered.length} of ${state.events.length} campus events.`;
      if (grid) {
        grid.innerHTML = filtered.length
          ? filtered.map(eventCardHTML).join("")
          : `<div class="dash-box" style="grid-column:1/-1;text-align:center;color:var(--text-muted);">No events match your current filter.</div>`;
      }
    }

    document.querySelectorAll("#catalogFilterPills .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        cat = pill.dataset.cat;
        document.querySelectorAll("#catalogFilterPills .filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        render();
      });
    });

    document.getElementById("catalogSearchInput")?.addEventListener("input", (e) => {
      q = e.target.value;
      render();
    });

    document.querySelectorAll("#catalogViewToggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#catalogViewToggle button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        grid?.classList.toggle("list-view", btn.dataset.view === "list");
      });
    });

    bindEventDelegation(render);
    render();
  }

  /* -------------------------------------------------------------------
     PAGE 4: ANNOUNCEMENTS BOARD (announcements.html)
  ------------------------------------------------------------------- */
  function initAnnouncementsPage() {
    let prio = "All";
    let q = "";
    const grid = document.getElementById("noticeBoardGrid");
    const countText = document.getElementById("noticeCountText");

    function render() {
      const filtered = state.announcements.filter((n) => {
        const mPrio = prio === "All" || n.priority === prio;
        const ql = q.trim().toLowerCase();
        const mSearch = !ql || n.title.toLowerCase().includes(ql) || n.body.toLowerCase().includes(ql);
        return mPrio && mSearch;
      });
      const unread = state.announcements.filter((n) => n.unread).length;
      if (countText) countText.textContent = `Showing ${filtered.length} notices • ${unread} unread.`;
      if (grid) {
        grid.innerHTML = filtered.length
          ? filtered.map((n) => noticeCardLargeHTML(n, false)).join("")
          : `<div class="dash-box" style="grid-column:1/-1;text-align:center;color:var(--text-muted);">No announcements found.</div>`;
      }
    }

    document.querySelectorAll("#noticeFilterPills .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        prio = pill.dataset.prio;
        document.querySelectorAll("#noticeFilterPills .filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        render();
      });
    });

    document.getElementById("noticeSearchInput")?.addEventListener("input", (e) => {
      q = e.target.value;
      render();
    });

    document.getElementById("pageMarkAllReadBtn")?.addEventListener("click", () => {
      state.announcements.forEach((n) => (n.unread = false));
      CC.saveState(state);
      render();
      CC.showToast("All Caught Up", "All announcements marked as read.", "info");
    });

    render();
  }

  /* -------------------------------------------------------------------
     PAGE 5: STUDENT DASHBOARD (student-dashboard.html)
  ------------------------------------------------------------------- */
  function initStudentDashboard() {
    initSidebarAndTabs("Student Overview");
    let cat = "All";
    let q = "";

    function syncUserUI() {
      const u = state.currentUser.student;
      document.getElementById("sdSideAvatar").textContent = u.initials;
      document.getElementById("sdSideName").textContent = u.name;
      document.getElementById("sdSideSub").textContent = u.sub;
      document.getElementById("sdWelcomeName").textContent = u.name.split(" ")[0];
      document.getElementById("sdProfAv").textContent = u.initials;
      document.getElementById("sdProfName").textContent = u.name;
      document.getElementById("sdProfEmail").textContent = u.email;
      document.getElementById("profNameInput").value = u.name;
      document.getElementById("profRollInput").value = u.rollId || "";
      document.getElementById("profDeptInput").value = u.dept || "";
      document.getElementById("profSemInput").value = u.semester || "";
    }

    function render() {
      const myEvents = state.events.filter((e) => e.userRegistered);
      const unread = state.announcements.filter((n) => n.unread).length;

      document.getElementById("sdKpiRegistered").textContent = String(myEvents.length);
      document.getElementById("sdKpiTotal").textContent = String(state.events.length);
      document.getElementById("sdKpiUnread").textContent = String(unread);
      document.getElementById("sdKpiPoints").textContent = String(myEvents.length * 20);
      document.getElementById("sdPassBadge").textContent = String(myEvents.length);
      const ub = document.getElementById("sdUnreadBadge");
      ub.textContent = String(unread);
      ub.style.display = unread > 0 ? "inline-block" : "none";

      // Overview Featured Events
      document.getElementById("sdOverviewEvents").innerHTML = state.events.slice(0, 4).map(eventCardHTML).join("");

      // Overview Notices
      document.getElementById("sdOverviewNotices").innerHTML = state.announcements
        .slice(0, 4)
        .map(
          (n) => `
          <div class="notice-item ${n.unread ? "unread" : ""}">
            <div class="notice-top">
              <span class="tag-pill ${n.priority === "URGENT" ? "coral" : n.priority === "EVENT" ? "violet" : "cyan"}">${esc(n.priority)}</span>
              <span style="font-size:0.7rem;color:var(--text-soft);">${esc(n.time)}</span>
            </div>
            <h4>${esc(n.title)}</h4>
            <p>${esc(n.body)}</p>
          </div>
        `
        )
        .join("");

      // Filtered Events tab
      const filtered = state.events.filter((e) => {
        const mc = cat === "All" || e.category === cat;
        const ql = q.trim().toLowerCase();
        const ms = !ql || e.title.toLowerCase().includes(ql) || e.venue.toLowerCase().includes(ql);
        return mc && ms;
      });
      document.getElementById("sdAllEventsGrid").innerHTML = filtered.length
        ? filtered.map(eventCardHTML).join("")
        : `<p style="color:var(--text-muted);">No matching events.</p>`;

      // Passes Gallery
      const passesGrid = document.getElementById("sdPassesGrid");
      passesGrid.innerHTML = myEvents.length
        ? myEvents
            .map((evt) => {
              const passCode = `CC-2027-${evt.id.replace(/\D/g, "").slice(-4) || "101"}84`;
              return `
              <div class="ticket-pass" style="margin:0;cursor:pointer;" data-view-pass="${evt.id}">
                <div class="ticket-top"><span>DIGITAL PASS</span><strong>#${esc(passCode)}</strong></div>
                <h4>${esc(evt.title)}</h4>
                <div class="ticket-grid">
                  <div class="ticket-details">
                    <div><span>Date:</span> <strong>${esc(fmtDate(evt.date))}</strong></div>
                    <div><span>Time:</span> <strong>${esc(evt.time)}</strong></div>
                    <div><span>Venue:</span> <strong>${esc(evt.venue)}</strong></div>
                  </div>
                  <div class="qr-box">${CC.generatePseudoQR(passCode + evt.title)}</div>
                </div>
              </div>
            `;
            })
            .join("")
        : `<div style="grid-column:1/-1;text-align:center;padding:2rem;color:var(--text-muted);">You haven't registered for any event yet. Browse events to get your first Digital Pass!</div>`;

      // Full Notices tab
      document.getElementById("sdFullNoticesGrid").innerHTML = state.announcements.map((n) => noticeCardLargeHTML(n)).join("");
    }

    document.querySelectorAll("#sdCategoryPills .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        cat = pill.dataset.cat;
        document.querySelectorAll("#sdCategoryPills .filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        render();
      });
    });

    document.getElementById("sdEventSearch")?.addEventListener("input", (e) => {
      q = e.target.value;
      render();
    });

    const markRead = () => {
      state.announcements.forEach((n) => (n.unread = false));
      CC.saveState(state);
      render();
      CC.showToast("All Caught Up", "All announcements marked as read.", "info");
    };
    document.getElementById("sdQuickMarkRead")?.addEventListener("click", markRead);
    document.getElementById("sdAllMarkReadBtn")?.addEventListener("click", markRead);

    document.getElementById("sdProfileForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("profNameInput").value.trim();
      const rollId = document.getElementById("profRollInput").value.trim();
      const dept = document.getElementById("profDeptInput").value.trim();
      const semester = document.getElementById("profSemInput").value.trim();
      state.currentUser.student = {
        ...state.currentUser.student,
        name,
        rollId,
        dept,
        semester,
        initials: CC.initialsOf(name),
        sub: `${dept.split(" ")[0] || "Student"} • ${semester}`
      };
      CC.saveState(state);
      syncUserUI();
      CC.showToast("Profile Saved", "Your student profile has been updated.", "success");
    });

    bindEventDelegation(render);
    syncUserUI();
    render();
  }

  /* -------------------------------------------------------------------
     PAGE 6: FACULTY DASHBOARD (faculty-dashboard.html)
  ------------------------------------------------------------------- */
  function initFacultyDashboard() {
    const { activateTab } = initSidebarAndTabs("Faculty Overview");
    const u = state.currentUser.faculty;
    document.getElementById("fdSideAvatar").textContent = u.initials;
    document.getElementById("fdSideName").textContent = u.name;
    document.getElementById("fdSideSub").textContent = u.sub;
    document.getElementById("fdWelcomeName").textContent = u.name;

    const dateInput = document.getElementById("fdDate");
    if (dateInput && !dateInput.value) dateInput.value = "2027-02-15";

    const editIdEl = document.getElementById("fdEditEventId");
    const headingEl = document.getElementById("fdFormHeading");
    const submitBtn = document.getElementById("fdSubmitEventBtn");
    const cancelEditBtn = document.getElementById("fdCancelEditBtn");
    const navLabel = document.getElementById("fdCreateNavLabel");

    function resetFormMode() {
      editIdEl.value = "";
      headingEl.textContent = "+ Create New College Event";
      submitBtn.querySelector("span").textContent = "Publish Event to Campus";
      cancelEditBtn.classList.add("hidden");
      navLabel.textContent = "Create Event";
      document.getElementById("fdEventForm").reset();
      document.getElementById("fdCapacity").value = "80";
      document.getElementById("fdTime").value = "10:00 AM";
      document.getElementById("fdDate").value = "2027-02-15";
    }

    cancelEditBtn?.addEventListener("click", resetFormMode);

    function render() {
      const totalRegs = state.events.reduce((s, e) => s + e.registeredCount, 0);
      const totalCap = state.events.reduce((s, e) => s + e.capacity, 0);
      const fill = totalCap > 0 ? Math.round((totalRegs / totalCap) * 100) : 0;

      document.getElementById("fdKpiEvents").textContent = String(state.events.length);
      document.getElementById("fdKpiRegs").textContent = String(totalRegs);
      document.getElementById("fdKpiFill").textContent = `${fill}%`;
      document.getElementById("fdKpiSeatsLeft").textContent = String(Math.max(0, totalCap - totalRegs));

      renderCategoryBarChart("fdBarChart");
      renderActivityList("fdActivityList", 6);

      document.getElementById("fdEventsTableBody").innerHTML = state.events
        .map(
          (evt) => `
          <tr>
            <td><strong>${esc(evt.title)}</strong><small>${esc(evt.category)} • ${esc(evt.venue)}</small></td>
            <td><strong>${esc(fmtDate(evt.date))}</strong><small>${esc(evt.time)}</small></td>
            <td><strong>${evt.registeredCount} / ${evt.capacity}</strong><small>${Math.round((evt.registeredCount / evt.capacity) * 100)}% filled</small></td>
            <td>
              <div class="tbl-actions" style="flex-wrap:wrap;">
                <button type="button" class="mini-btn" data-fd-edit="${evt.id}">Edit</button>
                <button type="button" class="mini-btn" data-fd-regs="${evt.id}">Registrants</button>
                <button type="button" class="mini-btn" data-fd-share="${evt.id}">Share</button>
                <button type="button" class="mini-btn danger" data-fd-del="${evt.id}">Delete</button>
              </div>
            </td>
          </tr>
        `
        )
        .join("");

      document.getElementById("fdNoticesGrid").innerHTML = state.announcements.map((n) => noticeCardLargeHTML(n)).join("");
    }

    document.getElementById("fdEventForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = editIdEl.value;
      const payload = {
        title: document.getElementById("fdTitle").value.trim(),
        category: document.getElementById("fdCategory").value,
        capacity: Math.max(10, Number(document.getElementById("fdCapacity").value) || 80),
        date: document.getElementById("fdDate").value,
        time: document.getElementById("fdTime").value.trim(),
        venue: document.getElementById("fdVenue").value.trim(),
        description: document.getElementById("fdDesc").value.trim()
      };

      if (editId) {
        const evt = state.events.find((x) => x.id === editId);
        if (evt) {
          Object.assign(evt, payload);
          CC.logActivity(state, "✏️", `${u.name} updated event: ${evt.title}`, "violet");
          CC.showToast("Event Updated!", `"${evt.title}" changes are live everywhere.`, "success");
        }
      } else {
        const newEvt = {
          id: `evt-${Date.now().toString().slice(-4)}`,
          ...payload,
          organizer: u.name,
          registeredCount: 0,
          userRegistered: false,
          registrants: []
        };
        state.events.unshift(newEvt);
        CC.logActivity(state, "📅", `${u.name} created new event: ${newEvt.title}`, "violet");
        CC.launchConfetti(60);
        CC.showToast("Event Published!", `"${newEvt.title}" is now visible to students.`, "success");
      }

      CC.saveState(state);
      resetFormMode();
      render();
      activateTab("manage");
    });

    document.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-fd-edit]");
      if (editBtn) {
        const evt = state.events.find((x) => x.id === editBtn.dataset.fdEdit);
        if (!evt) return;
        editIdEl.value = evt.id;
        document.getElementById("fdTitle").value = evt.title;
        document.getElementById("fdCategory").value = evt.category;
        document.getElementById("fdCapacity").value = evt.capacity;
        document.getElementById("fdDate").value = evt.date;
        document.getElementById("fdTime").value = evt.time;
        document.getElementById("fdVenue").value = evt.venue;
        document.getElementById("fdDesc").value = evt.description;
        headingEl.textContent = `Edit Event: ${evt.title}`;
        submitBtn.querySelector("span").textContent = "Save Event Changes";
        cancelEditBtn.classList.remove("hidden");
        navLabel.textContent = "Edit Event";
        activateTab("create");
        return;
      }

      const regsBtn = e.target.closest("[data-fd-regs]");
      if (regsBtn) return showRegistrantsModal(regsBtn.dataset.fdRegs);

      const shareBtn = e.target.closest("[data-fd-share]");
      if (shareBtn) {
        const evt = state.events.find((x) => x.id === shareBtn.dataset.fdShare);
        if (!evt) return;
        const text = `${evt.title} — ${fmtDate(evt.date)} at ${evt.time}, ${evt.venue} (Register on CampusConnect)`;
        navigator.clipboard?.writeText(text).catch(() => {});
        CC.showToast("Event Info Copied!", "Share text copied to clipboard.", "info");
        return;
      }

      const delBtn = e.target.closest("[data-fd-del]");
      if (delBtn) {
        const evt = state.events.find((x) => x.id === delBtn.dataset.fdDel);
        if (!evt) return;
        state.events = state.events.filter((x) => x.id !== evt.id);
        CC.logActivity(state, "🗑️", `${u.name} deleted event: ${evt.title}`, "coral");
        CC.saveState(state);
        render();
        CC.showToast("Event Deleted", `"${evt.title}" removed.`, "warning");
      }

      const csvBtn = e.target.closest("[data-export-csv]");
      if (csvBtn) return exportRegistrantsCSV(csvBtn.dataset.exportCsv);
    });

    render();
  }

  /* -------------------------------------------------------------------
     PAGE 7: ADMIN DASHBOARD (admin-dashboard.html)
  ------------------------------------------------------------------- */
  function initAdminDashboard() {
    initSidebarAndTabs("Admin Overview");
    const u = state.currentUser.admin;
    document.getElementById("adSideAvatar").textContent = u.initials;
    document.getElementById("adSideName").textContent = u.name;
    document.getElementById("adSideSub").textContent = u.sub;

    let userQ = "";
    let roleFilter = "All";

    function render() {
      document.getElementById("adKpiUsers").textContent = String(state.users.length);
      document.getElementById("adKpiEvents").textContent = String(state.events.length);
      document.getElementById("adKpiNotices").textContent = String(state.announcements.length);

      renderCategoryBarChart("adBarChart");
      renderActivityList("adActivityList", 12);

      // Donut Chart (Active vs Suspended)
      const activeCount = state.users.filter((x) => x.status === "Active").length;
      const total = Math.max(1, state.users.length);
      const activePct = Math.round((activeCount / total) * 100);
      document.getElementById("adDonutChart").innerHTML = `
        <div class="donut-ring" style="background:conic-gradient(#10b981 0% ${activePct}%, #fb7185 ${activePct}% 100%);">
          <div class="donut-hole">
            <div><strong>${activePct}%</strong><small style="display:block;">Active</small></div>
          </div>
        </div>
        <div class="donut-legend">
          <div class="legend-row"><span class="legend-dot" style="background:#10b981;"></span><span>Active Accounts: <strong>${activeCount}</strong></span></div>
          <div class="legend-row"><span class="legend-dot" style="background:#fb7185;"></span><span>Suspended: <strong>${state.users.length - activeCount}</strong></span></div>
          <div class="legend-row"><span class="legend-dot" style="background:#6366f1;"></span><span>Total Users: <strong>${state.users.length}</strong></span></div>
        </div>
      `;

      // Users list
      const ql = userQ.trim().toLowerCase();
      const filteredUsers = state.users.filter((x) => {
        const mr = roleFilter === "All" || x.role === roleFilter;
        const ms = !ql || x.name.toLowerCase().includes(ql) || x.email.toLowerCase().includes(ql);
        return mr && ms;
      });
      document.getElementById("adUsersList").innerHTML = filteredUsers.length
        ? filteredUsers
            .map(
              (usr) => `
            <div class="user-row">
              <div class="user-meta">
                <span class="user-av" style="background:${usr.color}">${esc(CC.initialsOf(usr.name))}</span>
                <div>
                  <strong>${esc(usr.name)}</strong>
                  <small>${esc(usr.role)} • ${esc(usr.email)}</small>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:0.45rem;">
                <button type="button" class="status-toggle ${usr.status === "Suspended" ? "suspended" : ""}" data-ad-toggle="${usr.id}">${esc(usr.status)}</button>
                <button type="button" class="mini-btn danger" data-ad-del-user="${usr.id}">✕</button>
              </div>
            </div>
          `
            )
            .join("")
        : `<p style="color:var(--text-muted);font-size:0.88rem;">No matching users.</p>`;

      // Events table
      document.getElementById("adEventsTableBody").innerHTML = state.events
        .map(
          (evt) => `
          <tr>
            <td><strong>${esc(evt.title)}</strong><small>${esc(evt.category)}</small></td>
            <td>${esc(evt.organizer)}</td>
            <td><strong>${esc(fmtDate(evt.date))}</strong><small>${esc(evt.venue)}</small></td>
            <td>${evt.registeredCount} / ${evt.capacity}</td>
            <td>
              <div class="tbl-actions">
                <button type="button" class="mini-btn" data-ad-regs="${evt.id}">View</button>
                <button type="button" class="mini-btn danger" data-ad-del-evt="${evt.id}">Delete</button>
              </div>
            </td>
          </tr>
        `
        )
        .join("");

      // Announcements list
      document.getElementById("adNoticesList").innerHTML = state.announcements
        .map((n) => noticeCardLargeHTML(n, true))
        .join("");
    }

    document.getElementById("adUserSearch")?.addEventListener("input", (e) => {
      userQ = e.target.value;
      render();
    });
    document.getElementById("adRoleFilter")?.addEventListener("change", (e) => {
      roleFilter = e.target.value;
      render();
    });

    document.getElementById("adResetDemoBtn")?.addEventListener("click", () => {
      state = CC.resetState();
      render();
      CC.showToast("Demo Data Reset", "All sample accounts, events, and notices restored.", "info");
    });

    document.getElementById("adNoticeForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const notice = {
        id: `ntc-${Date.now()}`,
        title: document.getElementById("adNoticeTitle").value.trim(),
        priority: document.getElementById("adNoticePriority").value,
        audience: document.getElementById("adNoticeAudience").value,
        body: document.getElementById("adNoticeBody").value.trim(),
        author: "Admin",
        time: "Just now",
        unread: true
      };
      state.announcements.unshift(notice);
      CC.logActivity(state, "📢", `Admin published ${notice.priority} notice: ${notice.title}`, "coral");
      CC.saveState(state);
      e.target.reset();
      CC.launchConfetti(50);
      render();
      CC.showToast("Announcement Broadcasted!", "Live on Notice Board & Student Dashboard.", "success");
    });

    document.addEventListener("click", (e) => {
      const toggle = e.target.closest("[data-ad-toggle]");
      if (toggle) {
        const usr = state.users.find((x) => x.id === toggle.dataset.adToggle);
        if (!usr) return;
        usr.status = usr.status === "Active" ? "Suspended" : "Active";
        CC.logActivity(state, "🛡️", `Admin set ${usr.name}'s status to ${usr.status}`, "amber");
        CC.saveState(state);
        render();
        CC.showToast("Account Updated", `${usr.name} is now ${usr.status}.`, usr.status === "Active" ? "success" : "warning");
        return;
      }

      const delUser = e.target.closest("[data-ad-del-user]");
      if (delUser) {
        const usr = state.users.find((x) => x.id === delUser.dataset.adDelUser);
        if (!usr) return;
        state.users = state.users.filter((x) => x.id !== usr.id);
        CC.logActivity(state, "🗑️", `Admin removed user account: ${usr.name}`, "coral");
        CC.saveState(state);
        render();
        CC.showToast("User Removed", `${usr.name} removed from system.`, "warning");
        return;
      }

      const delEvt = e.target.closest("[data-ad-del-evt]");
      if (delEvt) {
        const evt = state.events.find((x) => x.id === delEvt.dataset.adDelEvt);
        if (!evt) return;
        state.events = state.events.filter((x) => x.id !== evt.id);
        CC.logActivity(state, "🗑️", `Admin deleted event: ${evt.title}`, "coral");
        CC.saveState(state);
        render();
        CC.showToast("Event Removed", `"${evt.title}" deleted.`, "warning");
        return;
      }

      const regs = e.target.closest("[data-ad-regs]");
      if (regs) return showRegistrantsModal(regs.dataset.adRegs);

      const delNotice = e.target.closest("[data-delete-notice]");
      if (delNotice) {
        const id = delNotice.dataset.deleteNotice;
        state.announcements = state.announcements.filter((n) => n.id !== id);
        CC.saveState(state);
        render();
        CC.showToast("Notice Deleted", "Removed from campus notice board.", "warning");
        return;
      }

      const csvBtn = e.target.closest("[data-export-csv]");
      if (csvBtn) return exportRegistrantsCSV(csvBtn.dataset.exportCsv);
    });

    render();
  }

  /* -------------------------------------------------------------------
     BOOT
  ------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    injectBrandLogos();
    CC.initTheme();
    CC.initParticles();
    CC.initVisualEffects();
    initPasswordToggles();

    switch (page) {
      case "login":
        initLoginPage();
        break;
      case "register":
        initRegisterPage();
        break;
      case "events":
        initEventsPage();
        break;
      case "announcements":
        initAnnouncementsPage();
        break;
      case "student-dashboard":
        initStudentDashboard();
        break;
      case "faculty-dashboard":
        initFacultyDashboard();
        break;
      case "admin-dashboard":
        initAdminDashboard();
        break;
    }
  });
})();
