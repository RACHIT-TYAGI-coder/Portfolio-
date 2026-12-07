const PROJECTS = [
  {
    id: "jobguard",
    featured: true,
    category: ["ai", "fullstack"],
    number: "01 — Featured",
    year: "2026",
    title: "JobGuard",
    preview: "ai",
    desc: "AI-powered fraud detection that analyzes job descriptions and predicts recruitment scams with a calibrated risk score.",
    stats: [
      { val: "0.988", lbl: "ROC-AUC (Random Forest)" },
      { val: "0.987", lbl: "ROC-AUC (Logistic Reg.)" },
    ],
    tags: [
      ["React.js", "blue"],
      ["Node.js", "blue"],
      ["Express.js", "blue"],
      ["Python", "purple"],
      ["FastAPI", "purple"],
      ["Scikit-learn", "purple"],
      ["MongoDB", "green"],
    ],
    bullets: [
      "Integrated a Python FastAPI service with a React frontend and Express.js backend.",
      "Persisted scan history in MongoDB Atlas for later analysis.",
      "Compared Logistic Regression and Random Forest on held-out evaluation metrics.",
    ],
    github: "https://github.com/RACHIT-TYAGI-coder/JobGuard",
    live: "#demo",
    liveLabel: "Open in-page demo",
    story: "JobGuard started as a question recruiters and students both ask: is this posting real? I framed it as a classification problem, engineered text features, and shipped a full product loop — ingest, score, store, review.",
  },
  {
    id: "cinehub",
    featured: true,
    category: ["fullstack", "web"],
    number: "02",
    year: "2026",
    title: "CineHub",
    preview: "lib",
    desc: "Movie and series discovery platform using the TMDB REST API, with search and mood-based filters.",
    tags: [
      ["React.js", "blue"],
      ["Node.js", "blue"],
      ["Express.js", "blue"],
      ["Tailwind CSS", "blue"],
      ["MongoDB", "green"],
    ],
    bullets: [
      "Built a Node.js/Express proxy to protect API credentials and handle CORS.",
      "Designed a responsive dark-mode browsing experience.",
      "Added persistent watchlists and personal ratings in MongoDB.",
    ],
    github: "https://github.com/RACHIT-TYAGI-coder",
    story: "CineHub is a product-shaped API client: search, filter by mood, and keep a personal watchlist without exposing secrets in the browser.",
  },
  {
    id: "heritage",
    featured: false,
    category: ["web"],
    number: "03",
    year: "2026",
    title: "Heritage Grains",
    preview: "web",
    desc: "Brand site for heritage grains with a deployed marketing experience on Vercel.",
    tags: [
      ["HTML5", "blue"],
      ["CSS3", "blue"],
      ["Vercel", "orange"],
    ],
    bullets: [
      "Shipped a public production URL, not just a local mockup.",
      "Focused on visual hierarchy, storytelling, and responsive layout.",
    ],
    github: "https://github.com/RACHIT-TYAGI-coder/Heritage-Grains",
    live: "https://heritage-grains-rac.vercel.app/",
    liveLabel: "Live site",
    story: "A client-style landing experience that shows I can take a brand idea from design to a hosted URL.",
  },
  {
    id: "library",
    featured: false,
    category: ["fullstack", "web"],
    number: "04",
    year: "2025",
    title: "Library Management System",
    preview: "web",
    desc: "JavaScript application for cataloguing, issuing, and tracking library inventory.",
    tags: [
      ["JavaScript", "blue"],
      ["HTML5", "blue"],
    ],
    bullets: [
      "Modeled core library workflows: catalogue, issue, and return.",
      "Practiced structured DOM logic and state updates.",
    ],
    github: "https://github.com/RACHIT-TYAGI-coder/Library-Management-System",
    story: "A systems-thinking exercise: entities, operations, and UI that stay in sync as records change.",
  },
  {
    id: "churn",
    featured: false,
    category: ["ai"],
    number: "05",
    year: "2025",
    title: "Customer Churn Analysis",
    preview: "data",
    desc: "Analytical project exploring which customer signals predict churn, and how a business might act on them.",
    tags: [
      ["Python", "purple"],
      ["Data analysis", "orange"],
    ],
    bullets: [
      "Framed churn as a measurable business problem, not only a notebook exercise.",
      "Practiced feature thinking that later informed JobGuard evaluation.",
    ],
    github: "https://github.com/RACHIT-TYAGI-coder/Customer-Churn-Analysis",
    story: "Connecting tabular signals to a decision: who is likely to leave, and why that matters.",
  },
];

