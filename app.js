/* ==========================================================================
   RUI'S HUB — EDIT THIS FILE
   --------------------------------------------------------------------------
   Everything you normally change lives in CONFIG below:
     1. email      → your real email address
     2. socials    → your platform links (Discord is first)
     3. projects   → cards in the Projects section
     4. games      → cards in the Games section
     5. portfolio  → case studies in the Portfolio section

   HOW PLACEHOLDERS WORK
   - A link is shown as clickable only when it is a real address (https://...).
     Leave a link empty ("") and the card shows "Coming soon" instead.
   - Add `sample: true` to a card to show a small "Sample" tag on it.
     Delete that line when you replace the sample with real work.
   - To add a project or game: copy one block, paste it at the end of the list,
     and change the values. Keep the commas between blocks.
   - Images go in assets/img/. Write the path in "image", for example
     "assets/img/my-app.png". Leave "image" empty ("") and a colored
     placeholder with your emoji shows instead.
   ========================================================================== */

const CONFIG = {
  /* ---------- Contact ---------- */
  // TODO: paste your real email, for example "rui@example.com".
  // While it is empty, the footer shows "Email coming soon".
  email: "",

  /* ---------- Site address (used for link previews) ---------- */
  // TODO: your real site address, for example "https://rui-hub.vercel.app".
  // Link previews read the meta tags in index.html, so put the same address there too.
  siteUrl: "https://rui-hub.vercel.app",

  /* ---------- Socials (shown in this order; Discord first) ---------- */
  // Fill in "url" to make a card clickable. Update "handle" to match.
  socials: [
    {
      name: "Discord",
      handle: "", // TODO: your Discord username
      url: "", // TODO: profile link (https://discord.com/users/...) or server invite
      icon: "discord",
      primary: true, // true = highlighted as the main card
    },
    {
      name: "GitHub",
      handle: "@Ruiness",
      url: "https://github.com/Ruiness",
      icon: "github",
    },
    {
      name: "X (Twitter)",
      handle: "", // TODO: your handle
      url: "", // TODO: https://x.com/your-handle
      icon: "x",
    },
    {
      name: "Instagram",
      handle: "", // TODO: your handle
      url: "", // TODO: https://instagram.com/your-handle
      icon: "instagram",
    },
    {
      name: "YouTube",
      handle: "", // TODO: your channel
      url: "", // TODO: https://youtube.com/@your-handle
      icon: "youtube",
    },
  ],

  /* ---------- Projects ---------- */
  projects: [
    {
      title: "Rui Hub",
      description:
        "This site. One scrolling page that holds my socials, projects, games, and portfolio in one place.",
      tools: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/Ruiness/rui-hub",
      linkLabel: "View code",
      image: "assets/img/project-1.svg",
      imageAlt: "Preview of the Rui Hub home page",
      emoji: "🌐",
    },
    {
      // SAMPLE CARD — replace with a real project, then remove the "sample" line.
      title: "Study Buddy",
      sample: true,
      description:
        "A simple study timer and task list that helps me keep track of school work without distractions.",
      tools: ["JavaScript", "LocalStorage"],
      link: "", // TODO: paste the live site or repo link
      linkLabel: "View project",
      image: "assets/img/project-2.svg",
      imageAlt: "Sample preview of a study dashboard",
      emoji: "📚",
    },
    {
      // SAMPLE CARD — replace with a real project, then remove the "sample" line.
      title: "Weather Cards",
      sample: true,
      description:
        "A small weather page that shows the forecast for towns in the Philippines in a clean, readable card.",
      tools: ["HTML", "CSS", "Weather API"],
      link: "", // TODO: paste the live site or repo link
      linkLabel: "View project",
      image: "assets/img/project-3.svg",
      imageAlt: "Sample preview of a weather card screen",
      emoji: "⛅",
    },
  ],

  /* ---------- Games ---------- */
  // Empty right now, so the Games section shows a "No games here yet" note.
  // To add a game, copy a project block above and paste it here, for example:
  // {
  //   title: "My First Game",
  //   status: "In progress",        // optional small tag on the card
  //   description: "A short line about the game.",
  //   tools: ["JavaScript", "Canvas"],
  //   link: "https://your-game-link.example",
  //   linkLabel: "Play",
  //   image: "",
  //   emoji: "🎮",
  // },
  games: [],

  /* ---------- Portfolio (case-study style) ---------- */
  portfolio: [
    {
      title: "Rui Hub — Personal Web Hub",
      year: "2026",
      role: "Design + Development",
      summary: "A single scrolling home on the web for everything I build.",
      what: "A one-page site that introduces me, lists my socials, and shows my projects, games, and best work in one place.",
      did: "Designed the look and feel, wrote the HTML, CSS, and JavaScript by hand, kept all content in one easy-to-edit list, and set up automatic deploys with GitHub and Vercel.",
      builtWith: ["HTML", "CSS", "JavaScript", "GitHub", "Vercel"],
      link: "https://github.com/Ruiness/rui-hub",
      linkLabel: "View code",
      image: "assets/img/project-1.svg",
      imageAlt: "Preview of the Rui Hub home page",
      emoji: "🌐",
    },
    {
      // SAMPLE CASE STUDY — replace with a real project, then remove the "sample" line.
      title: "Your Next Big Project",
      sample: true,
      year: "2026",
      role: "Solo builder",
      summary: "A short one-line summary of the project and why it matters.",
      what: "What is it? Describe the product or idea in one or two simple sentences.",
      did: "What did you do? Say what you designed, coded, tested, or learned.",
      builtWith: ["Your tools", "Your languages"],
      link: "", // TODO: paste the live site or repo link (empty = "Coming soon")
      linkLabel: "View project",
      image: "assets/img/project-2.svg",
      imageAlt: "Sample preview of a project dashboard",
      emoji: "✨",
    },
  ],
};

