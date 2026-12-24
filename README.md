# Portfolio 2027 · Fabian Ahmad Revindra

Product and multimedia design portfolio. React components built with Preact, TypeScript and Tailwind CSS, bundled with Vite and deployed on Netlify (every push to `main` goes live). Animations are plain CSS: scroll reveals use the `rv` classes in `src/index.css` and `src/lib/motion.ts`.

## Run it

```bash
npm install
npm run dev
```

Needs Node 22.18 or newer. `npm run pdf` also needs Python 3 with Pillow and Playwright.

## Commands

| Command | What it does |
|---|---|
| `npm run release` | Before every push: images → build → tests (the PDF is separate) |
| `npm run images` | Measures the project images and makes small versions of the covers |
| `npm run images -- import <project> <files or folder>` | Converts raw images to `public/projects/<project>/NN-name.webp` (max 1800px, quality 80) and prints the gallery lines |
| `npm run pdf` | Rebuilds the portfolio PDF. Run it once, when a round of changes is finished |
| `npm run og` | Makes the link-preview image of the main site and of each application link |
| `npm run check` | Checks the content and lists what each project still misses |
| `npm test` | Browser tests: layout at 6 widths, menus, all project links, theme, PDF, WCAG AA |

`npm run build` runs the content check first and stops if an image is missing. It warns when the PDF is older than the content.

## Where to edit

| File | Content |
|---|---|
| `src/data/projects.ts` | Projects, categories, Selected Works order (`featuredSlugs`), PDF chapter order |
| `src/data/focus.ts` | Application links `/uiux` and `/graphic`: title, intro, featured projects, preview text |
| `src/data/site.ts` | Name, contact, CV and PDF paths, and the site address (`url`) used by meta tags, sitemap and PDF |
| `src/data/experience.ts` | Experience (PDF) and education |
| `src/data/repos.ts` | Repositories in the Code section |

Adding a project means adding one object to `projects` and running `npm run release`. Each project has its own link: `/#/work/<slug>`.

`src/data/images.json`, `public/projects/_sm/`, `public/og-*.png`, the PDF and `scripts/pdf.lock` are generated: don't edit them by hand.
