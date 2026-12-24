/**
 * npm run images
 *     Reads every image used in projects.ts, writes src/data/images.json
 *     (sizes) and makes 800px and 400px versions of the covers in public/projects/_sm/,
 *     plus a 640px version of the portrait.
 *
 * npm run images -- import <project-folder> <file or folder> [...]
 *     Converts raw photos/exports to public/projects/<project-folder>/NN-name.webp
 *     (max 1800px wide, quality 80) and prints the lines to paste into projects.ts.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { MANIFEST, PUB, covers, extraImages, images, inPub, site } from "./lib.mjs";

const [cmd, folder, ...inputs] = process.argv.slice(2);

if (cmd === "import") {
  if (!folder || !inputs.length || !/^[a-z0-9-]+$/.test(folder)) {
    console.error("Usage: npm run images -- import <project-folder> <file or folder> [...]   (folder name: a-z, 0-9, -)");
    process.exit(1);
  }
  const out = inPub(`projects/${folder}`);
  fs.mkdirSync(out, { recursive: true });
  const files = inputs
    .flatMap((i) => (fs.statSync(i).isDirectory() ? fs.readdirSync(i).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).map((f) => path.join(i, f)) : [i]))
    .filter((f) => /\.(jpe?g|png|webp|tiff?|avif)$/i.test(f));
  let n = Math.max(0, ...fs.readdirSync(out).map((f) => Number(f.match(/^(\d+)-/)?.[1] ?? 0)));
  for (const f of files) {
    const name = path.parse(f).name.toLowerCase().replace(/^\d+[-_ ]+/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "image";
    const file = `${String(++n).padStart(2, "0")}-${name}.webp`;
    await sharp(f).rotate().resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(out, file));
    console.log(`      "/projects/${folder}/${file}",`);
  }
  console.log(`\n${files.length} image(s) converted. Paste the lines above into the project's gallery, then run: npm run release`);
} else {
  const sm = path.join(PUB, "projects/_sm");
  fs.mkdirSync(sm, { recursive: true });
  const manifest = {};
  const keep = new Set();
  for (const src of [...images, ...extraImages]) {
    const { width, height } = await sharp(inPub(src)).metadata();
    manifest[src] = [width, height];
    if (![...covers, ...extraImages].includes(src)) continue;
    const name = src.replace(/^\/(projects\/)?/, "").replaceAll("/", "__");
    for (const [w, file, quality] of [[800, name, 78], [400, name.replace(/\.webp$/, "@400.webp"), 74]]) {
      if (width < w * 1.25) {
        manifest[src].push("");
        continue;
      }
      const dst = path.join(sm, file);
      keep.add(file);
      if (!fs.existsSync(dst) || fs.statSync(dst).mtimeMs < fs.statSync(inPub(src)).mtimeMs) {
        await sharp(inPub(src)).resize({ width: w }).webp({ quality }).toFile(dst);
      }
      manifest[src].push(`/projects/_sm/${file}`);
    }
  }
  await sharp(inPub(site.photo)).resize({ width: 640 }).webp({ quality: 80 }).toFile(inPub(site.photoSmall));
  for (const f of fs.readdirSync(sm)) if (!keep.has(f)) fs.rmSync(path.join(sm, f));
  fs.writeFileSync(MANIFEST, "{\n" + Object.entries(manifest).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n}\n");
  console.log(`${images.length} images measured, ${keep.size} small covers`);
}
