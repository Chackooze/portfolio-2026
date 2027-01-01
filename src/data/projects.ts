/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECT LIST
 *  Adding a project = adding one object to the `projects` array.
 *  No component changes needed.
 *
 *  Images live in /public/projects/<project>/NN-name.webp. Convert raw
 *  files with `npm run images -- import <project> <files or folder>`.
 *  Array order = display order in the archive.
 *  Selected Works order = `featuredSlugs` below (site and PDF both use it).
 *  After any change: `npm run release` (images, PDF, build, tests).
 *
 *  Optional fields (year, client, role, challenge, process, outcome,
 *  gallery, video, link) only appear on the site when filled in.
 * ─────────────────────────────────────────────────────────────
 */

export type Category = "BAZNAS RI" | "Graphic Design" | "Drawing & Illustration" | "UI/UX Design" | "3D" | "Games" | "Video & Motion";

export const categories: { name: Category; short: string; items: string[] }[] = [
  { name: "BAZNAS RI", short: "BAZNAS", items: ["Event Branding", "Program Branding", "Office Branding", "Plaque Design", "Website UI/UX", "Daily Design"] },
  { name: "Graphic Design", short: "Design", items: ["Branding", "Poster", "Packaging", "Brochure"] },
  { name: "Drawing & Illustration", short: "Drawing", items: ["Character Design", "Illustration", "Sketch"] },
  { name: "UI/UX Design", short: "UI/UX", items: ["Mobile App", "Web App", "Redesign", "Interactive Learning", "AR App"] },
  { name: "3D", short: "3D", items: ["Product Render", "3D Modeling", "3D Animation"] },
  { name: "Games", short: "Games", items: ["2D Platformer", "VR Game"] },
  { name: "Video & Motion", short: "Video", items: ["Cinematic", "Video Clip", "Clip Edit", "2D Animation"] },
];

/** "Selected Works" on the site and the Featured chapter of the PDF, in this order. */
export const featuredSlugs = ["baznas-website-uiux", "baznas-rakornas-grand-awards", "framerent-camera-rental"];

/** Order of the "All" tab after the featured projects; the rest follows by itself. */
export const moreSlugs = ["baznas-iconz", "baznas-membasuh-luka-palestina", "pijar-bottle-animation", "outbreak-last-hospital", "aura-ar-art-assistant", "baznas-kurban-berkah-berdayakan-desa", "character-drawings", "lantai-b3-vr", "campus-ride-food-app", "cplus-serum-render", "baznas-plaques", "baznas-lumbung-pangan", "visual-novel-lms", "uas-2d-animation"];

/** Chapter order in the PDF. */
export const pdfCategoryOrder: Category[] = ["BAZNAS RI", "UI/UX Design", "3D", "Games", "Graphic Design", "Drawing & Illustration", "Video & Motion"];

/** Placeholder art for projects without images. */
export type Art = {
  bg: string;
  fg: string;
  shape: "circle" | "grid" | "stripes" | "blob" | "type" | "cube" | "arch";
  glyph?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: Category;
  type: string; // sub-category shown under the title
  description: string;
  tools: string[];
  /** 2025, or a range such as "2020–2025" */
  year?: number | string;
  client?: string;
  role?: string;
  cover?: string;
  gallery?: string[];
  /** Gallery images that take the full width; all others pair up. Without this, every third image is wide. */
  wide?: string[];
  video?: string; // YouTube/Vimeo embed URL, or /videos/<name>.mp4
  /** Several short videos on one page, each in its own shape. Used instead of `video`. The poster sets the shape. */
  clips?: { src: string; poster: string; title: string }[];
  link?: string; // external link (Behance, YouTube, live site)
  art: Art; // fallback when there is no cover
  challenge?: string;
  process?: string[];
  /** Title above the steps, "Process" by default */
  processLabel?: string;
  outcome?: string;
  /** One line: what came out of it. Shown on the card and at the top of the project page. */
  result?: string;
  /** What changed, in one line. Title of the large panel; `title` becomes the subtitle. */
  headline?: string;
  /** Up to three decisions, each with the screen that proves it. `steps` = [bold start, rest] per line: plan, why it changed, what I did, result. Only real ones. */
  decisions?: { title: string; text?: string; steps?: [string, string][]; image: string }[];
  /** Text and photos for the large panel in Selected Works (see `spotlight` in focus.ts). */
  highlight?: { role: string; when: string; text: string; photos: string[] };
};

const clip = (name: string, title: string) => ({ src: `/videos/${name}.mp4`, poster: `/projects/clips/${name}.webp`, title });
const img = (n: string) => `/projects/${n}.webp`;
// YouTube: local thumbnail (public/projects/video/<name>.webp) + privacy-friendly embed
const yt = (id: string, name: string) => ({
  cover: `/projects/video/${name}.webp`,
  video: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
  link: `https://www.youtube.com/watch?v=${id}`,
});

