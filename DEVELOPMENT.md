# Project structure and development guide

This document explains how the portfolio is structured and how to recreate or develop it step by step.

---

## 1. Current project structure

### 1.1 Directory overview

```
portfolio site/
├── app/                    # Next.js App Router (all routes and UI)
│   ├── layout.jsx          # Root layout: HTML shell, metadata, globals.css
│   ├── page.jsx            # Home page (client component)
│   ├── globals.css         # Global styles (Zelda theme, layout, components)
│   └── projects/
│       └── page.jsx        # Projects page (server component)
├── next.config.mjs         # Static export, GitHub Pages basePath/assetPrefix
├── package.json            # Dependencies and scripts
├── package-lock.json
├── README.md               # Getting started and deployment
└── DEVELOPMENT.md         # This file
```

Generated at build time (do not edit):

- `.next/` – Next.js build cache and output
- `out/` – Static export (after `npm run build`) for GitHub Pages

### 1.2 What each file does

| File | Purpose |
|------|--------|
| **app/layout.jsx** | Root layout: wraps every page in `<html>` and `<body>`, imports `globals.css`, sets default metadata (title, description). |
| **app/page.jsx** | Home page: hero, “Career Systems Timeline” (Now + roles + education), About/Skills. Uses `'use client'`; all copy and timeline data live in this file. |
| **app/globals.css** | Single stylesheet: CSS variables (Zelda palette), reset, nav, hero, sections, timeline (date badge, Challenge/System/Outcome, meta pills), cards, footer, utilities. |
| **app/projects/page.jsx** | Projects list: same nav, project cards (date, name, domain, company, role, description, tags). Exports `metadata` for SEO. Uses `Link` from `next/link`. |
| **next.config.mjs** | `output: 'export'` for static site; `images.unoptimized: true`; optional `basePath`/`assetPrefix` when `GITHUB_PAGES=true` for repo subpath. |
| **package.json** | Scripts: `dev`, `build`, `start`, `lint`. Dependencies: Next 14, React 18. |

### 1.3 Data and content (no CMS)

- **Home page:** `navLinks`, `summary`, `skillsFlat`, `timelineNow`, `timelineEntries`, `linkedinUrl` are defined at the top of `app/page.jsx`. Timeline entries have `type: 'role'` or `type: 'education'`; roles include `challenge`, `system`, `outcome`, `architecture`, `product`, `domain`, `scale`, `projects`, `tags`.
- **Projects page:** The `projects` array in `app/projects/page.jsx` holds name, domain, description, role, company, period, tags for each project.

### 1.4 Routes

- `/` – Home (hero + Career Systems Timeline + About/Skills).
- `/projects` – Projects list.

Navigation: sticky nav with links to `#about`, `#timeline`, `/projects`. Footer on both pages.

### 1.5 Theming

All colors come from CSS custom properties in `globals.css` (e.g. `--zelda-bg`, `--zelda-gold`, `--zelda-moss`). No Tailwind or other CSS framework; layout is custom with flexbox and a vertical timeline (date badge → role → Challenge/System/Outcome → meta pills → tags).

---

## 2. Step-by-step guide to develop this again

Use this to recreate the project from scratch or to understand the order in which to add features.

### Step 1: Create a Next.js app with static export

```bash
npx create-next-app@14 . --js --app --no-tailwind --no-src-dir --import-alias "@/*"
cd "portfolio site"   # or your project folder
```

Then enable static export:

1. Open `next.config.mjs` (or `next.config.js`).
2. Set `output: 'export'` and, if you need GitHub Pages from a repo subpath, set `basePath`/`assetPrefix` when `GITHUB_PAGES === 'true'` (see existing `next.config.mjs`).

### Step 2: Root layout and global CSS

1. **app/layout.jsx**
   - Import `./globals.css`.
   - Export `metadata` (title, description).
   - Default export: `<html lang="en">` → `<body className="antialiased">` → `{children}`.

2. **app/globals.css**
   - Define CSS variables for colors (e.g. background, surface, card, accent, text, muted).
   - Reset: `box-sizing`, minimal `html`/`body` margin/padding.
   - Base: `body` background, font, color.
   - Optional: add nav/hero/section/button placeholders so you can plug in components next.

### Step 3: Home page shell

1. Create **app/page.jsx**.
2. Add `'use client'` if you will use client-side behavior (e.g. future interactivity).
3. Define minimal data: e.g. `navLinks`, `summary`, `linkedinUrl`.
4. Render:
   - A sticky **nav**: logo + links (About, Timeline, Projects).
   - A **hero**: name, title, short summary, primary CTA (e.g. “Career Timeline”), secondary CTA (e.g. “LinkedIn”).
   - A **footer**: copyright and optional “Built with Next.js”.

Use class names that match what you defined (or will define) in `globals.css` (e.g. `nav-bar`, `nav-inner`, `hero`, `btn`, `footer`).

