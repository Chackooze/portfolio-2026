/**
 * ─────────────────────────────────────────────────────────────
 *  MAIN SITE DATA · edit this file to change your details.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  /** Public address, no trailing slash. The ONLY place to change it: meta tags, sitemap and PDF read it from here. */
  url: "https://fabianrevindra.netlify.app",
  name: "Fabian Ahmad Revindra",
  // Full name (optional) · shown in About & footer
  fullName: "Fabian Ahmad Revindra",
  title: "Product & Multimedia Designer",
  location: "Jakarta, Indonesia",
  timezone: "Asia/Jakarta",
  year: 2027,
  since: 2020,

  // Availability label: long version in Contact, short version in the nav and mobile menu
  status: "Open to internships from January 2027",
  statusShort: "Available January 2027",
  // Facts in "At a glance"
  availableFrom: "From January 2027, full-time, for 6 months or more",
  workStyle: "On-site or hybrid",
  latestRole: "Graphic Designer at BAZNAS RI, Indonesia's national zakat agency, February to December 2026",
  studying: "Multimedia Engineering Technology, Politeknik Negeri Media Kreatif. Active 8th-semester student, on campus once or twice a month",

  /** The first line: one role (the title) plus one piece of proof. The part between * * is highlighted. */
  proof: "I redesigned the website of Indonesia's zakat agency: *91 pages* in Figma.",

  intro:
    "A product and multimedia designer who designs app flows and screens in Figma, then carries the same idea into campaign visuals, motion, 3D and video. Designing since 2020, most recently in-house at BAZNAS RI, Indonesia's national zakat agency, creating campaign and event visuals for a national audience.",

  /** The intro on phones: one breath instead of a paragraph */
  introShort: "Designing since 2020, most recently in-house at BAZNAS RI, Indonesia's national zakat agency.",

  email: "ahmadrevindra@gmail.com",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/raden.vindra/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fabianahmadrevindra/" },
    { label: "Behance", href: "https://www.behance.net/fabianrevindra" },
    { label: "GitHub", href: "https://github.com/Chackooze" },
  ],

  // CV path (put the file in /public, e.g. "/cv-revindra.pdf"). Leave empty to hide the button.
  cvUrl: "/Fabian-Ahmad-Revindra-CV.pdf",
  /** Built by `npm run pdf` */
  pdfUrl: "/Fabian-Ahmad-Revindra-Portfolio-2027.pdf",

  // Profile photo (put it in /public, e.g. "/profile.jpg"). Leave empty for a placeholder.
  photo: "/profile.webp",
  photoSmall: "/profile-sm.webp", // made by `npm run images`
};

export const disciplines = [
  "Product Design (UI/UX)",
  "Mobile & Web App Design",
  "Figma Prototyping",
  "Campaign & Key Visual Design",
  "Branding & Logo Design",
  "Event Branding",
  "Motion Graphics & Video Editing",
  "3D Product Rendering & Animation",
  "Character Design & Illustration",
  "Web & App Development",
];

// Rotating words in the About headline (Dynamic Typography)
export const rotatingWords = ["products", "interfaces", "campaigns", "identities", "motion", "3D worlds"];
