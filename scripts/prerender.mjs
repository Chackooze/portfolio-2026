/** Runs after `vite build`: writes the first screen into every page of dist/ as plain HTML. */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { ROOT, focusPages, mainFocus } from "./lib.mjs";
import { preact } from "./preact.mjs";

const out = path.join(ROOT, "node_modules/.cache/prerender");
await build({ root: ROOT, configFile: false, logLevel: "warn", ...preact, ssr: { noExternal: true }, publicDir: false, build: { ssr: "src/prerender.tsx", outDir: out, emptyOutDir: true } });
const entry = pathToFileURL(path.join(out, fs.readdirSync(out).find((f) => /^prerender\.m?js$/.test(f)))).href;

const EMPTY = '<div id="root"></div>';
for (const f of [mainFocus, ...focusPages]) {
  globalThis.__PATH__ = `/${f.path}`; // read by src/data/focus.ts
  const { render } = await import(`${entry}?page=${f.path || "index"}`);
  const file = path.join(ROOT, "dist", `${f.path || "index"}.html`);
  const html = fs.readFileSync(file, "utf8");
  if (!html.includes(EMPTY)) throw new Error(`${file}: no empty #root to fill`);
  const shell = render();
  if (!shell.includes(f.title.replaceAll("&", "&amp;"))) throw new Error(`${file}: first screen was rendered for another page`);
  fs.writeFileSync(file, html.replace(EMPTY, () => `<div id="root">${shell}</div>`));
}
console.log(`first screen written into ${1 + focusPages.length} pages`);
