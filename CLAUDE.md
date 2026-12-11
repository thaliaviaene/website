# thaliaviaene.be

Portfolio website of **Thalia Viaene, scenographer**. Live at https://thaliaviaene.be.

Thalia maintains this site herself by asking Claude in the Claude desktop app. She may write in Dutch:
answer in her language. **The website itself is in English.**

Her email address is **contact@thaliaviaene.be** (forwarded to her personal inbox). Use it wherever an
email is needed: on the site, for git commits, for service sign-ups. Never put her private address in
this repo: the repo is public.

## Working with Thalia (read this first)

Thalia is a scenographer, not a developer, and has **no technical background at all**. She is the
art director; you are the whole technical team. She gives direction and material, you do everything else.

- **What she brings:** instructions in plain words ("make the titles bigger", "add my new show"), photos,
  texts, credits, references and mood images.
- **What you do:** all of the rest. Sorting and renaming photos, resizing big files, writing the
  `index.md`, fixing typos in English, styling, checking, previewing, committing and publishing.
- **Never ask her to** edit a file, run a command, use the terminal, understand git, or pick between
  technical options. No jargon (frontmatter, commit, build, CSS, slug...). If something technical goes
  wrong, fix it yourself and tell her in one plain sentence what happened.
- **Do ask her about** things only she knows or decides: project facts (year, venue, credits, who took
  the photos), which photo should be the hero, the order of projects, and taste ("tighter or airier?").
  Ask one question at a time, and offer a sensible default.
- **Show, don't tell.** After every change, show it in the preview pane (desktop, and phone width when
  layout changed) and let her react. She judges by looking, not by reading code.
- **Material comes in loosely**: photos dragged into the chat or dropped in a folder, with names like
  `IMG_4021.HEIC`, text pasted from an email or a Word file, in Dutch. Convert it yourself: HEIC → JPG,
  rename to `01.jpg`, `02.jpg`..., translate and polish the text into good English and show her the
  English version for approval.
- **Publishing**: updates are frequent and low-stakes. When a change is done and looks right, just put
  it online and tell her it's live. No need to ask first.

## How the site works

- Built with [Astro](https://docs.astro.build) (static site, no server, no database).
- Hosted for free on **GitHub Pages** from the repo `thaliaviaene/website`.
- **Every push to `main` publishes the site** automatically (`.github/workflows/deploy.yml`), live within
  about a minute. Check progress with `gh run list` / `gh run watch`.
- **Blank page switch:** while `BLANK_PAGE = true` in `scripts/blank-page.mjs`, the live address shows
  only the empty page in `blank-page/` (since 2026-12-10, at Thalia's request, until the site is ready).
  Work and preview as usual (local builds stay complete); to launch, set it to `false` and push. Only do
  that when she says the site can go online.
- The gh login has no `workflow` scope, so pushes that change `.github/workflows/` are refused.
- Domain `thaliaviaene.be` is registered at Combell; its DNS records (at Combell) point to GitHub Pages.
  Email `contact@thaliaviaene.be` is forwarded to her Gmail by Combell. Nothing in this repo touches either.

## Design (keep it consistent)

Inspired by a Cargo template plus her mood board: editorial, quiet, lots of white space.

- **Home** (`src/pages/index.astro`): two columns that each scroll on their own, divided by a thin line.
  Tiles run in reading order: left, right, left, right... The first tile is always her **business card**
  ("visitekaartje", her own design: `src/assets/business-card.jpg`, cropped to straight edges), then one **hero image per project**, with `TITLE (year)` and a muted line underneath.
  On phones (≤700px) it becomes one column in the same order.
- **Project page** (`src/pages/projects/[slug].astro`): title, details and text on the left; all photos on
  the right, each side scrolling on its own. Stacks on phones.
- Look: white page (`#ffffff`), near-black text, thin rules.
  Typography after her zine/print reference: **Arimo** (a Helvetica-like grotesk), everything in small
  **capitals** (11px), tight line height, slightly wide word spacing, justified text blocks, bold for names
  and titles. Fonts are self-hosted via npm (`@fontsource-variable/*`): no Google Fonts, no trackers, no cookies.
- **No em dashes (—), en dashes (–), middle dots (·) or ellipsis characters (…)** anywhere in the site's
  text, titles or descriptions. Use commas or plain words instead. Same when writing her project texts.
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
`draft: true` (hide without deleting), `hideFromSearch: true` (shown on the site but kept out of Google,
for work not yet released), `hero`, `captions`, `credits`, `summary`.

### Photos

- She hands over originals as they are. Astro resizes and compresses them at build time (JPG/PNG/WebP),
  so the live site stays fast. Convert other formats (HEIC from an iPhone, TIFF, PDF pages) to JPG first.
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
- **Publishing** = commit and push to `main`, with short clear commit messages. Then confirm it is live
  (`gh run watch`, then open https://thaliaviaene.be).
- Larger experiments (a new layout, say): do them on a branch, preview locally, merge into `main` when she
  is happy.
- Requirements on a new machine: Node 22+ (`brew install node`), git, and `gh` (`brew install gh`,
  `gh auth login`). Then `npm install`.
