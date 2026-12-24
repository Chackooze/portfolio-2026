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
    period: "Feb 2026 – Dec 2026",
    summary:
      "In-house Graphic Designer at BAZNAS RI, Indonesia's national zakat agency, turning programs and campaigns into visuals for social media, events, publications and print, on high-visibility deadlines. Person in charge of branding for Rakornas & Grand BAZNAS Awards 2026 (team of 6) and the ICONZ 10 conference (team of 3).",
    scope: [
      "Graphic Design",
      "Event & Campaign Visuals",
      "Digital Content",
      "Branding & Visual Communication",
      "Publication Design",
      "Promotional Materials",
    ],
    related: ["baznas-rakornas-grand-awards", "baznas-iconz"],
  },
  {
    index: "02",
    role: "Graphic Design Intern",
    company: "PT Urus Izin Indonesia",
    employment: "Internship",
    period: "Apr 2022 – Oct 2022",
    summary: "Helped small businesses (MSMEs) rebrand with logos, posters, flyers and short promo videos, tailoring every design to the owner's business and audience.",
    scope: ["Logo Design", "Poster Design", "Flyer Design", "Short Promotional Videos"],
    note: "Every business had different visual needs, so each design process was tailored to the client's character and goals.",
  },
  {
    index: "01",
    role: "Freelance Designer",
    company: "Independent",
    employment: "Freelance",
    period: "2020 – Present",
    summary: "Independent client work since 2020 (characters, posters, logos, video, animation and mockups), handling briefs, revisions and delivery end to end.",
    scope: ["Character Design", "Poster Design", "Logo Design", "Audio & Video", "Animation", "Mockup"],
    related: ["poster-series", "character-drawings"],
  },
];

export const education = [
  { school: "Politeknik Negeri Media Kreatif", program: "Multimedia Engineering Technology", period: "2023 – Present" },
  { school: "State Vocational High School 50 Jakarta", program: "Multimedia", period: "2020 – 2023" },
];

export const organisations = [
  { role: "Event Chair", org: "Media Art Exhibition 11 (2025)" },
  { role: "Field Coordinator", org: "IMEDIA 2025, Multimedia Student Association" },
  { role: "Staff, Research & Development", org: "Student Association" },
];

export const toolGroups: { group: string; tools: string[]; use: string }[] = [
  { group: "Design", tools: ["Photoshop", "Illustrator", "Figma", "Canva"], use: "Branding, posters, layout, UI" },
  { group: "Illustration", tools: ["Clip Studio Paint"], use: "Character design & drawing" },
  { group: "Video & Motion", tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"], use: "Editing, motion, color grading" },
  { group: "3D & Game", tools: ["Blender", "Unity", "Unreal Engine"], use: "Modeling, rendering, animation" },
  { group: "Development", tools: ["HTML", "CSS", "JavaScript", "PHP", "Laravel"], use: "Web design & build" },
];
