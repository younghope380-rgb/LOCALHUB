/* =========================================================
   LocalHub-v2 — app.js
   Shared layout, browser "database", auth guards, dashboards & AI chatbot.
   Runs from file:// or any static host. Only the AI chatbot calls a server.
   ========================================================= */

const USERS_KEY = "localhub_users_v2";
const PROJECTS_KEY = "localhub_projects_v2";
const SESSION_KEY = "localhub_active_session";
const CHAT_KEY_PREFIX = "localhub_chat_v2_";
const BUSINESS_WHATSAPP = "27699987660"; // 069 998 7660
const FOUNDER = "Msizi Lourence Zondo";
const DEFAULT_FOUNDER_PHOTO = "msizi-lourence-zondo.webp";
// Requested owner login for this static prototype. Do not use these credentials on a public production site.
const CIPC_ID = "K202482351";
// AI chatbot endpoint: same-origin when hosted, absolute when opened via file://
const API_BASE = location.protocol === "file:"
  ? "https://localhub-portal--3qdshjpb.preview.emergentagent.com/api"
  : "/api";

const STATUSES = ["Pending", "In Progress", "Review", "Completed"];
const SERVICES = [
  "Custom Business Website",
  "Web Application / Portal",
  "Brand Identity & Logo",
  "E-Commerce Store",
  "Maintenance & Support",
];
const BUDGETS = [
  "Under R5,000",
  "R5,000 – R10,000",
  "R10,000 – R25,000",
  "R25,000 – R50,000",
  "R50,000+",
];

/* ---------------- Icons (inline line icons) ---------------- */
const ICONS = {
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 4l9 6.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  app: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h3M8 17h6"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.6 7.6"/><circle cx="11" cy="11" r="2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  login: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5M15 12H3"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/></svg>',
  dash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.5.3-.5v-.5l-1-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3zM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.4-1.7a11.8 11.8 0 0 0 5.6 1.4A11.8 11.8 0 0 0 20.4 3.6z"/></svg>',
  bot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 14h.01M15 14h.01"/><circle cx="12" cy="3" r="1"/><path d="M2 13v2M22 13v2"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M22 2 11 13"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h4"/></svg>',
  rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  badge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M8.2 13.4 7 22l5-3 5 3-1.2-8.6"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>',
};
function icon(name) { return ICONS[name] || ""; }
function hydrateIcons(root) {
  (root || document).querySelectorAll("[data-icon]").forEach((el) => {
    if (!el.dataset.iconDone) { el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)); el.dataset.iconDone = "1"; }
  });
}

/* ---------------- Helpers ---------------- */
function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function todayISO() { return new Date().toISOString().slice(0, 10); }
function initials(name) {
  return String(name || "?").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?";
}
function normalizePhone(num) {
  let d = String(num || "").replace(/\D/g, "");
  if (d.startsWith("0")) d = "27" + d.slice(1);
  return d;
}
function waLink(number, message) {
  return `https://wa.me/${normalizePhone(number)}?text=${encodeURIComponent(message || "")}`;
}
function statusClass(status) { return "status-" + String(status).replace(/\s+/g, "-"); }
function statusPill(status, testid) {
  return `<span class="status ${statusClass(status)}"${testid ? ` data-testid="${testid}"` : ""}>${esc(status)}</span>`;
}
function avatarHTML(user, size, testid) {
  const cls = "avatar" + (size ? " avatar-" + size : "");
  const t = testid ? ` data-testid="${testid}"` : "";
  if (user && user.photo) return `<span class="${cls}"${t}><img src="${user.photo}" alt="${esc(user.name)}"></span>`;
  return `<span class="${cls}"${t}>${esc(initials(user && user.name))}</span>`;
}
function formatQuote(q) {
  if (!q || q === "Pending Quote") return "Pending Quote";
  const n = Number(String(q).replace(/[^\d.]/g, ""));
  if (!isNaN(n) && /^\s*R?\s*[\d,.\s]+$/.test(String(q))) return "R " + n.toLocaleString("en-ZA").replace(/\u00a0/g, " ");
  return String(q);
}
function toast(message) {
  let stack = document.querySelector(".toast-stack");
  if (!stack) { stack = document.createElement("div"); stack.className = "toast-stack"; document.body.appendChild(stack); }
  const t = document.createElement("div");
  t.className = "toast"; t.setAttribute("data-testid", "toast"); t.innerHTML = icon("checkCircle") + `<span>${esc(message)}</span>`;
  stack.appendChild(t);
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 300); }, 2800);
}
function showAlert(el, type, msg) {
  el.className = `alert alert-${type} show`;
  el.textContent = msg;
}

