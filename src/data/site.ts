/**
 * ─────────────────────────────────────────────────────────────
 *  MAIN SITE DATA — edit this file to change your details.
 *  Everything marked "REPLACE" is still a placeholder.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Revindra",
  // Full name (optional) — shown in About & footer
  fullName: "Fabian Ahmad Revindra",
  title: "Multidisciplinary Designer",
  location: "Jakarta, Indonesia",
  timezone: "Asia/Jakarta",
  year: 2026,
  since: 2020,

  // Availability status — shown in hero, nav, and contact
  status: "Open for Internship — January 2027",
  statusShort: "Available · Jan 2027",

  headline: ["I turn ideas", "into visual", "experiences."],

  intro:
    "A creative graphic designer with more than 5 years of experience developing visual design concepts, audio, video, and digital media — from posters and brand identities to UI/UX, 3D, and film.",

  // REPLACE the social links below with your real profiles
  email: "ahmadrevindra@gmail.com",
  socials: [
    { label: "Instagram", href: "https://instagram.com/username" },
    { label: "LinkedIn", href: "https://linkedin.com/in/username" },
    { label: "Behance", href: "https://www.behance.net/gallery/241622353/Portfolio" },
    // Add more, e.g. { label: "Dribbble", href: "https://dribbble.com/username" },
  ],

  // CV path (put the file in /public, e.g. "/cv-revindra.pdf"). Leave empty to hide the button.
  cvUrl: "",

  // Profile photo (put it in /public, e.g. "/profile.jpg"). Leave empty for a placeholder.
  photo: "/profile.webp",
};

export const disciplines = [
  "Graphic Design",
  "Branding & Logo Design",
  "Character Design",
  "Video Editing & Motion Graphics",
  "UI/UX Design",
  "Web Design",
  "2D & 3D Game Development",
  "3D Animation & Rigging",
  "Visual Storytelling",
];

// Rotating words in the About headline (Dynamic Typography)
export const rotatingWords = ["identities", "motion", "interfaces", "worlds", "characters", "stories"];