const SAMPLES = {
  legit: `We are hiring a Software Engineering Intern at Northline Labs, Bengaluru.

Role: Work with the platform team on React and Node.js services.
Requirements: Data structures, REST APIs, Git. 6-month internship with stipend.
Process: Two technical interviews and an HR round. Apply via our careers page at northlinelabs.example with your resume.

Office: Koramangala. Employment is on company payroll. No application fee.`,
  scam: `URGENT HIRING!!! Work from home and earn ₹80,000 per week with no experience.

Just pay a ₹2,499 registration fee and send Aadhaar, PAN and bank details on WhatsApp immediately.
No interview needed. Guaranteed income. Limited slots. Contact only on Telegram.`,
};

const RED_FLAGS = [
  { re: /registration fee|processing fee|pay to apply|₹\s?\d{3,}/i, label: "Asks for money or a registration fee", w: 28 },
  { re: /whatsapp|telegram only|contact only on/i, label: "Pushes chat apps instead of a careers process", w: 18 },
  { re: /guaranteed (income|job)|no interview|urgent hiring/i, label: "Urgency or guaranteed-income language", w: 16 },
  { re: /aadhaar|pan card|bank details|gift card|bitcoin/i, label: "Requests sensitive IDs or payment channels", w: 30 },
  { re: /earn .{0,12}(per week|\/week)|no experience/i, label: "Unrealistic pay for no experience", w: 14 },
];

const GREEN_FLAGS = [
  { re: /interview|careers page|payroll|stipend/i, label: "Mentions a real hiring process or payroll", w: 12 },
  { re: /react|node|python|java|sql|data structures/i, label: "Names concrete skills instead of vague promises", w: 8 },
  { re: /bengaluru|bangalore|hyderabad|pune|noida|gurgaon|ghaziabad|office/i, label: "Includes a plausible work location", w: 6 },
];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function toast(message) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2400);
}

function on(el, event, handler) {
  if (!el) return;
  el.addEventListener(event, handler);
}

function readTheme() {
  try {
    return localStorage.getItem("theme") || "light";
  } catch {
    return "light";
  }
}

function writeTheme(value) {
  try {
    localStorage.setItem("theme", value);
  } catch {
    /* private mode / restricted preview */
  }
}

function tagClass(color) {
  return `tag tag-${color}`;
}

function previewSvg(kind) {
  if (kind === "ai") {
    return `<svg width="260" height="120" viewBox="0 0 260 120" font-family="monospace"><rect x="30" y="15" width="200" height="90" rx="8" fill="none" stroke="#34d47a" opacity="0.6"/><rect x="48" y="33" width="110" height="6" rx="3" fill="#34d47a" opacity="0.5"/><rect x="48" y="48" width="150" height="6" rx="3" fill="#34d47a" opacity="0.35"/><rect x="48" y="63" width="90" height="6" rx="3" fill="#34d47a" opacity="0.35"/><rect x="48" y="80" width="86" height="16" rx="3" fill="#ff4444"/><text x="91" y="91" font-size="8" fill="white" text-anchor="middle">SCAM RISK</text></svg>`;
  }
  if (kind === "lib") {
    return `<svg width="260" height="120" viewBox="0 0 260 120"><g fill="#a78bfa"><rect x="30" y="25" width="55" height="75" rx="5" opacity="0.5"/><rect x="102" y="15" width="56" height="90" rx="5" opacity="0.9"/><rect x="175" y="25" width="55" height="75" rx="5" opacity="0.5"/></g><path d="M120 45 L145 60 L120 75 Z" fill="white"/></svg>`;
  }
  if (kind === "data") {
    return `<svg width="260" height="120" viewBox="0 0 260 120"><polyline points="40,90 80,70 120,78 160,40 200,52 230,28" fill="none" stroke="#7dd3fc" stroke-width="3"/><circle cx="230" cy="28" r="5" fill="#7dd3fc"/></svg>`;
  }
  return `<svg width="260" height="120" viewBox="0 0 260 120"><rect x="40" y="28" width="180" height="64" rx="8" fill="none" stroke="#fbbf24" opacity="0.8"/><rect x="55" y="44" width="90" height="8" rx="4" fill="#fbbf24" opacity="0.5"/><rect x="55" y="64" width="140" height="8" rx="4" fill="#fbbf24" opacity="0.3"/></svg>`;
}

