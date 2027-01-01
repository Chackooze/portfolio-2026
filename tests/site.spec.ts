import { expect, test, type Page } from "@playwright/test";
import { createRequire } from "node:module";
import { allFits } from "../src/data/fit";
import { focusPages } from "../src/data/focus";
import { max11 } from "../src/data/max11";
import { categories, projects } from "../src/data/projects";
import { site } from "../src/data/site";

const axePath = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const top = (page: Page, id: string) => page.evaluate((i) => document.getElementById(i)!.getBoundingClientRect().top, id);

/** At the end of the page a short section cannot reach the top: then all of it must be on screen. */
const arrivedAt = (page: Page, id: string) =>
  page.evaluate((i) => {
    const r = document.getElementById(i)!.getBoundingClientRect();
    const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    return Math.abs(r.top) < 80 || (end && r.top > 0 && r.bottom <= window.innerHeight + 2);
  }, id);

/** Scroll through the page once so lazy images and reveal animations have run. */
async function seeAll(page: Page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(50);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
}

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`no sideways scroll at ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await seeAll(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    expect(errors).toEqual([]);
  });
}

test("mobile menu opens over the page and jumps to a section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  for (const id of ["contact", "code"]) {
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.locator("#mobile-menu");
    await expect.poll(async () => (await menu.boundingBox())?.height ?? 0).toBeGreaterThan(600);
    await menu.locator(`a[href="#${id}"]`).click();
    await expect.poll(() => arrivedAt(page, id), { timeout: 6000 }).toBe(true);
  }
});

test("menu links and Back to top work from the bottom of the page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  for (const id of ["contact", "code", "experience", "work", "about"]) {
    await page.locator(`nav ul a[href="#${id}"]`).click();
    await page.waitForTimeout(1500);
    await expect.poll(() => arrivedAt(page, id), { timeout: 6000 }).toBe(true);
  }
  await page.locator('nav ul a[href="#contact"]').click();
  await page.waitForTimeout(1500);
  await page.getByRole("button", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 6000 }).toBeLessThan(5);
});

test("every project link opens its page with working images", async ({ page }) => {
  test.setTimeout(120_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route(/youtube/, (r) => r.abort());
  for (const p of projects) {
    await page.goto(`/?p=${p.slug}#/work/${p.slug}`);
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText(p.title);
    const broken = await dialog.evaluate(async (d) => {
      const imgs = [...d.querySelectorAll("img")];
      imgs.forEach((i) => (i.loading = "eager"));
      await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
      return imgs.filter((i) => !i.naturalWidth).map((i) => i.src);
    });
    expect(broken, p.slug).toEqual([]);
  }
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("the first screen is readable without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  for (const [path, title] of [["/", site.title], ...focusPages.map((f) => [`/${f.path}`, f.title])]) {
    await page.goto(path);
    await expect(page.locator("#top").getByText(title, { exact: true })).toBeVisible();
    await expect(page.locator("#top").getByText(site.status)).toBeVisible();
    await expect(page.getByRole("link", { name: "Download CV" }).last()).toHaveAttribute("href", site.cvUrl);
  }
  await ctx.close();
});

test("At a glance opens the proof; the tabs and Show all list the right projects", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const x of allFits[""].proofs) {
    await page.locator("#glance").getByRole("button", { name: x.asks }).click();
    if (x.to === "max11") await expect.poll(async () => Math.abs(await top(page, "max11"))).toBeLessThan(80);
    else {
      await expect(page.getByRole("dialog").getByRole("heading", { level: 2 })).toHaveText(projects.find((p) => p.slug === x.to)!.title);
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
    }
  }
  const cards = page.locator("#work button[aria-label^='View project details']");
  await page.getByRole("button", { name: `More work: ${projects.length - 3} projects` }).click();
  await expect(cards).toHaveCount(projects.length);
  for (const c of categories) {
    await page.locator("#filters").getByTitle(c.name, { exact: true }).click();
    await expect(cards).toHaveCount(projects.filter((p) => p.category === c.name).length);
  }
  await page.locator("#about").getByRole("button", { name: /^Event Branding/ }).click();
  await expect(page.locator("#filters [aria-pressed=true]")).toContainText("BAZNAS");
  await expect.poll(async () => Math.abs((await top(page, "filters")) - 80)).toBeLessThan(5);
  await page.locator("#max11").getByRole("button", { name: /^Show all/ }).click();
  await expect(page.locator("#max11 img")).toHaveCount(max11.photos.length);
});