/* ---------------- Storage "database" ---------------- */
function readJSON(store, key, fallback) {
  try { const v = store.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function getUsers() { return readJSON(localStorage, USERS_KEY, []); }
function saveUsers(users) { localStorage.setItem(USERS_KEY, JSON.stringify(users)); }
function getProjects() { return readJSON(localStorage, PROJECTS_KEY, []); }
function saveProjects(projects) { localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects)); }
function getSession() { return readJSON(sessionStorage, SESSION_KEY, null); }
function setSession(user) { sessionStorage.setItem(SESSION_KEY, JSON.stringify(user)); }
function currentUser() {
  // Always return the freshest copy of the signed-in user (e.g. after a photo change)
  const s = getSession();
  if (!s) return null;
  return getUsers().find((u) => u.id === s.id) || s;
}
function logout() {
  sessionStorage.removeItem(SESSION_KEY);
  window.location.href = "login.html";
}
function dashboardFor(role) { return role === "admin" ? "admin-dashboard.html" : "client-dashboard.html"; }

function initLocalHubDB() {
  // Remove the old sample accounts and sample project from earlier demo builds.
  // Keep real accounts and projects already created by the site owner/clients.
  const users = getUsers();
  const cleanedUsers = users.filter((u) => !(
    u.email === "admin@localhub.co.za" || u.email === "palisa@example.com" ||
    u.id === "USR-ADMIN" || u.id === "USR-1001"
  ));
  if (cleanedUsers.length !== users.length) saveUsers(cleanedUsers);

  const projects = getProjects();
  const cleanedProjects = projects.filter((p) => p.id !== "PRJ-1001" && p.clientId !== "USR-1001");
  if (cleanedProjects.length !== projects.length) saveProjects(cleanedProjects);

  const session = getSession();
  if (session && (session.id === "USR-ADMIN" || session.id === "USR-1001")) {
    sessionStorage.removeItem(SESSION_KEY);
  }
}
initLocalHubDB();

const ABOUT_PROFILE_KEY = "localhub_about_profile_v1";
const DEFAULT_FOUNDER_BIO = "LocalHub was founded by Msizi Lourence Zondo, a full-stack developer who saw how many talented local business owners were being left behind online — overcharged, under-informed, and chasing updates over scattered messages. LocalHub fixes that with clear quotes, real engineering and a portal that keeps clients in the loop.";
function getAboutProfile() {
  const saved = readJSON(localStorage, ABOUT_PROFILE_KEY, null);
  return saved
    ? { name: saved.name || FOUNDER, bio: saved.bio || DEFAULT_FOUNDER_BIO, photo: saved.photo || DEFAULT_FOUNDER_PHOTO }
    : { name: FOUNDER, bio: DEFAULT_FOUNDER_BIO, photo: DEFAULT_FOUNDER_PHOTO };
}
function paintFounderPortrait(element, profile) {
  if (!element) return;
  element.innerHTML = profile.photo
    ? `<img src="${profile.photo}" alt="${esc(profile.name || FOUNDER)}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">`
    : esc(initials(profile.name || FOUNDER));
}
function initAboutPage() {
  const profile = getAboutProfile();
  const name = document.getElementById("aboutFounderName");
  const bio = document.getElementById("aboutFounderBio");
  if (name) name.textContent = profile.name || FOUNDER;
  if (bio) bio.textContent = profile.bio || DEFAULT_FOUNDER_BIO;
  paintFounderPortrait(document.getElementById("founderPortrait"), profile);
}

/* ---------------- Route guard ---------------- */
function requireAuth(expectedRole) {
  const user = getSession();
  if (!user) { window.location.replace("login.html"); return null; }
  if (expectedRole && user.role !== expectedRole) { window.location.replace(dashboardFor(user.role)); return null; }
  return user;
}

