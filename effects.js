/* ==========================================================================
   RUI'S HUB — scroll effects
   --------------------------------------------------------------------------
   Reveal on scroll, active nav link, header shadow, progress bar, and the
   hero card tilt. Loaded before app.js. You normally do not need to change
   this file.
   ========================================================================== */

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
