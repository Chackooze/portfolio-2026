export type Experience = {
  index: string;
  role: string;
  company: string;
  employment: "Full-time" | "Internship" | "Freelance";
  period: string;
  /** The same in one line, for phones */
  short: string;
  summary: string;
  /** What a mentor or client wrote, with their approval */
  feedback?: { quote: string; /** one sentence of the quote, for phones */ short: string; by: string };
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
    short: "Campaign, event and print design for a national audience. In charge of branding for two national events.",
    summary:
      "Turned the programs and campaigns of Indonesia's national zakat agency into visuals for social media, events, publications and print, on high-visibility deadlines. I was also the person in charge of branding for Rakornas & Grand BAZNAS Awards 2026 (team of 6) and the ICONZ 10 conference (team of 3).",
    // Original (Indonesian): "Selama bekerja bersama kamu, saya melihat kamu sebagai pribadi yang bisa diandalkan dan dipercaya. Kamu punya
    // kemampuan manajemen waktu yang baik, mudah berkomunikasi dan bekerja sama dengan orang lain, serta selalu berusaha menyelesaikan
    // pekerjaan tepat waktu. Saya juga beberapa kali mempercayakan tanggung jawab dan keputusan penting kepada kamu untuk mewakili lembaga.
    // Hal ini menunjukkan bahwa saya percaya pada kemampuan, integritas, dan cara kamu mengambil keputusan."
    feedback: {
      quote:
        "While working with you, I have seen someone who is dependable and trustworthy. You manage your time well, communicate and work easily with others, and always strive to finish on time. Several times I entrusted you with important responsibilities and decisions on behalf of the institution. That shows how much I trust your ability, your integrity and the way you make decisions.",
      short: "Several times I entrusted you with important responsibilities and decisions on behalf of the institution.",
      by: "Gita, Corporate Communication Staff, BAZNAS RI",
    },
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
    short: "Logos, posters, flyers and short promo videos for small businesses.",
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
    short: "Characters, posters, logos, video, animation and mockups for my own clients.",
    summary: "Independent client work since 2020 (characters, posters, logos, video, animation and mockups), handling briefs, revisions and delivery end to end.",
    scope: ["Character Design", "Poster Design", "Logo Design", "Audio & Video", "Animation", "Mockup"],
    related: ["poster-series", "character-drawings"],
  },
];

export const education = [
  { school: "Politeknik Negeri Media Kreatif", program: "Multimedia Engineering Technology", period: "2023 – Present" },
  { school: "State Vocational High School 50 Jakarta", program: "Multimedia", period: "2020 – 2023" },
];

/** Roles as written on the certificates. */
export const organisations = [
  { role: "Event Chair", org: "Media Art Exhibition 11 (2025)" },
  { role: "Field Coordinator Division", org: "IMEDIA 2025, Multimedia Student Association" },
  { role: "Security Division", org: "Media Art Exhibition 1.0 (2024)" },
  { role: "Event Division", org: "IMEDIA 2024, Multimedia Student Association" },
  { role: "Staff, Research & Development", org: "Student Association" },
];

/** Full certificates in equal boxes. `fill` continues the edges of one that has a different shape. */
export const certificates: { src: string; w: number; h: number; title: string; by: string; fill?: string }[] = [
  { src: "/certs/pkl-urus-izin-2022.webp", w: 692, h: 492, title: "Graphic design internship, grade A (90–95)", by: "PT Urus Izin Indonesia · Apr–Oct 2022" },
  { src: "/certs/max-11-2025.webp", w: 694, h: 492, title: "Event Chair, Media Art Exhibition 11", by: "Politeknik Negeri Media Kreatif · Nov 2025" },
  { src: "/certs/imedia-2025.webp", w: 696, h: 492, title: "Field Coordinator Division, IMEDIA 2025", by: "Multimedia Student Association · Aug 2025" },
  { src: "/certs/igdx-2024.webp", w: 758, h: 490, fill: "linear-gradient(#fff 50%, #FEB102 50%)", title: "IGDX Career Webinar: game store pages", by: "Indonesia Game Developer Exchange · Nov 2024" },
  { src: "/certs/max-1-2024.webp", w: 694, h: 490, title: "Security Division, Media Art Exhibition 1.0", by: "Politeknik Negeri Media Kreatif · Dec 2024" },
  { src: "/certs/imedia-2024.webp", w: 698, h: 492, title: "Event Division, IMEDIA 2024", by: "Multimedia Student Association · Aug 2024" },
  { src: "/certs/amuba-2024.webp", w: 698, h: 492, title: "Committee member, AMUBA 2024", by: "Aksi Multimedia Berbagi · May 2024" },
  { src: "/certs/sekolah-eksekutif-2024.webp", w: 706, h: 492, title: "Participant, Sekolah Eksekutif 2024", by: "BEM PoliMedia Jakarta · Oct 2024" },
];
