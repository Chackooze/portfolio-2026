import { defineConfig, type Plugin } from "vite";
import fs from "node:fs";
import path from "node:path";
import { focusPages, mainFocus, type Focus } from "./src/data/focus.ts";
import { site } from "./src/data/site.ts";
import { preact } from "./scripts/preact.mjs";

const esc = (s: string) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

/** Title, description and link preview for one page. */
const fill = (html: string, f: Focus) =>
  Object.entries({ SITE_URL: site.url, NAME: site.fullName, TITLE: f.title, YEAR: String(site.year), DESCRIPTION: f.description, OG_IMAGE: f.ogImage, PATH: f.path }).reduce(
    (h, [k, v]) => h.replaceAll(`__${k}__`, esc(v)),
    html,
  );

/**
 * Fills index.html, preloads the two hero fonts, writes robots.txt + sitemap.xml
 * and one html file per application link (dist/uiux.html is served at /uiux).
 */
function siteMeta(): Plugin {
  let outDir = "dist";
  let building = false;
  return {
    name: "site-meta",
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir);
      building = c.command === "build";
    },
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const fonts = Object.keys(ctx.bundle ?? {}).filter((f) => /(geist-latin-wght-normal|instrument-serif-latin-400-italic).*\.woff2$/.test(f));
        return {
          // a build keeps the placeholders until writeBundle, which fills them per page
          html: building ? html : fill(html, mainFocus),
          tags: fonts.map((f) => ({ tag: "link", injectTo: "head" as const, attrs: { rel: "preload", href: `/${f}`, as: "font", type: "font/woff2", crossorigin: "" } })),
        };
      },
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n` });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site.url}/</loc></url>\n  <url><loc>${site.url}${site.pdfUrl}</loc></url>\n</urlset>\n`,
      });
    },
    writeBundle() {
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      for (const f of [mainFocus, ...focusPages]) fs.writeFileSync(path.join(outDir, `${f.path || "index"}.html`), fill(template, f));
    },
  };
}

export default defineConfig({ ...preact, plugins: [siteMeta()] });
