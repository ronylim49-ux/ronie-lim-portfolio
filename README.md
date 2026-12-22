# Ronie James T. Lim — Interactive Resume & Portfolio

A polished, editorial-style resume site for **Ronie James T. Lim**, web developer and BS Information Technology student based in Taguig City, Philippines. Built with React 19, TypeScript, Vite, Tailwind CSS v4 and Motion, with Lenis for smooth scrolling.

There are two versions in this folder:

- **`index.html`** — a plain, self-contained HTML + CSS resume with all your text written directly in the file. **Double-click it to view** — no server, no build step and no JavaScript needed.
- **`dist/index.html`** — the interactive portfolio (also self-contained, so it opens by double-clicking too). Its source entry is `app.html`, and its content is driven by `src/data/resume.ts`.

The visual direction is a printed dossier: warm paper, ink black, terracotta accents, a serif display face paired with Geist, numbered section labels and drafting-grid details — no generic template look.

## What's inside

- **Hero** — full-size name, live Manila clock, availability pill, interactive portrait card and CV download.
- **01 About** — short bio, working principles, at-a-glance facts and a candid photo.
- **02 Work** — five real projects in a tabbed explorer with sticky previews. Each opens a full case study dialog (overview, highlights, gallery, stack and "next project"). On mobile they become stacked cards.
- **03 Toolkit** — honest skill list split into Front-end, Programming & data, and Tools & practice, with depth tags, notes, tools and strengths.
- **04 Journey** — education timeline plus certificates, organizations and languages.
- **05 Contact** — copy-to-clipboard email, direct email link and a composer that opens the visitor's mail app with a pre-filled message.
- **Extras** — command palette (`Ctrl/⌘ K` or `/`) for jumping to sections, projects and actions; mobile menu; scroll progress bar; reduced-motion support; keyboard-friendly dialogs, tabs and menus.

## Getting started

Requires Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev       # interactive site at http://localhost:5173/app.html
npm run build     # type-check, build and create standalone dist/index.html
npm run preview   # serve the production build locally
npm run lint      # oxlint
```

### Publishing to GitHub Pages (free)

The included `.github/workflows/deploy.yml` builds and publishes the interactive site automatically on every push to `main`. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source: GitHub Actions**. Your site will be live at `https://<your-username>.github.io/<repo-name>/` at no cost.

### Regenerating assets

```bash
npm run cv        # scripts/cv.html  -> public/Ronie_Lim_Resume.pdf (one-page A4 CV)
npm run og        # scripts/og.html  -> public/images/og-cover.jpg  (1200×630 social cover)
```

Both scripts use a locally installed Chrome or Edge through headless mode. If your browser is in a non-standard location, set `CHROME_PATH`.

## Editing your content

Almost everything in the interactive site lives in **`src/data/resume.ts`**. If you only want to edit the plain resume, open `index.html` in any text editor — your name, bio, projects, skills and contact details are plain HTML text right there.

| What | Where |
| --- | --- |
| Name, role, email, availability, location, bio | `profile` |
| Nav links and marquee ticker | `navItems`, `tickerItems` |
| Skill groups, levels, notes, tools, strengths | `skillGroups`, `tools`, `strengths` |
| Projects, case studies, highlights, gallery images | `projects` |
| Education, certificates, organizations, languages | `timeline`, `extras` |

> **Contact details:** the only contact detail on the site is the email **`lim374288@gmail.com`** in `src/data/resume.ts`, `index.html` and `scripts/cv.html` (for the PDF). No phone number or social profiles were invented. Update those places if your preferred contact email differs, then re-run `npm run cv` to refresh the PDF.

Project images live in `public/images/work/`, portrait photos in `public/images/`. To add or replace a screenshot, drop the file there and reference it from the matching project in `src/data/resume.ts`.

### Print CV & social cover

- `scripts/cv.html` is the print layout for the downloadable CV. It is deliberately self-contained and uses the same verified content as the site. After editing it, run `npm run cv` — the new PDF replaces `public/Ronie_Lim_Resume.pdf`, which is what every "Download CV" button serves.
- `scripts/og.html` composes the social share image; run `npm run og` after changing the name, tagline or portrait.

When you deploy, update the `og:image` meta tag in `app.html` to an absolute URL (for example `https://your-domain.com/images/og-cover.jpg`) so social platforms can fetch it.

## Project structure

```
index.html               Plain, readable HTML + CSS resume (double-click to view)
app.html                 Vite entry for the interactive site (dev: /app.html)
public/                  Static assets served as-is
  images/                Portrait, candid, work screenshots, OG cover
  Ronie_Lim_Resume.pdf   Downloadable CV
scripts/                 CV and OG image source layouts + generators
src/
  App.tsx                Page composition, palette/dialog state, shortcuts, toast
  main.tsx               Entry point, font imports, providers
  index.css              Tailwind v4 theme tokens, base styles and utilities
  data/resume.ts         Single source of truth for all content
  types/resume.ts        Shared types
  providers/             Lenis smooth-scroll provider
  hooks/                 Active section, local time, copy, focus trap, scroll lock, media query
  lib/                   cn helper and shared motion easings
  components/
    hero/                Hero and interactive portrait card
    sections/            About, Work, Toolkit, Journey, Contact
    work/                Project explorer, preview, blueprint, case study dialog
    layout/              Header, mobile menu, footer, scroll progress
    overlays/            Command palette
    ui/                  Buttons, monogram, reveal, marquee, section intro
```

## Accessibility & performance notes

- Semantic landmarks, skip link, visible focus rings and labelled controls throughout.
- Case study dialog traps focus, closes on `Escape` and restores focus to the trigger; its content area is scrollable with the keyboard.
- Toolkit and project selectors follow the WAI-ARIA tabs pattern with arrow-key navigation.
- Honors `prefers-reduced-motion`: smooth scrolling and marquee are disabled and content renders immediately.
- Fonts are self-hosted via Fontsource; browsers only download the subsets the page actually uses, and images are pre-optimized WebP.

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion · Lenis · lucide-react · Fontsource (Instrument Serif, Geist, Geist Mono) · oxlint.

## A note on truthfulness

Every project, skill, tool and qualification listed on this site comes from Ronie's own CV, project screenshots and academic records. Skill levels are shown as honest depth tags (comfortable / working / learning) rather than inflated percentages, and **TFVC LibCore** is labelled "in development" with a custom schematic instead of a screenshot.