test("the app takes over the ready-made first screen without redrawing it", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.addInitScript(() => {
    new MutationObserver((_, o) => {
      const h = document.querySelector("#top h1");
      if (!h) return;
      (window as any).first = h;
      o.disconnect();
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto("/");
  await expect(page.locator("#contact")).toBeAttached();
  expect(await page.evaluate(() => (window as any).first === document.querySelector("#top h1"))).toBe(true);
  expect(await page.evaluate(() => [document.querySelectorAll("header").length, document.querySelectorAll("#top").length])).toEqual([1, 1]);
  await expect(page.getByRole("button", { name: "Switch to light mode" }).first()).toBeAttached();
});

test("with animations on, scrolling through the page leaves nothing hidden", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#glance .rv:not([data-in])").first()).toBeAttached();
  await seeAll(page);
  await expect(page.locator(".rv:not([data-in])")).toHaveCount(0);
  // the counting numbers end on their exact text
  await expect(page.locator("#glance [data-count]")).toHaveText(allFits[""].numbers.map((x) => x.n));
  // sections follow the order: hello, offer, works
  expect(await page.evaluate(() => [...document.querySelectorAll("main > section[id]")].map((e) => e.id))).toEqual(["top", "about", "glance", "work", "experience", "code", "contact"]);
});

test("theme toggle switches and is remembered", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark mode" }).first().click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("PDF, share image, robots and sitemap are served", async ({ request }) => {
  for (const [url, type] of [[site.pdfUrl, "application/pdf"], ["/og-image.png", "image/png"], ["/robots.txt", "text/plain"], ["/sitemap.xml", "xml"]]) {
    const r = await request.get(url);
    expect(r.status(), url).toBe(200);
    expect(r.headers()["content-type"], url).toContain(type);
  }
});

for (const f of focusPages) {
  test(`application link /${f.path}`, async ({ page, request }) => {
    const html = await (await request.get(`/${f.path}`)).text();
    expect(html).toContain(`<meta property="og:url" content="${site.url}/${f.path}" />`);
    expect(html).toContain(`content="${site.url}${f.ogImage}"`);
    expect(html).not.toMatch(/__[A-Z_]+__/);
    expect((await request.get(f.ogImage)).headers()["content-type"]).toContain("image/png");

    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${f.path}`);
      await seeAll(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
    await expect(page.locator("#top").getByText(f.title, { exact: true })).toBeVisible();
    await expect(page.locator("#code")).toHaveCount(f.showCode ? 1 : 0);
    const cards = page.locator("#work button[aria-label^='View project details']");
    for (const [i, slug] of f.featured.entries()) {
      await expect(cards.nth(i)).toContainText(projects.find((p) => p.slug === slug)!.title);
    }
    // opening and closing a project keeps the application link
    await cards.first().click();
    await expect(page).toHaveURL(new RegExp(`/${f.path}#/work/${f.featured[0]}$`));
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(new RegExp(`/${f.path}$`));
  });
}

for (const colorScheme of ["light", "dark"] as const) {
  for (const path of ["/", "/uiux", "/graphic", "/#/work/baznas-iconz"]) {
    test(`accessibility (WCAG AA) ${colorScheme} ${path}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(path);
      if (!path.includes("#")) await seeAll(page);
      await page.waitForTimeout(800);
      await page.addScriptTag({ path: axePath });
      const found = await page.evaluate(async (modal) => {
        // text marked aria-hidden is decoration (background words, wordmarks)
        const r = await (window as any).axe.run(
          { include: [modal ? "[role=dialog]" : "body"], exclude: ["[aria-hidden=true]"] },
          { runOnly: ["wcag2a", "wcag2aa", "wcag21aa"] },
        );
        return r.violations.flatMap((v: any) => v.nodes.map((n: any) => `${v.id}: ${n.html.slice(0, 120)} ${n.any[0]?.message ?? ""}`));
      }, path.includes("#"));
      expect(found).toEqual([]);
    });
  }
}

test("a large monitor shows only the hero on the first screen", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/");
  const hero = await page.locator("#top").evaluate((e) => e.getBoundingClientRect().bottom);
  expect(hero).toBeGreaterThanOrEqual(999);
});

test("a project with several clips shows a player for each one", async ({ page }) => {
  await page.goto("/#/work/short-form-edits");
  const videos = page.locator("[role=dialog] video");
  await expect(videos).toHaveCount(3);
  for (const src of await videos.evaluateAll((v) => v.map((x) => (x as HTMLVideoElement).src))) expect((await page.request.get(src)).status()).toBe(200);
});

test("phones get the short version, lists open on tap", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await seeAll(page);
  // 17 screens before the phone layout of 26 Dec 2026; keep it under 10
  expect(await page.evaluate(() => document.documentElement.scrollHeight / innerHeight)).toBeLessThan(10);
  const list = page.getByText("Field Coordinator Division", { exact: true });
  await expect(list).toBeHidden();
  await page.getByRole("button", { name: /Organisations/ }).click();
  await expect(list).toBeVisible();
});

test("phones open a project with the picture first and the story behind a tap", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto("/#/work/baznas-rakornas-grand-awards");
  const dialog = page.locator("[role=dialog]");
  const y = (sel: string) => dialog.locator(sel).first().evaluate((e) => e.getBoundingClientRect().top);
  expect(await y("img[alt*='Event Branding']")).toBeLessThan(await y("#project-title"));
  await expect(dialog.getByText("Process", { exact: false }).first()).toBeHidden();
  await dialog.getByRole("button", { name: "How I made it" }).click();
  await expect(dialog.getByText("(B) Process")).toBeVisible();
});

test("desktop shows the lists and the story without a tap", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await expect(page.getByText("Field Coordinator Division", { exact: true })).toBeVisible();
  await page.goto("/?d=1#/work/outbreak-last-hospital");
  await expect(page.getByRole("button", { name: "How I made it" })).toBeHidden();
});

test("the three lead projects show three decisions, the process is one click away", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const slug of ["baznas-website-uiux", "baznas-rakornas-grand-awards", "framerent-camera-rental"]) {
    await page.goto(`/?d=${slug}#/work/${slug}`);
    const dialog = page.locator("[role=dialog]");
    await expect(dialog.getByRole("heading", { name: "3 key decisions" })).toBeVisible();
    await expect(dialog.getByText("(B) Process")).toBeHidden();
    await dialog.getByRole("button", { name: "How I made it" }).click();
    await expect(dialog.getByText("(B) Process")).toBeVisible();
  }
});