function projectCard(p) {
  const tags = p.tags.map(([name, color]) => `<span class="${tagClass(color)}">${name}</span>`).join("");
  const stats = p.stats
    ? `<div class="project-stats">${p.stats.map((s) => `<div class="project-stat"><span class="stat-val">${s.val}</span><span class="stat-lbl">${s.lbl}</span></div>`).join("")}</div>`
    : "";
  const bullets = `<ul class="project-bullets">${p.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;
  return `
    <article class="project-card fade-in ${p.featured ? "featured" : ""}" data-id="${p.id}" tabindex="0" role="button" aria-label="Open ${p.title}">
      <div class="project-preview project-preview-${p.preview}">
        <div class="preview-graphic">${previewSvg(p.preview)}</div>
      </div>
      <div class="project-body">
        <div class="project-top">
          <span class="project-number">${p.number}</span>
          <span class="project-year-badge">${p.year}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        ${stats}
        <div class="project-tags">${tags}</div>
        ${p.featured ? bullets : ""}
        <div class="project-footer">
          <span class="open-link">View case study →</span>
        </div>
      </div>
    </article>`;
}

let activeFilter = "all";
let searchQuery = "";

function visibleProjects() {
  const q = searchQuery.trim().toLowerCase();
  return PROJECTS.filter((p) => {
    const catOk = activeFilter === "all" || p.category.includes(activeFilter);
    const hay = [p.title, p.desc, ...p.tags.map((t) => t[0])].join(" ").toLowerCase();
    return catOk && (!q || hay.includes(q));
  });
}

function renderProjects() {
  const list = visibleProjects();
  const grid = $("#projectsGrid");
  $("#filterMeta").textContent = list.length
    ? `Showing ${list.length} project${list.length === 1 ? "" : "s"}`
    : "No projects match that filter.";
  grid.innerHTML = list.length
    ? list.map(projectCard).join("")
    : `<p class="empty-state">Try another keyword or filter.</p>`;
  observeFades();
}

function openProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  const links = [
    p.github ? `<a class="btn-secondary" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : "",
    p.live
      ? `<a class="btn-primary" href="${p.live}" ${p.live.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${p.liveLabel || "Live"}</a>`
      : "",
  ].join("");
  const modal = $("#projectModal");
  const body = $("#modalBody");
  if (!modal || !body) return;
  body.innerHTML = `
    <p class="project-number">${p.number} · ${p.year}</p>
    <h2 style="margin:0.4rem 0 1rem">${p.title}</h2>
    <p class="project-desc">${p.story || p.desc}</p>
    <ul class="project-bullets">${p.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
    <div class="project-tags" style="margin-top:1rem">${p.tags.map(([n, c]) => `<span class="${tagClass(c)}">${n}</span>`).join("")}</div>
    <div class="hero-ctas" style="margin:1.5rem 0 0">${links}</div>
  `;
  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
}

function analyzeJob(text) {
  const raw = text.trim();
  if (raw.length < 24) {
    return { error: "Paste a longer job description (at least a few sentences) so the scan has signal." };
  }
  let score = 12;
  const hits = [];
  RED_FLAGS.forEach((f) => {
    if (f.re.test(raw)) {
      score += f.w;
      hits.push({ type: "bad", label: f.label });
    }
  });
  GREEN_FLAGS.forEach((f) => {
    if (f.re.test(raw)) {
      score -= f.w;
      hits.push({ type: "good", label: f.label });
    }
  });
  score = Math.max(4, Math.min(96, score));
  const level = score >= 55 ? "high" : score >= 30 ? "mid" : "low";
  const title = level === "high" ? "High scam risk" : level === "mid" ? "Needs caution" : "Likely legitimate";
  return { score, level, title, hits };
}

function renderScan(result) {
  const box = $("#demoResult");
  if (result.error) {
    box.innerHTML = `<p class="demo-idle">${result.error}</p>`;
    return;
  }
  const flags = result.hits.length
    ? `<ul class="flag-list">${result.hits.map((h) => `<li class="${h.type}">${h.type === "bad" ? "Flag" : "Signal"} — ${h.label}</li>`).join("")}</ul>`
    : `<p class="demo-idle">No strong lexical flags. Production JobGuard would still run the trained model.</p>`;
  box.innerHTML = `
    <p class="skills-group-label">Heuristic scan</p>
    <p class="risk-label">${result.title}</p>
    <p class="demo-idle">Risk score ${result.score} / 100</p>
    <div class="risk-meter"><div class="risk-fill ${result.level}" style="width:${result.score}%"></div></div>
    ${flags}
    <p class="demo-idle" style="margin-top:1rem">Demo only. Production uses scikit-learn models (ROC-AUC 0.988), not this keyword layer.</p>
  `;
}

