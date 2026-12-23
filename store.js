/* =====================================================================
   CampusConnect — Shared Store, Session, Theme & Animation Utilities
   Powers all multi-page screens using one synced localStorage state.
   ===================================================================== */

window.CC = (() => {
  "use strict";

  const STORAGE_KEY = "campusconnect_demo_state_v1";
  const THEME_KEY = "campusconnect_theme_v1";
  const SESSION_KEY = "campusconnect_session_v1";

  const DEFAULT_STATE = {
    currentRole: "student",
    currentUser: {
      student: {
        name: "Dhanush Kumar",
        sub: "B.Tech CSE • Semester 6",
        initials: "DK",
        email: "dhanush@campusconnect.edu",
        dept: "Computer Science & Engineering",
        rollId: "CC24CSE018",
        semester: "Semester 6"
      },
      faculty: {
        name: "Dr. Meenakshi S",
        sub: "Assoc. Prof • Dept. of CSE",
        initials: "MS",
        email: "meenakshi@campusconnect.edu",
        dept: "Computer Science & Engineering",
        rollId: "FAC-CSE-012",
        semester: "Associate Professor"
      },
      admin: {
        name: "Arvind Raj",
        sub: "Campus Administrator",
        initials: "AR",
        email: "admin@campusconnect.edu",
        dept: "Central Administration",
        rollId: "ADM-001",
        semester: "System Admin"
      }
    },
    events: [
      {
        id: "evt-101",
        title: "AI & Full-Stack Hackathon 2027",
        category: "Tech",
        date: "2027-01-18",
        time: "09:30 AM",
        venue: "Main Auditorium",
        capacity: 100,
        registeredCount: 84,
        userRegistered: false,
        organizer: "Dept. of Computer Science",
        description: "A 24-hour team hackathon focused on solving real campus problems using Java, Spring Boot, AI APIs, and modern web UI.",
        registrants: [
          { name: "Priya Dharshini", dept: "CSE • 3rd Yr", time: "2 hrs ago" },
          { name: "Karthik Raja", dept: "IT • 4th Yr", time: "5 hrs ago" },
          { name: "Sneha Nair", dept: "AI&DS • 2nd Yr", time: "Yesterday" }
        ]
      },
      {
        id: "evt-102",
        title: "Spring Boot REST API Workshop",
        category: "Workshop",
        date: "2027-01-22",
        time: "02:00 PM",
        venue: "Innovation Lab 3",
        capacity: 60,
        registeredCount: 47,
        userRegistered: true,
        organizer: "Dr. Meenakshi S",
        description: "Beginner-friendly hands-on workshop building REST APIs with Java Spring Boot, connecting MySQL, and testing endpoints in Postman.",
        registrants: [
          { name: "Dhanush Kumar", dept: "CSE • 3rd Yr", time: "Just now" },
          { name: "Vikramaditya P", dept: "ECE • 3rd Yr", time: "1 hr ago" },
          { name: "Divya Bharathi", dept: "CSE • 2nd Yr", time: "Yesterday" }
        ]
      },
      {
        id: "evt-103",
        title: "Rhythm & Lights Cultural Night",
        category: "Cultural",
        date: "2027-01-29",
        time: "05:30 PM",
        venue: "Open Air Theatre",
        capacity: 250,
        registeredCount: 186,
        userRegistered: false,
        organizer: "Student Cultural Club",
        description: "Annual cultural celebration featuring live college bands, group dance, short film premiere, and talent showcase.",
        registrants: [
          { name: "Ananya Krishnan", dept: "IT • 2nd Yr", time: "3 hrs ago" },
          { name: "Rohith V", dept: "MECH • 4th Yr", time: "Yesterday" }
        ]
      },
      {
        id: "evt-104",
        title: "Inter-Dept Futsal Championship",
        category: "Sports",
        date: "2027-02-04",
        time: "04:00 PM",
        venue: "College Turf Arena",
        capacity: 80,
        registeredCount: 62,
        userRegistered: false,
        organizer: "Physical Education Dept",
        description: "Knockout 5-a-side futsal tournament across all engineering departments. Trophies and certificates for top three teams.",
        registrants: [
          { name: "Surya Prakash", dept: "EEE • 3rd Yr", time: "4 hrs ago" },
          { name: "Harish M", dept: "CSE • 4th Yr", time: "2 days ago" }
        ]
      },
      {
        id: "evt-105",
        title: "UI/UX & Frontend Animation Jam",
        category: "Workshop",
        date: "2027-02-11",
        time: "10:30 AM",
        venue: "Seminar Hall A",
        capacity: 75,
        registeredCount: 41,
        userRegistered: false,
        organizer: "Design & Web Club",
        description: "Interactive session on responsive layouts, CSS motion design, accessibility, and creating portfolio-ready web apps.",
        registrants: [
          { name: "Nithya Sri", dept: "CSE • 2nd Yr", time: "6 hrs ago" }
        ]
      },
      {
        id: "evt-106",
        title: "Cloud Computing & MySQL Summit",
        category: "Tech",
        date: "2027-02-19",
        time: "11:00 AM",
        venue: "Main Auditorium",
        capacity: 150,
        registeredCount: 92,
        userRegistered: false,
        organizer: "Dept. of IT & CSE",
        description: "Industry speakers share real-world database scaling, REST API deployment, and cloud careers for final-year students.",
        registrants: [
          { name: "Ashwin Kumar", dept: "IT • 4th Yr", time: "Yesterday" }
        ]
      }
    ],
    announcements: [
      {
        id: "ntc-1",
        title: "Internal Exam Timetable Updated",
        body: "Revised schedule for Semester 6 internal assessments is now available. Verify lab slots with your respective HOD.",
        priority: "URGENT",
        audience: "Students",
        author: "Admin",
        time: "15 mins ago",
        unread: true
      },
      {
        id: "ntc-2",
        title: "Hackathon Team Size Confirmation",
        body: "Teams of 2 to 4 students can register for AI & Full-Stack Hackathon 2027 before January 15, 6:00 PM.",
        priority: "EVENT",
        audience: "All Users",
        author: "Dept. of CSE",
        time: "2 hrs ago",
        unread: true
      },
      {
        id: "ntc-3",
        title: "Library Extended Hours",
        body: "Central library will stay open until 9:00 PM on weekdays throughout January for project preparation.",
        priority: "GENERAL",
        audience: "All Users",
        author: "Admin",
        time: "Yesterday",
        unread: false
      },
      {
        id: "ntc-4",
        title: "Faculty Event Approval Reminder",
        body: "Please submit February workshop schedules and venue requests at least 5 working days prior.",
        priority: "GENERAL",
        audience: "Faculty",
        author: "Admin",
        time: "2 days ago",
        unread: false
      }
    ],
    users: [
      { id: "u-1", name: "Dhanush Kumar", email: "dhanush@campusconnect.edu", role: "Student", status: "Active", color: "#06b6d4", dept: "CSE" },
      { id: "u-2", name: "Dr. Meenakshi S", email: "meenakshi@campusconnect.edu", role: "Faculty", status: "Active", color: "#8b5cf6", dept: "CSE" },
      { id: "u-3", name: "Priya Dharshini", email: "priya@campusconnect.edu", role: "Student", status: "Active", color: "#6366f1", dept: "CSE" },
      { id: "u-4", name: "Prof. Ramesh Babu", email: "ramesh@campusconnect.edu", role: "Faculty", status: "Active", color: "#f59e0b", dept: "IT" },
      { id: "u-5", name: "Karthik Raja", email: "karthik@campusconnect.edu", role: "Student", status: "Suspended", color: "#fb7185", dept: "IT" },
      { id: "u-6", name: "Ananya Krishnan", email: "ananya@campusconnect.edu", role: "Student", status: "Active", color: "#10b981", dept: "ECE" }
    ],
    activity: [
      { id: "act-1", icon: "📢", text: "Admin published urgent notice: Internal Exam Timetable Updated", time: "15 mins ago", color: "coral" },
      { id: "act-2", icon: "🎟️", text: "Dhanush Kumar registered for Spring Boot REST API Workshop", time: "1 hr ago", color: "emerald" },
      { id: "act-3", icon: "📅", text: "Dr. Meenakshi S updated venue for Innovation Lab 3", time: "3 hrs ago", color: "violet" },
      { id: "act-4", icon: "👤", text: "Ananya Krishnan joined CampusConnect as Student", time: "Yesterday", color: "cyan" }
    ]
  };

  function deepClone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.events) && Array.isArray(parsed.announcements)) {
          if (!Array.isArray(parsed.activity)) parsed.activity = deepClone(DEFAULT_STATE.activity);
          if (!Array.isArray(parsed.users)) parsed.users = deepClone(DEFAULT_STATE.users);
          return parsed;
        }
      }
    } catch (_) {}
    const seed = deepClone(DEFAULT_STATE);
    saveState(seed);
    return seed;
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (_) {}
  }

  function resetState() {
    const fresh = deepClone(DEFAULT_STATE);
    saveState(fresh);
    return fresh;
  }

  function logActivity(st, icon, text, color = "cyan") {
    if (!Array.isArray(st.activity)) st.activity = [];
    st.activity.unshift({
      id: `act-${Date.now()}`,
      icon,
      text,
      time: "Just now",
      color
    });
    if (st.activity.length > 15) st.activity = st.activity.slice(0, 15);
  }

  function setSession(role, userObj) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ role, user: userObj, loggedInAt: Date.now() }));
    } catch (_) {}
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function clearSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  }

  function escapeHTML(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatDate(iso) {
    if (!iso) return "TBA";
    const d = new Date(iso + "T00:00:00");
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  }

  function initialsOf(name) {
    return String(name || "CC")
      .trim()
      .split(/\s+/)
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }

  function categoryColor(cat) {
    switch (cat) {
      case "Tech": return "indigo";
      case "Workshop": return "violet";
      case "Cultural": return "amber";
      case "Sports": return "emerald";
      default: return "cyan";
    }
  }

  function generatePseudoQR(seed) {
    let hash = 0;
    const s = String(seed || "CC");
    for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
    const size = 9;
    let rects = "";
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const corner = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
        const bit = ((hash >> ((x * 3 + y * 5) % 30)) & 1) === 1;
        if (corner || bit) {
          rects += `<rect x="${x * 10}" y="${y * 10}" width="9" height="9" rx="1.5" fill="#0f172a"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 90 90" width="100%" height="100%" aria-label="Digital Event Pass QR">${rects}</svg>`;
  }

  function dashboardUrlFor(role) {
    if (role === "faculty") return "faculty-dashboard.html";
    if (role === "admin") return "admin-dashboard.html";
    return "student-dashboard.html";
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    document.querySelectorAll("[data-theme-toggle], #themeToggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const curr = document.documentElement.getAttribute("data-theme") || "dark";
        const next = curr === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
        showToast(next === "light" ? "Light Theme Active" : "Dark Theme Active", "Theme preference saved across all pages.", "info");
      });
    });
  }

  function showToast(title, message, type = "success") {
    let container = document.getElementById("toastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    const icon = type === "success" ? "✓" : type === "warning" ? "!" : "i";
    const color = type === "success" ? "var(--emerald)" : type === "warning" ? "var(--amber)" : "var(--cyan)";
    el.innerHTML = `
      <span style="font-weight:800;font-size:0.95rem;margin-top:1px;color:${color}">${icon}</span>
      <div><strong>${escapeHTML(title)}</strong><span>${escapeHTML(message)}</span></div>
    `;
    container.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      el.style.opacity = "0";
      el.style.transform = "translateX(24px)";
      setTimeout(() => el.remove(), 320);
    }, 3400);
  }

  let confettiPieces = [];
  let confettiRaf = null;
  function launchConfetti(count = 75) {
    let canvas = document.getElementById("confettiCanvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "confettiCanvas";
      canvas.className = "confetti-canvas";
      document.body.appendChild(canvas);
    }
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#fbbf24", "#fb7185"];
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: window.innerWidth * (0.25 + Math.random() * 0.5),
        y: window.innerHeight * 0.4,
        vx: (Math.random() - 0.5) * 14,
        vy: -(Math.random() * 11 + 5),
        size: Math.random() * 7 + 4,
        color: colors[i % colors.length],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        life: 1
      });
    }
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiPieces = confettiPieces.filter((p) => p.life > 0.02);
      for (const p of confettiPieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.vx *= 0.99;
        p.rot += p.vRot;
        p.life -= 0.014;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
      if (confettiPieces.length) {
        confettiRaf = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiRaf = null;
      }
    }
    if (!confettiRaf) step();
  }

  function initParticles() {
    const canvas = document.getElementById("particleCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: -999, y: -999 };

    function setup() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(54, Math.max(20, Math.floor(width / 28)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 2 + 1.1
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const dotColor = isLight ? "rgba(79, 70, 229, 0.3)" : "rgba(129, 140, 248, 0.5)";
      const lineBase = isLight ? "79, 70, 229" : "99, 102, 241";
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          p.x += (dx / dist) * 0.85;
          p.y += (dy / dist) * 0.85;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 125) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${0.16 * (1 - d / 125)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(tick);
    }

    setup();
    window.addEventListener("resize", setup);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    tick();
  }

  function initVisualEffects() {
    // Spotlight & 3D Tilt
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".spotlight-card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      const tilt = e.target.closest(".tilt-card");
      if (tilt && window.innerWidth > 900) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.transform = `perspective(900px) rotateX(${-py * 5.5}deg) rotateY(${px * 5.5}deg) translateY(-3px)`;
      }
    });
    document.addEventListener("mouseout", (e) => {
      const tilt = e.target.closest(".tilt-card");
      if (tilt && !tilt.contains(e.relatedTarget)) {
        tilt.style.transform = "";
      }
    });

    // Ripple buttons
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".ripple");
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const wave = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      wave.className = "ripple-wave";
      wave.style.width = wave.style.height = `${size}px`;
      wave.style.left = `${e.clientX - rect.left - size / 2}px`;
      wave.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(wave);
      setTimeout(() => wave.remove(), 620);
    });

    // Reveal Observer
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal-up, .reveal-scale").forEach((el) => obs.observe(el));

    // Close modals on backdrop / Escape
    document.addEventListener("click", (e) => {
      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        document.getElementById(closeBtn.dataset.closeModal)?.classList.remove("open");
        document.body.style.overflow = "";
        return;
      }
      if (e.target.classList.contains("modal-backdrop")) {
        e.target.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
        document.body.style.overflow = "";
      }
    });
  }

  function brandLogoSVG() {
    return `
      <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="36" height="36" rx="10" fill="url(#ccGradShared)" />
        <circle cx="18" cy="18" r="7" stroke="white" stroke-width="2" />
        <circle cx="18" cy="7.5" r="2.4" fill="#67E8F9" />
        <circle cx="27" cy="23.5" r="2.4" fill="#FDE047" />
        <circle cx="9" cy="23.5" r="2.4" fill="#FDA4AF" />
        <path d="M18 11V14.5M23.5 21.2L21 19.7M12.5 21.2L15 19.7" stroke="white" stroke-width="1.6" stroke-linecap="round" />
        <defs>
          <linearGradient id="ccGradShared" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop stop-color="#6366F1" />
            <stop offset="0.5" stop-color="#8B5CF6" />
            <stop offset="1" stop-color="#06B6D4" />
          </linearGradient>
        </defs>
      </svg>`;
  }

  return {
    DEFAULT_STATE,
    loadState,
    saveState,
    resetState,
    logActivity,
    setSession,
    getSession,
    clearSession,
    escapeHTML,
    formatDate,
    initialsOf,
    categoryColor,
    generatePseudoQR,
    dashboardUrlFor,
    initTheme,
    initParticles,
    initVisualEffects,
    showToast,
    launchConfetti,
    brandLogoSVG
  };
})();
