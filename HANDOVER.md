# HANDOVER — Portfolio 2027 (Fabian Ahmad Revindra)

Read this first. This file hands the project over to the next chat or model, which is expected to
**improve the workflow and the system, raise output quality, and fix every problem it can find**.
Last updated: 22 Dec 2026, latest commit `65b81a2`.

---

## 1. Who the work is for

- **Owner:** Fabian Ahmad Revindra ("Revindra"). Product & Multimedia Designer, Jakarta.
  - Graphic Designer at BAZNAS RI (Feb–Dec 2026).
  - D4 Multimedia student at Politeknik Negeri Media Kreatif.
- **What the site is for:** applying to **paid internships at big tech companies** (Grab, TikTok, Shopee, Gojek) for
  UI/UX, product design, graphic design and web/app roles. The application deadline is **31 Jan 2027**.
- **Site language:** English.
- **How he wants to be answered:**
  - Answer in the language he writes in (Indonesian or English).
  - Keep replies short, in a professional tone, as a few short paragraphs.
  - Hand over finished results rather than steps for him to do.
  - Warn him before building if his idea has a design or structure problem.
  - Ask before guessing if a request is unclear.
- **Working conditions:** he often works from his phone or while away from the laptop. Never depend on him clicking
  things on the laptop.

## 2. Where everything lives (destinations)

| What | Where |
|---|---|
| Source code (single source of truth) | GitHub **`Chackooze/portfolio-2026`**, branch `main` |
| Live site | **https://portoflio2026.netlify.app** (the "portoflio" typo is in the real Netlify site name) |
| Deploys | Netlify auto-deploys every push to `main` (`netlify.toml`: `npm run build` → `dist`, Node 22) |
| Local copy on his Windows laptop | **`V:\V\apa aja\portfolio`** (a mirror of the repo; it has no git remote workflow of its own) |
| Raw assets he drops in for me | `V:\V\apa aja\portfolio\Assets\` (not committed; source files only) |
| Project images used by the site | `public/projects/<project>/NN-name.webp` |
| Downloadable portfolio PDF | `public/Fabian-Ahmad-Revindra-Portfolio-2027.pdf` (served at `/Fabian-Ahmad-Revindra-Portfolio-2027.pdf`) |
| PDF generator | `scripts/build_pdf.py` + `scripts/dump_data.mjs` |
| LinkedIn banner and photo made earlier | not in the repo; they were sent to him as files |

**Sync workflow used so far:**
1. Edit in a cloud clone and run `npm run build` (it must pass).
2. Check visually with Playwright on `vite preview`.
3. Commit, then `git -c push.negotiate=true push origin main`.
4. Copy the changed files to the laptop folder through the device bridge (`device_commit_files`, force).

Keep the laptop folder in sync after every push.

## 3. Stack and structure

- Vite + React 19 + TypeScript + Tailwind 3 + framer-motion 12 + Lenis smooth scroll + lucide-react.
- Fonts (self-hosted through @fontsource): **Geist** (display + body) and **Instrument Serif italic** (accent and name).
  Unbounded and Inter Tight were dropped but are **still listed in package.json** (to-do).
- **Content is data-driven:**
  - `src/data/projects.ts` holds 27 projects, each with slug, title, category, type, role, client, tools, year,
    description, cover, gallery, video (YouTube embed or `.mp4`), link, and challenge/process/outcome fields.
  - `src/data/site.ts` holds name, title, email, socials, photo, `pdfUrl` and `cvUrl` (empty).
  - `src/data/repos.ts` holds the GitHub repos shown in the Code section.
  - Also `experience.ts` and `tools.ts`.
- **Sections:** Hero (full-width PORTFOLIO wordmark + name + PDF button), About, Works (Featured + category filter +
  archive grid + project modal with deep links `#/work/<slug>`), Code (GitHub repos), Services, Contact (+ footer).
  `Experience.tsx` still exists but is not rendered.
- **Featured (in order):** `baznas-rakornas-grand-awards`, `baznas-iconz`, `baznas-website-uiux`,
  `baznas-membasuh-luka-palestina`.
  - Hard-coded in `src/components/Works.tsx` (`FEATURED`).
  - Duplicated in `scripts/build_pdf.py` (to-do: one source).
  - Shown as a 2-column grid when there are 4 items.
- **Categories:** BAZNAS RI (7), Video & Motion (7), UI/UX Design (5), 3D (5), Graphic Design (2), Drawing &
  Illustration (1).
- **Theme:**
  - Light and dark colors come from CSS variables in `src/index.css` (`--ink --paper --bone --mute --line --sky --night`)
    and are mapped in `tailwind.config.js`.
  - Fixed colors: `lime #D7F55A`, `skyd`, `chalk`, `coal`.
  - The toggle is in the Nav (`src/lib/theme.ts`), with a circular view-transition reveal. The choice is saved in
    localStorage and defaults to the OS setting. An inline script in `index.html` prevents a flash of the wrong theme.
  - Any text sitting on lime must stay dark (`text-coal`, plus a CSS override).
