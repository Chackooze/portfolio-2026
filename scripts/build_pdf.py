"""
Builds public/<site.pdfUrl> from the site data.

Do not run this directly, use:  npm run pdf
(it passes the folder that holds data.json; needs Pillow + Playwright chromium)

Pages are 16:9 landscape (1920x1080 CSS px) so the PDF reads like a deck.
"""
import html
import json
import os
import sys
from itertools import combinations
from pathlib import Path
from urllib.parse import unquote, urlparse

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
TMP = Path(sys.argv[1])
IMG = TMP / "img"
FONTS = ROOT / "node_modules/@fontsource"

data = json.loads((TMP / "data.json").read_text(encoding="utf-8"))
site, projects = data["site"], data["projects"]
OUT = PUB / site["pdfUrl"].lstrip("/")
HOST = site["url"].split("://")[1]
experiences, education = data["experiences"], data["education"]

ORDER, FEATURED = data["pdfCategoryOrder"], data["featuredSlugs"]
MAX_GALLERY = 6

e = html.escape


def img(path: str, width: int = 1500) -> str | None:
    """Local /public image -> compressed JPEG file URL (None for remote/missing)."""
    if not path or not path.startswith("/"):
        return None
    src = PUB / path.lstrip("/")
    if not src.exists():
        return None
    IMG.mkdir(parents=True, exist_ok=True)
    dst = IMG / (path.strip("/").replace("/", "__").rsplit(".", 1)[0] + f"_{width}.jpg")
    if not dst.exists():
        im = Image.open(src)
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
            bg = Image.new("RGB", im.size, (244, 245, 241))
            bg.paste(im, mask=im.split()[-1])
            im = bg
        else:
            im = im.convert("RGB")
        im.thumbnail((width, width))
        im.save(dst, "JPEG", quality=74, optimize=False, progressive=True)
    return dst.as_uri()


def faded_photo() -> str:
    """Profile cutout with the bottom fade baked into its alpha (CSS masks leave a hairline in print)."""
    dst = TMP / "profile_fade.png"
    im = Image.open(PUB / site["photo"].lstrip("/")).convert("RGBA")
    w, h = im.size
    a = im.getchannel("A")
    grad = Image.new("L", (1, h))
    for y in range(h):
        t = (y / h - 0.55) / (0.92 - 0.55)
        grad.putpixel((0, y), int(255 * max(0.0, min(1.0, 1 - t))))
    from PIL import ImageChops
    im.putalpha(ImageChops.multiply(a, grad.resize((w, h))))
    im = im.crop((0, 0, w, int(h * 0.93)))
    im.thumbnail((1100, 1600))
    im.save(dst)
    return dst.as_uri()


def font(family: str, file: str, weight: int, style: str = "normal") -> str:
    p = FONTS / family / "files" / file
    return f"@font-face{{font-family:'{family}';src:url('{p.as_uri()}') format('woff2');font-weight:{weight};font-style:{style}}}"


