/* ==========================================================================
   RUI'S HUB — EDIT THIS FILE
   --------------------------------------------------------------------------
   Everything you normally change lives in CONFIG below:
     1. email      → your real email address
     2. socials    → your platform links (Discord is first)
     3. projects   → cards in the Projects section
     4. games      → cards in the Games section
     5. portfolio  → case studies in the Portfolio section

   To add a project or game: copy one block, paste it at the end of the list,
   and change the values. Keep the commas between blocks.
   Images go in assets/img/ — put the file there and write its path in
   "image", for example: "assets/img/my-app.png".
   If "image" is empty (""), a colored placeholder with an emoji shows instead.
   ========================================================================== */

const CONFIG = {
  /* ---------- Contact ---------- */
  email: "hello@example.com", // TODO: replace with your real email

  /* ---------- Socials (shown in this order; Discord first) ---------- */
  socials: [
    {
      name: "Discord",
      handle: "your-discord-username", // TODO: your Discord username
      url: "https://discord.com/users/your-discord-id", // TODO: your Discord profile or server invite link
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
      handle: "@your-handle", // TODO
      url: "https://x.com/your-handle", // TODO
      icon: "x",
    },
    {
      name: "Instagram",
      handle: "@your-handle", // TODO
      url: "https://instagram.com/your-handle", // TODO
      icon: "instagram",
    },
    {
      name: "YouTube",
      handle: "@your-handle", // TODO
      url: "https://youtube.com/@your-handle", // TODO
      icon: "youtube",
    },
  ],

  /* ---------- Projects (sample cards — replace with your real work) ---------- */
  projects: [
    {
      title: "Rui Hub",
      description:
        "This site. One scrolling page that holds my socials, projects, games, and portfolio in one place.",
      tools: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/Ruiness/rui-hub",
      linkLabel: "View code",
      image: "assets/img/project-1.svg",
      emoji: "🌐",
    },
    {
      title: "Study Buddy", // sample card — replace with a real project
      description:
        "A simple study timer and task list that helps me keep track of school work without distractions.",
      tools: ["JavaScript", "LocalStorage"],
      link: "https://github.com/Ruiness", // TODO: link to the project
      linkLabel: "View project",
      image: "assets/img/project-2.svg",
      emoji: "📚",
    },
    {
      title: "Weather Cards", // sample card — replace with a real project
      description:
        "A small weather page that shows the forecast for towns in the Philippines in a clean, readable card.",
      tools: ["HTML", "CSS", "Weather API"],
      link: "https://github.com/Ruiness", // TODO: link to the project
      linkLabel: "View project",
      image: "assets/img/project-3.svg",
      emoji: "⛅",
    },
  ],

  /* ---------- Games (empty right now, so a friendly note shows instead) ---------- */
  // To add a game, copy a project block from above and change the details:
  // { title: "", description: "", tools: [""], link: "", linkLabel: "Play", image: "", emoji: "🎮" }
  games: [],

  /* ---------- Portfolio (case-study style; replace the sample with real work) ---------- */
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
      emoji: "🌐",
    },
    {
      title: "Your Next Big Project", // sample case study — replace with real work
      year: "2026",
      role: "Solo builder",
      summary: "A short one-line summary of the project and why it matters.",
      what: "What is it? Describe the product or idea in one or two simple sentences.",
      did: "What did you do? Say what you designed, coded, tested, or learned.",
      builtWith: ["Your tools", "Your languages"],
      link: "", // leave empty to show "Link coming soon"
      linkLabel: "View project",
      image: "assets/img/project-2.svg",
      emoji: "✨",
    },
  ],
};

/* ==========================================================================
   BELOW THIS LINE: the rendering code.
   You normally do NOT need to change anything here.
   ========================================================================== */