export const projects: Project[] = [
  /* ─── Graphic Design ─── */
  {
    slug: "brand-promo-collection",
    title: "Brand & Promo Collection",
    category: "Graphic Design",
    type: "Branding · Poster",
    description:
      "Promotion and brand work: the “Laper Ma Bro” snack promotion, a price poster for the Pure Step shoe-cleaning service and The Sain logo, plus personal posters for IMAX Spider-Man and Max Verstappen.",
    tools: ["Photoshop", "Illustrator"],
    year: 2025,
    cover: "/projects/brand/cover.webp",
    gallery: [
      "/projects/brand/01-the-sain-logo.webp",
      "/projects/brand/02-spider-man-imax.webp",
      "/projects/brand/06-max-red-car.webp",
      "/projects/brand/04-max-triptych.webp",
      "/projects/brand/03-max-helmet.webp",
      "/projects/brand/05-max-fireworks.webp",
    ],
    art: { bg: "#111111", fg: "#D7F55A", shape: "circle" },
  },
  {
    slug: "poster-series",
    title: "Poster & Ad Series",
    category: "Graphic Design",
    type: "Poster · Advertising",
    description:
      "Product poster studies: Pocari Sweat, Iced Matcha Latte, Puma Speedcat, Fresh Nipis Madu, a Mr. Buns bakery menu and a wireless headphone ad.",
    tools: ["Photoshop", "Illustrator"],
    year: 2025,
    cover: "/projects/posters/cover.webp",
    gallery: [
      "/projects/posters/01-puma-speedcat.webp",
      "/projects/posters/02-fresh-nipis-madu.webp",
      "/projects/posters/03-mr-buns-menu.webp",
      "/projects/posters/04-wireless-headphone.webp",
    ],
    art: { bg: "#CFEAF9", fg: "#111111", shape: "arch" },
  },

  /* ─── Drawing ─── */
  {
    slug: "character-drawings",
    title: "Character Drawings",
    category: "Drawing & Illustration",
    type: "Character Design · Illustration",
    description:
      "A collection of 24 drawings made since 2020: fan art, original characters, portraits, marker doodles on paper, pencil studies and rough sketches, all the way to fully rendered digital characters.",
    tools: ["Clip Studio Paint"],
    year: "2020–2025",
    cover: "/projects/drawings/15-streetwear-trio.webp",
    gallery: [
      "/projects/drawings/02-jinx.webp",
      "/projects/drawings/03-hooded-sketch.webp",
      "/projects/drawings/04-portrait-white-shirt.webp",
      "/projects/drawings/05-portrait-bob.webp",
      "/projects/drawings/06-peni-parker-mech.webp",
      "/projects/drawings/07-invincible.webp",
      "/projects/drawings/08-jojolion.webp",
      "/projects/drawings/09-lugia.webp",
      "/projects/drawings/10-moon-knight.webp",
      "/projects/drawings/11-dino-mascot.webp",
      "/projects/drawings/12-doodle-circle.webp",
      "/projects/drawings/13-rocket-sketch.webp",
      "/projects/drawings/14-sun-animatronic.webp",
      "/projects/drawings/16-venom-pencil.webp",
      "/projects/drawings/17-doodle-banner.webp",
      "/projects/drawings/18-graduation-selfie.webp",
      "/projects/drawings/20-llama-doodle.webp",
      "/projects/drawings/21-traveler-ink.webp",
      "/projects/drawings/19-sneaker-doodle.webp",
      "/projects/drawings/22-sneaker-kid.webp",
      "/projects/drawings/23-ballpoint-pose.webp",
      "/projects/drawings/24-dragon.webp",
      "/projects/drawings/25-folklore-pencil.webp",
    ],
    art: { bg: "#EDEDED", fg: "#111111", shape: "blob" },
  },

  /* ─── UI/UX ─── */
  {
    slug: "campus-ride-food-app",
    title: "Campus Ride & Food App",
    category: "UI/UX Design",
    role: "UI/UX Designer, shared with the team",
    client: "Campus project · Team of 3",
    type: "Mobile App",
    description:
      "Mobile app concept for ordering rides, deliveries and food around the Polimedia campus: home and quick access, live route map, driver chat and calls, order status, and ratings. Designed together with Mohammad Rizky Hadi and Muhammad Labib.",
    tools: ["Figma"],
    year: 2025,
    cover: "/projects/ride-app/cover.webp",
    gallery: ["/projects/ride-app/01-booking-flow.webp", "/projects/ride-app/02-chat-orders.webp"],
    processLabel: "Design decisions",
    process: [
      "Saved places: common campus spots are ready to pick, so students type less.",
      "Clear price: the fare shows before ordering, so there are no surprises.",
      "Driver contact: chat and call sit beside the driver's name, which makes pickup easier.",
    ],
    art: { bg: "#D7F55A", fg: "#111111", shape: "grid" },
  },
  {
    slug: "aura-ar-art-assistant",
    title: "AURA: AR Art Assistant",
    category: "UI/UX Design",
    role: "UI/UX Designer, shared with the team",
    client: "Team of 3",
    type: "AR App",
    description:
      "Augmented-reality art assistant for museum exhibitions: browse current exhibitions, scan an artwork, and view its details in AR. Designed together with Mohammad Rizky Hadi and Muhammad Labib.",
    tools: ["Figma"],
    year: 2025,
    cover: "/projects/aura/cover-screens.webp",
    gallery: ["/projects/aura/01-splash-scan.webp"],
    processLabel: "Design decisions",
    process: [
      "Three menu items: a short menu keeps visitors looking at the art, not the app.",
      "Scan frame: corner marks show exactly where to point the camera.",
      "Details in place: the artwork's information opens on the same screen as the scan.",
    ],
    art: { bg: "#111111", fg: "#FFFFFF", shape: "arch" },
  },
  {
    slug: "visual-novel-lms",
    title: "Visual Novel LMS",
    category: "UI/UX Design",
    role: "UI/UX Designer, shared with the team",
    client: "Team of 5",
    type: "Interactive Learning",
    description:
      "Pixel-art visual novel learning platform that teaches color theory through dialogue with a teacher character, multiple-choice questions, and assignment uploads. It also covers a grading panel for reviewers and an admin editor for stories and scenes. Designed together with Pieter, Dzakwan, Baran and Zein. Some of the pixel art was generated with AI; the interface and flow are the team's own design.",
    tools: ["Figma"],
    year: 2025,
    cover: "/projects/visual-novel/cover.webp",
    gallery: [
      "/projects/visual-novel/01-welcome.webp",
      "/projects/visual-novel/02-upload-task.webp",
      "/projects/visual-novel/03-reviewer-panel.webp",
      "/projects/visual-novel/04-scene-editor.webp",
    ],
    art: { bg: "#CFEAF9", fg: "#111111", shape: "type", glyph: "VN" },
  },
  {
    slug: "wattpad-redesign",
    title: "Wattpad UI Study",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    client: "Personal project",
    type: "UI Recreation",
    // Rebuilt from screenshots of the real app (they sit above his screens in the Figma file). Do not call it a redesign.
    description:
      "A personal study of the Wattpad app: thirteen screens rebuilt from scratch in Figma, from onboarding and sign-up to home, search, library and the Premium offer. The aim was to learn how a large reading app handles layout, hierarchy and a dark interface. The original design belongs to Wattpad.",
    tools: ["Figma"],
    year: 2024,
    cover: "/projects/wattpad/cover.webp",
    gallery: ["/projects/wattpad/01-signup-to-library.webp"],
    process: [
      "Reference: capture each screen of the live app and place it next to an empty frame.",
      "Rebuild: redraw text, buttons, cards and navigation as editable layers at phone size.",
      "System: collect type sizes, colors and icons on one style sheet to keep the screens consistent.",
    ],
    art: { bg: "#111111", fg: "#D7F55A", shape: "grid" },
  },

  {
    slug: "framerent-camera-rental",
    headline: "Camera rental, moved from chat to online checkout",
    decisions: [
      {
        title: "Change the payment provider",
        steps: [
          ["We tried", "Midtrans for online payment."],
          ["It failed because", "it refused QRIS in production."],
          ["So I", "moved the whole payment flow to DOKU."],
          ["The result:", "QRIS, e-wallets and virtual accounts, live on the site."],
        ],
        image: "/projects/framerent/06-doku-payment.webp",
      },
      { title: "Count stock by date", text: "Stock is calculated for the exact rental dates, so two people can't book the last camera at once.", image: "/projects/framerent/05-catalog.webp" },
      { title: "Ask for photo proof", text: "The renter uploads a photo at pickup and at return, and the admin checks it before closing the order.", image: "/projects/framerent/02-how-it-works.webp" },
    ],
    highlight: {
      role: "UI/UX Designer & Full-Stack Developer",
      when: "Campus project · 2026 · Live",
      text: "A camera rental web app with live stock per date and online payment. I designed the screens, built the frontend and backend, and connected payment, login and hosting.",
      photos: ["/projects/framerent/05-catalog.webp", "/projects/framerent/06-doku-payment.webp", "/projects/framerent/07-admin-dashboard.webp"],
    },
    result: "Live on its own domain, with all 20 test scenarios passed.",
    title: "FrameRent: Camera Rental Web App",
    category: "UI/UX Design",
    type: "Web App",
    role: "UI/UX Designer & Full-Stack Developer",
    client: "Campus project · Cloud Computing course",
    year: 2026,
    description:
      "A web app for renting cameras, lenses, lighting, tripods and grip: browse the catalog with live stock per date, pick rental dates, pay online through DOKU (QRIS, e-wallet or virtual account), then collect the gear with an order code once an admin approves it. I designed the UI/UX, built the frontend and backend, connected the DOKU payment and Auth0 login, and set up the hosting. It was later rebuilt in Rust.",
    tools: ["PHP", "Laravel", "MySQL", "Rust", "DOKU Payment", "Auth0"],
    link: "https://kelompok2rj23b.online/",
    cover: "/projects/framerent/cover.webp",
    gallery: [
      "/projects/framerent/01-landing.webp",
      "/projects/framerent/05-catalog.webp",
      "/projects/framerent/06-doku-payment.webp",
      "/projects/framerent/07-admin-dashboard.webp",
      "/projects/framerent/02-how-it-works.webp",
      "/projects/framerent/04-login.webp",
      "/projects/framerent/03-faq.webp",
    ],
    challenge:
      "Small rental shops still take bookings over chat: customers ask what is in stock, rental dates clash, every transfer has to be matched by hand and nobody records the condition of the gear at handover. FrameRent moves stock, dates, payment and handover into one website.",
    process: [
      "Pick gear: search and filter the catalog, with stock calculated for the exact rental dates and a 30-day availability calendar.",
      "Check out safely: stock is checked inside a locked database transaction, so two people can't book the last unit at the same time.",
      "Pay online: checkout runs through DOKU with QRIS, e-wallets or virtual accounts. An order is marked paid only from a verified DOKU notification, never from the customer's click.",
      "Sign in with a verified email: login runs through Auth0, and accounts with unverified or throwaway emails are refused.",
      "Hand over with proof: the renter uploads a photo at pickup and at return, and the admin checks the return before closing the order.",
      "Track the gear: with the renter's consent at checkout, a GPS tracker records the route only while the gear is out, shown on a live map for the admin.",
    ],
    outcome:
      "Built in nine prototype rounds and live on its own domain. All 20 functional test scenarios passed, from login and payment to photo proof and access control. When Midtrans refused production QRIS, I switched the whole payment flow to DOKU. GPS tracking was tested with a route simulator and a phone, not yet with a physical tracker.",
    art: { bg: "#111111", fg: "#D7F55A", shape: "circle" },
  },

  /* ─── 3D ─── */
  {
    slug: "cplus-serum-render",
    title: "CPlus+ Serum Render",
    category: "3D",
    type: "Product Render",
    role: "3D Artist",
    description:
      "A 3D product visualization of the CPlus+ serum: amber glass bottle, peach label and a floating dropper, lit like a studio shoot with soft window shadows. CPlus+ is a practice brand made for a class; I designed its label too.",
    tools: ["Blender"],
    year: 2025,
    cover: img("cplus-3d"),
    challenge: "Show a small skincare bottle so it feels premium and real before the product exists, and give the brand images it can use on a website, ads and social posts.",
    process: [
      "Modeling: bottle, cap and glass dropper built to real proportions, with the label wrapped on as a texture.",
      "Materials: tinted amber glass, a soft-touch label and a glossy black rubber bulb.",
      "Lighting: one key light through a window-blind shape for long diagonal shadows, so the bottle reads clearly on a plain wall.",
      "Variations: a cool grey set and a warm beige set from the same scene, then a laptop mockup to show the render in use.",
    ],
    outcome: "A small set of hero renders in two moods, ready for a product page, ads and the brand's social feed.",
    art: { bg: "#EDEDED", fg: "#111111", shape: "cube" },
  },
  {
    slug: "interior-renders",
    title: "3D Interior Renders",
    category: "3D",
    type: "3D Modeling",
    role: "3D Artist",
    // TO CONFIRM: context (likely the Environment & Interior Design course)
    description:
      "Three interior spaces modeled and rendered in Blender: a teal kitchen with a breakfast bar, a bright study with tall windows, and a music and work bedroom shown in two design versions. Cutaway views show each layout at once.",
    tools: ["Blender"],
    year: 2025,
    cover: "/projects/interior/01-kitchen.webp",
    gallery: [
      "/projects/interior/02-kitchen-counter.webp",
      "/projects/interior/03-kitchen-cutaway.webp",
      "/projects/interior/04-study-cutaway.webp",
      "/projects/interior/05-study-daylight.webp",
      "/projects/interior/06-bedroom-mint.webp",
      "/projects/interior/07-bedroom-dark.webp",
    ],
    challenge: "Make a room feel lived-in and believable from a plan alone.",
    process: [
      "Layout: block out each room to real furniture sizes before adding detail.",
      "Cutaways: open isometric views that show the whole floor plan and how people move through it.",
      "Materials: wood, fabric, metal and painted walls chosen to give each room its own mood.",
      "Lighting: daylight through the windows for the study, and warm wall lamps for the bedroom.",
    ],
    outcome: "Three rooms, each with its own mood, showing modeling, lighting and material work beyond product renders.",
    art: { bg: "#1C1C1C", fg: "#FFFFFF", shape: "cube" },
  },
  {
    slug: "max11-hall-layout",
    title: "MAX 11 Exhibition Hall Layout",
    category: "3D",
    type: "3D Modeling",
    role: "3D Artist",
    year: 2025,
    description:
      "A 3D layout of the hall I modeled in Blender to plan Media Art Exhibition 11, the event I chaired: the stage and screen, audience seating, exhibition booths and table rows, shown from four camera angles.",
    tools: ["Blender"],
    cover: "/projects/max11-hall/01-stage-view.webp",
    gallery: [
      "/projects/max11-hall/02-top-view.webp",
      "/projects/max11-hall/03-seating.webp",
      "/projects/max11-hall/04-booths.webp",
    ],
    art: { bg: "#1C1C1C", fg: "#FFFFFF", shape: "cube" },
  },
  {
    slug: "perfume-3d-animation",
    title: "Perfume 3D Render",
    category: "3D",
    type: "3D Product Render",
    description:
      "Product renders of a glass perfume bottle: hard window light, a studio front view, a wood table and a scene among tropical plants.",
    tools: ["Blender"],
    year: 2025,
    cover: "/projects/perfume/01-hard-light.webp",
    gallery: [
      "/projects/perfume/02-front.webp",
      "/projects/perfume/03-wood-table.webp",
      "/projects/perfume/04-studio-grey.webp",
      "/projects/anim-perfume.webp",
    ],
    art: { bg: "#111111", fg: "#D7F55A", shape: "cube" },
  },
  {
    slug: "bottle-3d-animation",
    title: "Bottle 3D Render",
    category: "3D",
    type: "3D Product Render",
    description: "Product renders of labelled glass bottles: three together in a moody, low-key setup, and one against a grey curtain.",
    tools: ["Blender"],
    year: 2025,
    cover: img("anim-bottles"),
    gallery: ["/projects/bottle/01-curtain.webp"],
    art: { bg: "#111111", fg: "#FFFFFF", shape: "stripes" },
  },

  {
    slug: "pijar-bottle-animation",
    result: "A finished 250-frame product animation you can play here.",
    title: "PIJAR Bottle 3D Animation",
    category: "3D",
    type: "3D Animation",
    description:
      "Product animation for a PIJAR drink bottle with a gold cap and batik-style wrap. The bottle hops along the PIJAR letters and drops into place as the J, rendered in Blender as a 250-frame sequence.",
    tools: ["Blender"],
    year: 2026,
    cover: "/projects/pijar/cover.webp",
    video: "/videos/pijar-bottle.mp4",
    gallery: [
      "/projects/pijar/frame-0060.webp",
      "/projects/pijar/frame-0120.webp",
    ],
    art: { bg: "#EDEDED", fg: "#111111", shape: "cube" },
  },

  {
    slug: "paper-robot-model",
    title: "Paper Robot Model",
    category: "3D",
    type: "Papercraft",
    description:
      "A red armoured robot with a shield, made entirely from paper. I cut, folded and assembled every part by hand from an existing papercraft template, so the build is mine and the robot design is not.",
    tools: ["Paper"],
    year: 2022,
    cover: "/projects/papercraft/01-front-back.webp",
    art: { bg: "#EDEDED", fg: "#111111", shape: "cube" },
  },

  /* ─── Games ─── */
  {
    slug: "outbreak-last-hospital",
    title: "Outbreak: Last Hospital",
    category: "Games",
    type: "2D Platformer",
    role: "Game Designer",
    client: "Campus project · Team of 2",
    year: 2026,
    description:
      "A 2D pixel-art climbing game made in Unity. A toxic fog rises through a ruined city, and the player jumps from platform to platform to reach the helicopter on top of the last hospital. I was the game designer; Christian Pieter was the programmer. The backgrounds and buttons were generated with AI; the rest of the art is handmade.",
    tools: ["Unity"],
    cover: "/projects/outbreak/cover.webp",
    video: "/videos/outbreak-gameplay.mp4",
    gallery: ["/projects/outbreak/01-character-ui.webp"],
    challenge: "Make a short climb feel tense without enemies or combat, so the pressure comes only from the fog below and the next jump above.",
    process: [
      "Core loop: read the next platform, jump, land safely, stay above the fog.",
      "Pressure: the fog starts after a few seconds and slowly speeds up, and there are no checkpoints.",
      "Hazards: moving platforms, platforms that collapse and gusts of wind appear more often the higher the player climbs.",
      "Relief: power-ups give a short speed boost or slow the fog down.",
    ],
    outcome: "A playable game with a new platform layout on every run, a progress score and a best time to beat.",
    art: { bg: "#120B3A", fg: "#6BFF2A", shape: "grid" },
  },
  {
    slug: "lantai-b3-vr",
    title: "Lantai B3 VR",
    category: "Games",
    type: "VR Game",
    role: "Game Designer & Developer",
    client: "Campus project · Solo",
    year: 2026,
    description:
      "A first-person VR horror game for phones, set in an underground car park. The player explores level B3 by flashlight, reads notes, finds an access card in the electrical room and uses it to open the security room, while the battery runs down. I made the whole game on my own.",
    tools: ["Unity"],
    cover: "/projects/lantai-b3-vr/cover.webp",
    gallery: [
      "/projects/lantai-b3-vr/01-parking-entrance.webp",
      "/projects/lantai-b3-vr/02-level-b3.webp",
      "/projects/lantai-b3-vr/03-electrical-room.webp",
      "/projects/lantai-b3-vr/04-security-room.webp",
    ],
    process: [
      "Platform: Unity 2019 with the Google VR SDK, played on a phone inside a cardboard headset.",
      "Light: the level stays dark, so the flashlight decides what the player sees.",
      "Guidance: the current goal stays in view, and blue rings on the floor mark the path.",
    ],
    art: { bg: "#0D0F12", fg: "#F2C230", shape: "grid" },
  },

  /* ─── Video ─── */
  {
    slug: "cinematic",
    title: "Cinematic",
    category: "Video & Motion",
    type: "Cinematic",
    description:
      "Two short films of everyday Jakarta. \"Brand New Day\" is a morning at home and out in the city, shot on an iPhone and graded in teal and orange. \"Motorbikes after dark\" sets word-by-word captions over a night at the petrol station.",
    tools: ["DaVinci Resolve"],
    year: "2023–2026",
    cover: "/projects/clips/brand-new-day.webp",
    clips: [clip("brand-new-day", "Brand New Day, Jakarta"), clip("motorbikes-after-dark", "Motorbikes after dark")],
    art: { bg: "#CFEAF9", fg: "#111111", shape: "type", glyph: "▶" },
  },
  {
    slug: "short-form-edits",
    title: "Short-Form Social Edits",
    category: "Video & Motion",
    type: "Short-Form Video",
    description:
      "Quick edits for social feeds: a vertical Valorant montage made for TikTok, a vertical scooter film with natural light and a clean grade, and a nine-second sequence that zooms out of one photo into the next.",
    tools: ["DaVinci Resolve"],
    year: 2026,
    cover: "/projects/clips/short-form-cover.webp",
    clips: [clip("valorant-tiktok", "Valorant montage for TikTok"), clip("scooters-vertical", "Scooters, vertical film"), clip("photo-zoom", "Photo-to-photo zoom")],
    art: { bg: "#D7F55A", fg: "#111111", shape: "type", glyph: "▶" },
  },
  {
    slug: "video-clip",
    title: "Music Video Clip",
    role: "On-Screen Talent & Video Editor",
    category: "Video & Motion",
    type: "Video Clip",
    description: "Music video clip with green-screen compositing, produced for an Audio Video course.",
    tools: ["Premiere Pro", "After Effects"],
    year: 2025,
    ...yt("QCOujBVI4D0", "video-clip"),
    art: { bg: "#EDEDED", fg: "#111111", shape: "type", glyph: "▶" },
  },
  {
    slug: "clip-edit",
    title: "Rainbow Six Siege Edit",
    role: "Video Editor",
    category: "Video & Motion",
    type: "Clip Edit",
    description: "Fast-paced Rainbow Six Siege gameplay montage with kinetic typography and effects.",
    tools: ["After Effects", "Premiere Pro"],
    year: 2025,
    ...yt("NRnLSAn3gOI", "clip-edit"),
    art: { bg: "#D7F55A", fg: "#111111", shape: "type", glyph: "▶" },
  },
  {
    slug: "audio-video-project",
    title: "Audio Video Project",
    role: "Videographer & Video Editor",
    category: "Video & Motion",
    type: "Video Production",
    description: "Coursework video for an Audio Video class, shot and edited from start to finish.",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    year: 2025,
    ...yt("70dALychgaw", "audio-video-project"),
    art: { bg: "#111111", fg: "#D7F55A", shape: "type", glyph: "▶" },
  },
  {
    slug: "blender-3d-animation",
    title: "3D Animation in Blender",
    category: "Video & Motion",
    type: "3D Animation",
    description: "3D animation modeled, lit, animated and rendered in Blender.",
    tools: ["Blender"],
    year: 2025,
    ...yt("z-Byi1B2SuI", "blender-3d-animation"),
    art: { bg: "#CFEAF9", fg: "#111111", shape: "cube" },
  },
  {
    slug: "uas-2d-animation",
    title: "2D Action Animation",
    category: "Video & Motion",
    type: "2D Animation",
    year: 2024,
    description:
      "Frame-by-frame 2D action animation made as a final project: original characters, an aura power-up, energy slashes and dramatic close-ups, drawn in Clip Studio Paint, animated in Animate and finished in Premiere Pro.",
    tools: ["Clip Studio Paint", "Animate", "Premiere Pro"],
    cover: "/projects/uas-animation/cover.webp",
    video: "/videos/uas-2d-animation.mp4",
    art: { bg: "#FFFFFF", fg: "#111111", shape: "blob" },
  },

  {
    slug: "baznas-rakornas-grand-awards",
    headline: "One key visual, from the LED stage to the door signs",
    decisions: [
      {
        title: "Drop the gate and the exhibition",
        steps: [
          ["We planned", "a large welcome gate and an exhibition about the journey of zakat."],
          ["It didn't fit because", "it got in the way of the guest flow. Many guests were older and would rather rest in their rooms than walk around."],
          ["So we", "dropped both."],
          ["The result:", "the branding went where guests already were: the stage, the press area and the signs on their way."],
        ],
        image: "/projects/rakornas/02-ballroom-signage.webp",
      },
      { title: "One visual for every format", text: "Stage screens, speaker title cards, press backdrop and X-banners all come from the same key visual.", image: "/projects/rakornas/05-led-menag.webp" },
      { title: "One contact point", text: "Logistics and sponsor requests came through me, so the six of us worked from one list of requirements.", image: "/projects/rakornas/01-press-backdrop.webp" },
    ],
    result: "One key visual in use on stage, press, X-banners and signs at a three-day national event.",
    title: "Rakornas & Grand BAZNAS Awards 2026",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Person in Charge, Branding · Graphic Designer",
    type: "Event Branding",
    highlight: {
      role: "Person in Charge, Branding · Team of 6",
      when: "Jakarta · 13–15 October 2026",
      text: "I was in charge of a six-person branding team for BAZNAS's National Coordination Meeting and awards. We carried one key visual from the main LED stage to the speaker title cards, press backdrop, X-banners and venue signs.",
      photos: ["/projects/rakornas/05-led-menag.webp", "/projects/rakornas/01-press-backdrop.webp", "/projects/rakornas/02-ballroom-signage.webp"],
    },
    description: "Event branding for BAZNAS's National Coordination Meeting and Grand BAZNAS Awards 2026 (Jakarta, 13–15 October 2026), themed \"Konsolidasi Zakat Indonesia yang Produktif dan Berdampak\". The key visual was rolled out across the main LED stage screens, speaker title cards, press-conference backdrop, X-banners and venue signage.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    cover: "/projects/rakornas/cover.webp",
    gallery: [
      "/projects/rakornas/01-press-backdrop.webp",
      "/projects/rakornas/02-ballroom-signage.webp",
      "/projects/rakornas/03-led-ketua.webp",
      "/projects/rakornas/04-led-mpr.webp",
      "/projects/rakornas/05-led-menag.webp",
      "/projects/rakornas/06-led-menko.webp",
      "/projects/rakornas/07-xbanner-mc.webp",
      "/projects/rakornas/08-xbanner-mc-2.webp",
      "/projects/rakornas/09-plaque.webp",
      "/projects/rakornas/10-front-row.webp",
    ],
    challenge:
      "In my sixth month at BAZNAS, my supervisor chose me to lead the branding team, although I was still one of the newer people there. I had to improvise to meet every requirement. I never introduced myself as the leader, but whenever someone needed one, I answered.",
    process: [
      "Team: I split the design work between the six of us and took about 40% of the designs myself.",
      "One contact point: logistics and sponsor requests came through me, and my team came to me first when something went wrong.",
      "Committee and sponsors: I agreed the requirements with the committee chair and the sponsor team.",
      "Hotel: I checked sizes with the venue team, and what could and could not be installed.",
      "Logistics: I agreed with the team where each of our designs would be placed.",
      "Video and streaming: I aligned the LED backdrops and the YouTube thumbnails with the crew.",
    ],
    art: { bg: "#111111", fg: "#D7F55A", shape: "circle", glyph: "GBA" },
  },
  {
    slug: "baznas-iconz",
    headline: "Ten years of a conference in one mark",
    decisions: [
      { title: "Three ideas, one shape", text: "The number 10, a rising chart and a globe-like ring merge, so the theme is visible in the mark itself.", image: "/projects/iconz/08-logo-philosophy.webp" },
      { title: "Plan for every background", text: "Horizontal and vertical lockups, each in full color and negative.", image: "/projects/iconz/06-logo-negative.webp" },
      { title: "Same mark, screen to door", text: "The identity runs from the conference website to the stage, registration desk and room signs.", image: "/projects/iconz/12-registration.webp" },
    ],
    result: "Logo, website and venue visuals in use at the conference with IPB University.",
    title: "ICONZ 10: International Conference on Zakat",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Person in Charge, Branding · Logo, Identity & Website Design",
    type: "Event Branding · Website",
    highlight: {
      role: "Person in Charge, Branding · Team of 3",
      when: "IPB University, Bogor · 2–3 December 2026",
      text: "I was in charge of a three-person branding team for the 10th International Conference on Zakat, and designed its logo, identity and website. The same mark runs from the call for papers to the stage, registration desk and room signs.",
      photos: ["/projects/iconz/13-press.webp", "/projects/iconz/05-logo.webp", "/projects/iconz/12-registration.webp"],
    },
    description:
      "Logo, visual identity and website design for the 10th International Conference on Zakat (ICONZ 10), an international forum hosted by BAZNAS RI with IPB University. The identity runs across the conference website, call-for-papers poster, stage and venue visuals and digital materials.",
    tools: ["Figma", "Illustrator", "Photoshop"],
    year: 2026,
    link: "https://iconz.baznas.go.id/id",
    cover: "/projects/iconz/cover.webp",
    gallery: [
      "/projects/iconz/05-logo.webp",
      "/projects/iconz/06-logo-negative.webp",
      "/projects/iconz/07-logo-vertical.webp",
      "/projects/iconz/08-logo-philosophy.webp",
      "/projects/iconz/01-home-hero.webp",
      "/projects/iconz/02-background.webp",
      "/projects/iconz/03-conference.webp",
      "/projects/iconz/04-paper-submission.webp",
      "/projects/iconz/09-event-stage.webp",
      "/projects/iconz/12-registration.webp",
      "/projects/iconz/11-room-sign.webp",
      "/projects/iconz/13-press.webp",
      "/projects/iconz/14-journal-launch.webp",
      "/projects/iconz/15-outlook-signing.webp",
      "/projects/iconz/10-team.webp",
    ],
    challenge: "One clear mark for a long, layered theme.",
    process: [
      "Started from the theme: From Local Impact to Global Solidarity, The Future of Zakat and Philanthropy in Strengthening Socio-Economic Resilience.",
      "Rising bars inside the mark trace the path from local impact to stronger socio-economic resilience.",
      "A globe-like ring sweeping around the chart stands for global solidarity and the future of zakat.",
      "The number 10 marks a decade of ICONZ: the 1, the ring and the growth chart merge into one shape.",
      "Built horizontal and vertical lockups with full-color and negative versions, then carried the identity into the website, call-for-papers poster and event visuals.",
    ],
    art: { bg: "#CFEAF9", fg: "#111111", shape: "arch", glyph: "IZ" },
  },
  {
    slug: "baznas-lumbung-pangan",
    title: "Lumbung Pangan BAZNAS",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Graphic Designer",
    type: "Program Branding",
    description:
      "Program branding for Lumbung Pangan BAZNAS, BAZNAS's food security program, shown here at the Panen Raya corn harvest in East Lombok: event backdrop, roll-up banners, farmer shirts and the symbolic aid board, all in one green identity.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    cover: "/projects/lumbung/02-farmers-group.webp",
    gallery: [
      "/projects/lumbung/01-harvest-officials.webp",
      "/projects/lumbung/02-farmers-group.webp",
      "/projects/lumbung/03-farmers-corn.webp",
      "/projects/lumbung/04-field-talk.webp",
      "/projects/lumbung/05-harvest.webp",
      "/projects/lumbung/06-handover.webp",
      "/projects/lumbung/07-speech.webp",
    ],
    outcome: "Panen Raya Lumbung Pangan BAZNAS, East Lombok (23 April 2026): 50 hectares of corn, 32 farmers in the program and Rp941 million in zakat-funded support.",
    art: { bg: "#D7F55A", fg: "#111111", shape: "grid", glyph: "LP" },
  },

  {
    slug: "baznas-membasuh-luka-palestina",
    headline: "Aid labels and banners, used on the ground in Gaza",
    highlight: {
      role: "Graphic Designer",
      when: "BAZNAS RI · 2026",
      text: "I designed the Qurbani can label, roll-up banners, donor cards and Ramadan food-package labels for BAZNAS's humanitarian aid for Palestine.",
      photos: ["/projects/palestine/02-can-handover.webp", "/projects/palestine/03-beneficiary-cans.webp", "/projects/palestine/07-ramadan-food-packages.webp"],
    },
    result: "Labels and banners used on the ground in Gaza.",
    title: "Membasuh Luka Palestina",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Graphic Designer",
    type: "Program Branding",
    description:
      "Program branding for Membasuh Luka Palestina, BAZNAS's humanitarian aid for Palestine: the BAZNAS for Palestine Qurbani can label, roll-up banners, donor cards and Ramadan food-package labels, used on the ground in Gaza.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    cover: "/projects/palestine/01-can-distribution.webp",
    gallery: [
      "/projects/palestine/00-can-label.webp",
      "/projects/palestine/01-can-distribution.webp",
      "/projects/palestine/02-can-handover.webp",
      "/projects/palestine/03-beneficiary-cans.webp",
      "/projects/palestine/04-banner-family.webp",
      "/projects/palestine/05-banner-handover.webp",
      "/projects/palestine/06-banner-portrait.webp",
      "/projects/palestine/07-ramadan-food-packages.webp",
    ],
    art: { bg: "#111111", fg: "#FFFFFF", shape: "stripes", glyph: "MLP" },
  },
  {
    slug: "baznas-kurban-berkah-berdayakan-desa",
    result: "Labels, banner, sign and aprons in use at the factory.",
    title: "Kurban Berkah Berdayakan Desa",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Graphic Designer",
    type: "Packaging · Program Branding",
    description:
      "Can label, roll-up banner, standing sign and aprons for Kurban Berkah Berdayakan Desa, the BAZNAS program that turns kurban meat into 200 g cans so it keeps longer and reaches further. The label carries the program story, three clear benefits, and the halal and food-safety marks. All of it is shown here in use at the factory.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    cover: "/projects/kbbd/01-can-label.webp",
    gallery: [
      "/projects/kbbd/02-production-line.webp",
      "/projects/kbbd/03-factory-sign.webp",
      "/projects/kbbd/04-boxes-ready.webp",
    ],
    art: { bg: "#C8161D", fg: "#FFFFFF", shape: "stripes", glyph: "KBBD" },
  },
  {
    slug: "baznas-office-branding",
    title: "BAZNAS Office Branding",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Graphic Designer",
    type: "Office Branding",
    description:
      "Environmental branding for the BAZNAS RI head office, refreshed through the year: seasonal lobby arch panels (Ramadan, Eid, Independence Day), street banners, wall signage and posters, waste-bin labels and event backdrops, all on the same green pattern system.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    cover: "/projects/office/01-lobby-ramadan.webp",
    gallery: [
      "/projects/office/01-lobby-ramadan.webp",
      "/projects/office/02-lobby-independence.webp",
      "/projects/office/03-lobby-idulfitri.webp",
      "/projects/office/04-lobby-install.webp",
      "/projects/office/05-banner-81.webp",
      "/projects/office/06-banner-jakarta.webp",
      "/projects/office/07-wall-signage.webp",
      "/projects/office/08-waste-bins.webp",
      "/projects/office/09-lift-poster.webp",
      "/projects/office/10-kurban-backdrop.webp",
      "/projects/office/11-pos-mudik.webp",
      "/projects/office/12-halal-bihalal.webp",
    ],
    art: { bg: "#CFEAF9", fg: "#111111", shape: "cube", glyph: "HQ" },
  },
  {
    slug: "baznas-website-uiux",
    headline: "Paying zakat comes first, across 91 redesigned pages",
    decisions: [
      {
        title: "Redesign around new programs",
        steps: [
          ["We had", "a first structure and look for the site."],
          ["It had to change because", "BAZNAS moved to 13 new programs, and new leadership brought new policies."],
          ["So I", "reworked the flow, added buttons the donor services team asked for, and matched the look to the brand manual."],
          ["The result:", "all 13 programs sit first in the menu, with paying zakat always one click away."],
        ],
        image: "/projects/baznas-web/01-home-hero.webp",
      },
      { title: "Lead with paying zakat", text: "The homepage opens with the two things most visits are for: paying zakat and finding a program.", image: "/projects/baznas-web/03-pay-zakat.webp" },
      { title: "Show where the money goes", text: "A live distribution dashboard and a program map put the reach of each program on the homepage.", image: "/projects/baznas-web/02-home-map.webp" },
    ],
    highlight: {
      role: "UI/UX & Graphic Designer",
      when: "BAZNAS RI · 2026 · Figma design",
      text: "I redesigned the official BAZNAS website: the homepage, zakat education, program news and the full payment flow, from choosing a zakat type to picking a payment method.",
      photos: ["/projects/baznas-web/03-pay-zakat.webp", "/projects/baznas-web/04-payment-method.webp", "/projects/baznas-web/05-zakat-calculator.webp"],
    },
    result: "91 desktop pages with full zakat payment flows and one component set.",
    title: "BAZNAS Website 2.0 Redesign",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "UI/UX & Graphic Designer",
    type: "Website UI/UX · Rebrand",
    description:
      "Rebranding and UI/UX redesign of the official BAZNAS RI website, designed in Figma: 91 desktop pages covering the homepage, zakat payments, zakat education, programs and their reach, news and public information.",
    tools: ["Figma"],
    year: 2026,
    cover: "/projects/baznas-web/cover.webp",
    gallery: [
      "/projects/baznas-web/00-before-after.webp",
      "/projects/baznas-web/01-home-hero.webp",
      "/projects/baznas-web/02-home-map.webp",
      "/projects/baznas-web/03-pay-zakat.webp",
      "/projects/baznas-web/04-payment-method.webp",
      "/projects/baznas-web/05-zakat-calculator.webp",
      "/projects/baznas-web/06-about-zakat.webp",
      "/projects/baznas-web/07-program-news.webp",
      "/projects/baznas-web/08-home-full.webp",
    ],
    challenge: "Make paying zakat and finding programs the first thing anyone can do.",
    process: [
      "Restructured the content into clear sections: Zakat, Programs, News & Information, About BAZNAS and the BAZNAS network.",
      "Designed a homepage that leads with paying zakat and exploring programs, plus a live distribution dashboard and a map of the BAZNAS program network.",
      "Built payment flows for zakat, infak, sedekah, fidyah and online kurban, with a zakat calculator, payment methods, virtual accounts, bank transfer info and payment confirmation.",
      "Designed 14 program pages and 13 distribution-map pages that show where each program reaches.",
      "Created reusable components (navbar, footer, 26 button variants, dropdowns and pop-ups) to keep every page consistent.",
    ],
    outcome: "91 desktop pages for the new BAZNAS website.",
    art: { bg: "#111111", fg: "#D7F55A", shape: "grid", glyph: "UX" },
  },
  {
    slug: "baznas-plaques",
    result: "Presented to guests at Rakornas 2026 and other official meetings.",
    title: "BAZNAS & ICONZ 10 Plaques",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Graphic Designer",
    type: "Plaque Design",
    description:
      "Two plaques designed for BAZNAS RI. The gold BAZNAS plaque pairs the emblem and a hadith with wood-texture pattern corners, and is presented to guests and partners. The ICONZ 10 plaque is a gold plate in an A4 frame, with a production guide for the frame, the exact sizes, and the raised and engraved areas.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    cover: "/projects/plaque/cover.webp",
    gallery: [
      "/projects/plaque/01-handover-event.webp",
      "/projects/plaque/02-handover-guest.webp",
      "/projects/plaque/03-iconz-plaque.webp",
      "/projects/plaque/04-baznas-plaque.webp",
      "/projects/plaque/05-iconz-frame-guide.webp",
      "/projects/plaque/06-iconz-engraving-guide.webp",
    ],
    wide: ["/projects/plaque/05-iconz-frame-guide.webp", "/projects/plaque/06-iconz-engraving-guide.webp"],
    art: { bg: "#E8C766", fg: "#111111", shape: "arch", glyph: "PLQ" },
  },
  {
    slug: "baznas-daily-design",
    title: "Daily Design for BAZNAS",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Graphic Designer",
    type: "Daily Design",
    description:
      "Day-to-day visual production for BAZNAS RI: infographics, greeting and leadership posters, event and speaker posters, twibbons, story thumbnails and ambulance livery, all inside the BAZNAS brand system.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    cover: "/projects/daily/01-infographic-balai-ternak.webp",
    gallery: [
      "/projects/daily/01-infographic-balai-ternak.webp",
      "/projects/daily/02-muharram.webp",
      "/projects/daily/03-independence-day.webp",
      "/projects/daily/04-muktamar-chairman.webp",
      "/projects/daily/05-muktamar-leaders.webp",
      "/projects/daily/06-inauguration-east-java.webp",
      "/projects/daily/07-iconz-speakers.webp",
      "/projects/daily/08-bpjs-socialization.webp",
      "/projects/daily/09-twibbon-81.webp",
      "/projects/daily/10-papua-thumbnail.webp",
      "/projects/daily/11-ambulance-luxio.webp",
      "/projects/daily/12-ambulance-hiace.webp",
    ],
    art: { bg: "#EDEDED", fg: "#111111", shape: "type", glyph: "LED" },
  },
];
