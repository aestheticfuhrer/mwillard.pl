# mwillard.pl

The public Astro site for Maja Willard (signs as "M. Willard"). English-language portfolio (switched from Polish 2026-12). Two pages, no CMS, no JS framework, deployed as plain static files to GitHub Pages.

**This is the public repo.** Anything committed here is visible to the world. Iterate on new ideas in `../studio/` first; copy finished pieces here when they're ready.

## Stack

- **Astro 6.x** static output — `npm run build` writes plain HTML/CSS to `dist/`
- Plain CSS with custom properties for theming (`src/styles/site.css`)
- Google Fonts: Bodoni Moda, Cormorant Garamond, DM Mono, Caveat
- Node.js ≥ 22.12

No React/Vue/Svelte. No backend. No database. No CMS.

## Pages

All under `src/pages/`:

| Route        | File             | Notes                                                  |
|--------------|------------------|--------------------------------------------------------|
| `/`          | `index.astro`    | "main": parts I–III (about, contacts, cat photos)         |
| `/resume/`   | `resume.astro`   | "résumé": CV, works (publications from collection), activities |

Séance page deleted 2026-12-31 (copy in `../studio/archive/deleted-2026-12-31/`). Old `/salon/`, `/seance/` → `/` and `/notatnik/` → `/resume/` via `redirects` in `astro.config.mjs`. URLs stay accent-free on purpose.

## Content model (hybrid)

Page **layout and prose** live directly in the `.astro` files. **Repeating lists** live in a content collection so Maja can edit them without touching markup:

- `src/content.config.ts` — Zod schema for the `notatnik` collection
- `src/content/notatnik/index.json` — publications (shown on résumé, §2)

To add a publication: edit that JSON file. Don't touch the page template.

## Color palette — do not change without asking

Defined in `src/styles/site.css`:

- `--magenta-deep: #520252`
- `--magenta-mid: #87245c`
- `--paper` is wired to `--magenta-deep`
- `.atmos` end color also uses the deep magenta

## Palette panel (dev only)

`src/components/PalettePanel.astro` shows under `npm run dev` only: colour pickers for every `:root` hex var, live. "zapisz" POSTs to a dev middleware in `astro.config.mjs` that rewrites those vars in `site.css`. `--hero-bg` (main hero) and `--resume-head-bg` (résumé header) exist so Maja can recolour those blocks. All palette-derived glows use `color-mix()` on the vars, so keep new colours as vars too.

## Commands

```sh
npm install        # install deps (only on first clone, or after package.json changes)
npm run dev        # dev server with hot reload → http://localhost:4321/
npm run build      # static build → dist/
npm run preview    # serve dist/ locally to sanity-check the production build
```

## Deploy

**Target: GitHub Pages with custom domain `mwillard.pl`.**

Already configured:
- `astro.config.mjs` has `site: 'https://mwillard.pl'`
- `public/CNAME` contains `mwillard.pl`
- `.github/workflows/deploy.yml` builds and deploys on every push to `main` (uses `withastro/action@v3`)

Repo: `git@github.com:aestheticfuhrer/mwillard.pl`. Every push to `main` auto-deploys.

DNS lives at seohost.pl, pointed at GitHub Pages via four A records to `185.199.108-111.153` plus a `www` CNAME. Full runbook in `../studio/DEPLOY.md`.

## Where new design ideas come from

The new direction lives in `../studio/design-system/` (Claude Design handoff). Don't paste from there in bulk — copy specific files when implementing. The previous handwritten prototype is archived in `../studio/archive/prototype-html/` for reference.
