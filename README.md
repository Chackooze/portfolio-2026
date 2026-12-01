# Portfolio 2026 — Revindra

React + TypeScript + Tailwind CSS + Framer Motion (Vite). Ready to deploy on Netlify.

## Run locally

```bash
npm install
npm run dev      # open http://localhost:5173
npm run build    # production build goes to dist/
```

## Deploy to Netlify

**Option 1 — via GitHub (recommended):** push this folder to a GitHub repo → Netlify → *Add new site → Import from Git* → pick the repo. Build settings are already in `netlify.toml` (command `npm run build`, publish `dist`).

**Option 2 — drag & drop:** run `npm run build`, then drag the `dist/` folder onto https://app.netlify.com/drop

## What to replace

| File | Content |
|---|---|
| `src/data/site.ts` | email, Instagram/LinkedIn/Behance/Dribbble links, profile photo (`photo`), CV file (`cvUrl`) |
| `src/data/projects.ts` | all projects — titles, descriptions, tools, images. Current projects are **examples** |
| `src/data/experience.ts` | work experience & tools |
| `index.html` | SEO title & description, `og-image.png` (put a 1200×630 image in `public/`) |

### Adding a project

1. Put images in `public/projects/project-name/` (`.webp` or `.jpg`, ~1600px wide to stay light).
2. Add one object to the `projects` array in `src/data/projects.ts`:

```ts
{
  slug: "project-name",
  title: "Project Name",
  category: "Branding & Visual Identity",
  type: "Logo Design",
  year: 2026,
  role: "Logo & Brand Identity",
  description: "One short sentence.",
  tools: ["Illustrator"],
  featured: true,                       // show in Selected Works
  cover: "/projects/project-name/cover.webp",
  gallery: ["/projects/project-name/1.webp", "/projects/project-name/2.webp"],
  video: "https://www.youtube.com/embed/xxxx",   // optional
  link: "https://behance.net/...",                // optional
  art: { bg: "#0B0B0B", fg: "#C6FF3D", shape: "circle" }, // used when cover is empty
  challenge: "...",
  process: ["...", "..."],
  outcome: "...",
}
```

The asymmetric grid, category filter, slider, and detail view update automatically. Each project gets its own shareable link: `yoursite.netlify.app/#/work/project-name`.

## Features

2020→2026 intro counter · custom cursor (VIEW / DRAG / NEXT) · smooth scroll (Lenis) · light parallax · magnetic buttons · clip-path image reveal · marquee · rotating words · asymmetric project grid + filter · horizontal slider (drag, swipe, scroll, buttons, progress bar) · fullscreen project detail with fade/slide transitions · interactive timeline · tools index without percentage bars · `prefers-reduced-motion` support · keyboard navigation & modal focus trap.
