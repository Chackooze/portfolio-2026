/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECT LIST
 *  Adding a project = adding one object to the `projects` array.
 *  No component changes needed.
 *
 *  Images live in /public/projects/. Use `.webp` (~1600px wide).
 *  `featured: true` → shown large in "Selected Works".
 *  Array order = display order. The asymmetric layout is automatic.
 *
 *  Optional fields (year, client, role, challenge, process, outcome,
 *  gallery, video, link) only appear on the site when filled in.
 * ─────────────────────────────────────────────────────────────
 */

export type Category = "BAZNAS RI" | "Graphic Design" | "Drawing & Illustration" | "UI/UX Design" | "3D" | "Video & Motion";

export const categories: { name: Category; short: string; items: string[] }[] = [
  { name: "BAZNAS RI", short: "BAZNAS", items: ["Event Branding", "Program Branding", "Office Branding", "Website UI/UX", "Daily Design"] },
  { name: "Graphic Design", short: "Design", items: ["Branding", "Poster", "Packaging", "Brochure"] },
  { name: "Drawing & Illustration", short: "Drawing", items: ["Character Design", "Illustration", "Sketch"] },
  { name: "UI/UX Design", short: "UI/UX", items: ["Mobile App", "Web App", "Redesign", "Interactive Learning", "AR App"] },
  { name: "3D", short: "3D", items: ["Product Render", "3D Modeling", "3D Animation"] },
  { name: "Video & Motion", short: "Video", items: ["Cinematic", "Short Movie", "Video Clip", "Clip Edit", "2D Animation"] },
];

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
  year?: number;
  client?: string;
  role?: string;
  featured?: boolean;
  cover?: string;
  gallery?: string[];
  video?: string; // YouTube/Vimeo embed URL
  link?: string; // external link (Behance, YouTube, live site)
  art: Art; // fallback when there is no cover
  challenge?: string;
  process?: string[];
  outcome?: string;
};

const img = (n: string) => `/projects/${n}.webp`;
// YouTube helpers: thumbnail (falls back to hqdefault if maxres is missing) + privacy-friendly embed
const yt = (id: string) => ({
  cover: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  video: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
  link: `https://www.youtube.com/watch?v=${id}`,
});

