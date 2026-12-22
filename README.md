# sushisquad.org

The website for **Sushi Squad, FRC Team 7461**, built with [Astro](https://astro.build) and
[Tailwind CSS](https://tailwindcss.com), and hosted on GitHub Pages.

## Running it locally

You need [Node.js](https://nodejs.org) 22.23 or newer (24 LTS recommended).

```sh
npm install      # once
npm run dev      # live-reloading dev server at http://localhost:4321
npm run build    # type-check and build the production site into dist/
npm run preview  # serve the built dist/ folder to double-check before pushing
```

## Common edits

| I want to…                         | Edit this                                                                             |
| ---------------------------------- | ------------------------------------------------------------------------------------- |
| Open or close recruiting           | `src/data/site.ts`: set `recruiting.open` to `true`/`false`, update `closedMessage`   |
| Change emails, donate/shop links   | `src/data/site.ts`                                                                    |
| Add, remove or re-tier a sponsor   | `src/data/sponsors.yaml` (put the logo in `src/assets/sponsors/`)                     |
| Add a season to the history page   | `src/data/history.yaml`                                                               |
| Edit the onboarding or PPE guides  | `src/pages/programming-onboarding.md`, `src/pages/ppe-resources.md` (plain Markdown)  |
| Change home page text or photos    | `src/pages/index.astro` (photos live in `src/assets/photos/`)                         |
| Change the nav links               | `nav` in `src/data/site.ts`                                                           |

Images in `src/assets/` are resized and converted to WebP automatically when the site is built, so
you can drop in full-size photos straight from the camera.

Files in `public/` are copied as-is (fonts, PDFs, the favicon, `CNAME`).

## Project layout

```
src/
  pages/        one file per page; the filename is the URL (history.astro → /history)
  components/   Header, Footer, Sponsors, Gallery, …
  layouts/      BaseLayout (every page) and ProseLayout (Markdown pages)
  data/         site settings, sponsors and history: the things that change most
  assets/       images that get optimized at build time
  styles/       global.css: Tailwind setup, brand colors and fonts
public/         copied to the site unchanged
```

Brand colors and fonts are defined once in `src/styles/global.css` and used as Tailwind classes:

- Colors: `sky`, `salmon`, `sakura`, `mint`, `ink` (near-black text), `slate` (grey text) and
  `sky-ink` (a darker sky for links on white), e.g. `bg-sky` or `text-salmon`.
- Fonts: `font-sans` is Mohave (body text), `font-brand` is Sushi Sans (headings).
- Helpers: `bg-sushi` (the black maki pattern background), `container-page` (page width and
  padding), `btn` (black pill button with a sky border) and `btn-solid` (filled sky button).

## Deploying

Every push to `master` is built and deployed by GitHub Actions (`.github/workflows/deploy.yml`).
Pull requests are built too, so a broken change shows up as a failed check before it is merged.

**Workflow:** make a branch, push it, open a pull request, wait for the green check, then merge.

One-time setup (repo admin): **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The custom domain `sushisquad.org` is set in `public/CNAME` and in the same settings page.
