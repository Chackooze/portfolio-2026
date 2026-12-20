/** Public GitHub repositories shown in the "Code" section. */
export const githubUrl = "https://github.com/Chackooze";

export type Repo = { name: string; title: string; desc: string; stack: string[]; live?: string };

export const repos: Repo[] = [
  {
    name: "framerent-rust",
    title: "FrameRent · Rust",
    desc: "Camera rental system rebuilt in Rust: stock per date, 30-day calendar, cart, DOKU checkout, Auth0 login, pickup/return photo proof, admin dashboard, Telegram alerts and GPS tracking.",
    stack: ["Rust", "Axum", "PostgreSQL", "Docker"],
  },
  {
    name: "rentcamera",
    title: "FrameRent · Laravel",
    desc: "The original FrameRent web app: gear catalog with live stock, rental dates, real-time DOKU payment and order approval flow.",
    stack: ["PHP", "Laravel", "MySQL"],
    live: "https://kelompok2rj23b.online/",
  },
  {
    name: "webkonsultasi",
    title: "Lecturer Consultation",
    desc: "Students book consultations with lecturers; requests go to the lecturer's email through n8n automation, with a status panel and an AI chatbot.",
    stack: ["JavaScript", "n8n", "Netlify Functions"],
  },
  {
    name: "note-tasky-ver2",
    title: "NoteTasky",
    desc: "Notes and task manager mobile app with email login, multi-user data and cloud sync.",
    stack: ["Flutter", "Dart", "Firebase"],
  },
  {
    name: "portfoliozahra",
    title: "Client Portfolio Site",
    desc: "Single-file portfolio website built and deployed for a graphic designer client.",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    name: "portfolio-2026",
    title: "This Portfolio",
    desc: "The site you are on: data-driven project pages, scroll animations and a responsive case-study modal.",
    stack: ["React", "TypeScript", "Tailwind", "Framer Motion"],
  },
];
