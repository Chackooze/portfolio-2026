/** npm run og: link-preview images (1200x630) for the main site and every application link. */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { ROOT, focusPages, inPub, mainFocus, site } from "./lib.mjs";

const font = (family, file, weight, style = "normal") =>
  `@font-face{font-family:${family};font-weight:${weight};font-style:${style};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, "node_modules/@fontsource", file)).toString("base64")})}`;
const css = `${font("Geist", "geist/files/geist-latin-800-normal.woff2", 800)}${font("Geist", "geist/files/geist-latin-600-normal.woff2", 600)}${font("InstrumentSerif", "instrument-serif/files/instrument-serif-latin-400-italic.woff2", 400, "italic")}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;position:relative;overflow:hidden;background:#F4F5F1;color:#111}
.b{position:absolute;border-radius:50%;filter:blur(50px);background:#A9D8F4}
.w{position:absolute;inset:162px 0 auto;text-align:center;font:800 206px/.88 Geist;letter-spacing:-.055em}.w i{font-style:normal;color:#D7F55A;-webkit-text-stroke:3px #111}
svg{position:absolute;left:54px;top:118px;width:1092px;height:262px}
.n{position:absolute;inset:384px 0 auto;text-align:center;font:italic 400 82px/1 InstrumentSerif}
.t{position:absolute;inset:auto 0 0;height:78px;line-height:78px;background:#D7F55A;text-align:center;font:600 26px/78px Geist;letter-spacing:.12em;text-transform:uppercase}`;
const esc = (s) => s.replaceAll("&", "&amp;");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const f of [mainFocus, ...focusPages]) {
  await page.setContent(`<style>${css}</style><div class="b" style="left:-120px;top:20px;width:430px;height:380px"></div><div class="b" style="right:-140px;bottom:-40px;width:480px;height:400px"></div>
<svg viewBox="0 0 1000 420" fill="none" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M140 270 C 60 190, 300 70, 620 58 C 905 46, 1000 140, 905 222 C 800 310, 420 372, 205 330 C 40 298, 70 205, 310 150 C 540 98, 870 104, 950 178" stroke="#7CC3EE" stroke-width="7" stroke-linecap="round"/></svg>
<div class="w">P<i>O</i>RTFOLIO</div><div class="n">${esc(site.fullName)}</div><div class="t">${esc(f.title)} ✦ ${site.year}</div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: inPub(f.ogImage) });
  console.log(`public${f.ogImage}`);
}
await browser.close();
