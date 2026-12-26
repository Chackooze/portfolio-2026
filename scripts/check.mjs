/**
 * npm run check: is the content consistent?
 * Errors stop the build (a broken image must not go live).
 * Warnings and the content checklist are information only.
 * --strict also fails when the PDF is older than the content.
 */
import fs from "node:fs";
import path from "node:path";
import { MANIFEST, PDF_LOCK, PUB, categories, extraImages, featuredSlugs, focusPages, images, inPub, moreSlugs, pdfCategoryOrder, pdfHash, projects, site } from "./lib.mjs";

const { allFits } = await import("../src/data/fit.ts");
const { certificates } = await import("../src/data/experience.ts");

const errors = [];
const warnings = [];
const slugs = projects.map((p) => p.slug);

slugs.filter((s, i) => slugs.indexOf(s) !== i).forEach((s) => errors.push(`duplicate slug: ${s}`));
featuredSlugs.filter((s) => !slugs.includes(s)).forEach((s) => errors.push(`featuredSlugs has an unknown project: ${s}`));
for (const f of focusPages) {
  f.featured.filter((s) => !slugs.includes(s)).forEach((s) => errors.push(`/${f.path} features an unknown project: ${s}`));
  if (!fs.existsSync(inPub(f.ogImage))) errors.push(`/${f.path} has no preview image: run \`npm run og\``);
}
moreSlugs.filter((s) => !slugs.includes(s)).forEach((s) => errors.push(`moreSlugs has an unknown project: ${s}`));
for (const [k, f] of Object.entries(allFits)) f.proofs.filter((x) => x.to !== "max11" && !slugs.includes(x.to)).forEach((x) => errors.push(`fit.ts (${k || "main"}) links to an unknown project: ${x.to}`));
categories.filter((c) => !pdfCategoryOrder.includes(c.name)).forEach((c) => errors.push(`pdfCategoryOrder is missing: ${c.name}`));

const localVideos = projects.flatMap((p) => [p.video, ...(p.clips ?? []).map((c) => c.src)]).filter((v) => v?.startsWith("/"));
const files = [...images, ...extraImages, ...localVideos, ...certificates.map((c) => c.src), site.photo, site.photoSmall, site.pdfUrl, site.cvUrl].filter(Boolean);
files.filter((f) => !fs.existsSync(inPub(f))).forEach((f) => errors.push(`file not found: public${f}`));

const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
const listed = [...images, ...extraImages];
if (listed.some((i) => !manifest[i]) || Object.keys(manifest).some((k) => !listed.includes(k))) warnings.push("src/data/images.json is out of date: run `npm run images`");

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const used = new Set(files);
for (const f of ["projects", "videos"].flatMap((d) => walk(inPub(d)))) {
  const rel = "/" + path.relative(PUB, f).split(path.sep).join("/");
  if (!rel.startsWith("/projects/_sm/") && !used.has(rel)) warnings.push(`not used anywhere: public${rel}`);
}

const pdfFresh = fs.existsSync(PDF_LOCK) && fs.readFileSync(PDF_LOCK, "utf8").trim() === pdfHash();
if (!pdfFresh) (process.argv.includes("--strict") ? errors : warnings).push("the PDF is older than the content: run `npm run pdf`");

if (process.argv.includes("--content")) {
  console.log("\nStill missing per project:");
  for (const p of projects) {
    const m = [];
    if (!p.role) m.push("role");
    if (!p.year) m.push("year");
    if ((p.gallery?.length ?? 0) < 3 && !p.video && !p.clips) m.push(`gallery (${p.gallery?.length ?? 0}/3)`);
    if (p.category === "Video & Motion" && !p.video && !p.clips) m.push("the video itself");
    if (p.category === "UI/UX Design" && !(p.challenge && p.process && p.outcome)) m.push("case study");
    if (m.length) console.log(`  ${p.title}: ${m.join(", ")}`);
  }
  if (!site.cvUrl) console.log("  Site: CV PDF (site.cvUrl)");
  console.log("");
}

warnings.forEach((w) => console.warn(`warning: ${w}`));
errors.forEach((e) => console.error(`error: ${e}`));
console.log(`content check: ${projects.length} projects, ${images.length} images, ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