/* ---------- Small icon set (inline SVG, color comes from CSS) ---------- */
const ICONS = {
  discord:
    '<path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.182 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>',
  github:
    '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
  x: '<path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>',
  instagram:
    '<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4z"/>',
  youtube:
    '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>',
  mail: '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13zm2.5-.5a.5.5 0 0 0-.5.5v.7l8 5 8-5v-.7a.5.5 0 0 0-.5-.5h-15zm15.5 3.2-7.44 4.65a1 1 0 0 1-1.12 0L4 8.2V18.5a.5.5 0 0 0 .5.5h15a.5.5 0 0 0 .5-.5V8.2z"/>',
  link: '<path d="M10.59 13.41a1 1 0 0 1 0-1.41l3-3a3 3 0 1 1 4.24 4.24l-1.5 1.5a1 1 0 0 1-1.41-1.41l1.5-1.5a1 1 0 0 0-1.42-1.42l-3 3a1 1 0 0 1-1.41 0zm2.82-2.82a1 1 0 0 1 0 1.41l-3 3a3 3 0 1 1-4.24-4.24l1.5-1.5a1 1 0 0 1 1.41 1.41l-1.5 1.5a1 1 0 0 0 1.42 1.42l3-3a1 1 0 0 1 1.41 0z"/>',
  gamepad:
    '<path d="M7 6h10a5 5 0 0 1 4.9 4.03l.9 5.4a3 3 0 0 1-5.3 2.5L15.8 16H8.2l-1.7 1.93a3 3 0 0 1-5.3-2.5l.9-5.4A5 5 0 0 1 7 6zm1 3a1 1 0 0 0-1 1v1H6a1 1 0 1 0 0 2h1v1a1 1 0 1 0 2 0v-1h1a1 1 0 1 0 0-2H9v-1a1 1 0 0 0-1-1zm7.5.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm2.5 2.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z"/>',
};

const ARROW =
  '<svg class="icon icon-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- Helpers ---------- */
const $ = (selector) => document.querySelector(selector);

// Escape text so user-entered content can never break the HTML.
function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function svgIcon(name) {
  const path = ICONS[name] || ICONS.link;
  return `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${path}</svg>`;
}

// Returns true when a link is real (not empty and not just "#").
function hasLink(url) {
  return typeof url === "string" && url.trim() !== "" && url.trim() !== "#";
}

/* ---------- Media area shared by project, game, and portfolio cards ---------- */
function mediaHTML(item, title) {
  if (hasLink(item.image)) {
    return `<img src="${esc(item.image)}" alt="Screenshot of ${esc(title)}" loading="lazy" width="800" height="500">`;
  }
  // No image set: show a colorful placeholder with an emoji.
  return `<div class="media-fallback" aria-hidden="true"><span>${esc(item.emoji || "🛠️")}</span></div>`;
}

/* ---------- 2. Socials ---------- */
function renderSocials() {
  const grid = $("#socials-grid");
  const footer = $("#footer-socials");
  if (!grid) return;

  grid.innerHTML = CONFIG.socials
    .map((social) => {
      const url = hasLink(social.url) ? social.url : "#";
      const external = url !== "#";
      return `
        <a class="social-card${social.primary ? " is-primary" : ""}"
           href="${esc(url)}"
           ${external ? 'target="_blank" rel="noopener noreferrer"' : ""}
           aria-label="${esc(social.name)}: ${esc(social.handle)}">
          <span class="social-icon">${svgIcon(social.icon)}</span>
          <span class="social-text">
            <span class="social-name">${esc(social.name)}</span>
            <span class="social-handle">${esc(social.handle)}</span>
          </span>
          ${ARROW}
        </a>`;
    })
    .join("");

  // Footer: compact round buttons + email button are added by renderContact().
  if (footer) {
    footer.innerHTML = CONFIG.socials
      .map((social) => {
        const url = hasLink(social.url) ? social.url : "#";
        return `
          <a class="footer-link" href="${esc(url)}" ${url !== "#" ? 'target="_blank" rel="noopener noreferrer"' : ""} aria-label="${esc(social.name)}" title="${esc(social.name)}">
            ${svgIcon(social.icon)}
          </a>`;
      })
      .join("");
  }
}

/* ---------- 3 & 4. Project and game cards ---------- */
function cardHTML(item, kind) {
  const title = esc(item.title || "Untitled");
  const tools = (item.tools || [])
    .map((tool) => `<li>${esc(tool)}</li>`)
    .join("");
  const defaultLabel = kind === "game" ? "Play / view game" : "View project";
  const link = hasLink(item.link)
    ? `<a class="card-link" href="${esc(item.link)}" target="_blank" rel="noopener noreferrer">${esc(item.linkLabel || defaultLabel)} ${ARROW}</a>`
    : `<span class="card-link is-muted">Link coming soon</span>`;

  return `
    <article class="card reveal">
      <div class="card-media">${mediaHTML(item, item.title || "")}</div>
      <div class="card-body">
        <h3 class="card-title">${title}</h3>
        <p class="card-desc">${esc(item.description || "")}</p>
        ${tools ? `<ul class="tag-list" aria-label="Tools used">${tools}</ul>` : ""}
        ${link}
      </div>
    </article>`;
}

