/* =====================================================================
   CampusConnect — Animated Client Showcase & Interactive Prototype
   Frontend-only JavaScript (Ready to connect to Spring Boot + MySQL)
   ===================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "campusconnect_demo_state_v1";
  const THEME_KEY = "campusconnect_theme_v1";

  /* -------------------------------------------------------------------
     INITIAL SEED DATA (Realistic College Events, Notices & Users)
  ------------------------------------------------------------------- */
  const DEFAULT_STATE = {
    currentRole: "student",
    currentUser: {
      student: { name: "Dhanush Kumar", sub: "B.Tech CSE • Semester 6", initials: "DK", email: "dhanush@campusconnect.edu" },
      faculty: { name: "Dr. Meenakshi S", sub: "Assoc. Prof • Dept. of CSE", initials: "MS", email: "meenakshi@campusconnect.edu" },
      admin: { name: "Arvind Raj", sub: "Campus Administrator", initials: "AR", email: "admin@campusconnect.edu" }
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
      }
    ],
    users: [
      { id: "u-1", name: "Dhanush Kumar", email: "dhanush@campusconnect.edu", role: "Student", status: "Active", color: "#06b6d4" },
      { id: "u-2", name: "Dr. Meenakshi S", email: "meenakshi@campusconnect.edu", role: "Faculty", status: "Active", color: "#8b5cf6" },
      { id: "u-3", name: "Priya Dharshini", email: "priya@campusconnect.edu", role: "Student", status: "Active", color: "#6366f1" },
      { id: "u-4", name: "Prof. Ramesh Babu", email: "ramesh@campusconnect.edu", role: "Faculty", status: "Active", color: "#f59e0b" },
      { id: "u-5", name: "Karthik Raja", email: "karthik@campusconnect.edu", role: "Student", status: "Suspended", color: "#fb7185" }
    ]
  };

  /* Client Explanation Talking Points (Pitch Notes for Presenter Mode) */
  const PITCH_NOTES = [
    {
      heading: "Slide 01 • Introduction & Vision",
      points: [
        "Start strong: \"CampusConnect is a single smart web platform connecting students, faculty, and administrators.\"",
        "Point at the floating cards: students see live events, seat progress, and urgent notices right on arrival.",
        "Highlight the stats bar to show the real campus impact at a glance."
      ],
      tip: "Tip: Use the Light/Dark theme button in the header to show the client how polished and flexible the UI is."
    },
    {
      heading: "Slide 02 • Project Overview (Problem → Solution)",
      points: [
        "Click \"Only Problem\" first: explain how notices get lost across WhatsApp groups, notice boards, and paper forms.",
        "Switch to \"Only Solution\": show how CampusConnect replaces chaos with one central, role-based dashboard.",
        "Return to \"Side-by-Side\" so the client clearly sees the before/after transformation."
      ],
      tip: "Tip: Clients connect fastest when they hear the real-life pain point before the features."
    },
    {
      heading: "Slide 03 • User Roles & Objectives",
      points: [
        "Explain the 3 clear roles: Students discover & register, Faculty create & track events, Admins control & broadcast.",
        "Mention that every role only sees the screens relevant to them — keeping the UI simple and secure.",
        "Click \"Try Student Dashboard\" to transition seamlessly into the live interactive demo."
      ],
      tip: "Tip: Point out that role-based access stops clutter and protects admin actions."
    },
    {
      heading: "Live Interactive Prototype (Best Moment!)",
      points: [
        "Student View: Search/filter events, then click \"Register Now\" to trigger confetti and show the Digital QR Event Pass!",
        "Faculty View: Add a quick new event in the form — then jump back to Student View to prove real-time sync.",
        "Admin View: Publish an Urgent Announcement, toggle a user's status, and show the live category chart."
      ],
      tip: "Tip: Let the client pick a category or event name so they feel involved in the live demo!"
    },
    {
      heading: "Slide 04 • Key Features & Modules",
      points: [
        "Walk through the 6 v1.0 modules: Login, Event Management, Online Registration, Announcements, Dashboards, and Event Info.",
        "Click any card to open a clear 20-second talking point popup for that module.",
        "Reassure the client this scope is focused, realistic, and beginner-friendly to deliver cleanly."
      ],
      tip: "Tip: Emphasize that keeping Version 1 clean makes delivery fast and reliable."
    },
    {
      heading: "Slide 05 • Tech Stack & Workflow",
      points: [
        "Highlight the proven Java full-stack: HTML/CSS/JS/Bootstrap frontend + Java Spring Boot REST API + MySQL database.",
        "Select an endpoint (like POST /api/registrations) and click \"Simulate Flow\"!",
        "Watch the glowing packet travel User → Web UI → Spring Boot API → MySQL and return 200 OK."
      ],
      tip: "Tip: Non-technical clients LOVE this animation — it explains backend architecture in 5 seconds."
    },
    {
      heading: "Slide 06 • Expected Outcome & Roadmap",
      points: [
        "Summarize the 4 outcomes: centralised updates, simpler registration, better communication, and expandability.",
        "Show the Roadmap strip (v2 Reminders, v3 QR Attendance, v4 Analytics & Certificates) to prove future readiness.",
        "Highlight that this frontend is already built cleanly so backend integration is straightforward."
      ],
      tip: "Tip: Future phases give the client confidence their investment can grow."
    },
    {
      heading: "Wrap-Up & Q&A",
      points: [
        "Thank the client for their time and invite questions about any specific role or feature.",
        "Offer to replay any part of the Live Demo or click \"Login Demo\" to walk through authentication again."
      ],
      tip: "Tip: Close with a confident next step: \"Once approved, we connect this UI to Spring Boot & MySQL APIs.\""
    }
  ];

  const FEATURE_EXPLANATIONS = {
    auth: {
      tag: "MODULE 01",
      title: "Login & Registration",
      summary: "Provides secure onboarding for Students, Faculty, and Administrators with role-based session routing.",
      clientLine: "When a user signs in, the platform automatically opens the dashboard built for their role — keeping admin tools locked away from students.",
      demoRole: "student"
    },
    events: {
      tag: "MODULE 02",
      title: "Event Management",
      summary: "Faculty and Admins can create, update, monitor seat counts, and remove college events from one clean table.",
      clientLine: "No more editing posters or forwarding PDFs ten times — update an event once and every student sees it instantly.",
      demoRole: "faculty"
    },
    register: {
      tag: "MODULE 03",
      title: "Online Registration",
      summary: "Students can reserve a seat in one click, prevent overbooking via live capacity checks, and get a digital confirmation pass.",
      clientLine: "Replaces messy paper sign-up sheets and manual Google Form exports with live attendee tracking.",
      demoRole: "student"
    },
    notices: {
      tag: "MODULE 04",
      title: "Announcements",
      summary: "Official broadcast feed supporting Urgent, Event, and General priority tags targeted at All Users, Students, or Faculty.",
      clientLine: "Critical notices stay visible with unread indicators instead of getting buried under casual chat messages.",
      demoRole: "admin"
    },
    dashboards: {
      tag: "MODULE 05",
      title: "Role-Based Dashboards",
      summary: "Three clean, distraction-free workspaces designed specifically around each user type's daily tasks.",
      clientLine: "Students get speed & discovery; Faculty get event control; Admins get campus-wide oversight.",
      demoRole: "admin"
    },
    info: {
      tag: "MODULE 06",
      title: "Event Information",
      summary: "Consistent event cards and detail modals displaying title, category, date, time, venue, organiser, and seat progress.",
      clientLine: "Every event follows one clear format so students never have to ask 'Where is the venue?' or 'What time does it start?'",
      demoRole: "student"
    }
  };

  /* -------------------------------------------------------------------
     STATE MANAGEMENT
  ------------------------------------------------------------------- */
  let state = loadState();
  let activeCategory = "All";
  let searchQuery = "";
  let presenterActive = false;
  let currentSlideIdx = 0;
  let authMode = "login";
  let authRole = "student";
  let simRunning = false;

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.events) && Array.isArray(parsed.announcements)) {
          return parsed;
        }
      }
    } catch (_) {
      // Fallback to default seed state
    }
    return deepClone(DEFAULT_STATE);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function resetDemoState() {
    state = deepClone(DEFAULT_STATE);
    activeCategory = "All";
    searchQuery = "";
    const searchInput = document.getElementById("eventSearchInput");
    if (searchInput) searchInput.value = "";
    document.querySelectorAll("#categoryFilterPills .filter-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === "All");
    });
    saveState();
    switchRole("student", false);
    renderAll();
    showToast("Demo Reset", "Sample events, registrations, and notices restored.", "info");
  }

  function escapeHTML(str) {
    return String(str)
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

  /* -------------------------------------------------------------------
     THEME TOGGLE
  ------------------------------------------------------------------- */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
      showToast(next === "light" ? "Light Theme Active" : "Dark Theme Active", "Great for matching your projector or room lighting.", "info");
    });
  }

  /* -------------------------------------------------------------------
     TOAST NOTIFICATIONS
  ------------------------------------------------------------------- */
  function showToast(title, message, type = "success") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    const icon = type === "success" ? "✓" : type === "warning" ? "!" : "i";
    el.innerHTML = `
      <span style="font-weight:800;font-size:0.95rem;margin-top:1px;color:${type === "success" ? "var(--emerald)" : type === "warning" ? "var(--amber)" : "var(--cyan)"}">${icon}</span>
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

  /* -------------------------------------------------------------------
     CONFETTI BURST CANVAS (For Registration & Publishing Wow Factor)
  ------------------------------------------------------------------- */
  const confettiCanvas = document.getElementById("confettiCanvas");
  const confettiCtx = confettiCanvas?.getContext("2d");
  let confettiPieces = [];
  let confettiRaf = null;

  function resizeConfetti() {
    if (!confettiCanvas) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  function launchConfetti(count = 75) {
    if (!confettiCanvas || !confettiCtx) return;
    resizeConfetti();
    const colors = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#fbbf24", "#fb7185"];
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: window.innerWidth * (0.28 + Math.random() * 0.44),
        y: window.innerHeight * 0.42,
        vx: (Math.random() - 0.5) * 14,
        vy: -(Math.random() * 11 + 5),
        size: Math.random() * 7 + 4,
        color: colors[i % colors.length],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        life: 1
      });
    }
    if (!confettiRaf) animateConfetti();
  }

  function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces = confettiPieces.filter((p) => p.life > 0.02);
    for (const p of confettiPieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.34;
      p.vx *= 0.99;
      p.rot += p.vRot;
      p.life -= 0.014;
      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rot * Math.PI) / 180);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      confettiCtx.restore();
    }
    if (confettiPieces.length > 0) {
      confettiRaf = requestAnimationFrame(animateConfetti);
    } else {
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      confettiRaf = null;
    }
  }

  /* -------------------------------------------------------------------
     ANIMATED PARTICLE NETWORK BACKGROUND
  ------------------------------------------------------------------- */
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
      const count = Math.min(62, Math.max(24, Math.floor(width / 24)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1.2
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const dotColor = isLight ? "rgba(79, 70, 229, 0.35)" : "rgba(129, 140, 248, 0.55)";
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
        if (dist < 120 && dist > 1) {
          p.x += (dx / dist) * 0.9;
          p.y += (dy / dist) * 0.9;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${0.18 * (1 - d / 130)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(tick);
    }

    setup();
    window.addEventListener("resize", () => {
      setup();
      resizeConfetti();
    });
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    tick();
  }

  /* -------------------------------------------------------------------
     HERO TYPING TAG & PARALLAX
  ------------------------------------------------------------------- */
  function initTypingTag() {
    const el = document.getElementById("typingTag");
    if (!el) return;
    const phrases = [
      "SMART CAMPUS PLATFORM",
      "ROLE-BASED DASHBOARDS",
      "1-CLICK REGISTRATION",
      "JAVA FULL-STACK READY"
    ];
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = true;

    function loop() {
      const phrase = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        el.textContent = phrase.slice(0, cIdx);
        if (cIdx === phrase.length) {
          deleting = true;
          return setTimeout(loop, 1800);
        }
        return setTimeout(loop, 55);
      } else {
        cIdx--;
        el.textContent = phrase.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          return setTimeout(loop, 360);
        }
        return setTimeout(loop, 28);
      }
    }
    setTimeout(loop, 2000);
  }

  function initHeroParallax() {
    const visual = document.getElementById("heroVisual");
    if (!visual) return;
    const cards = visual.querySelectorAll("[data-depth]");
    visual.addEventListener("mousemove", (e) => {
      const rect = visual.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      cards.forEach((card) => {
        const depth = Number(card.dataset.depth || 16);
        card.style.marginLeft = `${nx * depth}px`;
        card.style.marginTop = `${ny * depth}px`;
      });
    });
    visual.addEventListener("mouseleave", () => {
      cards.forEach((card) => {
        card.style.marginLeft = "0px";
        card.style.marginTop = "0px";
      });
    });
  }

  /* -------------------------------------------------------------------
     3D TILT, SPOTLIGHT GLOW & RIPPLE BUTTONS
  ------------------------------------------------------------------- */
  function initMicroInteractions() {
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
        tilt.style.transform = `perspective(900px) rotateX(${-py * 6}deg) rotateY(${px * 6}deg) translateY(-4px)`;
      }
    });

    document.querySelectorAll(".tilt-card").forEach((tilt) => {
      tilt.addEventListener("mouseleave", () => {
        tilt.style.transform = "";
      });
    });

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
  }

  /* -------------------------------------------------------------------
     SCROLL REVEAL, PROGRESS BAR, ACTIVE DOTS & COUNTERS
  ------------------------------------------------------------------- */
  function initScrollEffects() {
    const progressBar = document.getElementById("scrollProgress");
    const header = document.getElementById("siteHeader");
    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    const navLinks = document.querySelectorAll(".main-nav a");
    const dotLinks = document.querySelectorAll(".section-dots a");

    function updateOnScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (header) header.classList.toggle("scrolled", scrollTop > 20);

      let activeId = sections[0]?.id || "hero";
      sections.forEach((sec, idx) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.42) {
          activeId = sec.id;
          currentSlideIdx = idx;
        }
      });

      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`));
      dotLinks.forEach((a) => a.classList.toggle("active", a.dataset.dot === activeId));
      if (presenterActive) updatePresenterDock();
    }

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();

    // Reveal animations
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    document.querySelectorAll(".reveal-up, .reveal-scale, .outcome-card").forEach((el) => {
      revealObs.observe(el);
    });

    // Animated Number Counters
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count || 0);
          const suffix = el.dataset.suffix || "";
          const duration = 1400;
          const start = performance.now();
          function step(now) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = `${Math.round(target * eased).toLocaleString("en-IN")}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          counterObs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll(".stat-number").forEach((el) => counterObs.observe(el));
  }

  /* -------------------------------------------------------------------
     MOBILE NAV
  ------------------------------------------------------------------- */
  function initMobileNav() {
    const btn = document.getElementById("mobileMenuBtn");
    const nav = document.getElementById("mobileNav");
    btn?.addEventListener("click", () => nav?.classList.toggle("open"));
    nav?.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => nav.classList.remove("open"));
    });
  }

  /* -------------------------------------------------------------------
     INTERACTIVE PROBLEM VS SOLUTION SWITCHER
  ------------------------------------------------------------------- */
  function initCompareSwitcher() {
    const control = document.querySelector(".segmented-control");
    const thumb = document.getElementById("compareThumb");
    const grid = document.getElementById("compareGrid");
    if (!control || !thumb || !grid) return;
    const btns = Array.from(control.querySelectorAll(".seg-btn"));

    function moveThumb(btn) {
      thumb.style.width = `${btn.offsetWidth}px`;
      thumb.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
    }

    const activeBtn = control.querySelector(".seg-btn.active") || btns[0];
    setTimeout(() => moveThumb(activeBtn), 80);
    window.addEventListener("resize", () => {
      const curr = control.querySelector(".seg-btn.active");
      if (curr) moveThumb(curr);
    });

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        grid.dataset.mode = btn.dataset.compare;
        moveThumb(btn);
      });
    });
  }

  /* -------------------------------------------------------------------
     INTERACTIVE PROTOTYPE — ROLE SWITCHING & SLIDER
  ------------------------------------------------------------------- */
  function moveRoleSlider() {
    const slider = document.getElementById("roleTabSlider");
    const activeTab = document.querySelector(".role-tab.active");
    if (!slider || !activeTab) return;
    slider.style.width = `${activeTab.offsetWidth}px`;
    slider.style.transform = `translateX(${activeTab.offsetLeft - 5}px)`;
  }

  function switchRole(role, notify = false) {
    state.currentRole = role;
    saveState();

    document.querySelectorAll(".role-tab").forEach((tab) => {
      const isActive = tab.dataset.role === role;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
    moveRoleSlider();

    document.querySelectorAll(".role-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `panel-${role}`);
    });

    const urlMap = {
      student: "campusconnect.edu/dashboard/student",
      faculty: "campusconnect.edu/dashboard/faculty",
      admin: "campusconnect.edu/dashboard/admin"
    };
    const urlText = document.getElementById("mockUrlText");
    if (urlText) urlText.textContent = urlMap[role] || urlMap.student;

    const u = state.currentUser[role] || state.currentUser.student;
    document.getElementById("sessionAvatar").textContent = u.initials;
    document.getElementById("sessionName").textContent = u.name;
    document.getElementById("sessionSub").textContent = u.sub;

    renderAll();

    if (notify) {
      const label = role.charAt(0).toUpperCase() + role.slice(1);
      showToast(`Switched to ${label} View`, `Showing features tailored for ${label} accounts.`, "info");
    }
  }

  /* -------------------------------------------------------------------
     RENDER FUNCTIONS FOR LIVE PROTOTYPE
  ------------------------------------------------------------------- */
  function categoryColor(cat) {
    switch (cat) {
      case "Tech": return "indigo";
      case "Workshop": return "violet";
      case "Cultural": return "amber";
      case "Sports": return "emerald";
      default: return "cyan";
    }
  }

  function renderStudentEvents() {
    const grid = document.getElementById("studentEventsGrid");
    const summary = document.getElementById("studentEventSummary");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = state.events.filter((evt) => {
      const matchesCat =
        activeCategory === "All" ||
        (activeCategory === "Registered" ? evt.userRegistered : evt.category === activeCategory);
      const matchesSearch =
        !q ||
        evt.title.toLowerCase().includes(q) ||
        evt.venue.toLowerCase().includes(q) ||
        evt.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (summary) {
      const myCount = state.events.filter((e) => e.userRegistered).length;
      summary.textContent = `Showing ${filtered.length} event${filtered.length === 1 ? "" : "s"} • You are registered for ${myCount}.`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:2.2rem 1rem;color:var(--text-muted);border:1px dashed var(--border);border-radius:14px;">
          <strong style="display:block;margin-bottom:0.3rem;color:var(--text);">No matching events found</strong>
          Try clearing your search or switching category filter.
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((evt) => {
        const pct = Math.min(100, Math.round((evt.registeredCount / evt.capacity) * 100));
        const isFull = evt.registeredCount >= evt.capacity && !evt.userRegistered;
        return `
          <article class="event-card ${evt.userRegistered ? "registered" : ""}">
            <div class="event-card-top">
              <span class="tag-pill ${categoryColor(evt.category)}">${escapeHTML(evt.category)}</span>
              <span class="event-date-chip">${escapeHTML(formatDate(evt.date))}</span>
            </div>
            <h4>${escapeHTML(evt.title)}</h4>
            <p class="event-card-desc">${escapeHTML(evt.description)}</p>
            <div class="event-meta-row">
              <span>🕒 ${escapeHTML(evt.time)}</span>
              <span>📍 ${escapeHTML(evt.venue)}</span>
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
      })
      .join("");
  }

  function renderAnnouncements() {
    const feed = document.getElementById("studentAnnouncementsFeed");
    const badge = document.getElementById("unreadBadge");
    if (!feed) return;

    const unreadCount = state.announcements.filter((n) => n.unread).length;
    if (badge) {
      badge.textContent = String(unreadCount);
      badge.style.display = unreadCount > 0 ? "inline-grid" : "none";
    }

    feed.innerHTML = state.announcements
      .map((n) => {
        const prioClass = n.priority === "URGENT" ? "coral" : n.priority === "EVENT" ? "violet" : "cyan";
        return `
          <div class="notice-item ${n.unread ? "unread" : ""}">
            <div class="notice-top">
              <span class="tag-pill ${prioClass}">${escapeHTML(n.priority)}</span>
              <span style="font-size:0.7rem;color:var(--text-soft);">${escapeHTML(n.audience)}</span>
            </div>
            <h4>${escapeHTML(n.title)}</h4>
            <p>${escapeHTML(n.body)}</p>
            <div class="notice-foot">
              <span>By ${escapeHTML(n.author)}</span>
              <span>${escapeHTML(n.time)}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderFacultyView() {
    const tbody = document.getElementById("facultyEventsTable");
    const totalEventsEl = document.getElementById("facTotalEvents");
    const totalRegsEl = document.getElementById("facTotalRegs");
    const fillRateEl = document.getElementById("facFillRate");

    const totalRegs = state.events.reduce((s, e) => s + e.registeredCount, 0);
    const totalCap = state.events.reduce((s, e) => s + e.capacity, 0);
    const avgFill = totalCap > 0 ? Math.round((totalRegs / totalCap) * 100) : 0;

    if (totalEventsEl) totalEventsEl.textContent = String(state.events.length);
    if (totalRegsEl) totalRegsEl.textContent = String(totalRegs);
    if (fillRateEl) fillRateEl.textContent = `${avgFill}%`;

    if (!tbody) return;
    tbody.innerHTML = state.events
      .map(
        (evt) => `
        <tr>
          <td>
            <strong>${escapeHTML(evt.title)}</strong>
            <small>${escapeHTML(evt.category)} • ${escapeHTML(evt.venue)}</small>
          </td>
          <td>
            <strong>${escapeHTML(formatDate(evt.date))}</strong>
            <small>${escapeHTML(evt.time)}</small>
          </td>
          <td>
            <strong>${evt.registeredCount}/${evt.capacity}</strong>
            <small>${Math.round((evt.registeredCount / evt.capacity) * 100)}% filled</small>
          </td>
          <td>
            <div class="tbl-actions">
              <button type="button" class="mini-btn" data-view-registrants="${evt.id}">View (${evt.registeredCount})</button>
              <button type="button" class="mini-btn danger" data-delete-event="${evt.id}">Delete</button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");
  }

  function renderAdminView() {
    document.getElementById("adminTotalUsers").textContent = String(state.users.length);
    document.getElementById("adminTotalNotices").textContent = String(state.announcements.length);
    document.getElementById("adminTotalEvents").textContent = String(state.events.length);

    // Category registrations bar chart
    const chartEl = document.getElementById("adminCategoryChart");
    if (chartEl) {
      const cats = ["Tech", "Workshop", "Cultural", "Sports"];
      const totals = cats.map((cat) => ({
        cat,
        count: state.events.filter((e) => e.category === cat).reduce((s, e) => s + e.registeredCount, 0)
      }));
      const maxVal = Math.max(1, ...totals.map((t) => t.count));
      chartEl.innerHTML = totals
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

    // Users list
    const userList = document.getElementById("adminUsersList");
    if (userList) {
      userList.innerHTML = state.users
        .map((u) => {
          const initials = u.name
            .split(" ")
            .map((p) => p[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
          return `
            <div class="user-row">
              <div class="user-meta">
                <span class="user-av" style="background:${u.color}">${escapeHTML(initials)}</span>
                <div>
                  <strong>${escapeHTML(u.name)}</strong>
                  <small>${escapeHTML(u.role)} • ${escapeHTML(u.email)}</small>
                </div>
              </div>
              <button type="button" class="status-toggle ${u.status === "Suspended" ? "suspended" : ""}" data-toggle-user="${u.id}">
                ${escapeHTML(u.status)}
              </button>
            </div>
          `;
        })
        .join("");
    }
  }

  function renderAll() {
    renderStudentEvents();
    renderAnnouncements();
    renderFacultyView();
    renderAdminView();
  }

  /* -------------------------------------------------------------------
     MODALS (Event Details, Digital QR Pass, Registrants, Auth, Feature)
  ------------------------------------------------------------------- */
  function openModal(id) {
    document.getElementById(id)?.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    document.getElementById(id)?.classList.remove("open");
    document.body.style.overflow = "";
  }

  function generatePseudoQR(seed) {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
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
    return `<svg viewBox="0 0 90 90" width="100%" height="100%" aria-label="Digital Pass QR">${rects}</svg>`;
  }

  function showEventDetails(evtId) {
    const evt = state.events.find((e) => e.id === evtId);
    if (!evt) return;
    const box = document.getElementById("eventModalContent");
    box.innerHTML = `
      <button type="button" class="modal-close" data-close-modal="eventModal" aria-label="Close">✕</button>
      <span class="tag-pill ${categoryColor(evt.category)}">${escapeHTML(evt.category)}</span>
      <h3 style="margin:0.65rem 0 0.45rem;font-family:var(--font-display);font-size:1.45rem;">${escapeHTML(evt.title)}</h3>
      <p style="margin:0 0 1.1rem;color:var(--text-muted);font-size:0.93rem;">${escapeHTML(evt.description)}</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-bottom:1.25rem;">
        <div class="mini-kpi" style="padding:0.75rem;">
          <span class="kpi-label">Date &amp; Time</span>
          <strong style="display:block;font-size:0.9rem;margin-top:2px;">${escapeHTML(formatDate(evt.date))} • ${escapeHTML(evt.time)}</strong>
        </div>
        <div class="mini-kpi" style="padding:0.75rem;">
          <span class="kpi-label">Venue</span>
          <strong style="display:block;font-size:0.9rem;margin-top:2px;">${escapeHTML(evt.venue)}</strong>
        </div>
        <div class="mini-kpi" style="padding:0.75rem;">
          <span class="kpi-label">Organiser</span>
          <strong style="display:block;font-size:0.9rem;margin-top:2px;">${escapeHTML(evt.organizer)}</strong>
        </div>
        <div class="mini-kpi" style="padding:0.75rem;">
          <span class="kpi-label">Seats Filled</span>
          <strong style="display:block;font-size:0.9rem;margin-top:2px;">${evt.registeredCount} / ${evt.capacity}</strong>
        </div>
      </div>
      <div style="display:flex;gap:0.65rem;">
        ${
          evt.userRegistered
            ? `<button type="button" class="btn btn-register-done btn-block" data-view-pass="${evt.id}">✓ View Digital Event Pass</button>`
            : `<button type="button" class="btn btn-primary btn-block ripple" data-register-event="${evt.id}">Register for This Event</button>`
        }
      </div>
    `;
    openModal("eventModal");
  }

  function showDigitalPass(evtId) {
    const evt = state.events.find((e) => e.id === evtId);
    if (!evt) return;
    const passCode = `CC-2027-${evt.id.replace(/\D/g, "")}84`;
    const box = document.getElementById("eventModalContent");
    box.innerHTML = `
      <button type="button" class="modal-close" data-close-modal="eventModal" aria-label="Close">✕</button>
      <div style="text-align:center;">
        <span class="tag-pill emerald">REGISTRATION CONFIRMED</span>
        <h3 style="margin:0.55rem 0 0.25rem;font-family:var(--font-display);">Your Digital Event Pass</h3>
        <p style="margin:0;color:var(--text-muted);font-size:0.86rem;">Show this pass at the venue check-in desk.</p>
      </div>
      <div class="ticket-pass">
        <div class="ticket-top">
          <span>CAMPUSCONNECT PASS</span>
          <strong>#${escapeHTML(passCode)}</strong>
        </div>
        <h4>${escapeHTML(evt.title)}</h4>
        <div class="ticket-grid">
          <div class="ticket-details">
            <div><span>Attendee:</span> <strong>${escapeHTML(state.currentUser.student.name)}</strong></div>
            <div><span>Date:</span> <strong>${escapeHTML(formatDate(evt.date))}</strong></div>
            <div><span>Time:</span> <strong>${escapeHTML(evt.time)}</strong></div>
            <div><span>Venue:</span> <strong>${escapeHTML(evt.venue)}</strong></div>
          </div>
          <div class="qr-box">${generatePseudoQR(passCode + evt.title)}</div>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-block" data-close-modal="eventModal">Done</button>
    `;
    openModal("eventModal");
  }

  function showRegistrantsModal(evtId) {
    const evt = state.events.find((e) => e.id === evtId);
    if (!evt) return;
    const box = document.getElementById("infoModalContent");
    const listHtml = evt.registrants.length
      ? evt.registrants
          .map(
            (r) => `
          <div class="registrant-row">
            <div><strong>${escapeHTML(r.name)}</strong><br><small>${escapeHTML(r.dept)}</small></div>
            <span class="tag-pill emerald">${escapeHTML(r.time)}</span>
          </div>
        `
          )
          .join("")
      : `<p style="color:var(--text-muted);font-size:0.88rem;">No individual registrant previews yet.</p>`;

    box.innerHTML = `
      <button type="button" class="modal-close" data-close-modal="infoModal" aria-label="Close">✕</button>
      <span class="tag-pill violet">FACULTY VIEW • REGISTRANTS</span>
      <h3 style="margin:0.55rem 0 0.2rem;font-family:var(--font-display);">${escapeHTML(evt.title)}</h3>
      <p style="margin:0 0 1rem;color:var(--text-muted);font-size:0.86rem;">Total registered: <strong>${evt.registeredCount} / ${evt.capacity}</strong> students</p>
      <div>${listHtml}</div>
      <button type="button" class="btn btn-glass btn-block" style="margin-top:0.8rem;" data-close-modal="infoModal">Close</button>
    `;
    openModal("infoModal");
  }

  function showFeatureModal(key) {
    const info = FEATURE_EXPLANATIONS[key];
    if (!info) return;
    const box = document.getElementById("infoModalContent");
    box.innerHTML = `
      <button type="button" class="modal-close" data-close-modal="infoModal" aria-label="Close">✕</button>
      <span class="tag-pill indigo">${escapeHTML(info.tag)}</span>
      <h3 style="margin:0.55rem 0 0.4rem;font-family:var(--font-display);font-size:1.4rem;">${escapeHTML(info.title)}</h3>
      <p style="margin:0 0 1rem;color:var(--text-muted);font-size:0.93rem;">${escapeHTML(info.summary)}</p>
      <div style="padding:0.9rem 1rem;border-radius:12px;background:rgba(6,182,212,0.1);border:1px solid rgba(6,182,212,0.3);font-size:0.88rem;margin-bottom:1.1rem;">
        <strong style="color:var(--cyan);display:block;margin-bottom:0.25rem;">💡 How to explain to your client:</strong>
        ${escapeHTML(info.clientLine)}
      </div>
      <button type="button" class="btn btn-primary btn-block" id="jumpFromFeatureBtn">Try This in Live Demo →</button>
    `;
    openModal("infoModal");
    document.getElementById("jumpFromFeatureBtn")?.addEventListener("click", () => {
      closeModal("infoModal");
      switchRole(info.demoRole, true);
      document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* -------------------------------------------------------------------
     AUTH DEMO MODAL
  ------------------------------------------------------------------- */
  function initAuthModal() {
    const openBtns = [document.getElementById("openAuthBtn"), document.getElementById("mobileAuthBtn")];
    openBtns.forEach((b) => b?.addEventListener("click", () => openModal("authModal")));

    const signupGroup = document.getElementById("signupNameGroup");
    const submitBtn = document.getElementById("authSubmitBtn");
    const emailInput = document.getElementById("authEmail");

    function syncAuthText() {
      const label = authRole.charAt(0).toUpperCase() + authRole.slice(1);
      submitBtn.querySelector("span").textContent =
        authMode === "login" ? `Enter ${label} Dashboard` : `Create ${label} Account`;
      emailInput.value = state.currentUser[authRole].email;
      signupGroup.classList.toggle("hidden", authMode !== "signup");
    }

    document.querySelectorAll(".auth-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        authMode = tab.dataset.authMode;
        document.querySelectorAll(".auth-tab").forEach((t) => t.classList.toggle("active", t === tab));
        syncAuthText();
      });
    });

    document.querySelectorAll(".auth-role-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        authRole = chip.dataset.authRole;
        document.querySelectorAll(".auth-role-chip").forEach((c) => c.classList.toggle("active", c === chip));
        syncAuthText();
      });
    });

    document.getElementById("authForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const enteredName = document.getElementById("authName")?.value.trim();
      if (authMode === "signup" && enteredName) {
        const initials = enteredName
          .split(" ")
          .map((p) => p[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();
        state.currentUser[authRole].name = enteredName;
        state.currentUser[authRole].initials = initials || "CC";
      }
      submitBtn.disabled = true;
      submitBtn.querySelector("span").textContent = "Signing in...";
      setTimeout(() => {
        submitBtn.disabled = false;
        closeModal("authModal");
        switchRole(authRole, false);
        launchConfetti(45);
        showToast(
          `Welcome, ${state.currentUser[authRole].name}!`,
          `Redirected to ${authRole.toUpperCase()} dashboard.`,
          "success"
        );
        document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
        syncAuthText();
      }, 650);
    });
  }

  /* -------------------------------------------------------------------
     LIVE PROTOTYPE EVENT DELEGATION & FORMS
  ------------------------------------------------------------------- */
  function initPrototypeInteractions() {
    // Role tabs
    document.querySelectorAll(".role-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchRole(tab.dataset.role, false));
    });

    // Role card jump buttons
    document.querySelectorAll(".jump-role-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetRole = btn.dataset.jumpRole;
        switchRole(targetRole, true);
        document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    // Category filter pills
    document.querySelectorAll("#categoryFilterPills .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategory = pill.dataset.category;
        document.querySelectorAll("#categoryFilterPills .filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderStudentEvents();
      });
    });

    // Search input
    document.getElementById("eventSearchInput")?.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderStudentEvents();
    });

    // Mark all read
    document.getElementById("markAllReadBtn")?.addEventListener("click", () => {
      state.announcements.forEach((n) => (n.unread = false));
      saveState();
      renderAnnouncements();
      showToast("All Caught Up", "All announcements marked as read.", "info");
    });

    // Reset demo
    document.getElementById("resetDemoBtn")?.addEventListener("click", resetDemoState);

    // Click delegation across prototype & modals
    document.addEventListener("click", (e) => {
      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) return closeModal(closeBtn.dataset.closeModal);

      if (e.target.classList.contains("modal-backdrop")) {
        e.target.classList.remove("open");
        document.body.style.overflow = "";
        return;
      }

      const viewEvt = e.target.closest("[data-view-event]");
      if (viewEvt) return showEventDetails(viewEvt.dataset.viewEvent);

      const viewPass = e.target.closest("[data-view-pass]");
      if (viewPass) return showDigitalPass(viewPass.dataset.viewPass);

      const regBtn = e.target.closest("[data-register-event]");
      if (regBtn) {
        const evt = state.events.find((x) => x.id === regBtn.dataset.registerEvent);
        if (!evt || evt.userRegistered || evt.registeredCount >= evt.capacity) return;
        evt.userRegistered = true;
        evt.registeredCount += 1;
        evt.registrants.unshift({
          name: state.currentUser.student.name,
          dept: "CSE • 3rd Yr",
          time: "Just now"
        });
        saveState();
        renderAll();
        launchConfetti(80);
        showToast("Registration Confirmed!", `Pass generated for ${evt.title}.`, "success");
        showDigitalPass(evt.id);
        return;
      }

      const viewRegs = e.target.closest("[data-view-registrants]");
      if (viewRegs) return showRegistrantsModal(viewRegs.dataset.viewRegistrants);

      const delBtn = e.target.closest("[data-delete-event]");
      if (delBtn) {
        const id = delBtn.dataset.deleteEvent;
        const evt = state.events.find((x) => x.id === id);
        if (!evt) return;
        state.events = state.events.filter((x) => x.id !== id);
        saveState();
        renderAll();
        showToast("Event Removed", `"${evt.title}" removed from campus feed.`, "warning");
        return;
      }

      const toggleUser = e.target.closest("[data-toggle-user]");
      if (toggleUser) {
        const u = state.users.find((x) => x.id === toggleUser.dataset.toggleUser);
        if (!u) return;
        u.status = u.status === "Active" ? "Suspended" : "Active";
        saveState();
        renderAdminView();
        showToast("Account Updated", `${u.name} is now ${u.status}.`, u.status === "Active" ? "success" : "warning");
        return;
      }

      const featureCard = e.target.closest(".feature-card[data-feature]");
      if (featureCard) return showFeatureModal(featureCard.dataset.feature);
    });

    // Faculty: Create Event Form
    const dateInput = document.getElementById("evtDate");
    if (dateInput && !dateInput.value) {
      dateInput.value = "2027-02-12";
    }

    document.getElementById("createEventForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const newEvt = {
        id: `evt-${Date.now().toString().slice(-4)}`,
        title: document.getElementById("evtTitle").value.trim(),
        category: document.getElementById("evtCategory").value,
        capacity: Math.max(10, Number(document.getElementById("evtCapacity").value) || 80),
        date: document.getElementById("evtDate").value,
        time: document.getElementById("evtTime").value.trim(),
        venue: document.getElementById("evtVenue").value.trim(),
        description: document.getElementById("evtDesc").value.trim(),
        organizer: state.currentUser.faculty.name,
        registeredCount: 0,
        userRegistered: false,
        registrants: []
      };
      state.events.unshift(newEvt);
      saveState();
      renderAll();
      e.target.reset();
      document.getElementById("evtCapacity").value = "80";
      document.getElementById("evtTime").value = "10:00 AM";
      document.getElementById("evtDate").value = "2027-02-12";
      launchConfetti(55);
      showToast("Event Published Live!", `"${newEvt.title}" is now visible in Student View.`, "success");
    });

    // Admin: Publish Announcement Form
    document.getElementById("publishNoticeForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const newNotice = {
        id: `ntc-${Date.now()}`,
        title: document.getElementById("noticeTitle").value.trim(),
        priority: document.getElementById("noticePriority").value,
        audience: document.getElementById("noticeAudience").value,
        body: document.getElementById("noticeBody").value.trim(),
        author: "Admin",
        time: "Just now",
        unread: true
      };
      state.announcements.unshift(newNotice);
      saveState();
      renderAll();
      e.target.reset();
      launchConfetti(45);
      showToast("Announcement Broadcasted!", "Check the Student View sidebar — it is live now.", "success");
    });
  }

  /* -------------------------------------------------------------------
     ANIMATED FULL-STACK WORKFLOW SIMULATOR
  ------------------------------------------------------------------- */
  function initWorkflowSimulator() {
    const btn = document.getElementById("runSimBtn");
    const select = document.getElementById("simActionSelect");
    const status = document.getElementById("simStatus");
    const payloadEl = document.getElementById("simPayload");
    const nodes = Array.from(document.querySelectorAll(".pipe-node"));
    const conns = Array.from(document.querySelectorAll(".pipe-connector"));
    if (!btn || !select || !status || !payloadEl) return;

    const scenarios = {
      get_events: {
        req: 'GET /api/events HTTP/1.1\nHost: campusconnect-api.edu',
        sql: 'SELECT * FROM events WHERE status = "ACTIVE" ORDER BY event_date ASC;',
        res: 'HTTP/1.1 200 OK\n{\n  "count": 4,\n  "events": [\n    { "id": "evt-101", "title": "AI & Full-Stack Hackathon 2027", "seatsLeft": 16 },\n    { "id": "evt-102", "title": "Spring Boot REST API Workshop", "seatsLeft": 13 }\n  ]\n}'
      },
      register_event: {
        req: 'POST /api/registrations HTTP/1.1\n{ "studentId": "ST-204", "eventId": "evt-101" }',
        sql: 'INSERT INTO registrations (student_id, event_id, pass_code)\nVALUES ("ST-204", "evt-101", "CC-2027-10184");',
        res: 'HTTP/1.1 201 Created\n{\n  "status": "CONFIRMED",\n  "passCode": "CC-2027-10184",\n  "message": "Seat reserved & digital pass ready."\n}'
      },
      create_notice: {
        req: 'POST /api/announcements HTTP/1.1\n{ "title": "Exam Timetable Updated", "priority": "URGENT" }',
        sql: 'INSERT INTO announcements (title, priority, audience)\nVALUES ("Exam Timetable Updated", "URGENT", "ALL");',
        res: 'HTTP/1.1 201 Created\n{\n  "status": "PUBLISHED",\n  "notifiedUsers": 1250,\n  "message": "Broadcast delivered to student dashboards."\n}'
      }
    };

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    function clearPipeline() {
      nodes.forEach((n) => n.classList.remove("active"));
      conns.forEach((c) => {
        c.classList.remove("travel-fwd", "travel-back");
        void c.offsetWidth;
      });
    }

    btn.addEventListener("click", async () => {
      if (simRunning) return;
      simRunning = true;
      btn.disabled = true;
      const sc = scenarios[select.value] || scenarios.get_events;
      clearPipeline();

      // Step 0: User
      nodes[0].classList.add("active");
      status.textContent = "1/4 User triggers an action in CampusConnect...";
      payloadEl.textContent = sc.req;
      await wait(700);

      // Forward 0 -> 1
      conns[0].classList.add("travel-fwd");
      await wait(600);
      nodes[1].classList.add("active");
      status.textContent = "2/4 Web Interface (HTML/CSS/JS) sends REST request...";
      await wait(700);

      // Forward 1 -> 2
      conns[1].classList.add("travel-fwd");
      await wait(600);
      nodes[2].classList.add("active");
      status.textContent = "3/4 Spring Boot API validates role & runs business logic...";
      await wait(750);

      // Forward 2 -> 3
      conns[2].classList.add("travel-fwd");
      await wait(600);
      nodes[3].classList.add("active");
      status.textContent = "4/4 MySQL Database executes query & returns data...";
      payloadEl.textContent = sc.sql;
      await wait(850);

      // Response traveling back
      conns.forEach((c) => c.classList.remove("travel-fwd"));
      status.textContent = "Response traveling back to User Interface...";
      conns[2].classList.add("travel-back");
      await wait(450);
      conns[1].classList.add("travel-back");
      await wait(450);
      conns[0].classList.add("travel-back");
      await wait(500);

      status.textContent = "✓ 200 OK — Complete request cycle finished in ~45ms (simulated)";
      payloadEl.textContent = sc.res;
      btn.disabled = false;
      simRunning = false;
    });
  }

  /* -------------------------------------------------------------------
     GUIDED CLIENT PRESENTER MODE (DOCK + PITCH NOTES + KEYBOARD ARROWS)
  ------------------------------------------------------------------- */
  const slideSections = Array.from(document.querySelectorAll("main > section[data-slide]"));

  function updatePresenterDock() {
    const sec = slideSections[currentSlideIdx] || slideSections[0];
    document.getElementById("dockSlideNum").textContent = `${currentSlideIdx + 1} / ${slideSections.length}`;
    document.getElementById("dockTitle").textContent = sec.dataset.title || "CampusConnect";

    const note = PITCH_NOTES[currentSlideIdx] || PITCH_NOTES[0];
    document.getElementById("pitchNotesHeading").textContent = note.heading;
    document.getElementById("pitchNotesList").innerHTML = note.points.map((p) => `<li>${escapeHTML(p)}</li>`).join("");
    document.getElementById("pitchNotesTip").textContent = note.tip;
  }

  function setPresenterMode(active, openNotes = false) {
    presenterActive = active;
    document.getElementById("presenterDock")?.classList.toggle("active", active);
    document.getElementById("pitchNotesCard")?.classList.toggle("open", active && openNotes);
    updatePresenterDock();
    if (active) {
      showToast("Client Pitch Mode On", "Use ← / → arrow keys or the bottom bar to present smoothly.", "info");
    }
  }

  function goToSlide(idx) {
    currentSlideIdx = (idx + slideSections.length) % slideSections.length;
    slideSections[currentSlideIdx].scrollIntoView({ behavior: "smooth" });
    updatePresenterDock();
  }

  function initPresenterMode() {
    const toggle = () => setPresenterMode(!presenterActive, true);
    document.getElementById("presenterToggleBtn")?.addEventListener("click", toggle);
    document.getElementById("mobilePresentBtn")?.addEventListener("click", toggle);
    document.getElementById("heroPresentBtn")?.addEventListener("click", () => {
      setPresenterMode(true, true);
      goToSlide(0);
    });
    document.getElementById("replayPitchBtn")?.addEventListener("click", () => {
      setPresenterMode(true, true);
      goToSlide(0);
    });
    document.getElementById("dockPrevBtn")?.addEventListener("click", () => goToSlide(currentSlideIdx - 1));
    document.getElementById("dockNextBtn")?.addEventListener("click", () => goToSlide(currentSlideIdx + 1));
    document.getElementById("dockNotesBtn")?.addEventListener("click", () => {
      document.getElementById("pitchNotesCard")?.classList.toggle("open");
    });
    document.getElementById("closePitchNotesBtn")?.addEventListener("click", () => {
      document.getElementById("pitchNotesCard")?.classList.remove("open");
    });
    document.getElementById("dockCloseBtn")?.addEventListener("click", () => setPresenterMode(false, false));

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
        document.body.style.overflow = "";
        return;
      }
      if (!presenterActive) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToSlide(currentSlideIdx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToSlide(currentSlideIdx - 1);
      }
    });
  }

  /* -------------------------------------------------------------------
     INITIALIZE EVERYTHING
  ------------------------------------------------------------------- */
  function init() {
    initTheme();
    initParticles();
    initTypingTag();
    initHeroParallax();
    initMicroInteractions();
    initScrollEffects();
    initMobileNav();
    initCompareSwitcher();
    initAuthModal();
    initPrototypeInteractions();
    initWorkflowSimulator();
    initPresenterMode();

    renderAll();
    switchRole(state.currentRole || "student", false);
    window.addEventListener("resize", moveRoleSlider);
    setTimeout(moveRoleSlider, 120);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
