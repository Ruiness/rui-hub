/* ==========================================================================
   RUI'S HUB — rendering and scroll effects
   --------------------------------------------------------------------------
   Builds the cards, case studies, and contact buttons. Loaded before app.js.
   Scroll effects live in effects.js. You normally do not need to change this
   file. Edit CONFIG in app.js instead.
   ========================================================================== */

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
function renderPortfolio(source = CONFIG.portfolio) {
  const list = $("#portfolio-list");
  if (!list) return;

  const items = Array.isArray(source) ? source : [];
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
