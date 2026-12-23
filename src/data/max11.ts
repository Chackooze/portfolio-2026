/** Media Art Exhibition 11. Facts come from the event proposals and the final committee list (145 names, 8 teams); the 3,000-visitor figure there was a target, so it is not used. */
export const max11 = {
  title: "MAX 11",
  theme: "Sanctuary of Panacea",
  role: "Event Chair",
  org: "Media Art Exhibition 11, Politeknik Negeri Media Kreatif",
  intro:
    "MAX is the yearly exhibition of the Multimedia Engineering Technology students at Polimedia. The 2025 theme was a break from a busy life: a place to slow down through visuals, sound and interactive work.",
  work: "I chaired the student committee from the first recruitment in May 2025 to the event in November: the timeline, open recruitment, the call for works, and the event and sponsorship proposals. I also modeled the hall in Blender to plan the stage, seating and booths.",
  facts: [
    { n: "140+", l: "Committee" },
    { n: "8", l: "Teams" },
    { n: "2", l: "Days" },
  ],
  date: "13–14 November 2025",
  programme: ["Exhibition", "Talk show", "Entertainment", "Art bazaar", "Live mural"],
  credit: "Event identity and photos by the MAX 11 publication team.",
  /** Rows on desktop: lead + 2 tall, 3 thirds, then big + 4 small. Keep that order. */
  photos: [
    { src: "/max11/chair.webp", w: 1400, h: 933, size: "lead", alt: "Fabian Ahmad Revindra, Event Chair, speaks on the MAX 11 stage" },
    { src: "/max11/stage.webp", w: 1000, h: 1333, size: "tall", alt: "A committee member and a guest speaker shake hands on the MAX 11 stage" },
    { src: "/max11/installation.webp", w: 1000, h: 1332, size: "tall", alt: "Visitors around a glowing light installation at MAX 11" },
    { src: "/max11/team.webp", w: 1200, h: 800, size: "third-wide", alt: "Eight MAX 11 committee members hold up their event badges" },
    { src: "/max11/certificate.webp", w: 1200, h: 800, size: "third", alt: "The Event Chair hands a certificate to the brand partner Facility on stage" },
    { src: "/max11/talkshow.webp", w: 1400, h: 933, size: "third", alt: "An audience member watches the talk show on the MAX 11 stage" },
    { src: "/max11/crowd.webp", w: 1400, h: 674, size: "big", alt: "A performer sings to a full crowd at the MAX 11 evening show" },
    { src: "/max11/gallery.webp", w: 1200, h: 800, size: "small", alt: "Visitors in front of the student artwork wall at MAX 11" },
    { src: "/max11/speaker.webp", w: 1200, h: 800, size: "small", alt: "A committee member speaks into a microphone in front of the MAX 11 banner" },
    { src: "/max11/projection.webp", w: 1200, h: 800, size: "small", alt: "Three visitors stand in a projected field of stars at MAX 11" },
    { src: "/max11/website.webp", w: 1200, h: 800, size: "small", alt: "The MAX 11 event website, showing guests and performers" },
  ] as { src: string; w: number; h: number; size: PhotoSize; alt: string }[],
};

export type PhotoSize = "lead" | "tall" | "third" | "third-wide" | "big" | "small";