/* ---------------- Layout injection ---------------- */
function renderLayout(activePage) {
  const user = currentUser();
  const link = (key, href, label, extra) =>
    `<li><a href="${href}" class="${activePage === key ? "active" : ""} ${extra || ""}" data-testid="nav-${key}-link">${label}</a></li>`;

  let links = link("home", "index.html", "Home") + link("about", "about.html", "About");
  if (user) {
    const isAdmin = user.role === "admin";
    links += link(isAdmin ? "admin" : "client", dashboardFor(user.role), (isAdmin ? icon("shield") : icon("dash")) + (isAdmin ? "Admin Panel" : "Client Portal"));
    links += `<li class="nav-user" data-testid="nav-user">${avatarHTML(user, "sm")}<span>${esc(user.name.split(" ")[0])}</span></li>`;
    links += `<li><button class="nav-btn" id="logoutBtn" data-testid="nav-logout-button">${icon("logout")}Logout</button></li>`;
  } else {
    links += link("login", "login.html", "Login");
    links += link("register", "register.html", "Get Started " + icon("arrow"), "nav-cta");
  }

  const nav = document.getElementById("navbar-mount");
  if (nav) {
    nav.innerHTML = `
      <div class="scroll-progress" id="scrollProgress"></div>
      <header class="navbar" data-testid="navbar">
        <div class="container nav-inner">
          <a href="index.html" class="brand" data-testid="nav-brand"><span class="brand-mark">${icon("logo")}</span><span>Local<b>Hub</b></span></a>
          <button class="nav-toggle" id="navToggle" aria-label="Open menu" data-testid="nav-toggle">${icon("menu")}</button>
          <ul class="nav-links" id="navLinks">${links}</ul>
        </div>
      </header>`;
    document.getElementById("navToggle").addEventListener("click", () => document.getElementById("navLinks").classList.toggle("open"));
    const lb = document.getElementById("logoutBtn");
    if (lb) lb.addEventListener("click", logout);
  }

  const footer = document.getElementById("footer-mount");
  if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = `
      <footer class="footer" data-testid="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand"><span class="brand-mark">${icon("logo")}</span><span>Local<b>Hub</b></span></a>
              <p style="margin-top:14px;max-width:360px">Websites, web apps and brand identities for South African entrepreneurs — tracked transparently in your own client portal.</p>
              <a class="btn btn-wa btn-sm" target="_blank" rel="noopener" data-testid="footer-whatsapp-link"
                 href="${waLink(BUSINESS_WHATSAPP, "Hi LocalHub! I'd like to chat about a project for my business.")}">${icon("whatsapp")} 069 998 7660</a>
            </div>
            <div>
              <h5>Explore</h5>
              <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About LocalHub</a></li>
                <li><a href="register.html">Create an account</a></li>
                <li><a href="login.html">Client login</a></li>
                ${location.protocol === "file:" ? "" : '<li><a href="localhub-v2.zip" download data-testid="footer-download-link">Download site files (.zip)</a></li>'}
              </ul>
            </div>
            <div>
              <h5>Company</h5>
              <ul>
                <li style="color:var(--text-muted)">Founded by <b style="color:var(--text-main)" data-testid="footer-founder">${FOUNDER}</b></li>
                <li style="color:var(--text-muted)">CIPC Reg: <b style="color:var(--text-main)" data-testid="footer-cipc">${CIPC_ID}</b></li>
                <li style="color:var(--text-muted)">South Africa · Mobile & WhatsApp-first</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${year} LocalHub. All rights reserved.</span>
            <span>Built for local entrepreneurs <span class="live-dot"></span></span>
          </div>
        </div>
      </footer>`;
  }

  // animated background
  if (!document.querySelector(".bg-fx")) {
    const fx = document.createElement("div");
    fx.className = "bg-fx";
    fx.innerHTML = '<div class="grid-lines"></div><div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div>';
    document.body.prepend(fx);
  }
  hydrateIcons();
  initAnimations();
}

/* ---------------- Automatic animations ---------------- */
function initAnimations() {
  // scroll reveal
  const items = document.querySelectorAll(".reveal:not(.in)");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add("in"));

  // count-up numbers
  document.querySelectorAll("[data-count]").forEach((el) => animateCount(el, Number(el.dataset.count)));

  // scroll progress bar
  const bar = document.getElementById("scrollProgress");
  if (bar) {
    const upd = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
    };
    addEventListener("scroll", upd, { passive: true }); upd();
  }

  // rotating hero word
  const rot = document.querySelector("[data-rotate]");
  if (rot && !rot.dataset.started) {
    rot.dataset.started = "1";
    const words = rot.dataset.rotate.split("|");
    let i = 0;
    setInterval(() => {
      i = (i + 1) % words.length;
      rot.innerHTML = `<span class="word gradient-text">${esc(words[i])}</span>`;
    }, 2400);
  }
}
function animateCount(el, target) {
  const dur = 1100, start = performance.now(), from = 0;
  const step = (t) => {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (target - from) * eased).toLocaleString("en-ZA");
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------------- Photo capture / upload ---------------- */
function resizeImage(source, max = 256) {
  // source: HTMLImageElement or HTMLVideoElement → returns JPEG data URL (square crop)
  const w = source.videoWidth || source.naturalWidth || source.width;
  const h = source.videoHeight || source.naturalHeight || source.height;
  const side = Math.min(w, h);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = max;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(source, (w - side) / 2, (h - side) / 2, side, side, 0, 0, max, max);
  return canvas.toDataURL("image/jpeg", 0.82);
}
function fileToAvatar(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) return reject(new Error("Please choose an image file."));
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(resizeImage(img));
      img.onerror = () => reject(new Error("Could not read that image."));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error("Could not read that image."));
    reader.readAsDataURL(file);
  });
}

