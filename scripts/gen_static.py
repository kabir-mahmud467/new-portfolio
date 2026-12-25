#!/usr/bin/env python3
"""Generates static marketing assets from scripts/.content.json:

  public/og/*.png         1200x630 social cards (one per page / project)
  public/apple-touch-icon.png, icon-192.png, icon-512.png, favicon.ico
  public/sitemap.xml
  public/robots.txt
  public/llms.txt

Run via `npm run static` (which first exports the content module to JSON).
Requires Pillow (`pip install pillow`).
"""
from __future__ import annotations

import json
import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
MANIFEST = json.loads((ROOT / "scripts" / ".content.json").read_text())

W, H = 1200, 630

FONT_BOLD = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
FONT_REGULAR = "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"
FONT_MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"

FALLBACK_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FALLBACK_MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.truetype(FALLBACK_BOLD, size)


def hex_rgb(value: str) -> tuple[int, int, int]:
    value = value.lstrip("#")
    return tuple(int(value[i : i + 2], 16) for i in (0, 2, 4))  # type: ignore[return-value]


def rgba(value: str, alpha: int) -> tuple[int, int, int, int]:
    r, g, b = hex_rgb(value)
    return (r, g, b, alpha)


def glow(size: tuple[int, int], centre: tuple[float, float], radius: float, colour: tuple[int, int, int, int]) -> Image.Image:
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    cx, cy = centre
    draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=colour)
    return layer.filter(ImageFilter.GaussianBlur(radius * 0.55))