function renderCards(selector, items, kind) {
  const grid = $(selector);
  if (!grid) return;

  if (!items || items.length === 0) {
    // Friendly note when a list is still empty (for example, Games at the start).
    const note =
      kind === "game"
        ? {
            icon: svgIcon("gamepad"),
            title: "No games here yet",
            text: "My first game is in the workshop. When it is ready to play, it will show up right here.",
          }
        : {
            icon: svgIcon("link"),
            title: "Nothing here yet",
            text: "New work is on the way. Check back soon.",
          };
    grid.innerHTML = `
      <div class="empty-state reveal">
        <span class="empty-icon">${note.icon}</span>
        <h3>${note.title}</h3>
        <p>${note.text}</p>
      </div>`;
    return;
  }

  grid.innerHTML = items.map((item) => cardHTML(item, kind)).join("");
}

/* ---------- 5. Portfolio case studies ---------- */
function renderPortfolio() {
  const list = $("#portfolio-list");
  if (!list) return;

  if (!CONFIG.portfolio || CONFIG.portfolio.length === 0) {
    list.innerHTML = `
      <div class="empty-state reveal">
        <span class="empty-icon">${svgIcon("link")}</span>
        <h3>Portfolio coming soon</h3>
        <p>I am putting together a closer look at my best work.</p>
      </div>`;
    return;
  }

  list.innerHTML = CONFIG.portfolio
    .map((item, index) => {
      const number = String(index + 1).padStart(2, "0");
      const meta = [item.year, item.role].filter(Boolean).map(esc).join(" · ");
      const builtWith = (item.builtWith || [])
        .map((tool) => `<li>${esc(tool)}</li>`)
        .join("");
      const link = hasLink(item.link)
        ? `<a class="card-link" href="${esc(item.link)}" target="_blank" rel="noopener noreferrer">${esc(item.linkLabel || "View project")} ${ARROW}</a>`
        : `<span class="card-link is-muted">Link coming soon</span>`;

      return `
        <article class="case-card reveal">
          <div class="case-media">${mediaHTML(item, item.title || "")}</div>
          <div class="case-body">
            <p class="case-meta"><span class="case-index">${number}</span>${meta ? `<span>${meta}</span>` : ""}</p>
            <h3 class="case-title">${esc(item.title || "Untitled")}</h3>
            ${item.summary ? `<p class="case-summary">${esc(item.summary)}</p>` : ""}
            <dl class="case-facts">
              <div>
                <dt>What it is</dt>
                <dd>${esc(item.what || "—")}</dd>
              </div>
              <div>
                <dt>What I did</dt>
                <dd>${esc(item.did || "—")}</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>${builtWith ? `<ul class="tag-list">${builtWith}</ul>` : "—"}</dd>
              </div>
            </dl>
            ${link}
          </div>
        </article>`;
    })
    .join("");
}

/* ---------- 6. Contact ---------- */
function renderContact() {
  const box = $("#contact-email");
  if (!box) return;

  const email = CONFIG.email && CONFIG.email.trim() !== "" ? CONFIG.email.trim() : "";
  if (!email) {
    box.innerHTML = `<span class="btn btn-primary is-muted">Email coming soon</span>`;
    return;
  }
  box.innerHTML = `
    <a class="btn btn-primary" href="mailto:${esc(email)}">
      ${svgIcon("mail")} <span>${esc(email)}</span>
    </a>`;
}

/* ---------- Scroll effects: reveal on scroll + active nav link ---------- */
function setupAnimations() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Cards slide up slightly when they scroll into view, one after another.
  const revealItems = document.querySelectorAll(".reveal, [data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // Highlight the nav link for the section currently on screen.
  const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    // The middle band of the screen decides which section is "current".
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((section) => spyObserver.observe(section));
}

/* ---------- Start ---------- */
function init() {
  renderSocials();
  renderCards("#projects-grid", CONFIG.projects, "project");
  renderCards("#games-grid", CONFIG.games, "game");
  renderPortfolio();
  renderContact();

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  setupAnimations();
}

document.addEventListener("DOMContentLoaded", init);
