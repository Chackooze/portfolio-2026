"""One-page CV for Fabian Ahmad Revindra -> PDF (reportlab) and print-ready HTML.
Usage: python3 scripts/build_cv.py public   (needs reportlab and the Carlito font)
"""
import html, sys
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

OUT = Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)

CV = {
    "name": "Fabian Ahmad Revindra",
    "title": "UI/UX, Graphic & Multimedia Designer",
    "line": "Jakarta, Indonesia  ·  Internship from January 2027, full-time, 6+ months, on-site or hybrid",
    "contacts": [
        ("Email", "ahmadrevindra@gmail.com", "mailto:ahmadrevindra@gmail.com"),
        ("Portfolio", "fabianrevindra.netlify.app", "https://fabianrevindra.netlify.app"),
        ("LinkedIn", "linkedin.com/in/fabianahmadrevindra", "https://www.linkedin.com/in/fabianahmadrevindra/"),
        ("Behance", "behance.net/fabianrevindra", "https://www.behance.net/fabianrevindra"),
        ("GitHub", "github.com/Chackooze", "https://github.com/Chackooze"),
    ],
    "summary": (
        "8th-semester Multimedia Engineering Technology student. From February to December 2026 I was the in-house graphic designer "
        "at BAZNAS RI, Indonesia's national zakat agency. I design app and web flows in Figma, build them in code, and carry the same idea into campaign "
        "visuals, motion, 3D and video. Designing since 2020."
    ),
    "experience": [
        {
            "role": "Graphic Designer",
            "org": "BAZNAS RI (Head Office), Jakarta",
            "meta": "Full-time  ·  Feb 2026 – Dec 2026",
            "bullets": [
                "Designed campaign and event visuals for a national audience, from LED stage screens and venue signage to social media, print and publications.",
                "Person in charge of branding for the National Coordination Meeting and Grand BAZNAS Awards 2026 (team of 6) and for ICONZ 10, the International Conference on Zakat (team of 3), from identity to stage, press and signage.",
                "Redesigned the BAZNAS website in Figma: 91 desktop pages, zakat payment flows, a zakat calculator and a reusable component set.",
                "Worked to fixed deadlines with stakeholder reviews on every round, within the national brand guidelines.",
            ],
        },
        {
            "role": "Freelance Designer",
            "org": "Independent",
            "meta": "2020 – Present",
            "bullets": [
                "Logos, posters, characters, video, animation and mockups for individual clients, handling the brief, revisions and delivery myself.",
                "Built and deployed a portfolio website for a graphic designer client.",
            ],
        },
        {
            "role": "Graphic Design Intern",
            "org": "PT Urus Izin Indonesia",
            "meta": "Internship  ·  Apr 2022 – Oct 2022",
            "bullets": [
                "Helped small businesses rebrand with logos, posters, flyers and short promotional videos tailored to each owner's audience.",
            ],
        },
    ],
    "projects": [
        ("FrameRent, camera rental web app",
         "UI/UX and full-stack: date-based stock, DOKU payments, Auth0 login, photo proof at handover. Laravel, later rebuilt in Rust. All 20 test scenarios passed."),
        ("BAZNAS Website 2.0",
         "Rebrand and UI/UX redesign of the official website, focused on paying zakat and finding programs."),
        ("3D product animation",
         "Product renders and animations in Blender, including the PIJAR bottle animation and the CPlus+ serum render."),
    ],
    "skills": [
        ("Design", "Figma, Photoshop, Illustrator, Canva, Clip Studio Paint"),
        ("Video, motion & 3D", "Premiere Pro, After Effects, DaVinci Resolve, Blender, Unity"),
        ("Development", "HTML, CSS, JavaScript, PHP, Laravel, Flutter, n8n"),
        ("Strengths", "User flows and prototyping, key visuals and branding, event design, working from a brief"),
    ],
    "education": [
        ("Politeknik Negeri Media Kreatif", "Multimedia Engineering Technology", "2023 – Present"),
        ("SMK Negeri 50 Jakarta", "Multimedia", "2020 – 2023"),
    ],
    "organisations": [
        "Event Chair, Media Art Exhibition 11 (2025), leading a committee of 140+",
        "Field Coordinator Division, IMEDIA 2025",
        "Security Division, Media Art Exhibition 1.0 (2024)",
        "Event Division, IMEDIA 2024",
        "Staff, Research & Development, Student Association",
    ],
}