def wrap(draw: ImageDraw.ImageDraw, text: str, face: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if draw.textlength(candidate, font=face) <= max_width or not current:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def fit_headline(draw: ImageDraw.ImageDraw, text: str, max_width: int, start: int = 86, minimum: int = 54):
    size = start
    while size > minimum:
        face = font(FONT_BOLD, size)
        lines = wrap(draw, text, face, max_width)
        if len(lines) <= 3 and all(draw.textlength(line, font=face) <= max_width for line in lines):
            return face, lines, size
        size -= 4
    face = font(FONT_BOLD, minimum)
    return face, wrap(draw, text, face, max_width)[:3], minimum


def make_og(entry: dict, out_path: Path, initials: str, brand: str, site_url: str) -> None:
    accent = entry.get("accent", "#ff2d95")
    accent2 = entry.get("accent2", "#28f0ff")
    rng = random.Random(7)

    # Base: deep space gradient
    base = Image.new("RGB", (W, H), (5, 6, 14))
    top = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    td = ImageDraw.Draw(top)
    for y in range(H):
        t = y / H
        td.line([(0, y), (W, y)], fill=(7 + int(4 * t), 8 + int(6 * t), 20 + int(14 * t), 255))
    base.alpha_composite(top) if base.mode == "RGBA" else base.paste(top, (0, 0), top)

    # Nebula glows
    for centre, radius, colour in [
        ((1050, 90), 330, rgba(accent2, 120)),
        ((1010, 520), 300, rgba(accent, 95)),
        ((420, 620), 360, rgba("#28f0ff", 45)),
        ((120, 40), 260, rgba("#8b5cf6", 55)),
    ]:
        base.paste(glow((W, H), centre, radius, colour), (0, 0), glow((W, H), centre, radius, colour))
    # touch of dark vignette on the left for text contrast
    vignette = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    vd = ImageDraw.Draw(vignette)
    for x in range(0, 760, 4):
        alpha = int(140 * (1 - x / 760) ** 1.6)
        vd.rectangle((x, 0, x + 4, H), fill=(5, 6, 14, alpha))
    base.paste(vignette, (0, 0), vignette)

    # Stars
    stars = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(stars)
    star_colours = ["#ffffff", "#ffffff", "#9ad8ff", "#ff8fc7", "#ffd18c", "#b9a4ff"]
    for _ in range(260):
        x, y = rng.uniform(0, W), rng.uniform(0, H)
        r = rng.choice([0.7, 0.8, 1.0, 1.2, 1.6, 2.2])
        alpha = rng.randint(70, 230)
        sd.ellipse((x - r, y - r, x + r, y + r), fill=rgba(rng.choice(star_colours), alpha))
    base.paste(stars, (0, 0), stars)

    # Planet / orbit motif on the right
    motif = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    md = ImageDraw.Draw(motif)
    cx, cy = 965, 315
    # glow behind planet
    halo = glow((W, H), (cx, cy), 230, rgba(accent2, 85))
    motif.alpha_composite(halo)
    # outer orbit rings (tilted ellipses)
    for scale_x, scale_y, alpha, width in [(1.0, 0.34, 110, 3), (0.78, 0.27, 75, 2), (1.22, 0.42, 55, 2)]:
        box = (cx - 235 * scale_x, cy - 235 * scale_x * scale_y, cx + 235 * scale_x, cy + 235 * scale_x * scale_y)
        md.ellipse(box, outline=rgba("#ffffff", alpha), width=width)
    # planet with vertical gradient
    pr = 132
    planet = Image.new("RGBA", (pr * 2 + 4, pr * 2 + 4), (0, 0, 0, 0))
    pd = ImageDraw.Draw(planet)
    c1, c2 = hex_rgb(accent), hex_rgb(accent2)
    for y in range(pr * 2 + 4):
        t = y / (pr * 2 + 4)
        col = tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3))
        pd.line([(0, y), (pr * 2 + 4, y)], fill=col + (255,))
    mask = Image.new("L", planet.size, 0)
    ImageDraw.Draw(mask).ellipse((2, 2, pr * 2 + 2, pr * 2 + 2), fill=255)
    planet.putalpha(mask)
    # shade the planet (sphere-like)
    shade = Image.new("RGBA", planet.size, (0, 0, 0, 0))
    shd = ImageDraw.Draw(shade)
    for y in range(planet.size[1]):
        t = y / planet.size[1]
        shd.line([(0, y), (planet.size[0], y)], fill=(5, 6, 14, int(150 * (t ** 1.5) + 40)))
    shade.putalpha(Image.composite(shade.getchannel("A"), Image.new("L", planet.size, 0), mask))
    planet.alpha_composite(shade)
    # highlight
    hl = Image.new("RGBA", planet.size, (0, 0, 0, 0))
    ImageDraw.Draw(hl).ellipse((34, 26, 132, 118), fill=(255, 255, 255, 46))
    hl = hl.filter(ImageFilter.GaussianBlur(18))
    hl.putalpha(Image.composite(hl.getchannel("A"), Image.new("L", planet.size, 0), mask))
    planet.alpha_composite(hl)
    motif.alpha_composite(planet, (cx - pr, cy - pr))
    # small moon
    mx, my, mr = 1128, 168, 9
    md.ellipse((mx - mr, my - mr, mx + mr, my + mr), fill=rgba("#28f0ff", 255))
    md.ellipse((mx - 28, my - 28, mx + 28, my + 28), fill=rgba("#28f0ff", 45))
    base.paste(motif, (0, 0), motif)

    draw = ImageDraw.Draw(base)

    # Top-left brand
    draw.rounded_rectangle((72, 62, 118, 108), radius=13, fill=rgba(accent, 255))
    brand_face = font(FONT_BOLD, 22)
    tw = draw.textlength(initials, font=brand_face)
    draw.text((95 - tw / 2, 85), initials, font=brand_face, fill=(10, 4, 16), anchor="lm")
    mono = font(FONT_MONO, 17)
    draw.text((132, 85), brand, font=mono, fill=(170, 180, 215), anchor="lm")

    # Kicker with accent line
    kicker = entry.get("label", "PORTFOLIO").upper()
    kicker_face = font(FONT_MONO, 19)
    draw.line((72, 190, 108, 190), fill=rgba(accent2, 255), width=3)
    draw.text((122, 190), kicker, font=kicker_face, fill=rgba(accent2, 255), anchor="lm")

    # Headline
    max_text_width = 760
    face, lines, size = fit_headline(draw, entry.get("headline", ""), max_text_width)
    line_height = int(size * 1.08)
    y = 232
    for line in lines:
        draw.text((70, y), line, font=face, fill=(244, 246, 255))
        y += line_height

    # Subtitle
    sub_face = font(FONT_REGULAR, 27)
    sub_lines = wrap(draw, entry.get("sub", ""), sub_face, 700)[:2]
    y += 10
    for line in sub_lines:
        draw.text((72, y), line, font=sub_face, fill=(176, 186, 222))
        y += 38

    # Bottom bar
    draw.line((72, 546, W - 72, 546), fill=(150, 170, 255, 45), width=1)
    draw.text((72, 578), "Portfolio · React Router · Three.js · WebGL", font=font(FONT_MONO, 16), fill=(120, 132, 170), anchor="lm")
    url = site_url.replace("https://", "").replace("http://", "").rstrip("/")
    draw.text((W - 72, 578), url, font=font(FONT_MONO, 16), fill=(120, 132, 170), anchor="rm")

    # Accent corner bracket
    draw.line((W - 118, 62, W - 72, 62), fill=rgba(accent, 255), width=3)
    draw.line((W - 72, 62, W - 72, 108), fill=rgba(accent, 255), width=3)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    base.save(out_path, "PNG", optimize=True)