CSS = (
    font("geist", "geist-latin-800-normal.woff2", 800)
    + font("geist", "geist-latin-500-normal.woff2", 500)
    + font("geist", "geist-latin-400-normal.woff2", 400)
    + font("geist", "geist-latin-600-normal.woff2", 600)
    + font("instrument-serif", "instrument-serif-latin-400-italic.woff2", 400, "italic")
    + """
@page{size:1920px 1080px;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#F4F5F1;color:#111;font-family:'geist',sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:1920px;height:1080px;position:relative;overflow:hidden;page-break-after:always;background:#F4F5F1}
.page:last-child{page-break-after:auto}
.wide{font-family:'geist',sans-serif;font-weight:800;letter-spacing:-0.055em;text-transform:uppercase}
.script{font-family:'instrument-serif',serif;font-style:italic;font-weight:400}
.label{font-family:'geist',sans-serif;font-weight:500;font-size:15px;letter-spacing:.14em;text-transform:uppercase}
.dot{display:inline-block;width:12px;height:12px;border-radius:50%;background:#D7F55A;box-shadow:0 0 0 1.5px #111;margin-right:12px;vertical-align:1px}
.chip{display:inline-block;border:1.5px solid #111;border-radius:999px;padding:8px 18px;font-size:19px;margin:0 8px 10px 0}
.foot{position:absolute;left:96px;right:96px;bottom:44px;display:flex;justify-content:space-between;color:#111a;font-size:16px}
.foot .label{font-size:13px}
a{color:inherit}

/* cover */
.cover .marq{position:absolute;top:0;left:0;right:0;height:56px;background:#D7F55A;display:flex;align-items:center;gap:34px;padding-left:40px;white-space:nowrap}
.cover .marq span{font-family:'geist';font-weight:500;font-size:16px;letter-spacing:.1em}
.cover .word{position:absolute;left:0;right:0;top:300px;text-align:center;font-size:300px;line-height:.88}
.cover .o{color:#D7F55A;-webkit-text-stroke:5px #111}
.cover .ring{position:absolute;left:210px;top:262px;width:1500px;height:300px;border:9px solid #7CC3EE;border-radius:50%;transform:rotate(-4deg)}
.cover .name{position:absolute;left:0;right:0;top:610px;text-align:center;font-size:118px}
.cover .meta{position:absolute;left:0;right:0;top:800px;text-align:center}
.cover .blob{position:absolute;border-radius:50%;filter:blur(60px);background:#CFEAF9}

/* about */
.about .photo{position:absolute;left:110px;top:100px;width:560px;height:auto}
.about .txt{position:absolute;left:740px;top:120px;right:96px}
.about h2{font-size:110px;line-height:.95}
.about h2 .script{text-transform:none;font-size:1.05em;letter-spacing:0}
.about p.intro{font-size:30px;line-height:1.4;margin-top:36px;max-width:1000px}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:56px;margin-top:52px}
.exp{border-top:1.5px solid #111;padding:16px 0}
.exp b{font-size:24px;font-weight:600}
.exp div{font-size:19px;color:#111b;margin-top:4px}

/* section divider */
.divider{background:#111;color:#F4F5F1}
.divider .n{position:absolute;left:96px;top:96px}
.divider h2{position:absolute;left:96px;right:96px;bottom:220px;font-size:170px;line-height:.9}
.divider .count{position:absolute;left:96px;bottom:120px;font-size:30px;color:#F4F5F1aa}
.divider .bar{position:absolute;right:96px;top:96px;width:180px;height:180px;border-radius:50%;background:#D7F55A}

/* project */
.proj .media{position:absolute;right:72px;top:72px;width:1130px;height:936px;border-radius:32px;overflow:hidden;background:#111}
.proj .media img{width:100%;height:100%;object-fit:cover}
.proj .side{position:absolute;left:96px;top:96px;width:600px;bottom:96px;display:flex;flex-direction:column}
.proj .tag{display:inline-block;background:#111;color:#F4F5F1;border-radius:999px;padding:8px 18px;margin-bottom:28px;font-size:13px}
.proj .idx{font-family:'geist';font-weight:500;font-size:16px;color:#1118;margin-bottom:10px}
.proj h2{font-family:'geist';font-weight:800;font-size:46px;line-height:1.05;letter-spacing:-0.03em}
.proj .type{font-size:22px;color:#111a;margin-top:12px}
.proj .desc{font-size:23px;line-height:1.45;margin-top:30px}
.proj .res{font-size:22px;line-height:1.4;margin-top:24px;border-left:7px solid #D7F55A;padding-left:18px}
.proj dl{margin-top:auto;display:grid;grid-template-columns:120px 1fr;gap:10px 18px;font-size:19px;border-top:1.5px solid #111;padding-top:22px}
.proj dt{color:#1119}
.proj .link{margin-top:18px;font-size:19px;font-weight:600;word-break:break-all}
.proj .feat{position:absolute;left:96px;top:44px;font-size:13px}

/* gallery */
.gal .hd{position:absolute;left:96px;top:70px;right:96px;display:flex;justify-content:space-between;align-items:baseline}
.gal .hd h3{font-family:'geist';font-weight:800;font-size:34px;letter-spacing:-0.03em}
.gal img{position:absolute;border-radius:18px;display:block}

/* video placeholder */
.badge{position:absolute;right:32px;bottom:32px;zoom:.72}
.badge .play{width:150px;height:150px;border-radius:50%;background:#D7F55A;position:relative;box-shadow:0 10px 40px #0006}
.badge .play:after{content:'';position:absolute;left:58px;top:42px;border-left:52px solid #111;border-top:33px solid transparent;border-bottom:33px solid transparent}
.vid{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;background:#111;color:#F4F5F1}
.vid .play{width:150px;height:150px;border-radius:50%;background:#D7F55A;position:relative}
.vid .play:after{content:'';position:absolute;left:58px;top:42px;border-left:52px solid #111;border-top:33px solid transparent;border-bottom:33px solid transparent}
.vid .t{font-size:24px}

/* closing */
.close h2{position:absolute;left:96px;top:150px;font-size:150px;line-height:.92}
.close .list{position:absolute;left:96px;right:96px;top:560px}
.close .row{display:grid;grid-template-columns:260px 1fr;border-bottom:1.5px solid #111;padding:20px 0;font-size:34px}
.close .row span:first-child{font-size:20px;color:#1119;text-transform:uppercase;letter-spacing:.08em;align-self:center}
"""
)


def foot(n: int, label: str) -> str:
    return f'<div class="foot"><span class="label">{e(site["fullName"])} · {e(site["title"])}</span><span class="label">{e(label)} — {n:02d}</span></div>'