### Step 4: Style the nav, hero, and footer

In **globals.css**:

- **Nav:** Sticky bar, flex inner container, link styles and hover (e.g. accent color + underline).
- **Hero:** Centered, max-width, title and role font sizes/colors, summary text, CTA buttons (primary filled, secondary outline).
- **Footer:** Centered, muted text, top border.

Adjust padding, typography, and colors to match your theme variables.

### Step 5: Career Systems Timeline (home page)

1. In **app/page.jsx**, add:
   - `timelineNow`: `dateLabel`, `title`, `intro`.
   - `timelineEntries`: array of objects. For roles: `type: 'role'`, `dateRange`, `role`, `company`, `location`, `intro`, `challenge`, `system`, `outcome`, `architecture`, `product`, `domain`, `scale`, `projects`, `tags`. For education: `type: 'education'`, `dateRange`, `role`, `company`, `intro`.

2. Add a section with id `timeline` (e.g. “Career Systems Timeline”).
   - “Now” block: date badge, title, intro (use a class like `timeline-now`).
   - For each entry: a **timeline item** with:
     - Date badge
     - Role (heading)
     - Company, location (meta line)
     - Intro line
     - For `type === 'role'`: **Challenge** / **System** / **Outcome** blocks, then **meta pills** (Architecture, Product, Domain, Scale), then projects line, then tech tags.
     - For `type === 'education'`: just the intro (or one short paragraph).

3. In **globals.css**, add:
   - Section container (e.g. `.section`, `.section-title`).
   - Timeline: vertical line and dots on desktop (e.g. `.timeline`, `.timeline-item::before`).
   - `.timeline-now`, `.timeline-card`, `.timeline-date-badge`, `.timeline-entry-title`, `.timeline-entry-meta`, `.timeline-entry-intro`.
   - `.sys-block` and `.sys-block-heading` for Challenge/System/Outcome.
   - `.meta-pills` and `.meta-pill` (label + value).
   - `.timeline-tags` and reuse your existing tag style (e.g. `.skill-tag`).

### Step 6: About / Skills section

1. On the home page, add a section with id `about` (e.g. “About”).
2. Inside it, a block with a “Skills” heading and a list of skill tags (from e.g. `skillsFlat`).
3. In **globals.css**, style the about block and `.skill-tags` / `.skill-tag` (e.g. pill style, background from theme).

### Step 7: Projects page

1. Create **app/projects/page.jsx**.
2. Export `metadata` (title, description).
3. Define a `projects` array: name, domain, description, role, company, period, tags.
4. Render:
   - Same **nav** as home (use `Link` for “Home”, “About”, “Timeline”; current page = “Projects” with active style).
   - A section with title “Projects” and intro text.
   - For each project: a **card** with date badge, name, domain · company · role, description, tech tags. Use the same timeline/card classes so it matches the home timeline visually.
   - “Back to home” link and the same **footer** as home.

5. Ensure **globals.css** has card styles (e.g. `.card`, `.timeline-card`) that fit this layout.

### Step 8: Polish and accessibility

- Use semantic elements: `<nav>`, `<header>`, `<section>`, `<article>`, `<footer>`.
- Ensure nav links match section ids (`#about`, `#timeline`) and that the projects link goes to `/projects`.
- Add `scroll-margin-top` (e.g. `.scroll-mt-nav`) for sections so anchor scrolls don’t hide content under the sticky nav.
- Optional: add `aria-current="page"` on the active nav item for the projects page.

### Step 9: Build and run

- Development: `npm run dev` → open `http://localhost:3000`.
- Build: `npm run build`. With `output: 'export'`, Next.js writes the static site to `out/`. You do **not** need to run `next export` separately (it’s integrated into `next build`).
- Production: serve the `out` folder (e.g. deploy `out` to GitHub Pages). If using a repo subpath, set `GITHUB_PAGES=true` and `GITHUB_REPOSITORY` when building so `next.config.mjs` can set `basePath`/`assetPrefix`.

### Step 10: Optional enhancements

- Add more pages (e.g. `/contact`) and link them from the nav.
- Move timeline and projects data into JSON or JS modules under `data/` or `lib/` and import them in the pages.
- Add a sitemap or robots.txt for static export (e.g. in `app/` or `public/`).
- If you add images, keep `images.unoptimized: true` for static export or use a provider that supports static export.

---

## 3. Quick reference: scripts and config

| Command | Effect |
|--------|--------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server at http://localhost:3000 |
| `npm run build` | Build and static export → `out/` |
| `npm run start` | Serve production build (requires prior `npm run build`; for static export you typically serve `out/` with a static host) |
| `npm run lint` | Run ESLint |

**Note:** With `output: 'export'`, the built site is in `out/`. For GitHub Pages, deploy the contents of `out/` (e.g. via `gh-pages` or a GitHub Actions workflow that publishes `out` to the `gh-pages` branch).