function setupTheme() {
  const html = document.documentElement;
  html.setAttribute("data-theme", readTheme());
  on($("#themeToggle"), "click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    writeTheme(next);
  });
}

function setupTyping() {
  const lines = [
    "> Full-Stack Developer",
    "> AI / ML Engineer",
    "> DSA Problem Solver",
    "> Open to Internships",
  ];
  let li = 0;
  let ci = 0;
  let deleting = false;
  const el = $("#typed-text");
  if (!el) return;
  const tick = () => {
    const cur = lines[li];
    if (!deleting) {
      el.textContent = cur.slice(0, ++ci);
      if (ci === cur.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
    } else {
      el.textContent = cur.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        li = (li + 1) % lines.length;
      }
    }
    setTimeout(tick, deleting ? 40 : 70);
  };
  tick();
}

let fadeObserver;
function observeFades() {
  if (fadeObserver) fadeObserver.disconnect();
  fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        e.target.querySelectorAll(".skill-bar").forEach((bar) => {
          bar.style.width = `${parseFloat(bar.dataset.width || 1) * 100}%`;
          bar.classList.add("animated");
        });
      }
    });
  }, { threshold: 0.1 });
  $$(".fade-in").forEach((el) => fadeObserver.observe(el));
}

function setupSkillBars() {
  const about = $("#about");
  if (!about) return;
  const aboutObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.querySelectorAll(".skill-bar").forEach((bar) => {
          bar.style.width = `${parseFloat(bar.dataset.width || 1) * 100}%`;
          bar.classList.add("animated");
        });
      }
    });
  }, { threshold: 0.2 });
  aboutObs.observe(about);
}

function setupCounters() {
  const nums = $$(".hero-stat-num[data-count]");
  const run = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const dur = 1100;
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - (1 - t) ** 3;
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        run(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  nums.forEach((n) => io.observe(n));
}

function setupScrollUI() {
  const bar = $("#scrollProgress");
  const topBtn = $("#backTop");
  const sections = ["about", "projects", "demo", "certifications", "education", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const links = $$(".nav-links a");

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    if (topBtn) topBtn.classList.toggle("visible", window.scrollY > 500);

    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  on(topBtn, "click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function setupMobileMenu() {
  const menu = $("#mobileMenu");
  const backdrop = $("#menuBackdrop");
  const btn = $("#hamburger");
  const close = () => {
    menu.hidden = true;
    if (backdrop) backdrop.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  };
  if (!menu || !btn) return;
  btn.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    if (backdrop) backdrop.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
  });
  on(backdrop, "click", close);
  $$("a", menu).forEach((a) => a.addEventListener("click", close));
}

function setupProjects() {
  if (!$("#projectsGrid") || !$("#filterMeta")) return;
  renderProjects();
  $$(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderProjects();
    });
  });
  $("#projectSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProjects();
  });
  $("#projectsGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (card) openProject(card.dataset.id);
  });
  $("#projectsGrid").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".project-card");
      if (card) {
        e.preventDefault();
        openProject(card.dataset.id);
      }
    }
  });
  on($("#closeModal"), "click", () => $("#projectModal")?.close());
  on($("#projectModal"), "click", (e) => {
    if (e.target === $("#projectModal")) $("#projectModal").close();
  });
}

function setupDemo() {
  $$("[data-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("#jobText").value = SAMPLES[btn.dataset.sample];
      $("#jobText").focus();
    });
  });
  $("#runScan").addEventListener("click", () => {
    renderScan(analyzeJob($("#jobText").value));
  });
}