/* Wires a photo picker: { preview, fileInput, cameraBtn, cameraBox, video, snapBtn, cancelBtn, onChange } */
function setupPhotoPicker(o) {
  let stream = null;
  const stop = () => { if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; o.cameraBox.classList.remove("on"); };
  o.fileInput.addEventListener("change", async () => {
    try { const data = await fileToAvatar(o.fileInput.files[0]); o.onChange(data); stop(); }
    catch (e) { toast(e.message); }
    o.fileInput.value = "";
  });
  o.cameraBtn.addEventListener("click", async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      // fallback: native camera via file input on mobile
      o.fileInput.setAttribute("capture", "user"); o.fileInput.click(); o.fileInput.removeAttribute("capture"); return;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      o.video.srcObject = stream; await o.video.play(); o.cameraBox.classList.add("on");
    } catch {
      toast("Camera not available — please upload a photo instead.");
      o.fileInput.click();
    }
  });
  o.snapBtn.addEventListener("click", () => {
    if (!stream) return;
    o.onChange(resizeImage(o.video)); stop(); toast("Photo captured!");
  });
  o.cancelBtn.addEventListener("click", stop);
  addEventListener("beforeunload", stop);
}

/* =========================================================
   PAGE: register.html
   ========================================================= */
function initRegister() {
  const existing = getSession();
  if (existing) { window.location.replace(dashboardFor(existing.role)); return; }
  const form = document.getElementById("registerForm");
  const alertBox = document.getElementById("registerAlert");
  const preview = document.getElementById("avatarPreview");
  let photo = "";

  const paintPreview = () => {
    const name = document.getElementById("regName").value;
    preview.innerHTML = photo ? `<img src="${photo}" alt="Profile preview">` : esc(initials(name || "You"));
    document.getElementById("removePhotoBtn").style.display = photo ? "" : "none";
  };
  document.getElementById("regName").addEventListener("input", paintPreview);
  document.getElementById("removePhotoBtn").addEventListener("click", () => { photo = ""; paintPreview(); });
  setupPhotoPicker({
    fileInput: document.getElementById("photoInput"),
    cameraBtn: document.getElementById("takePhotoBtn"),
    cameraBox: document.getElementById("cameraBox"),
    video: document.getElementById("cameraVideo"),
    snapBtn: document.getElementById("snapBtn"),
    cancelBtn: document.getElementById("cancelCamBtn"),
    onChange: (d) => { photo = d; paintPreview(); },
  });
  document.getElementById("uploadPhotoBtn").addEventListener("click", () => document.getElementById("photoInput").click());
  paintPreview();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const businessName = document.getElementById("regBusiness").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const whatsapp = document.getElementById("regWhatsapp").value.trim();
    const password = document.getElementById("regPassword").value;

    if (!name || !businessName || !email || !whatsapp || !password) return showAlert(alertBox, "error", "Please fill in all fields.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return showAlert(alertBox, "error", "Please enter a valid email address.");
    if (normalizePhone(whatsapp).length < 10) return showAlert(alertBox, "error", "Please enter a valid WhatsApp number (e.g. 069 998 7660).");
    if (password.length < 6) return showAlert(alertBox, "error", "Password must be at least 6 characters.");

    const users = getUsers();
    if (users.some((u) => u.email === email)) return showAlert(alertBox, "error", "An account with this email already exists. Please log in instead.");

    const user = { id: "USR-" + Date.now().toString(36).toUpperCase(), name, businessName, email, whatsapp, password, role: "client", photo, createdAt: todayISO() };
    users.push(user);
    try { saveUsers(users); }
    catch { return showAlert(alertBox, "error", "Browser storage is full — try a smaller photo."); }
    setSession(user);
    showAlert(alertBox, "success", "Account created! Launching your portal…");
    setTimeout(() => (window.location.href = "client-dashboard.html"), 600);
  });
}

/* =========================================================
   PAGE: login.html
   ========================================================= */