pages: list[str] = []


def add(html_: str):
    pages.append(html_)


# ---- cover
marq = "".join(f"<span>{t}</span><span>✦</span>" for t in [site["fullName"], site["title"], f"Portfolio {site['year']}"] * 4)
add(f"""<section class="page cover">
<div class="blob" style="left:-200px;top:120px;width:700px;height:600px"></div>
<div class="blob" style="right:-180px;bottom:-120px;width:760px;height:560px"></div>
<div class="marq">{marq}</div>
<div class="ring"></div>
<div class="wide word">P<span class="o">O</span>RTFOLIO</div>
<div class="script name">{e(site["fullName"])}</div>
<div class="meta"><span class="chip label" style="font-size:16px"><span class="dot"></span>{e(site["title"])} · {e(site["location"])} · {site["year"]}</span></div>
</section>""")

# ---- about
exp_html = "".join(
    f'<div class="exp"><b>{e(x["role"])}</b> · {e(x["company"])}<div>{e(x["employment"])} · {e(x["period"])}</div></div>' for x in experiences
)
edu_html = "".join(f'<div class="exp"><b>{e(x["school"])}</b><div>{e(x["program"])} · {e(x["period"])}</div></div>' for x in education)
add(f"""<section class="page about">
<img class="photo" src="{faded_photo()}">
<div class="txt">
<div class="label"><span class="dot"></span>About</div>
<h2 class="wide" style="margin-top:28px">Hello, I'm <span class="script">Revindra.</span></h2>
<p class="intro">{e(site["intro"])}</p>
<div class="cols"><div><div class="label" style="margin-bottom:14px">Experience</div>{exp_html}</div>
<div><div class="label" style="margin-bottom:14px">Education</div>{edu_html}
<div class="label" style="margin:34px 0 14px">Contact</div><div style="font-size:24px;line-height:1.6">{e(site["email"])}<br>linkedin.com/in/fabianahmadrevindra<br>behance.net/fabianrevindra</div></div></div>
</div>{foot(2, "About")}</section>""")


def ratio(uri: str) -> float:
    with Image.open(unquote(urlparse(uri).path)) as im:
        return im.width / im.height


def gallery(uris: list[str]) -> str:
    """Every image whole: rows of equal height, in the split that fills the page best."""
    W, H, GAP = 1728, 834, 20
    r = [ratio(u) for u in uris]
    n, best = len(r), None
    for k in range(min(3, n)):
        for cuts in combinations(range(1, n), k):
            edges = [0, *cuts, n]
            rows = [range(x, y) for x, y in zip(edges, edges[1:])]
            hs = [(W - GAP * (len(row) - 1)) / sum(r[j] for j in row) for row in rows]
            f = min(1, (H - GAP * k) / sum(hs))
            hs = [h * f for h in hs]
            smallest = min(r[j] * h * h for row, h in zip(rows, hs) for j in row)
            area = sum(r[j] * h * h for row, h in zip(rows, hs) for j in row)
            score = area + 2 * smallest
            if best is None or score > best[0]:
                best = (score, rows, hs)
    _, rows, hs = best
    y, out = 150 + (H - sum(hs) - GAP * (len(rows) - 1)) / 2, ""
    for row, h in zip(rows, hs):
        x = 96 + (W - sum(r[j] * h for j in row) - GAP * (len(row) - 1)) / 2
        for j in row:
            out += f'<img src="{uris[j]}" style="left:{x:.1f}px;top:{y:.1f}px;width:{r[j] * h:.1f}px;height:{h:.1f}px">'
            x += r[j] * h + GAP
        y += h + GAP
    return out