export const projects: Project[] = [
  /* ─── Graphic Design ─── */
  {
    slug: "brand-promo-collection",
    title: "Brand & Promo Collection",
    category: "Graphic Design",
    type: "Branding · Poster · Packaging",
    description:
      "A selection of brand, poster, and packaging work: Max Verstappen fan posters, the “Laper Ma Bro” food promotion, CPlus+ serum packaging, Souvernirly gift-shop branding, a property brochure for The Royal, and an IMAX Spider-Man poster.",
    tools: ["Photoshop", "Illustrator"],
    cover: img("design-showcase"),
    art: { bg: "#111111", fg: "#D7F55A", shape: "circle" },
  },
  {
    slug: "poster-series",
    title: "Poster & Ad Series",
    category: "Graphic Design",
    type: "Poster · Advertising",
    description:
      "Product and pop-culture posters: Daredevil, Iced Matcha Latte, Puma Speedcat, Fresh Nipis, Pocari Sweat, a Mr. Buns bakery menu, a wireless headphone ad, and a batik pattern study.",
    tools: ["Photoshop", "Illustrator"],
    cover: img("poster-series"),
    art: { bg: "#CFEAF9", fg: "#111111", shape: "arch" },
  },



  /* ─── Drawing ─── */
  {
    slug: "character-drawings",
    title: "Character Drawings",
    category: "Drawing & Illustration",
    type: "Character Design · Illustration",
    description:
      "A collection of 18 drawings made since 2020: fan art, original characters, portraits, marker doodles on paper, pencil studies and rough sketches, all the way to fully rendered digital characters.",
    tools: ["Clip Studio Paint"],
    cover: img("drawing"),
    gallery: [
      "/projects/drawings/01-peni-parker-poster.webp",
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
      "/projects/drawings/15-streetwear-trio.webp",
      "/projects/drawings/16-venom-pencil.webp",
      "/projects/drawings/17-doodle-banner.webp",
      "/projects/drawings/18-graduation-selfie.webp",
    ],
    art: { bg: "#EDEDED", fg: "#111111", shape: "blob" },
  },

  /* ─── UI/UX ─── */
  {
    slug: "campus-ride-food-app",
    title: "Campus Ride & Food App",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    type: "Mobile App",
    description:
      "Mobile app concept for ordering rides and food around the Polimedia campus: home and quick access, live route map, driver chat and calls, order status, and ratings.",
    tools: ["Figma"],
    cover: img("ride-app"),
    art: { bg: "#D7F55A", fg: "#111111", shape: "grid" },
  },
  {
    slug: "aura-ar-art-assistant",
    title: "AURA: AR Art Assistant",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    type: "AR App",
    description:
      "Augmented-reality art assistant for museum exhibitions: browse current exhibitions, scan an artwork, and view its details in AR.",
    tools: ["Figma"],
    cover: img("aura"),
    art: { bg: "#111111", fg: "#FFFFFF", shape: "arch" },
  },
  {
    slug: "visual-novel-lms",
    title: "Visual Novel LMS",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    type: "Interactive Learning",
    description:
      "Pixel-art visual novel learning platform that teaches color theory through dialogue with a teacher character, multiple-choice questions, and assignment uploads.",
    tools: ["Figma"],
    cover: img("visual-novel"),
    art: { bg: "#CFEAF9", fg: "#111111", shape: "type", glyph: "VN" },
  },
  {
    slug: "wattpad-redesign",
    title: "Wattpad Redesign",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    type: "Redesign",
    description: "Dark-mode redesign concept for the Wattpad reading app: onboarding, home, discovery, library, and premium screens.",
    tools: ["Figma"],
    cover: img("wattpad"),
    art: { bg: "#111111", fg: "#D7F55A", shape: "grid" },
  },



  {
    slug: "framerent-camera-rental",
    title: "FrameRent: Camera Rental Web App",
    category: "UI/UX Design",
    featured: true,
    type: "Web App",
    client: "Group project",
    year: 2026,
    description:
      "A PHP web app for renting cameras and film gear: browse the catalog with live stock per date, pick rental dates, pay online in real time through DOKU (QRIS, e-wallet or virtual account), then pick up the gear with an order code once an admin approves it.",
    tools: ["PHP", "DOKU Payment", "Auth0"],
    link: "https://kelompok2rj23b.online/",
    cover: "/projects/framerent/cover.webp",
    gallery: [
      "/projects/framerent/01-landing.webp",
      "/projects/framerent/02-how-it-works.webp",
      "/projects/framerent/03-faq.webp",
      "/projects/framerent/04-login.webp",
    ],
    process: [
      "Pick gear: search the catalog of cameras, lenses, lighting, tripods and grip, with remaining stock shown per item.",
      "Set dates: choose start and end dates, and stock is calculated for exactly those days.",
      "Pay online: checkout runs through DOKU with QRIS, e-wallets or virtual accounts, and the order updates as soon as payment lands.",
      "Pick up: an admin approves the order and the customer shows the order code at pickup.",
    ],
    art: { bg: "#111111", fg: "#D7F55A", shape: "circle" },
  },

  /* ─── 3D ─── */
  {
    slug: "cplus-serum-render",
    title: "CPlus+ Serum Render",
    category: "3D",
    type: "Product Render",
    description: "3D product visualization of the CPlus+ serum bottle and dropper, with studio lighting, shadow play, and a laptop mockup presentation.",
    tools: ["Blender"],
    cover: img("cplus-3d"),
    art: { bg: "#EDEDED", fg: "#111111", shape: "cube" },
  },
  {
    slug: "interior-renders",
    title: "3D Interior Renders",
    category: "3D",
    type: "3D Modeling",
    description: "Interior modeling and rendering: bedrooms, kitchens, living spaces, and staircases with natural and night lighting.",
    tools: ["Blender"],
    cover: img("interior-3d"),
    art: { bg: "#1C1C1C", fg: "#FFFFFF", shape: "cube" },
  },
  {
    slug: "perfume-3d-animation",
    title: "Perfume 3D Animation",
    category: "3D",
    type: "3D Animation",
    description: "Product animation of a perfume bottle set among tropical plants.",
    tools: ["Blender"],
    cover: img("anim-perfume"),
    art: { bg: "#111111", fg: "#D7F55A", shape: "cube" },
  },
  {
    slug: "bottle-3d-animation",
    title: "Bottle 3D Animation",
    category: "3D",
    featured: true,
    type: "3D Animation",
    description: "Product animation of three labelled glass bottles in a moody, low-key setup.",
    tools: ["Blender"],
    cover: img("anim-bottles"),
    art: { bg: "#111111", fg: "#FFFFFF", shape: "stripes" },
  },

  {
    slug: "pijar-bottle-animation",
    title: "PIJAR Bottle 3D Animation",
    category: "3D",
    type: "3D Animation",
    description:
      "Product animation for a PIJAR drink bottle with a gold cap and batik-style wrap. The bottle hops along the PIJAR letters and drops into place as the J, rendered in Blender as a 250-frame sequence.",
    tools: ["Blender"],
    cover: "/projects/pijar/cover.webp",
    video: "/videos/pijar-bottle.mp4",
    gallery: [
      "/projects/pijar/frame-0060.webp",
      "/projects/pijar/frame-0120.webp",
      "/projects/pijar/frame-0200.webp",
    ],
    art: { bg: "#EDEDED", fg: "#111111", shape: "cube" },
  },

  /* ─── Video ─── */
  {
    slug: "cinematic",
    title: "Cinematic",
    category: "Video & Motion",
    type: "Cinematic",
    description: "Cinematic footage of everyday neighborhood scenes, with careful framing, color grading, and pacing.",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    cover: img("cinematic"),
    art: { bg: "#CFEAF9", fg: "#111111", shape: "type", glyph: "▶" },
  },
  {
    slug: "short-movie",
    title: "Short Movie",
    category: "Video & Motion",
    type: "Short Movie",
    description: "A short film shot in an urban parking structure.",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    cover: img("short-movie"),
    art: { bg: "#111111", fg: "#FFFFFF", shape: "type", glyph: "▶" },
  },
  {
    slug: "video-clip",
    title: "Music Video Clip",
    category: "Video & Motion",
    type: "Video Clip",
    description: "Music video clip with green-screen compositing, produced for an Audio Video course.",
    tools: ["Premiere Pro", "After Effects"],
    year: 2025,
    ...yt("QCOujBVI4D0"),
    art: { bg: "#EDEDED", fg: "#111111", shape: "type", glyph: "▶" },
  },
  {
    slug: "clip-edit",
    title: "Rainbow Six Siege Edit",
    category: "Video & Motion",
    type: "Clip Edit",
    description: "Fast-paced Rainbow Six Siege gameplay montage with kinetic typography and effects.",
    tools: ["After Effects", "Premiere Pro"],
    year: 2025,
    ...yt("NRnLSAn3gOI"),
    art: { bg: "#D7F55A", fg: "#111111", shape: "type", glyph: "▶" },
  },
  {
    slug: "audio-video-project",
    title: "Audio Video Project",
    category: "Video & Motion",
    type: "Video Production",
    description: "Coursework video for an Audio Video class, shot and edited from start to finish.",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    year: 2025,
    ...yt("70dALychgaw"),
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
    ...yt("z-Byi1B2SuI"),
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
    title: "Rakornas & Grand BAZNAS Awards 2026",
    category: "BAZNAS RI",
    featured: true,
    client: "BAZNAS RI",
    role: "Graphic Designer",
    type: "Event Branding",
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
    art: { bg: "#111111", fg: "#D7F55A", shape: "circle", glyph: "GBA" },
  },
  {
    slug: "baznas-iconz",
    title: "ICONZ 10: International Conference of Zakat",
    category: "BAZNAS RI",
    featured: true,
    client: "BAZNAS RI",
    role: "Logo, Identity & Website Design",
    type: "Event Branding · Website",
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
    description: "Program branding for Lumbung Pangan BAZNAS, BAZNAS's food security program: visual identity and communication materials.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    art: { bg: "#D7F55A", fg: "#111111", shape: "grid", glyph: "LP" },
  },
  {
    slug: "baznas-balai-ternak",
    title: "Balai Ternak BAZNAS",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Graphic Designer",
    type: "Program Branding",
    description: "Program branding for Balai Ternak BAZNAS, BAZNAS's livestock empowerment program: visual identity and communication materials.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    art: { bg: "#EDEDED", fg: "#111111", shape: "blob", glyph: "BT" },
  },
  {
    slug: "baznas-beasiswa-cendekia",
    title: "Beasiswa Cendekia BAZNAS",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Graphic Designer",
    type: "Program Branding",
    description: "Program branding for Beasiswa Cendekia BAZNAS, BAZNAS's scholarship program: visual identity and campaign materials.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    art: { bg: "#111111", fg: "#FFFFFF", shape: "stripes", glyph: "BC" },
  },
  {
    slug: "baznas-office-branding",
    title: "BAZNAS Office Branding",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Graphic Designer",
    type: "Office Branding",
    description: "Environmental branding for the BAZNAS RI head office, covering the entire building.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    art: { bg: "#CFEAF9", fg: "#111111", shape: "cube", glyph: "HQ" },
  },
  {
    slug: "baznas-website-uiux",
    title: "BAZNAS Website 2.0 Redesign",
    category: "BAZNAS RI",
    featured: true,
    client: "BAZNAS RI",
    role: "UI/UX & Graphic Designer",
    type: "Website UI/UX · Rebrand",
    description:
      "Rebranding and UI/UX redesign of the official BAZNAS RI website, designed in Figma: 91 desktop pages covering the homepage, zakat payments, zakat education, programs and their reach, news and public information.",
    tools: ["Figma"],
    year: 2026,
    cover: "/projects/baznas-web/cover.webp",
    gallery: [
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
    slug: "baznas-daily-design",
    title: "Daily Design for BAZNAS",
    category: "BAZNAS RI",
    client: "BAZNAS RI",
    role: "Graphic Designer",
    type: "Daily Design",
    description: "Day-to-day visual production for BAZNAS RI: LED stage backdrops, posters and YouTube thumbnails.",
    tools: ["Photoshop", "Illustrator"],
    year: 2026,
    art: { bg: "#EDEDED", fg: "#111111", shape: "type", glyph: "LED" },
  },
];

/** Certificates (newest first) — images live in /public/certs/ */
export type Certificate = { slug: string; title: string; role: string; issuer: string; date: string; desc: string; image: string };

const cert = (slug: string, title: string, role: string, issuer: string, date: string, desc: string): Certificate => ({
  slug,
  title,
  role,
  issuer,
  date,
  desc,
  image: `/certs/${slug}.webp`,
});

export const certificates: Certificate[] = [
  cert("max-11-2025", "Media Art Exhibition 11", "Event Chair (Ketua Pelaksana)", "HIMA Multimedia, Politeknik Negeri Media Kreatif", "13–14 Nov 2025",
    "Led the organising committee of the Multimedia department's annual media art exhibition, from planning to the two-day show."),
  cert("imedia-2025", "Introduction of Multimedia (IMEDIA) 2025", "Field Coordinator Division", "Multimedia Student Association", "23–26 Aug 2025",
    "Coordinated on-the-ground activities during the four-day orientation for new Multimedia students."),
  cert("max-1-2024", "Media Art Exhibition 1.0", "Security Division", "HIMA Multimedia", "13–14 Dec 2024",
    "Kept the first Media Art Exhibition running safely and smoothly as part of the security team."),
  cert("igdx-2024", "IGDX Career Webinar: Crack the Code", "Participant", "Ministry of Communication & Informatics × Politeknik Negeri Jakarta", "16 Nov 2024",
    "Career webinar on proven strategies to push a game's store page to the top, part of the Indonesia Game Developer Exchange."),
  cert("sekolah-eksekutif-2024", "Sekolah Eksekutif 2024", "Participant", "BEM PoliMedia Jakarta", "25–26 Oct 2024",
    "Two-day leadership and organisational training run by the student executive board."),
  cert("imedia-2024", "Introduction of Multimedia (IMEDIA) 2024", "Event Division", "Multimedia Student Association", "26–29 Aug 2024",
    "Helped plan and run the programme of the Multimedia department's new-student orientation."),
  cert("amuba-2024", "Aksi Multimedia Berbagi (AMUBA) 2024", "Committee", "Himpunan Multimedia", "18 May 2024",
    "Committee member for the Multimedia association's community charity event."),
  cert("pkl-urus-izin-2022", "Internship Certificate (PKL)", "Graphic Design Intern · Grade A (90–95)", "PT Urus Izin Indonesia", "8 Apr – 8 Oct 2022",
    "Six-month vocational internship from SMK Negeri 50 Jakarta, completed with an A grade."),
];