function initLogin() {
  const existing = getSession();
  if (existing) { window.location.replace(dashboardFor(existing.role)); return; }
  const form = document.getElementById("loginForm");
  const alertBox = document.getElementById("loginAlert");
  const emailInput = document.getElementById("loginEmail");
  const savedEmail = localStorage.getItem("localhub_login_email");
  if (savedEmail) emailInput.value = savedEmail;
  const remember = document.getElementById("rememberEmail");
  if (remember) remember.checked = !!savedEmail;
  const toggle = document.getElementById("togglePassword");
  if (toggle) toggle.addEventListener("click", () => {
    const password = document.getElementById("loginPassword");
    const visible = password.type === "text";
    password.type = visible ? "password" : "text";
    toggle.textContent = visible ? "Show" : "Hide";
    toggle.setAttribute("aria-pressed", String(!visible));
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    if (remember && remember.checked) localStorage.setItem("localhub_login_email", email);
    else localStorage.removeItem("localhub_login_email");
    // Owner login requested by the site owner. This is client-side demo authentication only.
    const isOwnerLogin = email === "adminml" && password === "Admin123";
    const user = isOwnerLogin
      ? { id: "LOCALHUB-OWNER", name: FOUNDER, email: "adminml", role: "admin", businessName: "LocalHub", photo: DEFAULT_FOUNDER_PHOTO }
      : getUsers().find((u) => u.email === email && u.password === password);
    if (!user) return showAlert(alertBox, "error", "Incorrect username/email or password. Please try again.");
    setSession(user);
    showAlert(alertBox, "success", `Welcome back, ${user.name.split(" ")[0]}! Redirecting…`);
    setTimeout(() => (window.location.href = dashboardFor(user.role)), 450);
  });
}

/* =========================================================
   PAGE: client-dashboard.html
   ========================================================= */
function initClientDashboard() {
  const user = currentUser();
  if (!user) return;

  // header
  document.getElementById("clientAvatar").innerHTML = avatarHTML(user, "xl", "client-avatar");
  document.getElementById("clientBusiness").textContent = user.businessName;
  document.getElementById("clientName").textContent = user.name;
  document.getElementById("waSupportBtn").href = waLink(BUSINESS_WHATSAPP,
    `Hi LocalHub! This is ${user.name} from ${user.businessName} (${user.email}). I need support with my project.`);

  // change photo
  const changeInput = document.getElementById("changePhotoInput");
  document.getElementById("changePhotoBtn").addEventListener("click", () => changeInput.click());
  changeInput.addEventListener("change", async () => {
    try {
      const data = await fileToAvatar(changeInput.files[0]);
      const users = getUsers().map((u) => (u.id === user.id ? { ...u, photo: data } : u));
      saveUsers(users);
      const fresh = users.find((u) => u.id === user.id);
      setSession(fresh);
      document.getElementById("clientAvatar").innerHTML = avatarHTML(fresh, "xl", "client-avatar");
      renderLayout("client");
      toast("Profile photo updated");
    } catch (e) { toast(e.message); }
    changeInput.value = "";
  });

  // selects
  document.getElementById("serviceType").innerHTML = '<option value="">Choose a package…</option>' + SERVICES.map((s) => `<option>${esc(s)}</option>`).join("");
  document.getElementById("budget").innerHTML = '<option value="">Choose a ZAR budget…</option>' + BUDGETS.map((s) => `<option>${esc(s)}</option>`).join("");

  const render = () => {
    const mine = getProjects().filter((p) => p.clientId === user.id);
    const active = mine.filter((p) => p.status !== "Completed").length;
    const done = mine.filter((p) => p.status === "Completed").length;
    animateCount(document.getElementById("statTotal"), mine.length);
    animateCount(document.getElementById("statActive"), active);
    animateCount(document.getElementById("statDone"), done);

    const tbody = document.getElementById("clientProjectsBody");
    const query = (document.getElementById("projectSearch")?.value || "").trim().toLowerCase();
    const statusFilter = document.getElementById("projectStatusFilter")?.value || "all";
    const visibleProjects = mine.filter((p) => {
      const matchesQuery = !query || [p.id, p.serviceType, p.details, p.status].join(" ").toLowerCase().includes(query);
      return matchesQuery && (statusFilter === "all" || p.status === statusFilter);
    });
    if (!mine.length) {
      tbody.innerHTML = `<tr><td colspan="5"><div class="empty" data-testid="client-projects-empty">${icon("folder")}<div>No projects yet — submit your first brief to get a quote.</div></div></td></tr>`;
    } else if (!visibleProjects.length) {
      tbody.innerHTML = `<tr><td colspan="5"><div class="empty">No projects match those filters.</div></td></tr>`;
    } else {
      tbody.innerHTML = visibleProjects.map((p, i) => `
        <tr style="animation-delay:${i * 60}ms" data-testid="client-project-row-${esc(p.id)}">
          <td class="mono">${esc(p.id)}</td>
          <td class="nowrap">${esc(p.createdAt)}</td>
          <td>${esc(p.serviceType)}<div class="muted" style="font-size:12px">${esc(p.budget)}</div></td>
          <td class="num" data-testid="client-project-quote-${esc(p.id)}">${esc(formatQuote(p.quoteAmount))}</td>
          <td>${statusPill(p.status, "client-project-status-" + p.id)}</td>
        </tr>`).join("");
    }

    // tracker for latest project
    const latest = mine[0];
    const trackerCard = document.getElementById("trackerCard");
    if (latest) {
      trackerCard.style.display = "";
      document.getElementById("trackerTitle").textContent = `${latest.id} · ${latest.serviceType}`;
      const idx = STATUSES.indexOf(latest.status);
      document.getElementById("tracker").innerHTML = STATUSES.map((s, i) => {
        const cls = i < idx || latest.status === "Completed" ? "done" : i === idx ? "current" : "";
        return `<div class="tracker-step ${cls}"><div class="tracker-dot">${cls === "done" ? icon("check") : i + 1}</div>${s}</div>`;
      }).join("");
    } else trackerCard.style.display = "none";
  };
  render();
  document.getElementById("projectSearch")?.addEventListener("input", render);
  document.getElementById("projectStatusFilter")?.addEventListener("change", render);
  document.getElementById("exportProjectsBtn")?.addEventListener("click", () => {
    const rows = [["Project ID", "Date", "Service", "Budget", "Quote", "Status"], ...getProjects().filter((p) => p.clientId === user.id).map((p) => [p.id, p.createdAt, p.serviceType, p.budget, formatQuote(p.quoteAmount), p.status])];
    const csv = rows.map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = "localhub-my-projects.csv"; a.click(); URL.revokeObjectURL(url);
    toast("Your project list has been exported");
  });

  // live sync with admin changes made in another tab
  addEventListener("storage", (e) => { if (e.key === PROJECTS_KEY) render(); });

  document.getElementById("projectForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const alertBox = document.getElementById("projectAlert");
    const serviceType = document.getElementById("serviceType").value;
    const budget = document.getElementById("budget").value;
    const details = document.getElementById("details").value.trim();
    if (!serviceType || !budget || details.length < 10) return showAlert(alertBox, "error", "Choose a package, a budget and describe your project (at least 10 characters).");

    const projects = getProjects();
    const maxNum = projects.reduce((m, p) => Math.max(m, Number(String(p.id).replace(/\D/g, "")) || 0), 1000);
    const project = {
      id: "PRJ-" + (maxNum + 1), clientId: user.id, clientName: user.name, businessName: user.businessName,
      serviceType, budget, details, status: "Pending", quoteAmount: "Pending Quote", createdAt: todayISO(),
    };
    projects.unshift(project);
    saveProjects(projects);
    e.target.reset();
    alertBox.className = "alert";
    toast(`${project.id} submitted — we'll send a quote soon!`);
    render();
  });

  initChatbot(user);
}

