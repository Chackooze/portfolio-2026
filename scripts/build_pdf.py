"""
Builds public/<site.pdfUrl> from the site data: a short selection, 20 pages.
With a second folder as argument it also writes the versions for LinkedIn
(portrait 4:5, mostly read on phones) and Behance (one image per page).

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

BY = {p["slug"]: p for p in projects}

e = html.escape


def img(path: str, width: int = 1700) -> str | None:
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
        im.save(dst, "JPEG", quality=82, optimize=False, progressive=True)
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


FONT_CSS = (
    font("geist", "geist-latin-800-normal.woff2", 800)
    + font("geist", "geist-latin-500-normal.woff2", 500)
    + font("geist", "geist-latin-400-normal.woff2", 400)
    + font("geist", "geist-latin-600-normal.woff2", 600)
    + font("instrument-serif", "instrument-serif-latin-400-italic.woff2", 400, "italic")
)
BASE = """
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#F4F5F1;color:#111;font-family:'geist',sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{position:relative;overflow:hidden;page-break-after:always;background:#F4F5F1}
.page:last-child{page-break-after:auto}
a{color:inherit}
.wide{font-weight:800;letter-spacing:-.055em;text-transform:uppercase}
.script{font-family:'instrument-serif',serif;font-style:italic;font-weight:400;text-transform:none;letter-spacing:0}
.label{font-weight:500;letter-spacing:.12em;text-transform:uppercase}
.dot{display:inline-block;width:.8em;height:.8em;border-radius:50%;background:#D7F55A;box-shadow:0 0 0 1.5px #111;margin-right:.7em}
.foot{position:absolute;display:flex;justify-content:space-between;color:#111a}
.gi{position:absolute;border-radius:18px;display:block}
.cap{position:absolute;overflow:hidden;line-height:1.25}
.cap b{font-weight:700;letter-spacing:-.01em;display:block}
.cap span{color:#111b}
.play{position:absolute;width:76px;height:76px;border-radius:50%;background:#D7F55A;box-shadow:0 6px 22px #0006}
.play:after{content:'';position:absolute;left:30px;top:21px;border-left:27px solid #111;border-top:17px solid transparent;border-bottom:17px solid transparent}
.tag{display:inline-block;background:#111;color:#F4F5F1;border-radius:999px}
.txt h2{font-weight:800;line-height:1.05;letter-spacing:-.035em}
.txt .type{color:#111a}
.txt .res{border-left:7px solid #D7F55A;padding-left:18px}
.txt dl{display:grid;border-top:1.5px solid #111}
.txt dt{color:#1119}
.txt dd,.txt .link{font-weight:600}
.dec{position:absolute;overflow:hidden}.dec h4{font-weight:800;letter-spacing:-.02em;line-height:1.15;margin-bottom:10px}.dec i{font-style:normal;background:#D7F55A;border-radius:99px;padding:2px 13px;margin-right:12px;font-size:.8em}.dec p{line-height:1.34;margin-top:6px}
.cover{background:#F4F5F1}
.blob{position:absolute;border-radius:50%;filter:blur(60px);background:#CFEAF9}
.o{color:#D7F55A;-webkit-text-stroke:.017em #111}
.ring{position:absolute;border:9px solid #7CC3EE;border-radius:50%;transform:rotate(-4deg)}
.exp{border-top:1.5px solid #111}
.quote{background:#CFEAF9;border-radius:24px}
.row{display:grid;border-bottom:1.5px solid #111}
.row span:first-child{color:#1119;text-transform:uppercase;letter-spacing:.08em;align-self:center}
.row a{text-decoration:none}
"""
# wide = the PDF and Behance; tall = LinkedIn, where the text must be readable on a phone
WIDE = """
@page{size:1920px 1080px;margin:0}
.page{width:1920px;height:1080px}
.label{font-size:16px}
.foot{left:96px;right:96px;bottom:40px}.foot .label{font-size:14px}
.dec h4{font-size:30px}.dec p{font-size:24px}
.cap{font-size:20px}.cap b{font-size:23px}
.hd{position:absolute;left:96px;right:96px;top:60px}
.hd h3{font-weight:800;font-size:46px;letter-spacing:-.035em}.hd p{font-size:23px;color:#111b;margin-top:6px}
.txt{position:absolute;left:96px;top:84px;width:590px;height:900px;display:flex;flex-direction:column;--f:1}
.tag{padding:8px 18px;margin-bottom:26px;font-size:14px;align-self:flex-start}
.txt h2{font-size:54px}.txt .type{font-size:24px;margin-top:12px}
.txt .desc{font-size:calc(26px*var(--f));line-height:1.42;margin-top:28px}
.txt .res{font-size:calc(25px*var(--f));line-height:1.38;margin-top:24px}
.txt dl{margin-top:auto;grid-template-columns:90px 1fr;gap:8px 18px;font-size:21px;padding-top:20px}
.txt .link{font-size:21px;margin-top:16px;word-break:break-all}
.word{position:absolute;left:0;right:0;top:270px;text-align:center;font-size:300px;line-height:.88}
.ring{left:210px;top:232px;width:1500px;height:300px}
.name{position:absolute;left:0;right:0;top:580px;text-align:center;font-size:120px}
.meta{position:absolute;left:0;right:0;top:780px;text-align:center;font-size:26px;line-height:1.7}
.photo{position:absolute;left:110px;top:100px;width:540px}
.abt{position:absolute;left:740px;top:96px;right:96px}
.abt h2{font-size:104px;line-height:.95}.abt .intro{font-size:28px;line-height:1.4;margin-top:28px}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:56px;margin-top:38px}
.exp{padding:13px 0;font-size:21px}.exp b{font-size:24px}.exp div{color:#111b;font-size:19px;margin-top:3px}
.end h2{position:absolute;left:96px;top:90px;font-size:140px;line-height:.92}
.quote{position:absolute;left:96px;top:400px;width:660px;padding:36px 40px;font-size:28px;line-height:1.4}.quote div{font-size:21px;margin-top:20px}
.list{position:absolute;left:840px;right:96px;top:385px}.row{grid-template-columns:180px 1fr;padding:20px 0;font-size:32px}.row span:first-child{font-size:18px}
"""
TALL = """
@page{size:1080px 1350px;margin:0}
.page{width:1080px;height:1350px}
.label{font-size:20px}
.foot{left:64px;right:64px;bottom:30px}.foot .label{font-size:16px}
.dec h4{font-size:31px}.dec p{font-size:24px}
.cap{font-size:23px}.cap b{font-size:27px}
.hd{position:absolute;left:64px;right:64px;top:52px}
.hd h3{font-weight:800;font-size:56px;letter-spacing:-.035em;line-height:1.05}.hd p{font-size:28px;color:#111b;margin-top:8px}
.txt{position:absolute;left:64px;top:724px;width:952px;height:552px;display:flex;flex-direction:column;--f:1}
.tag{display:none}
.txt h2{font-size:54px}.txt .type{font-size:27px;margin-top:8px}
.txt .desc{font-size:calc(30px*var(--f));line-height:1.36;margin-top:18px}
.txt .res{font-size:calc(30px*var(--f));line-height:1.32;margin:18px 0 16px}
.txt dl{margin-top:auto;grid-template-columns:90px 1fr;gap:6px 18px;font-size:25px;padding-top:16px}
.txt .link{font-size:25px;margin-top:10px;word-break:break-all}
.word{position:absolute;left:0;right:0;top:370px;text-align:center;font-size:178px;line-height:.88}
.ring{left:70px;top:340px;width:940px;height:200px}
.name{position:absolute;left:0;right:0;top:580px;text-align:center;font-size:104px}
.meta{position:absolute;left:0;right:0;top:770px;text-align:center;font-size:32px;line-height:1.6}
.photo{position:absolute;right:30px;top:60px;width:380px}
.abt{position:absolute;left:64px;top:80px;right:64px}
.abt h2{font-size:108px;line-height:.95;width:560px}.abt .intro{font-size:30px;line-height:1.38;margin-top:28px;width:570px}
.cols{display:grid;grid-template-columns:1fr;gap:26px;margin-top:34px}
.exp{padding:11px 0;font-size:25px}.exp b{font-size:28px}.exp div{color:#111b;font-size:23px;margin-top:2px}
.end h2{position:absolute;left:64px;top:110px;font-size:106px;line-height:.95}
.quote{position:absolute;left:64px;right:64px;top:380px;padding:36px 40px;font-size:33px;line-height:1.36}.quote div{font-size:25px;margin-top:18px}
.list{position:absolute;left:64px;right:64px;top:770px}.row{grid-template-columns:180px 1fr;padding:19px 0;font-size:33px}.row span:first-child{font-size:20px}
"""


def ratio(uri: str) -> float:
    with Image.open(unquote(urlparse(uri).path)) as im:
        return im.width / im.height


def grid(items: list[dict], X: float, Y: float, W: float, H: float, cap: int = 0) -> str:
    """Every image whole: rows of equal height, in the split that fills the box best. `cap` = room for a caption."""
    GAP = 22
    r = [ratio(x["src"]) for x in items]
    n, best = len(r), None
    for k in range(min(5, n)):
        for cuts in combinations(range(1, n), k):
            edges = [0, *cuts, n]
            rows = [range(x, y) for x, y in zip(edges, edges[1:])]
            hs = [(W - GAP * (len(row) - 1)) / sum(r[j] for j in row) for row in rows]
            f = min(1, (H - (GAP + cap) * k - cap) / sum(hs))
            if f <= 0:
                continue
            hs = [h * f for h in hs]
            areas = [r[j] * h * h for row, h in zip(rows, hs) for j in row]
            if cap and min(r[j] * h for row, h in zip(rows, hs) for j in row) < 230:
                continue  # too narrow for its caption
            score = sum(areas) + 2 * min(areas)
            if best is None or score > best[0]:
                best = (score, rows, hs)
    _, rows, hs = best
    y, out = Y + (H - sum(hs) - (GAP + cap) * (len(rows) - 1) - cap) / 2, ""
    for row, h in zip(rows, hs):
        x = X + (W - sum(r[j] * h for j in row) - GAP * (len(row) - 1)) / 2
        for j in row:
            it, w = items[j], r[j] * h
            pic = f'<img class="gi" src="{it["src"]}" style="left:{x:.1f}px;top:{y:.1f}px;width:{w:.1f}px;height:{h:.1f}px">'
            if it.get("play"):
                pic += f'<span class="play" style="left:{x + w - 94:.1f}px;top:{y + h - 94:.1f}px"></span>'
            if it.get("url"):
                pic = f'<a href="{e(it["url"])}">{pic}</a>'
            out += pic
            if cap:
                out += f'<div class="cap" style="left:{x:.1f}px;top:{y + h + 10:.1f}px;width:{w:.1f}px;height:{cap - 12}px"><b>{e(it["title"])}</b><span>{e(it["sub"])}</span></div>'
            x += w + GAP
        y += h + GAP + cap
    return out


def page_url(p: dict) -> str:
    return f"{site['url']}/#/work/{p['slug']}"


def build(tall: bool) -> list[str]:
    pages: list[str] = []
    W, H, M = (1080, 1350, 64) if tall else (1920, 1080, 96)

    def add(cls: str, body: str, label: str = ""):
        n = len(pages) + 1
        foot = f'<div class="foot"><span class="label">{e(site["fullName"])}</span><span class="label">{e(label)} — {n:02d}</span></div>' if label else ""
        pages.append(f'<section class="page {cls}">{body}{foot}</section>')

    def case(p: dict, pics: list[str], label: str):
        rows = "".join(f"<dt>{k}</dt><dd>{e(v)}</dd>" for k, v in [("Role", p.get("role")), ("When", "" if tall else str(p["year"])), ("Tools", " · ".join(p["tools"]))] if v)
        result = (p.get("result") or p.get("outcome") or "").replace(" you can play here", "")  # website wording
        url = p.get("url") or p.get("link") or page_url(p)
        box = (M, 56, W - 2 * M, 636) if tall else (750, 72, 1098, 912)
        # links cannot be tapped inside a LinkedIn document, so the tall version leaves them out
        text = "Full project on my website" if "/#/" in url else url.replace("https://", "").rstrip("/")
        link = "" if tall else f'<div class="link">↗ <a href="{e(url)}">{e(text)}</a></div>'
        items = [{"src": img(x), "play": bool(p.get("video")) and i == 0, "url": url if p.get("video") else ""} for i, x in enumerate(pics)]
        add("", grid(items, *box) + f"""<div class="txt fit"><span class="tag label">{e(label)}</span><h2>{e(p.get("headline") or p["title"])}</h2><div class="type">{e(p["title"] + " · " if p.get("headline") else "")}{e(p["type"])}{" · " + e(str(p["year"])) if tall else ""}</div>
<p class="desc">{e(p["description"])}</p>{f'<p class="res"><b>{e(p.get("resLabel", "Result"))}:</b> {e(result)}</p>' if result else ""}
<dl>{rows}</dl>{link}</div>""", label)

    def choices(slug: str, label: str):
        """The decisions of a project, each next to the screen that proves it."""
        p, out = BY[slug], ""
        ds = p["decisions"]
        ys = [200]  # tall: a decision told in steps needs more room
        for d in ds:
            ys.append(ys[-1] + (480 if d.get("steps") else 345 if not any(x.get("steps") for x in ds) else 300))
        for i, d in enumerate(ds):
            src = img(d["image"], 1300)
            r = ratio(src)
            body = f'<p>{e(d["text"])}</p>' if d.get("text") else "".join(f"<p><b>{e(k)}</b> {e(v)}</p>" for k, v in d["steps"])
            bw, bh = (430, 284) if tall else (556, 360)
            w, h = (bw, bw / r) if r > bw / bh else (bh * r, bh)
            x, y = (M, ys[i]) if tall else (M + i * 586, 200)
            tx, ty = (x + bw + 32, y) if tall else (x, y + bh + 24)
            out += f'<img class="gi" src="{src}" style="left:{x}px;top:{y + (0 if tall else bh - h):.0f}px;width:{w:.0f}px;height:{h:.0f}px">'
            out += f'<div class="dec" style="left:{tx}px;top:{ty}px;width:{W - M - tx if tall else bw}px;height:{ys[i + 1] - ys[i] - 12 if tall else 400}px"><h4><i>{i + 1}</i>{e(d["title"])}</h4>{body}</div>'
        add("", f'<div class="hd"><h3>{len(ds)} key decisions</h3><p>{e(p["title"])}</p></div>{out}', label)

    def group(title: str, sub: str, items: list[dict], label: str, cap: int):
        top = 185 if tall else 175
        add("", f'<div class="hd"><h3>{e(title)}</h3><p>{e(sub)}</p></div>' + grid(items, M, top, W - 2 * M, H - top - (80 if tall else 84), cap), label)

    def tile(slug: str, sub: str, title: str = "", src: str = "") -> dict:
        p = BY[slug]
        return {"src": img(src or p["cover"], 1300), "title": title or p["title"], "sub": sub, "url": p.get("link") or page_url(p), "play": bool(p.get("video") or p.get("clips"))}

    # 1 cover, 2 about
    add("cover", f"""<div class="blob" style="left:-200px;top:120px;width:700px;height:600px"></div><div class="blob" style="right:-180px;bottom:-120px;width:760px;height:560px"></div>
<div class="ring"></div><div class="wide word">P<span class="o">O</span>RTFOLIO</div><div class="script name">{e(site["fullName"])}</div>
<div class="meta"><b>{e(site["title"])}</b><br>{e(site["location"])} · {site["year"]}</div>""")
    exp = "".join(f'<div class="exp"><b>{e(x["role"])}</b><div>{e(x["company"])} · {e(x["period"])}</div></div>' for x in data["experiences"])
    edu = "".join(f'<div class="exp"><b>{e(x["school"])}</b><div>{e(x["program"])} · {e(x["period"])}</div></div>' for x in data["education"])
    add("", f"""<img class="photo" src="{faded_photo()}"><div class="abt"><h2 class="wide">Hello, I'm <span class="script">Revindra.</span></h2>
<p class="intro">{e(site["intro"])}</p><div class="cols"><div><div class="label" style="margin-bottom:12px">Experience</div>{exp}</div>
<div><div class="label" style="margin-bottom:12px">Education</div>{edu}</div></div></div>""", "About")

    # 3-10 the four main projects, two pages each
    b, u = "BAZNAS RI", "UI/UX Design"
    for s, c in [("baznas-website-uiux", u), ("baznas-rakornas-grand-awards", b), ("framerent-camera-rental", u), ("baznas-iconz", b)]:
        case(BY[s], [BY[s]["cover"]], c)
        choices(s, c)

    # 11-12 the rest of BAZNAS
    s = "baznas-membasuh-luka-palestina"
    case(BY[s], [BY[s]["gallery"][0], BY[s]["cover"], BY[s]["gallery"][2], BY[s]["gallery"][3]], b)
    group("More work for BAZNAS RI", "In-house, February to December 2026", [
        tile("baznas-lumbung-pangan", "Program branding"), tile("baznas-kurban-berkah-berdayakan-desa", "Packaging", "Kurban Berkah"),
        tile("baznas-office-branding", "Environmental branding", "Office Branding"), tile("baznas-plaques", "Plaque design", "Official Plaques"),
        tile("baznas-daily-design", "Infographics and posters", "Daily Design"),
    ], b, 74)

    # 13 leading a team
    m = data["max11"]
    ph = [x["src"] for x in m["photos"]]
    case({"title": f'{m["title"]}: {m["theme"]}', "type": m["org"], "description": m["work"] + " " + m["credit"], "resLabel": "By the numbers",
          "result": ", ".join(f'{x["n"]} {x["l"].lower()}' for x in m["facts"]).replace("committee", "committee members") + ".",
          "role": m["role"], "year": m["date"], "tools": ["Blender (hall layout)"], "url": site["url"]}, [ph[0], ph[1], ph[2]], "Leadership")

    # 14-19 one page per field
    group("App and learning design", "Campus team projects, and a personal UI study", [
        tile("campus-ride-food-app", "Mobile app · Team of 3"), tile("aura-ar-art-assistant", "AR app · Team of 3", "AURA"),
        tile("visual-novel-lms", "Learning platform · Team of 5"), tile("wattpad-redesign", "Study of an existing app"),
    ], u, 74)
    s = "pijar-bottle-animation"
    case(BY[s], [BY[s]["cover"], *BY[s]["gallery"][:2]], "3D & Motion")
    group("3D visualization", "Modeled, lit and rendered in Blender", [
        tile("interior-renders", "Three rooms"), tile("perfume-3d-animation", "Product render"),
        tile("max11-hall-layout", "Event planning", "MAX 11 Hall Layout"), tile("cplus-serum-render", "Label and product render"),
    ], "3D & Motion", 74)
    group("Games", "Made in Unity", [
        tile("outbreak-last-hospital", "2D platformer · Game designer, team of 2 · Backgrounds and buttons made with AI"),
        tile("lantai-b3-vr", "VR horror for phones · Solo project"),
    ], "Games", 92 if not tall else 104)
    ps, br, dr = BY["poster-series"], BY["brand-promo-collection"], BY["character-drawings"]
    group("Posters and drawings", "Product ads, personal posters, original characters and fan art", [{"src": img(x, 1300)} for x in [
        ps["gallery"][0], ps["gallery"][1], ps["gallery"][2], ps["gallery"][3], br["gallery"][1], dr["cover"], dr["gallery"][3], dr["gallery"][4]]], "Graphic & Illustration", 0)
    group("Video and motion", f"Watch them all at {HOST}", [
        tile("cinematic", "Two short films"), tile("short-form-edits", "TikTok and vertical", "Short-Form Edits"), tile("uas-2d-animation", "Frame by frame"),
        tile("video-clip", "Talent and editor"), tile("clip-edit", "Gameplay montage"), tile("audio-video-project", "Shot and edited"),
    ], "3D & Motion", 74)

    # 20 contact
    fb = next(x["feedback"] for x in data["experiences"] if x.get("feedback"))
    rows = "".join(f'<div class="row"><span>{k}</span><span><a href="{"mailto:" if "@" in v else "https://"}{e(v)}">{e(v)}</a></span></div>' for k, v in [
        ("Website", HOST), ("Email", site["email"]), ("LinkedIn", "linkedin.com/in/fabianahmadrevindra"), ("Behance", "behance.net/fabianrevindra"), ("GitHub", "github.com/Chackooze")])
    add("end", f"""<h2 class="wide">Let's build<br>something <span class="script">together.</span></h2>
<div class="quote">“{e(fb["short"])}”<div><b>{e(fb["by"])}</b><br>(translated from Indonesian)</div></div><div class="list">{rows}</div>""", "Contact")
    return pages


# long texts shrink a little until they fit
FIT = """() => { const bad = []; document.querySelectorAll('.fit').forEach((t, i) => { let f = 1;
  while (t.scrollHeight > t.clientHeight + 1 && f > .75) { f -= .02; t.style.setProperty('--f', f); }
  if (f < 1) bad.push([t.querySelector('h2').innerText, +f.toFixed(2)]); });
  document.querySelectorAll('.cap,.dec').forEach((c) => c.scrollHeight > c.clientHeight + 2 && bad.push(['caption', c.innerText])); return bad; }"""

EXTRA = Path(sys.argv[2]) if len(sys.argv) > 2 else None
with sync_playwright() as pw:
    br = pw.chromium.launch()
    for tall in [False, True] if EXTRA else [False]:
        w, h = (1080, 1350) if tall else (1920, 1080)
        pages = build(tall)
        f = TMP / f"portfolio-{'tall' if tall else 'wide'}.html"
        f.write_text(f"<!doctype html><html><head><meta charset='utf-8'><style>{FONT_CSS}{BASE}{TALL if tall else WIDE}</style></head><body>{''.join(pages)}</body></html>", encoding="utf-8")
        pg = br.new_page(viewport={"width": w, "height": h}, device_scale_factor=1 if tall else 1.4583334)
        pg.goto(f.as_uri(), wait_until="networkidle")
        pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(600)
        print("fitted:", pg.evaluate(FIT))
        out = EXTRA / "linkedin-portfolio.pdf" if tall else OUT
        out.parent.mkdir(parents=True, exist_ok=True)
        if EXTRA and not tall:
            (EXTRA / "behance").mkdir(parents=True, exist_ok=True)
            for i, el in enumerate(pg.query_selector_all(".page"), 1):
                el.screenshot(path=str(EXTRA / "behance" / f"{i:02d}.jpg"), type="jpeg", quality=88)
        pg.pdf(path=str(out), width=f"{w}px", height=f"{h}px", print_background=True, prefer_css_page_size=True)
        print(f"{len(pages)} pages -> {out} ({os.path.getsize(out) / 1e6:.1f} MB)")
    br.close()