# ---------- PDF ----------
FONT_DIR = "/usr/share/fonts/truetype/crosextra"
pdfmetrics.registerFont(TTFont("Body", f"{FONT_DIR}/Carlito-Regular.ttf"))
pdfmetrics.registerFont(TTFont("Body-Bold", f"{FONT_DIR}/Carlito-Bold.ttf"))
pdfmetrics.registerFont(TTFont("Body-Italic", f"{FONT_DIR}/Carlito-Italic.ttf"))

INK, MUTED, LIME, RULE = HexColor("#111111"), HexColor("#555555"), HexColor("#D7F55A"), HexColor("#D9D9D9")
W, H = A4
ML, MR, MT = 16 * mm, 16 * mm, 15 * mm
CW = W - ML - MR


def wrap(text, font, size, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if pdfmetrics.stringWidth(t, font, size) <= width:
            cur = t
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def build_pdf(path):
    c = canvas.Canvas(str(path), pagesize=A4)
    c.setTitle(f"{CV['name']} · CV")
    c.setAuthor(CV["name"])
    y = H - MT

    # header
    c.setFillColor(INK)
    c.setFont("Body-Bold", 26)
    c.drawString(ML, y - 20, CV["name"])
    y -= 36
    c.setFont("Body", 12.5)
    c.drawString(ML, y, CV["title"])
    y -= 14
    c.setFillColor(MUTED)
    c.setFont("Body", 9.5)
    c.drawString(ML, y, CV["line"])
    y -= 13
    x = ML
    for label, text, url in CV["contacts"]:
        s = text
        wdt = pdfmetrics.stringWidth(s, "Body", 9.5)
        if x + wdt > ML + CW:
            x, y = ML, y - 12
        c.setFillColor(INK)
        c.drawString(x, y, s)
        c.linkURL(url, (x, y - 2, x + wdt, y + 9), relative=0)
        x += wdt + 12
    y -= 10
    c.setFillColor(LIME)
    c.rect(ML, y, CW, 3, stroke=0, fill=1)
    y -= 14

    def section(title):
        nonlocal y
        y -= 11
        c.setFillColor(INK)
        c.setFont("Body-Bold", 10.5)
        c.drawString(ML, y, title.upper())
        c.setStrokeColor(RULE)
        c.setLineWidth(0.6)
        tw = pdfmetrics.stringWidth(title.upper(), "Body-Bold", 10.5)
        c.line(ML + tw + 6, y + 3, ML + CW, y + 3)
        y -= 13

    def para(text, size=9.9, font="Body", color=INK, indent=0, lead=12.8):
        nonlocal y
        c.setFillColor(color)
        c.setFont(font, size)
        for ln in wrap(text, font, size, CW - indent):
            c.drawString(ML + indent, y, ln)
            y -= lead

    section("Profile")
    para(CV["summary"])

    section("Experience")
    for e in CV["experience"]:
        c.setFillColor(INK)
        c.setFont("Body-Bold", 10.5)
        c.drawString(ML, y, e["role"])
        c.setFont("Body", 9.5)
        c.setFillColor(MUTED)
        c.drawRightString(ML + CW, y, e["meta"])
        y -= 12
        para(e["org"], size=9.6, font="Body-Italic", color=MUTED)
        for b in e["bullets"]:
            c.setFillColor(INK)
            c.circle(ML + 3, y + 3, 1.1, stroke=0, fill=1)
            para(b, indent=9)
        y -= 6

    section("Selected projects")
    for t, d in CV["projects"]:
        c.setFillColor(INK)
        c.setFont("Body-Bold", 9.8)
        c.drawString(ML, y, t)
        y -= 11.5
        para(d, color=HexColor("#333333"))
        y -= 2

    section("Skills & tools")
    for k, v in CV["skills"]:
        c.setFillColor(INK)
        c.setFont("Body-Bold", 9.6)
        c.drawString(ML, y, k)
        c.setFont("Body", 9.6)
        lines = wrap(v, "Body", 9.6, CW - 36 * mm)
        for i, ln in enumerate(lines):
            c.drawString(ML + 36 * mm, y, ln)
            y -= 12

    # education + organisations side by side
    section("Education & organisations")
    top = y
    col = CW / 2 - 4 * mm
    for school, prog, per in CV["education"]:
        c.setFillColor(INK)
        c.setFont("Body-Bold", 9.8)
        c.drawString(ML, y, school)
        y -= 11.5
        c.setFont("Body", 9.4)
        c.setFillColor(MUTED)
        c.drawString(ML, y, f"{prog}  ·  {per}")
        y -= 14
    yl = y
    y = top
    x2 = ML + CW / 2 + 4 * mm
    for o in CV["organisations"]:
        c.setFillColor(INK)
        c.setFont("Body", 9.4)
        for ln in wrap(o, "Body", 9.4, col):
            c.drawString(x2, y, ln)
            y -= 11.5
        y -= 2.5
    y = min(y, yl)

    c.showPage()
    c.save()
    return y


# ---------- HTML (print to PDF from any browser: A4, margins none) ----------
def e(s):
    return html.escape(s)


def build_html(path):
    exp = "".join(
        f"""<div class="item"><div class="row"><b>{e(x['role'])}</b><span class="meta">{e(x['meta'])}</span></div>
<div class="org">{e(x['org'])}</div><ul>{''.join(f'<li>{e(b)}</li>' for b in x['bullets'])}</ul></div>"""
        for x in CV["experience"]
    )
    proj = "".join(f"<div class='item'><b>{e(t)}</b><p>{e(d)}</p></div>" for t, d in CV["projects"])
    skills = "".join(f"<div class='skill'><b>{e(k)}</b><span>{e(v)}</span></div>" for k, v in CV["skills"])
    edu = "".join(f"<div class='item'><b>{e(s)}</b><div class='meta'>{e(p)} · {e(per)}</div></div>" for s, p, per in CV["education"])
    org = "".join(f"<li>{e(o)}</li>" for o in CV["organisations"])
    contacts = "".join(f"<a href='{e(u)}'>{e(t)}</a>" for _, t, u in CV["contacts"])
    doc = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>{e(CV['name'])} · CV</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600;700&display=swap" rel="stylesheet">
<style>
@page {{ size: A4; margin: 0; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
body {{ font: 9.6pt/1.42 "Geist", system-ui, sans-serif; color: #111; background: #eee; }}
.page {{ width: 210mm; min-height: 297mm; margin: 0 auto; padding: 15mm 16mm; background: #fff; }}
h1 {{ font-size: 25pt; letter-spacing: -0.02em; line-height: 1.05; }}
.title {{ font-size: 12.5pt; margin-top: 3pt; }}
.line, .meta, .org {{ color: #555; }}
.contacts {{ display: flex; flex-wrap: wrap; gap: 2pt 12pt; margin-top: 4pt; }}
.contacts a {{ color: #111; text-decoration: none; }}
.bar {{ height: 3pt; background: #D7F55A; margin: 8pt 0 6pt; }}
h2 {{ font-size: 10pt; text-transform: uppercase; letter-spacing: 0.04em; display: flex; align-items: center; gap: 6pt; margin: 9pt 0 5pt; }}
h2::after {{ content: ""; flex: 1; border-top: 0.6pt solid #d9d9d9; }}
.item {{ margin-bottom: 5pt; }}
.row {{ display: flex; justify-content: space-between; gap: 8pt; }}
.org {{ font-style: italic; }}
ul {{ padding-left: 11pt; }}
.skill {{ display: grid; grid-template-columns: 36mm 1fr; }}
.two {{ display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }}
@media print {{ body {{ background: #fff; }} .page {{ margin: 0; }} }}
</style></head><body><main class="page">
<h1>{e(CV['name'])}</h1><div class="title">{e(CV['title'])}</div>
<div class="line">{e(CV['line'])}</div><div class="contacts">{contacts}</div><div class="bar"></div>
<h2>Profile</h2><p>{e(CV['summary'])}</p>
<h2>Experience</h2>{exp}
<h2>Selected projects</h2>{proj}
<h2>Skills &amp; tools</h2>{skills}
<h2>Education &amp; organisations</h2><div class="two"><div>{edu}</div><ul>{org}</ul></div>
</main></body></html>
"""
    path.write_text(doc, encoding="utf-8")


if __name__ == "__main__":
    pdf = OUT / "Fabian-Ahmad-Revindra-CV.pdf"
    end_y = build_pdf(pdf)
    build_html(OUT / "Fabian-Ahmad-Revindra-CV.html")
    print("pdf bottom y (mm):", round(end_y / mm, 1), "(must stay above ~12)")
