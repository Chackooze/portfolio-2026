import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { site } from "./src/data/site.ts";

/** Fills the site address into index.html, preloads the two hero fonts and writes robots.txt + sitemap.xml. */
function siteMeta(): Plugin {
  return {
    name: "site-meta",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const fonts = Object.keys(ctx.bundle ?? {}).filter((f) => /(geist-latin-800-normal|instrument-serif-latin-400-italic).*\.woff2$/.test(f));
        return {
          html: html.replaceAll("__SITE_URL__", site.url),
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
  };
}

export default defineConfig({ plugins: [react(), siteMeta()] });
