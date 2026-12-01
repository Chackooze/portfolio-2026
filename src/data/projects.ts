/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECT LIST
 *  Adding a project = adding one object to the `projects` array.
 *  No component changes needed.
 *
 *  Images: put files in /public/projects/<slug>/ and fill in `cover`
 *  and `gallery`. If `cover` is empty, the site renders an automatic
 *  placeholder composition (colour + shape) so the layout stays tidy.
 *
 *  `featured: true` → shown large in "Selected Works".
 *  Array order = display order. The asymmetric layout is automatic.
 *
 *  All projects below are EXAMPLES — replace titles, descriptions,
 *  and images with your real work.
 * ─────────────────────────────────────────────────────────────
 */

export type Category =
  | "Branding & Visual Identity"
  | "Digital & Interactive Design"
  | "Motion & Video"
  | "Game & Interactive Media"
  | "3D & Character";

export const categories: { name: Category; short: string; items: string[] }[] = [
  { name: "Branding & Visual Identity", short: "Branding", items: ["Logo Design", "Brand Identity", "MSME Rebranding", "Poster & Flyer"] },
  { name: "Digital & Interactive Design", short: "Digital", items: ["Website Design", "Application Design", "UI/UX Design"] },
  { name: "Motion & Video", short: "Motion", items: ["Promotional Video", "Video Editing", "Motion Graphics"] },
  { name: "Game & Interactive Media", short: "Game", items: ["2D Game", "3D Game", "Visual Novel", "Interactive Application"] },
  { name: "3D & Character", short: "3D", items: ["Character Design", "3D Modeling", "3D Animation", "Character Rigging"] },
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
  client?: string;
  category: Category;
  type: string; // sub-category, e.g. "MSME Rebranding"
  year: number;
  role: string;
  description: string;
  tools: string[];
  featured?: boolean;
  cover?: string;
  gallery?: string[];
  video?: string; // YouTube/Vimeo embed URL (optional)
  link?: string; // external link (Behance, itch.io, live site)
  art: Art;
  // Detail page content
  challenge: string;
  process: string[];
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "kopi-teras-rebrand",
    title: "Kopi Teras",
    client: "Local MSME via PT Urus Izin Indonesia",
    category: "Branding & Visual Identity",
    type: "MSME Rebranding",
    year: 2022,
    role: "Logo & Brand Identity",
    description: "Rebrand for a local coffee shop: logo, colour palette, packaging, and promotional materials.",
    tools: ["Illustrator", "Photoshop"],
    featured: true,
    art: { bg: "#111111", fg: "#D7F55A", shape: "circle", glyph: "KT" },
    challenge:
      "The owner needed an identity that looked more professional without losing the warm, familiar feel customers already loved.",
    process: [
      "Short interview with the owner to map the brand's character and target customers.",
      "Explored three logo directions, then refined the chosen one.",
      "Applied it to cups, stickers, menu posters, and Instagram content.",
    ],
    outcome: "A simple identity system the owner can easily reuse for future promotions.",
  },
  {
    slug: "ramadan-campaign",
    title: "Ramadan Campaign Visual",
    client: "BAZNAS RI",
    category: "Branding & Visual Identity",
    type: "Poster & Flyer",
    year: 2026,
    role: "Campaign Visual",
    description: "Campaign key visual and its adaptations for social media, print, and events.",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    featured: true,
    art: { bg: "#CFEAF9", fg: "#111111", shape: "arch" },
    challenge: "One key visual had to work across dozens of formats — from Instagram stories to stage backdrops.",
    process: [
      "Built the key visual and a flexible grid for multiple aspect ratios.",
      "Created templates to speed up daily content production.",
      "Adapted print and event materials to vendor specifications.",
    ],
    outcome: "Consistent campaign visuals across every channel for the full campaign period.",
  },
  {
    slug: "event-booking-app",
    title: "Campus Event App",
    category: "Digital & Interactive Design",
    type: "Application Design",
    year: 2026,
    role: "UI/UX Design",
    description: "Campus event registration and management app with a minimal dark interface.",
    tools: ["Figma", "Flutter"],
    featured: true,
    art: { bg: "#D7F55A", fg: "#111111", shape: "grid" },
    challenge: "Students often missed events because information was scattered across group chats.",
    process: [
      "Mapped the core flow: discover an event, register, get reminded.",
      "Low-fi wireframes, then an interactive prototype in Figma.",
      "Built UI components and design tokens for development.",
    ],
    outcome: "A development-ready prototype with a shorter registration flow.",
  },
  {
    slug: "outbreak-ascent",
    title: "Outbreak Ascent",
    category: "Game & Interactive Media",
    type: "3D Game",
    year: 2026,
    role: "Game Design & Development",
    description: "A vertical evacuation game: climb through a hospital before the toxic fog catches up.",
    tools: ["Unity", "Blender"],
    featured: true,
    art: { bg: "#1C1C1C", fg: "#FFFFFF", shape: "stripes", glyph: "↑" },
    challenge: "Building tension from one simple mechanic: fog that keeps rising.",
    process: [
      "Defined the concept, gameplay loop, and vertical level.",
      "Modeled environment assets in Blender.",
      "Implemented mechanics and UI in Unity.",
    ],
    outcome: "A playable prototype with one complete level.",
  },
  {
    slug: "promo-video-umkm",
    title: "MSME Promo Series",
    client: "PT Urus Izin Indonesia",
    category: "Motion & Video",
    type: "Promotional Video",
    year: 2022,
    role: "Video Editing & Motion",
    description: "A series of short promo videos for MSME clients — vertical format for social media.",
    tools: ["Premiere Pro", "After Effects"],
    featured: true,
    art: { bg: "#EDEDED", fg: "#111111", shape: "type", glyph: "▶" },
    challenge: "Communicating the product and offer in under 30 seconds.",
    process: ["Short storyboards.", "Editing and motion typography.", "Multi-ratio exports."],
    outcome: "Upload-ready videos for each client's Reels and TikTok.",
  },
  {
    slug: "mascot-character",
    title: "Mascot Character",
    category: "3D & Character",
    type: "Character Design",
    year: 2024,
    role: "Character Design · 3D · Rigging",
    description: "A mascot taken from 2D sketches to a rigged, animated 3D model.",
    tools: ["Photoshop", "Blender"],
    featured: true,
    art: { bg: "#CFEAF9", fg: "#111111", shape: "blob" },
    challenge: "The character had to be instantly recognisable both as a flat illustration and in 3D.",
    process: ["Silhouette and expression exploration.", "Modeling & texturing in Blender.", "Rigging and a simple idle animation."],
    outcome: "One consistent character across illustration, stickers, and 3D animation.",
  },
  {
    slug: "rental-kamera-web",
    title: "Lensa — Camera Rental",
    category: "Digital & Interactive Design",
    type: "Website Design",
    year: 2026,
    role: "Web Design & Development",
    description: "A camera rental website with a catalogue, availability calendar, and admin dashboard.",
    tools: ["Figma", "Laravel", "PHP"],
    art: { bg: "#111111", fg: "#FFFFFF", shape: "grid" },
    challenge: "Making stock and rental schedules readable at a glance.",
    process: ["Rental flow research.", "Catalogue and calendar UI design.", "Built with Laravel."],
    outcome: "A working website with a clear rental flow.",
  },
  {
    slug: "visual-novel",
    title: "Short Visual Novel",
    category: "Game & Interactive Media",
    type: "Visual Novel",
    year: 2023,
    role: "Story, Art & Build",
    description: "A short visual novel with branching story and original character art.",
    tools: ["Photoshop", "Unity"],
    art: { bg: "#D7F55A", fg: "#111111", shape: "type", glyph: "“ ”" },
    challenge: "Writing branches that feel meaningful within a short runtime.",
    process: ["Branching script.", "Character and background illustration.", "Interactive build."],
    outcome: "One complete story with three different endings.",
  },
  {
    slug: "annual-report",
    title: "Publication Design",
    client: "BAZNAS RI",
    category: "Branding & Visual Identity",
    type: "Brand Identity",
    year: 2026,
    role: "Layout & Publication",
    description: "Publication layout and institutional communication materials.",
    tools: ["InDesign", "Illustrator"],
    art: { bg: "#CFEAF9", fg: "#111111", shape: "stripes" },
    challenge: "Presenting program data and stories so the public can read them easily.",
    process: ["Editorial grid.", "Infographic design.", "Print file preparation."],
    outcome: "A clean publication consistent with the institution's identity.",
  },
  {
    slug: "roblox-workshop",
    title: "Cozy Workshop",
    category: "Game & Interactive Media",
    type: "3D Game",
    year: 2026,
    role: "Game Design & Scripting",
    description: "A cosy restoration workshop simulation game on Roblox.",
    tools: ["Roblox Studio", "Blender"],
    art: { bg: "#1C1C1C", fg: "#D7F55A", shape: "cube" },
    challenge: "Making a restoration loop that feels satisfying, not repetitive.",
    process: ["Gameplay loop design.", "Asset modeling.", "Modular scripting and data saving."],
    outcome: "A game prototype with saved progress.",
  },
  {
    slug: "motion-identity",
    title: "Motion Identity",
    category: "Motion & Video",
    type: "Motion Graphics",
    year: 2025,
    role: "Motion Design",
    description: "Logo animation and a motion system for social content.",
    tools: ["After Effects", "Illustrator"],
    featured: true,
    art: { bg: "#111111", fg: "#FFFFFF", shape: "circle", glyph: "MO" },
    challenge: "Giving a static identity its own signature movement.",
    process: ["Motion principles.", "Logo animation.", "Lower-third and transition templates."],
    outcome: "A reusable motion toolkit.",
  },
];
