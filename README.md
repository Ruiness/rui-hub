# Rui Hub

My personal home on the web: socials, projects, games, and a small portfolio — all on one scrolling page.

This is a plain static site. No build step. No server. Just HTML, CSS, and JavaScript.

```
index.html       → the page structure (sections and text)
styles.css       → colors, fonts, layout, hero (colors live at the top)
styles-cards.css → cards, portfolio, footer, and motion
app.js           → ALL links, projects, games, and portfolio items (edit this!)
assets/          → favicon and placeholder images
```

## How to edit the site

Open **`app.js`**. The `CONFIG` block at the top holds everything you normally change:

1. **Email** — paste your real address in `email: ""`. While it is empty, the footer shows "Email coming soon".
2. **Socials** — Discord is first. For each platform, update `handle` and paste your link in `url`.
   - A card only becomes clickable when `url` starts with `https://`.
   - While `url` is empty, the card shows "Coming soon" and is not a link.
   - Delete a whole block if you do not use that platform.
3. **Projects** — copy one `{ ... }` block, paste it in the list, and change the values:
   - `title`, `description`
   - `tools` — a list of tools, like `["HTML", "CSS", "JavaScript"]`
   - `link` — the live site or repo link. Leave it `""` to show "Link coming soon".
   - `linkLabel` — the text on the link, like "View project" or "View code"
   - `image` — path to a screenshot in `assets/img/`, like `"assets/img/my-app.png"`. Leave it `""` to show a colored emoji placeholder instead.
   - `imageAlt` — a short description of the image for screen readers
   - `emoji` — shown when there is no image
   - `sample: true` — adds a small "Sample" tag. Delete this line when you replace the sample with real work.
4. **Games** — the same card format as projects, plus an optional `status` (for example `"In progress"`). Add a block to the `games` list. While the list is empty, the site shows a "No games here yet" note.
5. **Portfolio** — a more detailed case study per item:
   - `title`, `year`, `role`, `summary`
   - `what` — what it is
   - `did` — what you did
   - `builtWith` — list of tools
   - `link`, `linkLabel`, `image`, `imageAlt`, `emoji`
   - `sample: true` — adds the "Sample" tag

Keep the commas between blocks. You only need to edit between the big comment lines at the top of `app.js`.

The intro text (your name and tagline) is plain text in `index.html`. Colors are at the top of `styles.css` in `:root`.

## Look and feel (optional tweaks)

- **Colors, fonts, spacing** — shared ones are at the top of `styles.css` in `:root`. Card and case-study styling is in `styles-cards.css`.
- **Font** — headings and body use "Bricolage Grotesque" from Google Fonts. To use only system fonts, delete the three font `<link>` tags in the `<head>` of `index.html`.
- **Tools ticker** — the scrolling strip under the intro is decorative text in `index.html` (`<div class="ticker">`). Edit the words there or delete the block.
- **Motion** — reveal on scroll, the slow ticker, the floating chips, and the hero card tilt all turn off for visitors who set "reduce motion" on their device.

## Preview on your own PC

Double-click `index.html` to open it in a browser. That is it.

## Publish with Vercel (plain static site, no config)

1. Go to <https://vercel.com> and sign in with GitHub.
2. Click **Add New… → Project**.
3. Find **`Ruiness/rui-hub`** and click **Import**.
4. Leave every setting at the default (Framework Preset: **Other**, no build command, no output directory).
5. Click **Deploy**.
6. After about 30 seconds, Vercel gives you a public link like `rui-hub.vercel.app`.

Every time you push a change to the `main` branch on GitHub, Vercel publishes it again automatically.

## License

The code is yours to use and share.
