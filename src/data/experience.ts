export type Experience = {
  index: string;
  role: string;
  company: string;
  employment: "Full-time" | "Internship" | "Freelance";
  period: string;
  summary: string;
  scope: string[];
  note?: string;
  // Related project slugs (from projects.ts) shown as work documentation
  related?: string[];
};

export const experiences: Experience[] = [
  {
    index: "03",
    role: "Graphic Designer",
    company: "BAZNAS RI (Head Office)",
    employment: "Full-time",
    period: "Feb 2026 — Dec 2026",
    summary:
      "Graphic Designer on staff at BAZNAS RI, Indonesia's national zakat agency, producing visual communication for campaigns, events, publications, and digital channels.",
    scope: [
      "Graphic Design",
      "Event & Campaign Visuals",
      "Digital Content",
      "Branding & Visual Communication",
      "Publication Design",
      "Promotional Materials",
    ],
    related: ["ramadan-campaign", "annual-report"],
  },
  {
    index: "02",
    role: "Graphic Design Intern",
    company: "PT Urus Izin Indonesia",
    employment: "Internship",
    period: "Apr 2022 — Oct 2022",
    summary: "Supported the rebranding of small businesses (MSMEs) that came to the company needing visual design.",
    scope: ["Logo Design", "Poster Design", "Flyer Design", "Short Promotional Videos"],
    note: "Every business had different visual needs, so each design process was tailored to the client's character and goals.",
    related: ["kopi-teras-rebrand", "promo-video-umkm"],
  },
  {
    index: "01",
    role: "Freelance Designer",
    company: "Independent",
    employment: "Freelance",
    period: "2020 — Present",
    summary: "Handling a wide range of creative projects independently and collaborating with clients from different fields.",
    scope: ["Logo & Branding", "Character Design", "Graphic Design", "Video Editing", "Visual Content"],
    related: ["mascot-character", "motion-identity"],
  },
];

export const toolGroups: { group: string; tools: string[]; use: string }[] = [
  { group: "Design", tools: ["Photoshop", "Illustrator", "InDesign", "Figma"], use: "Identity, layout, publication, UI" },
  { group: "Video & Motion", tools: ["Premiere Pro", "After Effects"], use: "Editing, motion graphics, promos" },
  { group: "3D & Game", tools: ["Blender", "Unity", "Unreal Engine"], use: "Modeling, rigging, game prototypes" },
  { group: "Development", tools: ["HTML", "CSS", "JavaScript", "PHP", "Laravel"], use: "Web design & build" },
];
