/* ==========================================================================
   RUI'S HUB — demo content (shown only with ?demo=1 in the URL)
   --------------------------------------------------------------------------
   These are examples for previewing the finished look. They never show on
   the normal page. Put your real content in CONFIG in app.js.

   Every item below is marked `sample: true`, so it shows the "Sample" tag.
   No real links are invented: `link` stays empty ("Link coming soon").
   ========================================================================== */

const DEMO = {
  projects: [
    {
      title: "Tindahan Sales",
      sample: true,
      description:
        "A simple sales tracker for a small sari-sari store: record each sale, see the day's total, and know what sells best.",
      tools: ["HTML", "CSS", "JavaScript"],
      link: "", // demo only — no fake link
      linkLabel: "View project",
      image: "assets/img/project-2.svg",
      imageAlt: "Sample preview of a sales dashboard",
      emoji: "🛒",
    },
  ],

  games: [
    {
      title: "Bloxera",
      sample: true,
      status: "In progress",
      description:
        "A small block puzzle game. Drop the pieces, clear the lines, and chase a new high score.",
      tools: ["JavaScript", "Canvas"],
      link: "", // demo only — no fake link
      linkLabel: "Play",
      image: "", // shows the emoji placeholder style
      imageAlt: "Sample preview of the Bloxera game",
      emoji: "🧩",
    },
  ],

  portfolio: [
    {
      title: "Rui Web Hub",
      sample: true,
      year: "2026",
      role: "Design + Development",
      summary: "One scrolling home on the web for everything I build.",
      what: "A single page that introduces me, lists my socials, and shows my projects, games, and best work in one place.",
      did: "Designed the look and feel, wrote the HTML, CSS, and JavaScript by hand, and kept all content in one easy-to-edit list.",
      builtWith: ["HTML", "CSS", "JavaScript"],
      link: "", // demo only — no fake link
      linkLabel: "View project",
      image: "assets/img/project-1.svg",
      imageAlt: "Sample preview of the Rui Web Hub home page",
      emoji: "🌐",
    },
  ],
};
