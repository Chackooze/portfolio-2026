/**
 * Application links: the same site, introduced for one field.
 *   /         general portfolio
 *   /uiux     UI/UX and product design roles
 *   /graphic  graphic and brand design roles
 *
 * To add a link, add an entry to `focusPages` and run `npm run og` + `npm run release`.
 * Everything not listed here (experience, contact…) is shared by every link.
 */
import { featuredSlugs } from "./projects.ts";
import { disciplines, rotatingWords, site } from "./site.ts";

export type Focus = {
  /** "" = main site, otherwise the address: /<path> */
  path: string;
  title: string;
  /** First line a recruiter reads: one piece of proof. The part between * * is highlighted. */
  proof: string;
  intro: string;
  /** About: "I'm <name>, <aboutRole>" */
  aboutRole: string;
  aboutLead: string;
  aboutText: string;
  /** Selected Works, in this order: the three strongest. Everything else sits behind "More work". */
  featured: string[];
  /** How many of the first featured projects get a large panel (they need `highlight` and `headline` in projects.ts). */
  spotlight: number;
  disciplines: string[];
  rotatingWords: string[];
  showCode: boolean;
  /** Search and link-preview text */
  description: string;
  /** Link-preview image in /public, made by `npm run og` */
  ogImage: string;
};

export const mainFocus: Focus = {
  path: "",
  title: site.title,
  proof: site.proof,
  intro: site.intro,
  aboutRole: "product & multimedia designer",
  aboutLead: "Users first, then pixels.",
  aboutText:
    "I map the user flow, design the screens in Figma and turn them into a clickable prototype. Then I carry the same system into campaign visuals, motion, 3D and video, so the product and its launch look like one brand.",
  featured: featuredSlugs,
  spotlight: 3,
  disciplines,
  rotatingWords,
  showCode: true,
  description:
    "Portfolio of Fabian Ahmad Revindra, a product and multimedia designer from Jakarta: UI/UX and product design, graphic design, motion, video, 3D and event branding.",
  ogImage: "/og-image.png",
};

export const focusPages: Focus[] = [
  {
    path: "uiux",
    title: "UI/UX & Product Designer",
    proof: site.proof,
    intro:
      "A UI/UX and product designer who maps the flow, designs the screens in Figma and can build them too. Recent work: the BAZNAS Website 2.0 redesign and FrameRent, a camera rental web app I designed and developed end to end.",
    aboutRole: "UI/UX & product designer",
    aboutLead: "Users first, then pixels.",
    aboutText:
      "I map the user flow, design the screens in Figma and turn them into a clickable prototype. I also write frontend and backend code, so I design with real states, real data and real constraints in mind.",
    featured: ["baznas-website-uiux", "framerent-camera-rental", "baznas-iconz"],
    spotlight: 3,
    disciplines: ["Product Design (UI/UX)", "Mobile & Web App Design", "Figma Prototyping", "Web & App Development", "Branding & Logo Design"],
    rotatingWords: ["products", "interfaces", "user flows", "prototypes", "web apps"],
    showCode: true,
    description: "UI/UX and product design portfolio of Fabian Ahmad Revindra, Jakarta: website redesign, web apps, user flows and Figma prototypes.",
    ogImage: "/og-uiux.png",
  },
  {
    path: "graphic",
    title: "Graphic & Brand Designer",
    proof: "I was in charge of branding *a national event* with a team of six.",
    intro:
      "A graphic and brand designer for campaigns, events and identities. Designing since 2020, most recently in-house at BAZNAS RI, Indonesia's national zakat agency, creating campaign and event visuals for a national audience.",
    aboutRole: "graphic & brand designer",
    aboutLead: "One idea, every format.",
    aboutText:
      "I start from the brief, find the key visual and carry it across every format it needs: logo, stage screen, print, office space and social feed. The message stays clear and the brand stays recognizable at any size.",
    featured: [
      "baznas-rakornas-grand-awards",
      "baznas-iconz",
      "baznas-membasuh-luka-palestina",
    ],
    spotlight: 3,
    disciplines: ["Campaign & Key Visual Design", "Branding & Logo Design", "Event Branding", "Character Design & Illustration", "Motion Graphics & Video Editing", "3D Product Rendering & Animation"],
    rotatingWords: ["campaigns", "identities", "key visuals", "events", "posters"],
    showCode: false,
    description: "Graphic and brand design portfolio of Fabian Ahmad Revindra, Jakarta: campaigns, event branding, logo and identity, print and social media.",
    ogImage: "/og-graphic.png",
  },
];

/** The page being visited. Unknown addresses show the main site. (`__PATH__` is set by scripts/prerender.mjs.) */
const here = typeof window !== "undefined" ? window.location.pathname : ((globalThis as { __PATH__?: string }).__PATH__ ?? "/");
export const focus: Focus = focusPages.find((f) => f.path === here.replace(/^\/|\/$|\.html$/g, "").toLowerCase()) || mainFocus;
