// Shared by the scripts. Node 22.18+ reads the .ts data files directly.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const PUB = path.join(ROOT, "public");
export const MANIFEST = path.join(ROOT, "src/data/images.json");
export const PDF_LOCK = path.join(ROOT, "scripts/pdf.lock");

const { projects, featuredSlugs, moreSlugs, pdfCategoryOrder, categories } = await import("../src/data/projects.ts");
const { focusPages, mainFocus } = await import("../src/data/focus.ts");
const { site } = await import("../src/data/site.ts");
const { max11 } = await import("../src/data/max11.ts");
const { experiences, education } = await import("../src/data/experience.ts");
export { projects, featuredSlugs, moreSlugs, pdfCategoryOrder, categories, site, focusPages, mainFocus };

export const pdfData = { site, projects, featuredSlugs, pdfCategoryOrder, experiences, education, max11 };
export const inPub = (p) => path.join(PUB, p);
/** Images that are also shown small: covers, and the photos in the large panels. */
export const covers = [...new Set(projects.flatMap((p) => [p.cover, ...(p.highlight?.photos ?? [])]).filter(Boolean))];
/** Photos outside the projects that also get small versions. */
export const extraImages = max11.photos.map((p) => p.src);
export const images = [...new Set(projects.flatMap((p) => [p.cover, ...(p.gallery ?? []), ...(p.clips ?? []).map((c) => c.poster)]).filter(Boolean))];

/** Fingerprint of everything that ends up in the PDF. */
export function pdfHash() {
  const h = createHash("sha256").update(JSON.stringify(pdfData));
  for (const f of ["scripts/build_pdf.py", ...[site.photo, ...images, ...extraImages].map((p) => "public" + p)]) {
    const abs = path.join(ROOT, f);
    if (!fs.existsSync(abs)) continue;
    const buf = fs.readFileSync(abs);
    // same result on Windows checkouts, where text files may have CRLF
    h.update(f.endsWith(".py") ? buf.toString("utf8").replaceAll("\r\n", "\n") : buf);
  }
  return h.digest("hex");
}