/* =========================================================
   PAGE: admin-dashboard.html
   ========================================================= */
function initAdminDashboard() {
  const admin = currentUser();
  if (!admin) return;
  document.getElementById("adminAvatar").innerHTML = avatarHTML(admin, "xl", "admin-avatar");
  document.getElementById("adminName").textContent = admin.name;

  // Founder profile editor for the public About Us page.
  const founderProfile = getAboutProfile();
  const founderNameInput = document.getElementById("founderEditName");
  const founderBioInput = document.getElementById("founderEditBio");
  const founderPhotoInput = document.getElementById("founderPhotoInput");
  const founderPreview = document.getElementById("founderPhotoPreview");
  let founderPhoto = founderProfile.photo || "";
  founderNameInput.value = founderProfile.name || FOUNDER;
  founderBioInput.value = founderProfile.bio || DEFAULT_FOUNDER_BIO;
  paintFounderPortrait(founderPreview, founderProfile);
  founderPhotoInput.addEventListener("change", async () => {
    try {
      founderPhoto = await fileToAvatar(founderPhotoInput.files[0]);
      paintFounderPortrait(founderPreview, { name: founderNameInput.value, photo: founderPhoto });
    } catch (error) { toast(error.message); }
    founderPhotoInput.value = "";
  });
  document.getElementById("saveFounderProfile").addEventListener("click", () => {
    const name = founderNameInput.value.trim();
    const bio = founderBioInput.value.trim();
    if (!name || !bio) return toast("Please enter the founder name and description.");
    const updated = { name, bio, photo: founderPhoto };
    try {
      localStorage.setItem(ABOUT_PROFILE_KEY, JSON.stringify(updated));
      document.getElementById("founderSaveStatus").textContent = "Saved successfully.";
      toast("About Us founder profile updated.");
    } catch {
      toast("Could not save the photo. Try a smaller image.");
    }
  });

  const render = () => {
    const users = getUsers();
    const clients = users.filter((u) => u.role === "client");
    const projects = getProjects();
    const pending = projects.filter((p) => p.status !== "Completed").length;
    animateCount(document.getElementById("statClients"), clients.length);
    animateCount(document.getElementById("statProjects"), projects.length);
    animateCount(document.getElementById("statPending"), pending);

    const byId = Object.fromEntries(users.map((u) => [u.id, u]));
    const tbody = document.getElementById("adminProjectsBody");
    if (!projects.length) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty">${icon("folder")}<div>No projects submitted yet.</div></div></td></tr>`;
    } else {
      tbody.innerHTML = projects.map((p, i) => {
        const c = byId[p.clientId] || { name: p.clientName };
        return `
        <tr style="animation-delay:${i * 50}ms" data-project-id="${esc(p.id)}" data-testid="admin-project-row-${esc(p.id)}">
          <td class="mono">${esc(p.id)}<div class="muted" style="font-size:12px;font-weight:500">${esc(p.createdAt)}</div></td>
          <td><div class="cell-user">${avatarHTML(c, "sm")}<div><b>${esc(p.clientName)}</b><small>${esc(p.businessName)}</small></div></div></td>
          <td style="min-width:200px">${esc(p.serviceType)}<div class="muted" style="font-size:12px">${esc(p.budget)}</div><div class="muted" style="font-size:12px;max-width:280px">${esc(p.details)}</div></td>
          <td style="min-width:150px"><input class="form-control quote-input" value="${esc(p.quoteAmount === "Pending Quote" ? "" : p.quoteAmount)}" placeholder="e.g. 8500" data-testid="admin-quote-input-${esc(p.id)}" aria-label="Quote for ${esc(p.id)}"></td>
          <td style="min-width:150px"><select class="form-control status-select" data-testid="admin-status-select-${esc(p.id)}" aria-label="Status for ${esc(p.id)}">
            ${STATUSES.map((s) => `<option ${s === p.status ? "selected" : ""}>${s}</option>`).join("")}</select></td>
          <td>${statusPill(p.status, "admin-project-status-" + p.id)}</td>
          <td><button class="btn btn-primary btn-sm save-btn" data-testid="admin-save-button-${esc(p.id)}">${icon("save")}Save</button></td>
        </tr>`;
      }).join("");
    }

    const grid = document.getElementById("clientsGrid");
    if (!clients.length) grid.innerHTML = `<div class="empty">${icon("users")}<div>No registered clients yet.</div></div>`;
    else grid.innerHTML = clients.map((c, i) => {
      const count = projects.filter((p) => p.clientId === c.id).length;
      const msg = `Hi ${c.name}, this is ${FOUNDER} from LocalHub regarding your projects for ${c.businessName}.`;
      return `
      <div class="client-card" style="animation-delay:${i * 70}ms" data-testid="admin-client-card-${esc(c.id)}">
        <div class="who">${avatarHTML(c, "", "admin-client-avatar-" + c.id)}<div><b>${esc(c.name)}</b><small>${esc(c.businessName)}</small></div></div>
        <div class="client-meta">
          <span>${esc(c.email)}</span>
          <span>${esc(c.whatsapp)} · ${count} project${count === 1 ? "" : "s"} · since ${esc(c.createdAt || "-")}</span>
        </div>
        <a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="${waLink(c.whatsapp, msg)}" data-testid="admin-client-whatsapp-${esc(c.id)}">${icon("whatsapp")} WhatsApp ${esc(c.name.split(" ")[0])}</a>
      </div>`;
    }).join("");
  };
  render();
  addEventListener("storage", (e) => { if (e.key === PROJECTS_KEY || e.key === USERS_KEY) render(); });

  document.getElementById("adminProjectsBody").addEventListener("click", (e) => {
    const btn = e.target.closest(".save-btn");
    if (!btn) return;
    const row = btn.closest("tr");
    const id = row.dataset.projectId;
    const quote = row.querySelector(".quote-input").value.trim();
    const status = row.querySelector(".status-select").value;
    const projects = getProjects().map((p) => (p.id === id ? { ...p, quoteAmount: quote || "Pending Quote", status } : p));
    saveProjects(projects);
    render();
    const fresh = document.querySelector(`tr[data-project-id="${CSS.escape(id)}"]`);
    if (fresh) fresh.style.animation = "rowFlash 1.2s ease";
    toast(`${id} updated — ${status}${quote ? " · " + formatQuote(quote) : ""}`);
  });
}