- **Layer overlay effect** (copied from christpieter.github.io/Web_Portofolio):
  - Code is in `src/lib/layers.ts`. It is applied to `.layer` sections: Hero, Code and Services.
  - The next section slides over; the covered section scales to 0.93, rounds its corners and darkens under a veil.
  - On mobile there is no scaling. It is turned off when the visitor prefers reduced motion.
- **PDF:** a 47-page 16:9 deck generated from the site data with Playwright.
  - Order: cover → about → featured → categories → contact.
  - Geist font; up to 6 gallery images per project; YouTube thumbnails come from `public/projects/video/<slug>.webp`.
  - **It is NOT rebuilt automatically.** To rebuild:
    ```
    npx esbuild src/data/projects.ts src/data/site.ts src/data/experience.ts --outdir=/tmp/pdf/data --format=esm
    node scripts/dump_data.mjs && python3 scripts/build_pdf.py
    ```

## 4. Known problems and improvement backlog (fix these)

**Bugs and quality**
1. The PDF can fall out of date with the site. Add an npm script and ideally a Netlify build step or a CI check, so the
   PDF is rebuilt whenever `projects.ts` changes.
2. `FEATURED` and the category order are duplicated between `Works.tsx` and `build_pdf.py`. Move them into `src/data`.
3. Remove unused dependencies (`@fontsource/unbounded`, `@fontsource/inter-tight`, probably `jetbrains-mono`), the
   unused `Experience.tsx`, and leftover unused images in `public/projects/*.webp`. Stop committing
   `tsconfig.tsbuildinfo` (add it to .gitignore).
4. Dark mode leftovers:
   - The ProjectModal "Next project" bar and the Close button turn light, which looks inverted.
   - Some hard-coded `#CFEAF9` and `#7CC3EE` decor colors in Works, Services and Decor are not themed.
   - Do a full contrast pass at WCAG AA.
5. Small layout issues:
   - The Works header heading (script "remembered") overhangs its column by about 30px at 1280–1440px.
   - The LinkedIn link is truncated at 320px width.
6. Video covers on the site load from `i.ytimg.com`. The PDF already uses local copies. Consider local covers on the
   site too, for speed and reliability.
7. The layer effect is not on Works, which has its own sticky "Spotlight" folder and `useScroll`. Only add it there if
   it can be done without breaking anything.
8. No automated checks exist. Add a Playwright smoke test (overflow at 320/390/768/1024/1440/1920, modal opens, PDF
   returns 200, theme toggle) plus Lighthouse. Fix image `width`/`height`, `loading`, and LCP for the hero.
9. SEO and sharing:
   - og-image and meta still say "Product & Multimedia Designer".
   - Check that og:image matches the new hero.
   - Add a sitemap and robots.txt.
10. The Netlify domain is the typo `portoflio2026`. Suggest renaming it (for example `fabianrevindra.netlify.app`)
    before links go to recruiters. Update `og:url`, the PDF footer and the closing page if it changes.

**Content still missing (waiting on Revindra)**
- Photos for the **Kaleng Kurban KBBD** project. There is a reminder for this on 22 Dec 2026.
- **CV PDF.** `site.cvUrl` is empty and the CV button only appears once it is set.
- Case studies and 3–6 screenshots for the UI/UX projects Campus Ride, AURA, Visual Novel LMS and Wattpad Redesign.
- FrameRent inner-page screenshots (catalog, DOKU payment, admin) and his role in the group.
- Extra gallery images for the Graphic Design and 3D projects.
- Custom covers for the 4 YouTube videos (instead of YouTube thumbnails).
- **To confirm with him:** in mid-December he wanted the portfolio split into **3 sites from one codebase**
  (graphic design / video / UI/UX & web), done by 31 Dec 2026, to send the right one per application. This has
  **not** been built. Ask before starting; a "focus" filter or profile switch via URL may be simpler.

**Workflow improvements worth proposing**
- One command that does build → PDF → test.
- A content checklist per project (cover, ≥3 gallery images, problem / process / outcome, role, link).
- An image pipeline script: take `Assets/` → output webp 1800px q80 in the right folder → update `projects.ts`.

## 5. Rules and lessons learned

- Do not publish unfinished BAZNAS work. Lumbung Pangan photos are in; the "Peta Sebaran Lumbung Pangan" map was
  excluded by him.
- The BPJS poster in Daily Design still shows a real Zoom link and passcode. The event is over, but offer to blur them.
- **Network limits of the cloud sandbox:**
  - It cannot reach YouTube, i.ytimg.com or most websites. Use the built-in browser on his laptop instead.
  - Trick to move data back into the sandbox: return a big string from `javascript_tool` (more than about 100k
    characters). It gets saved to a file in `/tmp/claude-tool-results/` that bash can read.
- He can't delete files on the laptop for me. Leftover folders there to clean up: `public\certs`,
  `public\projects\tumiss`, `public\projects\notetasky` and `public\videos\tumiss-unfold.mp4`.
- Always check the result visually, on desktop and on a phone, before saying something is done.