def make_touch_icon(out_path: Path, initials: str) -> None:
    size = 180
    img = Image.new("RGBA", (size, size), (7, 8, 24, 255))
    glow_layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow_layer)
    gd.ellipse((20, 20, 160, 160), fill=(255, 179, 71, 70))
    img.alpha_composite(glow_layer.filter(ImageFilter.GaussianBlur(26)))
    d = ImageDraw.Draw(img)
    d.ellipse((26, 26, 154, 154), outline=(255, 45, 149, 255), width=7)
    d.ellipse((38, 38, 142, 142), outline=(40, 240, 255, 255), width=4)
    face = font(FONT_BOLD, 66)
    d.text((size / 2, size / 2 + 2), initials, font=face, fill=(244, 246, 255), anchor="mm")
    img.convert("RGB").save(out_path, "PNG", optimize=True)


def make_icons(touch_path: Path, initials: str) -> None:
    make_touch_icon(touch_path, initials)
    img = Image.open(touch_path).convert("RGB")
    for size in (192, 512):
        img.resize((size, size), Image.Resampling.LANCZOS).save(PUBLIC / f"icon-{size}.png", "PNG", optimize=True)
    img.resize((48, 48), Image.Resampling.LANCZOS).save(
        PUBLIC / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)]
    )


def make_sitemap(paths: list[str], site_url: str, generated_at: str) -> None:
    priorities = {
        "/": "1.0",
        "/projects": "0.9",
        "/tools": "0.8",
        "/about": "0.8",
        "/contact": "0.8",
        "/writing": "0.7",
        "/experience": "0.7",
        "/skills": "0.7",
    }
    lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for path in paths:
        loc = f"{site_url}{'/' if path == '/' else path}"
        priority = "0.6" if path.startswith("/projects/") else priorities.get(path, "0.6")
        lines += [
            "  <url>",
            f"    <loc>{loc}</loc>",
            f"    <lastmod>{generated_at}</lastmod>",
            "    <changefreq>monthly</changefreq>",
            f"    <priority>{priority}</priority>",
            "  </url>",
        ]
    lines.append("</urlset>")
    (PUBLIC / "sitemap.xml").write_text("\n".join(lines) + "\n")


def make_robots(site_url: str) -> None:
    (PUBLIC / "robots.txt").write_text(
        "User-agent: *\nAllow: /\nDisallow: /terminal\n\n" f"Sitemap: {site_url}/sitemap.xml\n"
    )


def main() -> None:
    site_url = MANIFEST["siteUrl"].rstrip("/")
    initials = MANIFEST["initials"]
    for entry in MANIFEST["og"]:
        make_og(entry, PUBLIC / "og" / entry["file"], initials, MANIFEST["brand"], site_url)
    make_icons(PUBLIC / "apple-touch-icon.png", initials)
    # Vercel cleanUrls serves these as /tools/<name>; keep canonicals + sitemap aligned.
    tool_paths = sorted(
        f"/tools/{p.stem}" for p in (PUBLIC / "tools").glob("*.html") if p.name != "index.html"
    )
    paths = list(MANIFEST["paths"]) + tool_paths
    make_sitemap(paths, site_url, MANIFEST["generatedAt"])
    make_robots(site_url)
    (PUBLIC / "llms.txt").write_text(
        "\n".join(
            [
                f"# {MANIFEST['brand']}",
                "",
                "> Portfolio of Kabir Mahmud — software architect and full-stack engineer.",
                "> Production web platforms, 208 free client-side browser tools, project case studies and technical writing.",
                "",
                "## Core pages",
                f"- [Home]({site_url}/): overview, featured projects and interactive 3D galaxy.",
                f"- [Projects]({site_url}/projects): 18 shipped platforms with case studies.",
                f"- [Tools]({site_url}/tools): 208 free browser-based utilities, privacy-first and offline-capable.",
                f"- [Writing]({site_url}/writing): technical writing and engineering guides.",
                f"- [About]({site_url}/about): background, stack and approach.",
                f"- [Experience]({site_url}/experience): timeline of platform work.",
                f"- [Skills]({site_url}/skills): languages, frameworks and infrastructure.",
                f"- [Contact]({site_url}/contact): email and social links.",
                f"- [Sitemap]({site_url}/sitemap.xml)",
                "",
            ]
        )
    )
    print(
        f"[static] wrote {len(MANIFEST['og'])} OG cards, icons, sitemap.xml ({len(paths)} URLs), robots.txt, llms.txt"
    )


if __name__ == "__main__":
    main()