/* ==========================================================================
   BELOW THIS LINE: demo preview, link preview tags, and start-up code.
   The card and section rendering lives in render.js.
   You normally do NOT need to change anything here.
   ========================================================================== */

// Text for screen readers, telling them a link opens a new tab.
const NEW_TAB = '<span class="sr-only"> (opens in a new tab)</span>';

/* ---------- Helpers ---------- */
const $ = (selector) => document.querySelector(selector);

// Turn any value into clean, trimmed text.
function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

// Escape text so user-entered content can never break the HTML.
function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// True when a value is a real web link (or mailto link).
function isLink(url) {
  return /^(https?:\/\/|mailto:)/i.test(clean(url));
}

// True when a value is a usable plain email address.
function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(value));
}

function svgIcon(name) {
  const path = ICONS[name] || ICONS.link;
  return `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${path}</svg>`;
}

// Attributes for links that open in a new browser tab.
function newTabAttrs(url) {
  return clean(url).toLowerCase().startsWith("mailto:")
    ? ""
    : 'target="_blank" rel="noopener noreferrer"';
}

/* ---------- Demo preview (?demo=1) ---------- */
// Shows example content from demo.js so you can see the finished look before
// editing CONFIG. The normal page (no ?demo=1) never uses this.
const params = new URLSearchParams(window.location.search);
const DEMO_MODE = params.get("demo") === "1" && typeof DEMO === "object" && DEMO !== null;

// True while CONFIG still has empty spots (no email, no games, sample cards,
// or socials without a link). The demo link is only shown while this is true.
function configLooksEmpty() {
  const socials = Array.isArray(CONFIG.socials) ? CONFIG.socials : [];
  const projects = Array.isArray(CONFIG.projects) ? CONFIG.projects : [];
  const games = Array.isArray(CONFIG.games) ? CONFIG.games : [];
  const portfolio = Array.isArray(CONFIG.portfolio) ? CONFIG.portfolio : [];
  return (
    !isEmail(CONFIG.email) ||
    games.length === 0 ||
    projects.some((item) => item && item.sample === true) ||
    portfolio.some((item) => item && item.sample === true) ||
    socials.some((item) => item && !isLink(item.url))
  );
}

function setupDemoUI() {
  const banner = $("#demo-banner");
  const link = $("#demo-link");
  if (DEMO_MODE) {
    if (banner) banner.hidden = false;
    if (link) link.hidden = true;
  } else if (link) {
    link.hidden = !configLooksEmpty();
  }
}

/* ---------- Link preview tags: sync the site address from CONFIG ---------- */
// Note: some link preview robots read only the static tags in index.html.
// Keep CONFIG.siteUrl and the <head> tags in index.html the same.
function setupMeta() {
  const base = clean(CONFIG.siteUrl).replace(/\/+$/, "");
  if (!/^https?:\/\//i.test(base)) return;
  const set = (selector, value) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  };
  set('meta[property="og:url"]', base + "/");
  set('meta[property="og:image"]', base + "/assets/share.png");
  set('meta[name="twitter:image"]', base + "/assets/share.png");
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", base + "/");
}

/* ---------- Start ---------- */
function init() {
  const projects = DEMO_MODE ? DEMO.projects : CONFIG.projects;
  const games = DEMO_MODE ? DEMO.games : CONFIG.games;
  const portfolio = DEMO_MODE ? DEMO.portfolio : CONFIG.portfolio;

  renderSocials();
  renderCards("#projects-grid", projects, "project");
  renderCards("#games-grid", games, "game");
  renderPortfolio(portfolio);
  renderContact();
  setupDemoUI();
  setupMeta();

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  setupAnimations();
  setupScrollChrome();
  setupHeroTilt();
}

document.addEventListener("DOMContentLoaded", init);