def project_page(p: dict, idx: int, featured: bool):
    cover = img(p.get("cover", "")) or img(f"/projects/video/{p['slug']}.webp")
    # the whole cover, never cropped: as large as fits in 1130 x 936, centred
    box = ""
    if cover:
        r = ratio(cover)
        w, h = (1130, 1130 / r) if r > 1130 / 936 else (936 * r, 936)
        box = f"width:{w:.0f}px;height:{h:.0f}px;top:{72 + (936 - h) / 2:.0f}px;right:{72 + (1130 - w) / 2:.0f}px"
    if cover:
        media = f'<img src="{cover}">' + ('<div class="badge"><div class="play"></div></div>' if p.get("video") or p.get("clips") else "")
    else:
        media = f'<div class="vid"><div class="play"></div><div class="t">Watch the video</div></div>'
    is_video = bool(p.get("video") or p.get("clips"))
    url = p.get("link") or ""
    if is_video and not url:
        v = p.get("video") or ""
        url = ("https://youtu.be/" + v.split("/embed/")[1].split("?")[0]) if "/embed/" in v else f"{site['url']}/#/work/{p['slug']}"
    rows = []
    for k, lbl in (("client", "Client"), ("role", "Role"), ("year", "Year")):
        if p.get(k):
            rows.append(f"<dt>{lbl}</dt><dd>{e(str(p[k]))}</dd>")
    rows.append(f"<dt>Tools</dt><dd>{e(' · '.join(p.get('tools', [])))}</dd>")
    link = f'<div class="link">↗ <a href="{e(url)}">{e(url.replace("https://", ""))}</a></div>' if url else ""
    feat = '<div class="label feat"><span class="dot"></span>Featured project</div>' if featured else ""
    desc = p["description"]
    result = (p.get("result") or p.get("outcome") or "").replace(" you can play here", "")  # website wording
    result = f'<p class="res"><b>{"By the numbers" if p["slug"] == "max11" else "Result"}:</b> {e(result)}</p>' if result else ""
    add(f"""<section class="page proj">{feat}
<div class="side"><div><span class="tag label">{e(p["category"])}</span></div>
{f'<div class="idx">{idx:02d}</div>' if idx else ""}<h2>{e(p["title"])}</h2><div class="type">{e(p["type"])}</div>
<p class="desc">{e(desc)}</p>{result}<dl>{"".join(rows)}</dl>{link}</div>
<div class="media" style="{box}">{media}</div>
{foot(len(pages) + 1, p["category"])}</section>""")

    gal = [g for g in p.get("gallery", []) if g != p.get("cover")][:MAX_GALLERY]
    gal = [x for x in (img(g, 1100) for g in gal) if x]
    if len(gal) >= 2:
        add(f"""<section class="page gal"><div class="hd"><h3>{e(p["title"])}</h3><span class="label">Gallery · {len(gal)} of {len(p.get("gallery", []))}</span></div>
{gallery(gal)}{foot(len(pages) + 1, p["category"])}</section>""")


# ---- featured first, then every category
feat = [next(p for p in projects if p["slug"] == s) for s in FEATURED]
add(f"""<section class="page divider"><div class="label n">Selected works</div><div class="bar"></div>
<h2 class="wide">Featured<br>projects</h2><div class="count">{len(feat)} projects</div></section>""")
i = 0
for p in feat:
    i += 1
    project_page(p, i, True)

m = data["max11"]
project_page({
    "slug": "max11", "title": f'{m["title"]}: {m["theme"]}', "category": "Leadership", "type": m["org"], "description": m["work"] + " " + m["credit"],
    "result": ", ".join(f'{x["n"]} {x["l"].lower()}' for x in m["facts"]).replace("committee", "committee members") + ".",
    "role": m["role"], "year": m["date"], "tools": ["Blender (hall layout)"], "cover": m["photos"][0]["src"], "gallery": [x["src"] for x in m["photos"][1:]],
}, 0, False)

for cat in ORDER:
    items = [p for p in projects if p["category"] == cat and p["slug"] not in FEATURED]
    if not items:
        continue
    add(f"""<section class="page divider"><div class="label n">Category</div><div class="bar"></div>
<h2 class="wide">{e(cat)}</h2><div class="count">{len(items)} project{'s' if len(items) > 1 else ''}</div></section>""")
    for p in items:
        i += 1
        project_page(p, i, False)

# ---- closing
rows = "".join(
    f'<div class="row"><span>{lbl}</span><span><a href="{"mailto:" if "@" in v else "https://"}{e(v)}" style="text-decoration:none">{e(v)}</a></span></div>'
    for lbl, v in [
        ("Email", site["email"]),
        ("LinkedIn", "linkedin.com/in/fabianahmadrevindra"),
        ("Behance", "behance.net/fabianrevindra"),
        ("GitHub", "github.com/Chackooze"),
        ("Website", HOST),
    ]
)
add(f"""<section class="page close"><div class="label" style="position:absolute;left:96px;top:96px"><span class="dot"></span>Contact</div>
<h2 class="wide">Let's build<br>something <span class="script" style="text-transform:none;letter-spacing:0">together.</span></h2>
<div class="list">{rows}</div></section>""")

doc = f"<!doctype html><html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{''.join(pages)}</body></html>"
(TMP / "portfolio.html").write_text(doc, encoding="utf-8")

with sync_playwright() as pw:
    b = pw.chromium.launch()
    pg = b.new_page(viewport={"width": 1920, "height": 1080})
    pg.goto((TMP / "portfolio.html").as_uri(), wait_until="networkidle")
    pg.evaluate("document.fonts.ready")
    pg.wait_for_timeout(800)
    pg.pdf(path=str(OUT), width="1920px", height="1080px", print_background=True, prefer_css_page_size=True)
    b.close()

print(f"{len(pages)} pages -> {OUT} ({os.path.getsize(OUT) / 1e6:.1f} MB)")
