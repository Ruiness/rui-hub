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

  /* ---------- Socials (shown in this order; Discord first) ---------- */
  // Fill in "url" to make a card clickable. Update "handle" to match.
  socials: [
    {
      name: "Discord",
      handle: "Add your Discord username", // TODO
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
      handle: "Add your handle", // TODO
      url: "", // TODO: https://x.com/your-handle
      icon: "x",
    },
    {
      name: "Instagram",
      handle: "Add your handle", // TODO
      url: "", // TODO: https://instagram.com/your-handle
      icon: "instagram",
    },
    {
      name: "YouTube",
      handle: "Add your channel", // TODO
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

/* ---------- Media area shared by project, game, and portfolio cards ---------- */
function mediaHTML(item) {
  const title = clean(item.title) || "Untitled";
  const alt = clean(item.imageAlt) || `Preview image for ${title}`;
  if (clean(item.image)) {
    return `<img src="${esc(clean(item.image))}" alt="${esc(alt)}" loading="lazy" decoding="async" width="800" height="500">`;
  }
  // No image set: show a colorful placeholder with an emoji.
  return `<div class="media-fallback" role="img" aria-label="${esc(alt)}"><span aria-hidden="true">${esc(clean(item.emoji) || "🛠️")}</span></div>`;
}

// Small tags shown above a card title: "Sample" for placeholder content,
// plus the optional "status" (for example "In progress" on a game).
function badgesHTML(item) {
  const badges = [];
  if (item.sample === true) {
    badges.push('<span class="badge badge-sample" title="Sample content — replace it in app.js">Sample</span>');
  }
  if (clean(item.status)) {
    badges.push(`<span class="badge badge-status">${esc(clean(item.status))}</span>`);
  }
  return badges.length ? `<p class="card-badges">${badges.join("")}</p>` : "";
}

/* ---------- 2. Socials ---------- */
function socialCardHTML(social, index) {
  const name = clean(social.name) || "Link";
  const handle = clean(social.handle);
  const url = clean(social.url);
  const isPrimary = social.primary === true;
  const classes = `social-card${isPrimary ? " is-primary" : ""} reveal`;

  const inner = `
          <span class="social-icon">${svgIcon(clean(social.icon))}</span>
          <span class="social-text">
            <span class="social-name">${esc(name)}</span>
            ${handle ? `<span class="social-handle">${esc(handle)}</span>` : ""}
          </span>`;

  // Real link → clickable card. Empty link → unclickable card marked "Coming soon".
  if (isLink(url)) {
    return `
        <a class="${classes}" style="--i:${index}" href="${esc(url)}" ${newTabAttrs(url)} aria-label="${esc(name)}: ${esc(handle || url)}${url.toLowerCase().startsWith("mailto:") ? "" : " (opens in a new tab)"}">
          ${inner}
          ${ARROW}
        </a>`;
  }
  return `
        <div class="${classes} is-pending" style="--i:${index}">
          ${inner}
          <span class="soon-pill">Coming soon</span>
        </div>`;
}

function renderSocials() {
  const grid = $("#socials-grid");
  const footer = $("#footer-socials");
  if (!grid) return;

  const socials = Array.isArray(CONFIG.socials) ? CONFIG.socials : [];

  grid.innerHTML = socials.map((social, index) => socialCardHTML(social, index)).join("");

  // Footer: small round buttons, only for socials with a real link.
  if (footer) {
    const linked = socials.filter((social) => isLink(social.url));
    footer.innerHTML = linked
      .map((social) => {
        const name = clean(social.name) || "Link";
        return `
          <a class="footer-link" href="${esc(clean(social.url))}" ${newTabAttrs(social.url)} aria-label="${esc(name)} (opens in a new tab)" title="${esc(name)}">
            ${svgIcon(clean(social.icon))}
          </a>`;
      })
      .join("");
    // Hide the empty row while no social link is set yet.
    footer.hidden = linked.length === 0;
  }
}

/* ---------- 3 & 4. Project and game cards ---------- */
function cardHTML(item, kind, index = 0) {
  const title = clean(item.title) || "Untitled";
  const link = clean(item.link);
  const linked = isLink(link);
  const tools = (Array.isArray(item.tools) ? item.tools : [])
    .map((tool) => clean(tool))
    .filter(Boolean)
    .map((tool) => `<li>${esc(tool)}</li>`)
    .join("");
  const defaultLabel = kind === "game" ? "Play the game" : "View project";
  const isMail = link.toLowerCase().startsWith("mailto:");

  // The image is also clickable, but hidden from keyboard users so each card
  // has only one tab stop (the text link below).
  const mediaBlock = linked
    ? `<a class="card-media" href="${esc(link)}" ${newTabAttrs(link)} tabindex="-1" aria-hidden="true">${mediaHTML(item)}</a>`
    : `<div class="card-media">${mediaHTML(item)}</div>`;

  const linkBlock = linked
    ? `<a class="card-link" href="${esc(link)}" ${newTabAttrs(link)}>${esc(clean(item.linkLabel) || defaultLabel)} ${ARROW}${isMail ? "" : NEW_TAB}</a>`
    : `<span class="card-link is-muted">Link coming soon</span>`;

  return `
    <article class="card reveal" style="--i:${index}">
      ${mediaBlock}
      <div class="card-body">
        ${badgesHTML(item)}
        <h3 class="card-title">${esc(title)}</h3>
        ${clean(item.description) ? `<p class="card-desc">${esc(clean(item.description))}</p>` : ""}
        ${tools ? `<ul class="tag-list" aria-label="Tools used">${tools}</ul>` : ""}
        ${linkBlock}
      </div>
    </article>`;
}

function renderCards(selector, items, kind) {
  const grid = $(selector);
  if (!grid) return;

  const list = Array.isArray(items) ? items : [];
  if (list.length === 0) {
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
        <p class="soon-pill">Coming soon</p>
        <h3>${note.title}</h3>
        <p>${note.text}</p>
      </div>`;
    return;
  }

  grid.innerHTML = list.map((item, index) => cardHTML(item, kind, index)).join("");
}

/* ---------- 5. Portfolio case studies ---------- */
function renderPortfolio() {
  const list = $("#portfolio-list");
  if (!list) return;

  const items = Array.isArray(CONFIG.portfolio) ? CONFIG.portfolio : [];
  if (items.length === 0) {
    list.innerHTML = `
      <div class="empty-state reveal">
        <span class="empty-icon">${svgIcon("link")}</span>
        <p class="soon-pill">Coming soon</p>
        <h3>Portfolio coming soon</h3>
        <p>I am putting together a closer look at my best work.</p>
      </div>`;
    return;
  }

  list.innerHTML = items
    .map((item, index) => {
      const title = clean(item.title) || "Untitled";
      const link = clean(item.link);
      const linked = isLink(link);
      const number = String(index + 1).padStart(2, "0");
      const meta = [clean(item.year), clean(item.role)].filter(Boolean).map(esc).join(" · ");
      const builtWith = (Array.isArray(item.builtWith) ? item.builtWith : [])
        .map((tool) => clean(tool))
        .filter(Boolean)
        .map((tool) => `<li>${esc(tool)}</li>`)
        .join("");
      const isMail = link.toLowerCase().startsWith("mailto:");

      const mediaBlock = linked
        ? `<a class="case-media" href="${esc(link)}" ${newTabAttrs(link)} tabindex="-1" aria-hidden="true">${mediaHTML(item)}</a>`
        : `<div class="case-media">${mediaHTML(item)}</div>`;

      const linkBlock = linked
        ? `<a class="card-link" href="${esc(link)}" ${newTabAttrs(link)}>${esc(clean(item.linkLabel) || "View project")} ${ARROW}${isMail ? "" : NEW_TAB}</a>`
        : `<span class="card-link is-muted">Link coming soon</span>`;

      return `
        <article class="case-card reveal" style="--i:${index}">
          ${mediaBlock}
          <div class="case-body">
            ${badgesHTML(item)}
            <p class="case-meta"><span class="case-index">${number}</span>${meta ? `<span>${meta}</span>` : ""}</p>
            <h3 class="case-title">${esc(title)}</h3>
            ${clean(item.summary) ? `<p class="case-summary">${esc(clean(item.summary))}</p>` : ""}
            <dl class="case-facts">
              <div>
                <dt>What it is</dt>
                <dd>${esc(clean(item.what) || "—")}</dd>
              </div>
              <div>
                <dt>What I did</dt>
                <dd>${esc(clean(item.did) || "—")}</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>${builtWith ? `<ul class="tag-list">${builtWith}</ul>` : "—"}</dd>
              </div>
            </dl>
            ${linkBlock}
          </div>
        </article>`;
    })
    .join("");
}

/* ---------- 6. Contact ---------- */
function renderContact() {
  const box = $("#contact-email");
  if (!box) return;

  const email = clean(CONFIG.email);
  if (!isEmail(email)) {
    // Quiet, non-clickable placeholder: no gradient, no hover lift.
    box.innerHTML = `<span class="btn is-muted" aria-disabled="true">Email coming soon</span>`;
    return;
  }
  box.innerHTML = `
    <a class="btn btn-primary" href="mailto:${esc(email)}" aria-label="Email Rui at ${esc(email)}">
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
  const nav = $(".site-nav");
  const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  let currentId = "intro";

  const setActive = (id) => {
    if (id === currentId) return;
    currentId = id;

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
        // On phones the nav scrolls sideways. Keep the active link visible.
        if (nav && nav.scrollWidth > nav.clientWidth + 1) {
          const navRect = nav.getBoundingClientRect();
          const linkRect = link.getBoundingClientRect();
          const target = nav.scrollLeft + (linkRect.left - navRect.left) - (nav.clientWidth - linkRect.width) / 2;
          nav.scrollTo({ left: Math.max(0, target), behavior: reduceMotion ? "auto" : "smooth" });
        }
      } else {
        link.removeAttribute("aria-current");
      }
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

/* ---------- Header shadow + scroll progress bar ---------- */
function setupScrollChrome() {
  const header = $("#site-header");
  const progress = $("#scroll-progress");
  if (!header && !progress) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY || 0;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = `scaleX(${p})`;
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* ---------- Small 3D tilt on the hero card (desktop mouse only) ---------- */
function setupHeroTilt() {
  const stage = $("#hero-stage");
  const tilt = $("#hero-tilt");
  if (!stage || !tilt) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const MAX = 6; // degrees
  stage.addEventListener("pointermove", (event) => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tilt.style.setProperty("--ry", `${(x * MAX * 2).toFixed(2)}deg`);
    tilt.style.setProperty("--rx", `${(-y * MAX * 2).toFixed(2)}deg`);
  });
  stage.addEventListener("pointerleave", () => {
    tilt.style.setProperty("--rx", "0deg");
    tilt.style.setProperty("--ry", "0deg");
  });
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
  setupScrollChrome();
  setupHeroTilt();
}

document.addEventListener("DOMContentLoaded", init);