function setupContact() {
  const form = $("#contactForm");
  if (!form) return;
  const setError = (name, msg) => {
    const el = document.querySelector(`.field-error[data-for="${name}"]`);
    if (el) el.textContent = msg || "";
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const message = $("#message").value.trim();
    const company = $("#company").value.trim();
    let ok = true;
    setError("name", "");
    setError("email", "");
    setError("message", "");
    if (name.length < 2) {
      setError("name", "Please enter your name.");
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("email", "Enter a valid email.");
      ok = false;
    }
    if (message.length < 12) {
      setError("message", "Add a little more context (12+ characters).");
      ok = false;
    }
    if (!ok) return;
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\n—\n${name}\n${email}${company ? `\n${company}` : ""}`
    );
    window.location.href = `mailto:rachittyagi287@gmail.com?subject=${subject}&body=${body}`;
    toast("Opening your email client…");
    form.reset();
  });
}

function setupCopy() {
  const copyBtn = $("#copyEmail");
  on(copyBtn, "click", async () => {
    const value = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      toast("Email copied to clipboard");
    } catch {
      toast(value);
    }
  });
}

const avatar = $("#avatarImg");
if (avatar) {
  avatar.addEventListener("error", () => {
    const fallback = document.createElement("div");
    fallback.className = "about-avatar-img about-avatar-fallback";
    fallback.textContent = "RT";
    fallback.setAttribute("aria-hidden", "true");
    avatar.replaceWith(fallback);
  });
}

async function loadGithub() {
  try {
    const res = await fetch("https://api.github.com/users/RACHIT-TYAGI-coder");
    if (!res.ok) throw new Error("github");
    const data = await res.json();
    $("#ghRepos").textContent = data.public_repos ?? "11";
    $("#ghFollowers").textContent = data.followers ?? "0";
    $("#repoCount").textContent = data.public_repos ?? "11";
    const updated = data.updated_at ? new Date(data.updated_at) : null;
    $("#ghUpdated").textContent = updated
      ? updated.toLocaleDateString("en-IN", { month: "short", year: "numeric" })
      : "—";
  } catch {
    $("#ghRepos").textContent = "11";
    $("#ghFollowers").textContent = "0";
    $("#ghUpdated").textContent = "—";
  }
}

function setupCommandPalette() {
  const overlay = $("#cmdk");
  const input = $("#cmdkInput");
  const list = $("#cmdkList");
  const commands = [
    { label: "Go to About", hint: "Section", run: () => location.hash = "about" },
    { label: "Go to Work", hint: "Section", run: () => location.hash = "projects" },
    { label: "Go to Live demo", hint: "Section", run: () => location.hash = "demo" },
    { label: "Go to Contact", hint: "Section", run: () => location.hash = "contact" },
    { label: "Toggle theme", hint: "Action", run: () => $("#themeToggle").click() },
    { label: "Copy email", hint: "Action", run: () => $("#copyEmail").click() },
    { label: "Print / save resume", hint: "Action", run: () => window.print() },
    { label: "Open GitHub", hint: "Link", run: () => window.open("https://github.com/RACHIT-TYAGI-coder", "_blank") },
    { label: "Open LinkedIn", hint: "Link", run: () => window.open("https://www.linkedin.com/in/rachit-tyagi-017326368/", "_blank") },
  ];
  let filtered = commands;
  let index = 0;

  const render = () => {
    list.innerHTML = filtered
      .map((c, i) => `<li data-i="${i}" aria-selected="${i === index}">${c.label}<span class="cmdk-k">${c.hint}</span></li>`)
      .join("");
  };
  const close = () => {
    overlay.hidden = true;
    input.value = "";
  };
  const open = () => {
    overlay.hidden = false;
    filtered = commands;
    index = 0;
    render();
    input.focus();
  };
  const run = () => {
    const cmd = filtered[index];
    if (!cmd) return;
    close();
    cmd.run();
  };

  const openers = () => {
    overlay.hidden ? open() : close();
  };
  if (!overlay || !input || !list) return;
  on($("#openCommand"), "click", openers);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  input.addEventListener("input", () => {
    const q = input.value.toLowerCase();
    filtered = commands.filter((c) => c.label.toLowerCase().includes(q));
    index = 0;
    render();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      index = Math.min(filtered.length - 1, index + 1);
      render();
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      index = Math.max(0, index - 1);
      render();
    }
    if (e.key === "Enter") {
      e.preventDefault();
      run();
    }
    if (e.key === "Escape") close();
  });
  list.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;
    index = Number(li.dataset.i);
    run();
  });
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openers();
    }
    if (e.key === "Escape" && !overlay.hidden) close();
  });
}

function setupResume() {
  on($("#printResume"), "click", () => window.print());
}

const yearEl = $("#year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

[
  setupTheme,
  setupTyping,
  setupSkillBars,
  observeFades,
  setupCounters,
  setupScrollUI,
  setupMobileMenu,
  setupProjects,
  setupDemo,
  setupContact,
  setupCopy,
  setupCommandPalette,
  setupResume,
  loadGithub,
].forEach((fn) => {
  try {
    fn();
  } catch (err) {
    console.error(fn.name, err);
  }
});