/* =========================================================
   AI Chatbot (client dashboard)
   ========================================================= */
function initChatbot(user) {
  const chatKey = CHAT_KEY_PREFIX + user.id;
  const sessionId = "lh-" + user.id;
  let history = readJSON(localStorage, chatKey, []);
  let busy = false;

  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <button class="chat-fab" id="chatFab" aria-label="Open AI assistant" data-testid="chatbot-open-button">${icon("bot")}<span class="badge-dot" id="chatDot"></span></button>
    <section class="chat-panel" id="chatPanel" aria-label="LocalHub AI assistant" data-testid="chatbot-panel">
      <div class="chat-header">
        <div class="bot-ava">${icon("bot")}</div>
        <div><b>Hubby · AI Assistant</b><small><span class="live-dot"></span> Online — project scoping & quotes help</small></div>
        <button class="icon-btn" id="chatClear" title="Clear chat" aria-label="Clear chat" data-testid="chatbot-clear-button">${icon("trash")}</button>
        <button class="icon-btn" id="chatClose" aria-label="Close assistant" style="margin-left:0" data-testid="chatbot-close-button">${icon("x")}</button>
      </div>
      <div class="chat-body" id="chatBody" data-testid="chatbot-messages"></div>
      <div class="chat-suggest" id="chatSuggest">
        <button data-q="What's the status of my projects?">My project status</button>
        <button data-q="How much does a business website cost?">Website pricing</button>
        <button data-q="Help me write a strong project brief for my business.">Help with my brief</button>
      </div>
      <form class="chat-form" id="chatForm">
        <input class="form-control" id="chatInput" placeholder="Ask about pricing, timelines, your projects…" autocomplete="off" data-testid="chatbot-input">
        <button class="btn btn-primary" type="submit" aria-label="Send" data-testid="chatbot-send-button">${icon("send")}</button>
      </form>
    </section>`;
  document.body.appendChild(wrap);

  const panel = document.getElementById("chatPanel");
  const body = document.getElementById("chatBody");
  const input = document.getElementById("chatInput");

  const bubble = (role, text, extraCls) => {
    const d = document.createElement("div");
    d.className = `msg ${role === "user" ? "user" : "bot"} ${extraCls || ""}`;
    d.setAttribute("data-testid", role === "user" ? "chat-msg-user" : "chat-msg-bot");
    d.textContent = text;
    body.appendChild(d); body.scrollTop = body.scrollHeight;
    return d;
  };
  const paint = () => {
    body.innerHTML = "";
    bubble("bot", `Sawubona ${user.name.split(" ")[0]}! I'm Hubby, LocalHub's AI assistant. I can help you scope a project for ${user.businessName}, explain pricing in ZAR, or check on your builds.`);
    history.forEach((m) => bubble(m.role, m.text));
  };
  paint();

  const open = () => { panel.classList.add("open"); document.getElementById("chatDot").style.display = "none"; setTimeout(() => input.focus(), 200); };
  document.getElementById("chatFab").addEventListener("click", () => (panel.classList.contains("open") ? panel.classList.remove("open") : open()));
  document.getElementById("chatClose").addEventListener("click", () => panel.classList.remove("open"));
  document.getElementById("chatClear").addEventListener("click", () => { history = []; localStorage.removeItem(chatKey); paint(); });
  document.getElementById("chatSuggest").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-q]"); if (b) send(b.dataset.q);
  });
  document.getElementById("chatForm").addEventListener("submit", (e) => { e.preventDefault(); send(input.value); });

  async function send(text) {
    text = String(text || "").trim();
    if (!text || busy) return;
    busy = true; input.value = "";
    bubble("user", text);
    const botEl = bubble("bot", "");
    botEl.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';

    const projects = getProjects().filter((p) => p.clientId === user.id)
      .map((p) => ({ id: p.id, serviceType: p.serviceType, status: p.status, quoteAmount: formatQuote(p.quoteAmount), budget: p.budget }));
    let reply = "";
    try {
      const res = await fetch(API_BASE + "/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionId, message: text, client_name: user.name, business_name: user.businessName, projects, history: history.slice(-10) }),
      });
      if (!res.ok || !res.body) throw new Error("bad response");
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const parts = buf.split("\n\n"); buf = parts.pop();
        for (const part of parts) {
          const line = part.replace(/^data:\s*/, "");
          if (!line) continue;
          const ev = JSON.parse(line);
          if (ev.delta) { reply += ev.delta; botEl.textContent = reply; body.scrollTop = body.scrollHeight; }
          if (ev.error) throw new Error(ev.error);
        }
      }
      if (!reply) throw new Error("empty");
      history.push({ role: "user", text }, { role: "assistant", text: reply });
      history = history.slice(-30);
      localStorage.setItem(chatKey, JSON.stringify(history));
    } catch {
      botEl.classList.add("err");
      botEl.textContent = "I couldn't reach the AI service just now. Please try again in a moment, or tap the WhatsApp button to chat with the LocalHub team directly.";
    }
    busy = false;
  }
}
