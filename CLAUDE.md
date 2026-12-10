# thaliaviaene.be

Portfolio website of **Thalia Viaene, scenographer**. Live at https://thaliaviaene.be.

Thalia maintains this site herself by asking Claude in the Claude desktop app. She is a designer, not a
developer: explain things in plain language, do the technical steps for her, and show her the result in
the preview instead of describing code. She may write in Dutch: answer in her language. **The website
itself is in English.**

## How the site works

- Built with [Astro](https://docs.astro.build) (static site, no server, no database).
- Hosted for free on **GitHub Pages** from the repo `thaliaviaene/website`.
- **Every push to `main` publishes the site** automatically (`.github/workflows/deploy.yml`), live within
  about a minute. Check progress with `gh run list` / `gh run watch`.
- Domain `thaliaviaene.be` is registered at Combell; its DNS records (at Combell) point to GitHub Pages.
  Email `contact@thaliaviaene.be` is forwarded to her Gmail by Combell. Nothing in this repo touches either.

## Design (keep it consistent)

Inspired by a Cargo template plus her mood board: editorial, quiet, lots of white space.

- **Home** (`src/pages/index.astro`): two columns that each scroll on their own, divided by a thin line.
  Tiles run in reading order: left, right, left, right... The first tile is always her **business card**
  ("visitekaartje"), then one **hero image per project**, with `TITLE (year)` and a muted line underneath.
  On phones (≤700px) it becomes one column in the same order.
- **Project page** (`src/pages/projects/[slug].astro`): title, details and text on the left; all photos on
  the right, each side scrolling on its own. Stacks on phones.
- Look: warm off-white page (`#f3f1ec`), near-black text, thin rules, font **Geist** (with **Geist Mono**
  only for small tags like `(2025)`). Fonts are self-hosted via npm (`@fontsource-variable/*`): no Google
  Fonts, no trackers, no cookies.
- **All styling lives in `src/styles/global.css`**, with variables at the top (colours, fonts, sizes,
  spacing). Change those before adding new rules.
- Keep it simple: no frameworks, no Tailwind, no client-side JavaScript beyond the tiny scroll-memory
  script in `src/layouts/Base.astro`.

## Where the content lives

| What | Where |
|---|---|
| Business card + bio | `src/content/card.md` (name, tagline, contact lines in the frontmatter; bio below) |
| Projects | `src/content/projects/<slug>/index.md` + the photos in the same folder |
| Site name, description | `src/site.ts` |

The fields a project can have are defined (and validated) in `src/content.config.ts`.

### Adding a project

1. Make a folder `src/content/projects/<slug>/`. The slug becomes the URL (`/projects/<slug>/`): lowercase,
   words joined by dashes, English, e.g. `the-seagull`.
2. Put the photos in it, named `01.jpg`, `02.jpg`, ... in the order they should appear.
   `01.jpg` is also the hero on the home page, unless `hero: ./other.jpg` is set.
3. Write `index.md`, e.g.:

   ```markdown
   ---
   title: The Seagull
   year: 2026
   role: Scenography & costumes
   venue: City Theatre, Ghent
   summary: One sentence, used for link previews (WhatsApp, mail).
   credits:
     Direction: Name Surname
     Photography: Name Surname
   captions:
     "03.jpg": Act II, the lake at night
   ---

   A few paragraphs about the project.
   ```

Optional fields: `order` (lower = earlier on the home page; without it, newest year first),
`draft: true` (hide without deleting), `hero`, `captions`, `credits`, `summary`.

### Photos

- Give the originals as they are (JPG/PNG/WebP). Astro resizes and compresses them at build time, so the
  live site stays fast.
- But keep the repo small: **resize anything above ~3000px on the long side or ~5 MB** before committing
  (e.g. `sips -Z 3000 photo.jpg` on her Mac). GitHub Pages sites must stay under 1 GB.
- No video files in the repo. For video, embed Vimeo/YouTube in the project text.
- Always credit the photographer under `credits` (Photography: ...).

## Placeholder content (to replace)

The 8 projects in `src/content/projects/` (Salt Room, The Empty House, ...) are **fictional placeholders**
with generated images, and the bio in `card.md` and the Instagram link are placeholders too. Replace or
delete them as her real projects come in. Don't leave any placeholder online once real work exists.

## Working on the site

- **Preview**: start the `site` server from `.claude/launch.json` (`npm run dev`, http://localhost:4321) and
  show it in the app's browser pane. Check desktop and phone width (375px) after layout changes.
- Before publishing: `npm run check` (types/content) and `npm run build` must pass without errors.
- **Publishing** = commit and push to `main`. Ask Thalia before pushing ("Shall I put this online?"), use
  short clear commit messages, then confirm it is live (`gh run watch`, then open https://thaliaviaene.be).
- Larger experiments (a new layout, say): do them on a branch, preview locally, merge into `main` when she
  is happy.
- Requirements on a new machine: Node 22+ (`brew install node`), git, and `gh` (`brew install gh`,
  `gh auth login`). Then `npm install`.
