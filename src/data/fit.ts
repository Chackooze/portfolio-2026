/**
 * "At a glance": what a recruiter needs in the first 30 seconds.
 * Left side: the facts. Right side: skills design internships ask for, each with the project that proves it.
 * One set per application link ("" = main site). Only use facts that a project page or the CV also shows.
 */
import { focus } from "./focus.ts";

export type Proof = { asks: string; proof: string; /** project slug, or "max11" for the MAX 11 section */ to: string };
export type Fit = { looking: string; numbers: { n: string; l: string }[]; proofs: Proof[] };

const brand: Proof = { asks: "Keep a brand consistent", proof: "One key visual on the LED stage, speaker cards, press backdrop, X-banners and venue signs.", to: "baznas-rakornas-grand-awards" };
const product: Proof = { asks: "Design a product people can use", proof: "91 desktop pages in Figma, with zakat payment flows, a calculator and one component set.", to: "baznas-website-uiux" };
const shop: Proof = { asks: "Understand e-commerce", proof: "Live stock per date, then checkout by QRIS, e-wallet or virtual account. I designed it and coded it.", to: "framerent-camera-rental" };
const motion: Proof = { asks: "Make motion and video", proof: "A 250-frame product animation for a drink bottle, rendered in Blender. Press play to watch it.", to: "pijar-bottle-animation" };
const daily: Proof = { asks: "Deliver quickly, every day", proof: "Infographics, posters, story thumbnails and signage, all inside one brand system.", to: "baznas-daily-design" };
const lead: Proof = { asks: "Work in a team, and lead one", proof: "I chaired the 140+ student committee of MAX 11, split into 8 teams, for a two-day exhibition.", to: "max11" };
const identity: Proof = { asks: "Build an identity from zero", proof: "Logo, lockups, website and venue visuals for an international conference.", to: "baznas-iconz" };
const print: Proof = { asks: "Design for print and packaging", proof: "A can label with the program story, halal and food-safety marks, shown on the production line.", to: "baznas-kurban-berkah-berdayakan-desa" };
const together: Proof = { asks: "Design together with others", proof: "An AR museum guide, designed in Figma by a team of three.", to: "aura-ar-art-assistant" };
const clear: Proof = { asks: "Make hard things simple", proof: "Color theory taught through a story, with quizzes, assignments and a grading panel.", to: "visual-novel-lms" };

const pages = { n: "91", l: "desktop pages designed for the BAZNAS website" };
const team = { n: "6", l: "people in the branding team I was in charge of at Rakornas" };
const committee = { n: "140+", l: "student committee I chaired for MAX 11" };

const fits: Record<string, Fit> = {
  "": { looking: "Design internship: product, UI/UX, graphic or web", numbers: [pages, team, committee], proofs: [brand, product, shop, motion, daily, lead] },
  uiux: {
    looking: "UI/UX or product design internship",
    numbers: [pages, { n: "20/20", l: "test scenarios passed on FrameRent, my rental web app" }, committee],
    proofs: [product, shop, { ...identity, asks: "Carry a brand into a website" }, together, clear, lead],
  },
  graphic: {
    looking: "Graphic or brand design internship",
    numbers: [team, { n: "3", l: "people in the branding team I was in charge of at ICONZ 10" }, committee],
    proofs: [brand, identity, print, motion, daily, lead],
  },
};

export const fit: Fit = fits[focus.path] ?? fits[""];
export const allFits = fits;
