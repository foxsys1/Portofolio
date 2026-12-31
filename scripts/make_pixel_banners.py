#!/usr/bin/env python3
"""Rain World x Soul Knight x Hollow Knight x Terraria Pixel-Pop asset generator.

Generates razor-sharp native-grid pixel art upscaled strictly 4x via
NEAREST neighbor (0 blur, 0 mixels):
  - public/assets/pixel-pop/mascot-alfred.png        (32x32  -> 128x128 RGBA)
  - public/assets/pixel-pop/sprite-skull.png         (32x32  -> 128x128 RGBA)
  - public/assets/pixel-pop/sprite-star.png          (32x32  -> 128x128 RGBA)
  - public/assets/pixel-pop/banner-dune-api.png      (160x90 -> 640x360 RGBA)
  - public/assets/pixel-pop/banner-ml-benchmarks.png (160x90 -> 640x360 RGBA)
  - public/assets/pixel-pop/banner-ugm-systems.png   (160x90 -> 640x360 RGBA)
  - public/assets/pixel-pop/banner-alfred-mesh.png   (160x90 -> 640x360 RGBA)
  - public/assets/pixel-pop/banner-chess-ml.png      (160x90 -> 640x360 RGBA)
"""

from __future__ import annotations

import math
from pathlib import Path
from PIL import Image, ImageDraw

OUT_DIR = Path("/workspace/portfolio/public/assets/pixel-pop")
OUT_DIR.mkdir(parents=True, exist_ok=True)


def hex_rgba(h: str, a: int = 255) -> tuple[int, int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)


# ---------------------------------------------------------------------------
# Cohesive Rain World x Soul Knight x Hollow Knight x Terraria Palette
# ---------------------------------------------------------------------------
TRANSPARENT = (0, 0, 0, 0)
INK = hex_rgba("#050910")          # Hard outline / shadow
VOID = hex_rgba("#09101A")         # Deep cavern void
INSET = hex_rgba("#0F1820")        # Recessed console well
FOG = hex_rgba("#13212D")          # Atmospheric teal haze
CONCRETE = hex_rgba("#17242B")     # Wet concrete shelter
SLATE = hex_rgba("#1D2D35")        # Dungeon slate masonry
STEEL_SH = hex_rgba("#2D3B42")
STEEL = hex_rgba("#4D5E66")        # Oxidized steel / stone
STEEL_HI = hex_rgba("#6B808A")

BRONZE_SH = hex_rgba("#3A2D24")
BRONZE = hex_rgba("#5C493C")       # Aged bronze trim
BRONZE_HI = hex_rgba("#876D59")

BONE_HI = hex_rgba("#EEF4F6")      # Slugcat bone-white
BONE = hex_rgba("#C8D6DA")
BONE_SH = hex_rgba("#9AB0B8")

# Soul / Five-Pebbles Cyan
BLUE_DEEP = hex_rgba("#08496B")
BLUE_SH = hex_rgba("#0E7AA8")
BLUE = hex_rgba("#34D5FF")
BLUE_HI = hex_rgba("#9CEEFF")
BLUE_PALE = hex_rgba("#16394B")    # Deep twilight cyan-slate wash

# Karma Gold
YELLOW_DEEP = hex_rgba("#734A08")
YELLOW_SH = hex_rgba("#B97A12")
YELLOW_MID = hex_rgba("#D69E24")
YELLOW = hex_rgba("#E6B83A")
YELLOW_HI = hex_rgba("#FFE28A")

# Outskirts Emerald
MINT_DEEP = hex_rgba("#114530")
MINT_SH = hex_rgba("#227A54")
MINT = hex_rgba("#3EB489")
MINT_HI = hex_rgba("#83E3BD")

# Chartreuse Moss
MOSS_SH = hex_rgba("#6E8219")
MOSS = hex_rgba("#B3BF26")
MOSS_HI = hex_rgba("#DBE667")

# Industrial Rust / Terracotta
RUST_DEEP = hex_rgba("#592310")
RUST_SH = hex_rgba("#8F3B1B")
RUST = hex_rgba("#D16236")
RUST_HI = hex_rgba("#F0926B")

# Wormgrass Crimson
CORAL_SH = hex_rgba("#991A2D")
CORAL = hex_rgba("#E6324B")
CORAL_HI = hex_rgba("#FF7D90")

# Crystal Violet
PINK_SH = hex_rgba("#8B3FB8")
PINK = hex_rgba("#C86DF2")
PINK_HI = hex_rgba("#E6B3FF")

BAYER_4X4 = (
    (0, 8, 2, 10),
    (12, 4, 14, 6),
    (3, 11, 1, 9),
    (15, 7, 13, 5),
)

# Crisp 3x5 bitmap pixel font (100% native grid, zero antialiasing)
FONT_3X5: dict[str, tuple[str, ...]] = {
    "0": ("111", "101", "101", "101", "111"),
    "1": ("010", "110", "010", "010", "111"),
    "2": ("111", "001", "111", "100", "111"),
    "3": ("111", "001", "111", "001", "111"),
    "4": ("101", "101", "111", "001", "001"),
    "5": ("111", "100", "111", "001", "111"),
    "6": ("111", "100", "111", "101", "111"),
    "7": ("111", "001", "010", "010", "010"),
    "8": ("111", "101", "111", "101", "111"),
    "9": ("111", "101", "111", "001", "111"),
    "A": ("010", "101", "111", "101", "101"),
    "B": ("110", "101", "110", "101", "110"),
    "C": ("111", "100", "100", "100", "111"),
    "D": ("110", "101", "101", "101", "110"),
    "E": ("111", "100", "110", "100", "111"),
    "F": ("111", "100", "110", "100", "100"),
    "G": ("111", "100", "101", "101", "111"),
    "H": ("101", "101", "111", "101", "101"),
    "I": ("111", "010", "010", "010", "111"),
    "J": ("001", "001", "001", "101", "111"),
    "K": ("101", "101", "110", "101", "101"),
    "L": ("100", "100", "100", "100", "111"),
    "M": ("101", "111", "111", "101", "101"),
    "N": ("111", "101", "101", "101", "101"),
    "O": ("111", "101", "101", "101", "111"),
    "P": ("111", "101", "111", "100", "100"),
    "Q": ("111", "101", "101", "111", "001"),
    "R": ("110", "101", "110", "101", "101"),
    "S": ("111", "100", "111", "001", "111"),
    "T": ("111", "010", "010", "010", "010"),
    "U": ("101", "101", "101", "101", "111"),
    "V": ("101", "101", "101", "101", "010"),
    "W": ("101", "101", "111", "111", "101"),
    "X": ("101", "101", "010", "101", "101"),
    "Y": ("101", "101", "010", "010", "010"),
    "Z": ("111", "001", "010", "100", "111"),
    "$": ("010", "111", "110", "011", "111"),
    "%": ("101", "001", "010", "100", "101"),
    "+": ("000", "010", "111", "010", "000"),
    "-": ("000", "000", "111", "000", "000"),
    ".": ("000", "000", "000", "000", "010"),
    "!": ("010", "010", "010", "000", "010"),
    "/": ("001", "001", "010", "100", "100"),
    ":": ("000", "010", "000", "010", "000"),
    " ": ("000", "000", "000", "000", "000"),
}


# ---------------------------------------------------------------------------
# Core Pixel-Craft Helpers
# ---------------------------------------------------------------------------
def pset(img: Image.Image, x: int, y: int, col: tuple[int, int, int, int]) -> None:
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), col)


def fill_bayer_gradient(
    img: Image.Image,
    box: tuple[int, int, int, int],
    col_a: tuple[int, int, int, int],
    col_b: tuple[int, int, int, int],
    vertical: bool = True,
) -> None:
    x0, y0, x1, y1 = box
    px = img.load()
    span = max(1, (y1 - y0) if vertical else (x1 - x0))
    for y in range(max(0, y0), min(img.height, y1 + 1)):
        for x in range(max(0, x0), min(img.width, x1 + 1)):
            t = ((y - y0) if vertical else (x - x0)) / span
            threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16.0
            px[x, y] = col_b if t > threshold else col_a


def draw_halftone_dots(
    img: Image.Image,
    box: tuple[int, int, int, int],
    dot_col: tuple[int, int, int, int],
    step: int = 4,
    offset: int = 0,
    fade_y: bool = False,
) -> None:
    x0, y0, x1, y1 = box
    px = img.load()
    h = max(1, y1 - y0)
    for gy, y in enumerate(range(y0, y1 + 1, step)):
        row_shift = (step // 2) if (gy % 2 == 1) else 0
        for x in range(x0 + row_shift + offset, x1 + 1, step):
            if fade_y and (y - y0) > h * 0.72 and ((x + y) % 3 == 0):
                continue
            if 0 <= x < img.width and 0 <= y < img.height:
                px[x, y] = dot_col


def draw_brutalist_box(
    img: Image.Image,
    x0: int,
    y0: int,
    x1: int,
    y1: int,
    fill: tuple[int, int, int, int],
    outline: tuple[int, int, int, int] = INK,
    shadow: tuple[int, int, int, int] | None = INK,
    shadow_dx: int = 2,
    shadow_dy: int = 2,
    bevel_hi: tuple[int, int, int, int] | None = None,
    bevel_sh: tuple[int, int, int, int] | None = None,
) -> None:
    d = ImageDraw.Draw(img)
    if shadow is not None:
        d.rectangle((x0 + shadow_dx, y0 + shadow_dy, x1 + shadow_dx, y1 + shadow_dy), fill=shadow)
    d.rectangle((x0, y0, x1, y1), fill=fill, outline=outline)
    if bevel_hi is not None and x1 - x0 >= 3 and y1 - y0 >= 3:
        d.line((x0 + 1, y0 + 1, x1 - 1, y0 + 1), fill=bevel_hi)
        d.line((x0 + 1, y0 + 1, x0 + 1, y1 - 1), fill=bevel_hi)
    if bevel_sh is not None and x1 - x0 >= 3 and y1 - y0 >= 3:
        d.line((x0 + 1, y1 - 1, x1 - 1, y1 - 1), fill=bevel_sh)
        d.line((x1 - 1, y0 + 1, x1 - 1, y1 - 1), fill=bevel_sh)


def text_width(text: str) -> int:
    if not text:
        return 0
    return sum(2 if ch in (".", "!") else 4 for ch in text) - 1


def draw_pixel_text(
    img: Image.Image,
    x: int,
    y: int,
    text: str,
    color: tuple[int, int, int, int],
    shadow: tuple[int, int, int, int] | None = None,
) -> int:
    cx = x
    for ch in text.upper():
        glyph = FONT_3X5.get(ch, FONT_3X5[" "])
        cols = (1,) if ch in (".", "!") else (0, 1, 2)
        if shadow is not None:
            for r, row in enumerate(glyph):
                for ci, c in enumerate(cols):
                    if row[c] == "1":
                        pset(img, cx + ci + 1, y + r + 1, shadow)
        for r, row in enumerate(glyph):
            for ci, c in enumerate(cols):
                if row[c] == "1":
                    pset(img, cx + ci, y + r, color)
        cx += len(cols) + 1
    return cx


def draw_badge(
    img: Image.Image,
    x: int,
    y: int,
    text: str,
    fill: tuple[int, int, int, int],
    fg: tuple[int, int, int, int] = VOID,
    shadow_dx: int = 1,
    shadow_dy: int = 1,
) -> tuple[int, int]:
    tw = text_width(text)
    x1 = x + tw + 3
    y1 = y + 8
    draw_brutalist_box(img, x, y, x1, y1, fill=fill, outline=INK, shadow=INK, shadow_dx=shadow_dx, shadow_dy=shadow_dy)
    draw_pixel_text(img, x + 2, y + 2, text, fg)
    return x1, y1


def draw_starburst(
    img: Image.Image,
    cx: float,
    cy: float,
    r_outer: float,
    r_inner: float,
    spikes: int,
    fill: tuple[int, int, int, int],
    outline: tuple[int, int, int, int] = INK,
    angle_offset: float = -math.pi / 2,
    shadow: tuple[int, int, int, int] | None = None,
) -> None:
    pts: list[tuple[int, int]] = []
    total = spikes * 2
    for i in range(total):
        ang = angle_offset + i * (math.tau / total)
        r = r_outer if (i % 2 == 0) else r_inner
        pts.append((round(cx + math.cos(ang) * r), round(cy + math.sin(ang) * r)))
    d = ImageDraw.Draw(img)
    if shadow is not None:
        d.polygon([(px + 2, py + 2) for px, py in pts], fill=shadow)
    d.polygon(pts, fill=fill, outline=outline)


def draw_pixel_sparkle(img: Image.Image, cx: int, cy: int, col: tuple[int, int, int, int], size: int = 1) -> None:
    pset(img, cx, cy, BONE_HI)
    for k in range(1, size + 1):
        pset(img, cx - k, cy, col)
        pset(img, cx + k, cy, col)
        pset(img, cx, cy - k, col)
        pset(img, cx, cy + k, col)


def draw_window_frame(
    img: Image.Image,
    accent_color: tuple[int, int, int, int],
    bg_color: tuple[int, int, int, int],
    title_text: str = "",
) -> None:
    """Weathered dungeon-slate & oxidized-bronze Rain World console frame."""
    w, h = img.width, img.height
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, w - 1, h - 1), fill=bg_color)
    # Recessed titlebar plate in concrete/steel
    d.rectangle((2, 2, w - 3, 9), fill=SLATE)
    d.line((2, 2, w - 3, 2), fill=STEEL_HI)
    d.line((2, 9, w - 3, 9), fill=STEEL_SH)
    # Accent glow strip along left titlebar edge
    d.rectangle((2, 2, 24, 9), fill=STEEL_SH)
    d.line((2, 2, 24, 2), fill=accent_color)
    # 3 glowing shelter status pips (crimson, gold, emerald)
    for i, dc in enumerate((CORAL, YELLOW, MINT)):
        dx = 5 + i * 5
        d.rectangle((dx, 4, dx + 2, 6), fill=dc)
        pset(img, dx, 4, BONE_HI)
        d.rectangle((dx - 1, 4, dx - 1, 6), fill=INK)
        d.rectangle((dx + 3, 4, dx + 3, 6), fill=INK)
        d.line((dx, 3, dx + 2, 3), fill=INK)
        d.line((dx, 7, dx + 2, 7), fill=INK)
    # Crisp cyan/bone title text on right
    if title_text:
        tw = text_width(title_text)
        tx = w - 8 - tw
        draw_pixel_text(img, tx, 3, title_text, BONE_HI, shadow=INK)
    # Divider + thick weathered outer border (2px)
    d.rectangle((0, 10, w - 1, 11), fill=INK)
    d.line((2, 10, w - 3, 10), fill=BRONZE)
    d.rectangle((0, 0, w - 1, h - 1), outline=INK)
    d.rectangle((1, 1, w - 2, h - 2), outline=STEEL_SH)
    # Oxidized bronze corner rivets
    for rx, ry in ((1, 1), (w - 2, 1), (1, h - 2), (w - 2, h - 2)):
        pset(img, rx, ry, BRONZE_HI)
    # Tiny chartreuse moss flecks along upper frame edge
    for mx, my, mc in ((28, 1, MOSS), (29, 1, MINT_SH), (w - 18, 1, MOSS_SH), (3, h - 2, MOSS_SH), (4, h - 2, MOSS)):
        pset(img, mx, my, mc)


def outline_alpha_sprite(img: Image.Image, outline_col: tuple[int, int, int, int] = INK) -> None:
    src = img.copy()
    sp = src.load()
    dp = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            if sp[x, y][3] > 0:
                continue
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if 0 <= nx < w and 0 <= ny < h and sp[nx, ny][3] > 0:
                    dp[x, y] = outline_col
                    break


def save_pixel_art(img: Image.Image, name: str, scale: int = 4) -> Path:
    up = img.resize((img.width * scale, img.height * scale), Image.Resampling.NEAREST)
    out = OUT_DIR / name
    up.save(out, format="PNG", optimize=True)
    return out


# ---------------------------------------------------------------------------
# 1. mascot-alfred.png (32x32 -> 128x128 RGBA) — matches alfred-sentinel-sheet
# ---------------------------------------------------------------------------
def make_mascot_alfred() -> Path:
    img = Image.new("RGBA", (32, 32), TRANSPARENT)
    d = ImageDraw.Draw(img)

    # Brass antenna stem & Karma-gold/cyan spark bulb
    d.rectangle((15, 3, 16, 5), fill=BRONZE)
    pset(img, 15, 3, BRONZE_HI)
    d.rectangle((14, 1, 17, 2), fill=YELLOW)
    pset(img, 15, 1, BONE_HI)
    pset(img, 13, 1, YELLOW_HI)
    pset(img, 18, 2, BLUE_HI)

    # Oxidized rust/bronze side dials
    d.rectangle((4, 11, 5, 14), fill=RUST)
    pset(img, 4, 11, RUST_HI)
    pset(img, 4, 14, RUST_SH)
    d.rectangle((26, 11, 27, 14), fill=BRONZE)
    pset(img, 27, 11, BRONZE_HI)
    pset(img, 27, 14, BRONZE_SH)

    # Dungeon-stone CRT chassis
    d.rectangle((6, 6, 25, 20), fill=STEEL)
    for cx, cy in ((6, 6), (25, 6), (6, 20), (25, 20)):
        pset(img, cx, cy, TRANSPARENT)
    d.line((7, 6, 24, 6), fill=STEEL_HI)
    d.line((6, 7, 6, 19), fill=STEEL_HI)
    d.rectangle((7, 18, 24, 19), fill=STEEL_SH)
    d.rectangle((23, 8, 24, 19), fill=STEEL_SH)
    d.line((7, 20, 24, 20), fill=CONCRETE)
    d.line((25, 7, 25, 19), fill=CONCRETE)

    # Bronze rivets & moss fleck
    for rx, ry in ((7, 7), (24, 7), (7, 19), (24, 19)):
        pset(img, rx, ry, BRONZE_HI if rx < 12 else BRONZE)
    pset(img, 9, 6, MOSS)
    pset(img, 10, 6, MINT_SH)
    pset(img, 9, 7, MOSS)
    pset(img, 22, 18, MINT)
    pset(img, 20, 18, CORAL)

    # Recessed dark visor screen
    d.rectangle((8, 8, 23, 16), fill=VOID)
    for sy in (10, 12, 14, 16):
        d.line((9, sy, 22, sy), fill=CONCRETE)
    d.line((9, 8, 13, 8), fill=STEEL_SH)
    d.rectangle((8, 8, 23, 16), outline=INK)

    # Glowing Soul-cyan pixel eyes & smile
    d.rectangle((11, 10, 13, 12), fill=BLUE)
    pset(img, 11, 10, BONE_HI)
    pset(img, 13, 12, BLUE_SH)
    d.rectangle((18, 10, 20, 12), fill=BLUE)
    pset(img, 18, 10, BONE_HI)
    pset(img, 20, 12, BLUE_SH)
    d.line((13, 14, 18, 14), fill=BLUE)
    pset(img, 12, 13, BLUE_HI)
    pset(img, 19, 13, BLUE_HI)

    # Iron tuxedo shoulders & bone shirt V-front
    d.rectangle((13, 21, 18, 22), fill=STEEL_SH)
    d.rectangle((8, 23, 23, 29), fill=SLATE)
    d.rectangle((7, 24, 24, 29), fill=SLATE)
    d.line((8, 23, 11, 23), fill=STEEL)
    d.line((7, 24, 7, 28), fill=STEEL)
    d.rectangle((21, 24, 24, 29), fill=CONCRETE)
    d.polygon([(12, 23), (19, 23), (16, 29), (15, 29)], fill=BONE)
    d.line((12, 23, 15, 29), fill=BONE_SH)
    d.line((11, 23, 14, 28), fill=STEEL_HI)
    d.line((20, 23, 17, 28), fill=STEEL_SH)
    pset(img, 15, 27, YELLOW_HI)
    pset(img, 16, 27, YELLOW)
    pset(img, 15, 28, YELLOW_SH)
    pset(img, 16, 28, YELLOW_DEEP)
    d.line((9, 26, 10, 26), fill=MINT)

    # Crimson butler bowtie
    d.rectangle((11, 21, 14, 23), fill=CORAL)
    pset(img, 11, 21, CORAL_HI)
    pset(img, 12, 21, CORAL_HI)
    pset(img, 11, 23, CORAL_SH)
    d.rectangle((17, 21, 20, 23), fill=CORAL)
    pset(img, 18, 21, CORAL_HI)
    pset(img, 19, 21, CORAL_HI)
    pset(img, 20, 23, CORAL_SH)
    d.rectangle((15, 21, 16, 23), fill=CORAL_SH)
    pset(img, 15, 21, CORAL)
    pset(img, 14, 22, INK)
    pset(img, 17, 22, INK)

    outline_alpha_sprite(img, INK)
    return save_pixel_art(img, "mascot-alfred.png", scale=4)


# ---------------------------------------------------------------------------
# 2. sprite-skull.png (32x32 -> 128x128 RGBA) — Rain World / Hollow Knight skull
# ---------------------------------------------------------------------------
def make_sprite_skull() -> Path:
    img = Image.new("RGBA", (32, 32), TRANSPARENT)
    d = ImageDraw.Draw(img)

    # Cranium dome (bone-white with cool slate shading)
    d.ellipse((6, 4, 25, 21), fill=BONE)
    d.ellipse((8, 5, 20, 14), fill=BONE_HI)
    d.arc((7, 5, 24, 21), start=310, end=105, fill=BONE_SH)
    d.rectangle((21, 10, 24, 17), fill=BONE_SH)
    # Cheekbones
    d.rectangle((8, 17, 23, 21), fill=BONE)
    d.line((19, 17, 23, 17), fill=BONE_SH)
    d.line((20, 18, 23, 21), fill=BONE_SH)
    # Jaw / teeth block
    d.rectangle((10, 21, 21, 26), fill=BONE)
    d.line((19, 22, 21, 26), fill=BONE_SH)
    d.line((11, 26, 20, 26), fill=BONE_SH)
    # Tooth vertical gaps
    for tx in (12, 15, 18):
        d.line((tx, 23, tx, 26), fill=CONCRETE)
    d.line((10, 22, 21, 22), fill=STEEL_SH)

    # Hairline bone crack on crown
    for cx, cy in ((18, 5), (17, 6), (17, 7), (16, 8), (15, 8), (14, 9)):
        pset(img, cx, cy, STEEL_SH)
    pset(img, 18, 6, CONCRETE)

    # Chartreuse moss fleck clinging to left temple
    for mx, my, mc in ((8, 7, MOSS), (9, 6, MOSS_HI), (7, 8, MINT_SH), (8, 8, MOSS_SH), (7, 9, MINT)):
        pset(img, mx, my, mc)

    # Deep dark eye sockets with glowing Wormgrass crimson cores
    for sx0, sx1 in ((9, 14), (17, 22)):
        d.rectangle((sx0, 12, sx1, 17), fill=VOID)
        d.line((sx0, 12, sx1, 12), fill=INK)
        # Glowing crimson iris embers inside sockets
        d.rectangle((sx0 + 1, 14, sx1 - 1, 16), fill=CORAL_SH)
        d.rectangle((sx0 + 2, 14, sx1 - 2, 15), fill=CORAL)
        pset(img, sx0 + 2, 14, CORAL_HI)

    # Nasal triangular cavity
    d.polygon([(15, 17), (16, 17), (14, 20), (17, 20)], fill=VOID)

    # Tiny floating crimson ember glint above skull
    outline_alpha_sprite(img, INK)
    pset(img, 11, 14, BONE_HI)
    pset(img, 19, 14, BONE_HI)
    return save_pixel_art(img, "sprite-skull.png", scale=4)


# ---------------------------------------------------------------------------
# 3. sprite-star.png (32x32 -> 128x128 RGBA) — Karma-gold 8-pt relic star
# ---------------------------------------------------------------------------
def make_sprite_star() -> Path:
    img = Image.new("RGBA", (32, 32), TRANSPARENT)
    cx, cy = 16, 16

    # Outer 8-point gold relic starburst (4 long cardinal + 4 shorter diagonal)
    draw_starburst(img, cx, cy, r_outer=13.5, r_inner=5.0, spikes=4, fill=YELLOW, outline=YELLOW_SH, angle_offset=-math.pi / 2)
    draw_starburst(img, cx, cy, r_outer=9.5, r_inner=4.5, spikes=4, fill=YELLOW_MID, outline=YELLOW_DEEP, angle_offset=-math.pi / 4)
    # Re-paint bright top-left highlight arms on cardinal spikes
    d = ImageDraw.Draw(img)
    d.polygon([(16, 3), (14, 13), (16, 16)], fill=YELLOW_HI)
    d.polygon([(3, 16), (13, 14), (16, 16)], fill=YELLOW_HI)
    d.polygon([(16, 3), (18, 13), (16, 16)], fill=YELLOW)
    d.polygon([(29, 16), (19, 14), (16, 16)], fill=YELLOW)
    d.polygon([(16, 29), (14, 19), (16, 16)], fill=YELLOW_SH)
    d.polygon([(16, 29), (18, 19), (16, 16)], fill=YELLOW_DEEP)

    # Central bronze bezel + Soul-cyan luminous jewel
    d.ellipse((11, 11, 21, 21), fill=BRONZE_SH, outline=INK)
    d.ellipse((12, 12, 20, 20), fill=BLUE_SH)
    d.ellipse((13, 13, 19, 19), fill=BLUE)
    d.ellipse((14, 14, 17, 17), fill=BLUE_HI)
    pset(img, 14, 14, BONE_HI)
    pset(img, 15, 14, BONE_HI)
    pset(img, 14, 15, BLUE_HI)

    outline_alpha_sprite(img, INK)
    # Delicate gold glint pixels at tips
    pset(img, 16, 4, BONE_HI)
    pset(img, 4, 16, BONE_HI)
    return save_pixel_art(img, "sprite-star.png", scale=4)


# ---------------------------------------------------------------------------
# 4. banner-dune-api.png (160x90 -> 640x360) — Outskirts twilight Arrakis
# ---------------------------------------------------------------------------
def make_banner_dune_api() -> Path:
    img = Image.new("RGBA", (160, 90), VOID)
    d = ImageDraw.Draw(img)
    draw_window_frame(img, RUST, VOID, "DUNE.GO")

    # Twilight Rain World dusk sky Bayer-dithered from void -> slate -> warm horizon
    fill_bayer_gradient(img, (2, 12, 157, 34), VOID, FOG, vertical=True)
    fill_bayer_gradient(img, (2, 34, 157, 56), FOG, RUST_DEEP, vertical=True)
    draw_halftone_dots(img, (2, 12, 52, 32), STEEL_SH, step=4, fade_y=True)
    draw_halftone_dots(img, (110, 12, 157, 30), BLUE_DEEP, step=4, fade_y=True)

    # Blazing rust & Karma-gold twin suns
    d.ellipse((20, 18, 52, 50), fill=RUST, outline=INK)
    d.ellipse((24, 22, 48, 46), fill=YELLOW, outline=None)
    d.ellipse((28, 25, 42, 39), fill=YELLOW_HI, outline=None)
    d.ellipse((55, 20, 67, 32), fill=BONE, outline=INK)
    d.ellipse((57, 22, 63, 28), fill=YELLOW_HI, outline=None)
    for ang_deg in (-145, -120, -90, -60, -35):
        rad = math.radians(ang_deg)
        d.line((
            round(36 + math.cos(rad) * 19), round(34 + math.sin(rad) * 19),
            round(36 + math.cos(rad) * 23), round(34 + math.sin(rad) * 23),
        ), fill=YELLOW_HI)

    # Layered terracotta / rust / ochre dunes
    back_pts = [(2, 54), (24, 44), (58, 51), (92, 39), (128, 48), (157, 42), (157, 87), (2, 87)]
    d.polygon(back_pts, fill=RUST_SH)
    d.line(back_pts[:6], fill=INK)
    d.polygon([(92, 40), (128, 49), (112, 62), (76, 62)], fill=RUST_DEEP)

    mid_pts = [(2, 62), (38, 52), (78, 60), (114, 52), (157, 60), (157, 87), (2, 87)]
    d.polygon(mid_pts, fill=RUST)
    d.line(mid_pts[:5], fill=RUST_HI)
    d.polygon([(38, 53), (78, 61), (66, 75), (22, 75)], fill=RUST_SH)
    draw_halftone_dots(img, (2, 62, 157, 86), YELLOW_DEEP, step=5)

    fore_pts = [(2, 76), (50, 70), (102, 78), (157, 71), (157, 87), (2, 87)]
    d.polygon(fore_pts, fill=BRONZE_SH)
    d.line(fore_pts[:4], fill=INK)
    d.line([(2, 77), (50, 71), (102, 79), (157, 72)], fill=YELLOW_SH)

    # Bioluminescent cyan & crystal-violet spice sparkles
    for sx, sy, sc in ((14, 50, PINK), (74, 45, BLUE), (84, 34, PINK_HI), (108, 66, BLUE_HI), (146, 56, MINT)):
        draw_pixel_sparkle(img, sx, sy, sc, size=1)

    # Glowing Soul-cyan cable connecting Go Gopher/key to server rack
    cable_pts = [(68, 66), (78, 66), (82, 70), (96, 70), (100, 62), (108, 62)]
    d.line(cable_pts, fill=INK, width=3)
    d.line(cable_pts, fill=BLUE, width=1)
    for px, py in ((76, 66), (89, 70), (103, 62)):
        pset(img, px, py, YELLOW_HI)

    # Go Gopher (emerald/cyan with rust scarf)
    gx, gy = 26, 36
    d.ellipse((gx + 1, gy + 36, gx + 31, gy + 43), fill=INK)
    d.ellipse((gx + 2, gy + 1, gx + 9, gy + 8), fill=MINT, outline=INK)
    d.ellipse((gx + 23, gy + 1, gx + 30, gy + 8), fill=MINT, outline=INK)
    pset(img, gx + 5, gy + 4, RUST_HI)
    pset(img, gx + 26, gy + 4, RUST_HI)
    d.rounded_rectangle((gx + 3, gy + 4, gx + 29, gy + 38), radius=10, fill=MINT, outline=INK)
    d.rectangle((gx + 22, gy + 12, gx + 27, gy + 33), fill=MINT_SH)
    d.line((gx + 8, gy + 36, gx + 24, gy + 36), fill=MINT_DEEP)
    d.line((gx + 9, gy + 6, gx + 16, gy + 6), fill=MINT_HI)
    d.line((gx + 6, gy + 9, gx + 6, gy + 17), fill=MINT_HI)
    d.ellipse((gx + 7, gy + 10, gx + 15, gy + 18), fill=BONE_HI, outline=INK)
    d.ellipse((gx + 17, gy + 10, gx + 25, gy + 18), fill=BONE_HI, outline=INK)
    d.rectangle((gx + 12, gy + 13, gx + 14, gy + 15), fill=VOID)
    pset(img, gx + 12, gy + 13, BLUE_HI)
    d.rectangle((gx + 22, gy + 13, gx + 24, gy + 15), fill=VOID)
    pset(img, gx + 22, gy + 13, BLUE_HI)
    d.ellipse((gx + 11, gy + 18, gx + 21, gy + 24), fill=BONE, outline=INK)
    d.rectangle((gx + 14, gy + 18, gx + 18, gy + 20), fill=INK)
    d.rectangle((gx + 13, gy + 24, gx + 15, gy + 27), fill=BONE_HI, outline=INK)
    d.rectangle((gx + 16, gy + 24, gx + 18, gy + 27), fill=BONE_HI, outline=INK)
    # Rust desert scarf
    d.polygon([(gx + 6, gy + 26), (gx + 26, gy + 26), (gx + 23, gy + 30), (gx + 9, gy + 30)], fill=RUST, outline=INK)
    d.polygon([(gx + 14, gy + 28), (gx + 19, gy + 28), (gx + 16, gy + 34)], fill=RUST_SH, outline=INK)
    d.line((gx + 8, gy + 27, gx + 22, gy + 27), fill=RUST_HI)
    d.rectangle((gx + 7, gy + 37, gx + 13, gy + 40), fill=BONE_SH, outline=INK)
    d.rectangle((gx + 19, gy + 37, gx + 25, gy + 40), fill=BONE_SH, outline=INK)
    d.rectangle((gx + 27, gy + 22, gx + 34, gy + 27), fill=MINT, outline=INK)
    d.rectangle((gx + 32, gy + 21, gx + 36, gy + 26), fill=BONE_SH, outline=INK)

    # Glowing Karma-gold JWT Key
    kx, ky = 65, 36
    draw_pixel_sparkle(img, kx + 4, ky - 2, YELLOW_HI, size=2)
    d.ellipse((kx, ky, kx + 14, ky + 14), fill=YELLOW, outline=INK)
    d.ellipse((kx + 4, ky + 4, kx + 10, ky + 10), fill=BLUE, outline=INK)
    d.line((kx + 3, ky + 2, kx + 9, ky + 2), fill=BONE_HI)
    d.rectangle((kx + 12, ky + 5, kx + 33, ky + 9), fill=YELLOW, outline=INK)
    d.line((kx + 13, ky + 6, kx + 32, ky + 6), fill=YELLOW_HI)
    d.line((kx + 13, ky + 8, kx + 32, ky + 8), fill=YELLOW_SH)
    d.rectangle((kx + 22, ky + 9, kx + 25, ky + 15), fill=YELLOW, outline=INK)
    d.rectangle((kx + 28, ky + 9, kx + 31, ky + 13), fill=YELLOW, outline=INK)
    draw_badge(img, 69, 54, "JWT", fill=PINK, fg=VOID)

    # Dungeon-slate GIN Server Rack
    rx, ry = 109, 34
    draw_brutalist_box(img, rx, ry, rx + 36, ry + 45, fill=SLATE, outline=INK, shadow=INK, shadow_dx=3, shadow_dy=3, bevel_hi=STEEL, bevel_sh=INSET)
    d.rectangle((rx + 2, ry + 2, rx + 34, ry + 5), fill=STEEL_SH)
    for vx in range(rx + 5, rx + 32, 4):
        d.line((vx, ry + 3, vx + 1, ry + 3), fill=VOID)
    led_rows = (
        (MINT, BLUE, YELLOW),
        (MINT, CORAL, BLUE_HI),
        (BLUE, MINT, MINT),
        (YELLOW, BLUE_HI, PINK),
    )
    for i, leds in enumerate(led_rows):
        by = ry + 8 + i * 9
        draw_brutalist_box(img, rx + 3, by, rx + 33, by + 6, fill=CONCRETE, outline=INK, shadow=None, bevel_hi=STEEL_SH)
        for sx in range(rx + 5, rx + 19, 3):
            d.line((sx, by + 2, sx + 1, by + 2), fill=VOID)
            d.line((sx, by + 4, sx + 1, by + 4), fill=VOID)
        for li, lc in enumerate(leds):
            lx = rx + 22 + li * 4
            d.rectangle((lx, by + 2, lx + 1, by + 4), fill=lc)
            pset(img, lx, by + 2, BONE_HI)
    draw_badge(img, rx + 6, ry + 40, "GIN", fill=MINT, fg=VOID)

    # Top-right 200! starburst
    draw_starburst(img, 134, 29, r_outer=17, r_inner=11, spikes=11, fill=CORAL, outline=INK, shadow=INK)
    draw_starburst(img, 134, 29, r_outer=12, r_inner=9, spikes=9, fill=YELLOW, outline=INK)
    draw_pixel_text(img, 128, 27, "200!", VOID)
    draw_badge(img, 7, 15, "GO", fill=YELLOW, fg=VOID)

    return save_pixel_art(img, "banner-dune-api.png", scale=4)


# ---------------------------------------------------------------------------
# 5. banner-ml-benchmarks.png (160x90 -> 640x360) — Dark console + 5-CV
# ---------------------------------------------------------------------------
def make_banner_ml_benchmarks() -> Path:
    img = Image.new("RGBA", (160, 90), INSET)
    d = ImageDraw.Draw(img)
    draw_window_frame(img, PINK, INSET, "ML.BENCH // 5-CV")
    draw_halftone_dots(img, (2, 12, 157, 87), CONCRETE, step=4)

    # --- Top-Left Mini Panel: Outskirts Twilight Ames House ---
    hx0, hy0, hx1, hy1 = 5, 14, 75, 47
    draw_brutalist_box(img, hx0, hy0, hx1, hy1, fill=FOG, outline=STEEL, shadow=INK, shadow_dx=2, shadow_dy=2)
    fill_bayer_gradient(img, (hx0 + 1, hy0 + 1, hx1 - 1, hy0 + 22), VOID, BLUE_PALE, vertical=True)
    # Tiny distant stars
    for sx, sy in ((hx0 + 8, hy0 + 6), (hx0 + 26, hy0 + 4), (hx0 + 64, hy0 + 8)):
        pset(img, sx, sy, BONE_HI)
    # Emerald/moss yard
    d.rectangle((hx0 + 1, hy1 - 8, hx1 - 1, hy1 - 1), fill=MINT_SH)
    d.line((hx0 + 1, hy1 - 8, hx1 - 1, hy1 - 8), fill=MOSS)
    for fx in range(hx0 + 3, hx0 + 22, 3):
        d.line((fx, hy1 - 11, fx, hy1 - 8), fill=BONE)
        pset(img, fx, hy1 - 12, STEEL_SH)
    # Chimney + slate smoke puffs
    d.rectangle((hx0 + 50, hy0 + 6, hx0 + 55, hy0 + 17), fill=RUST_SH, outline=INK)
    for sx, sy, sr in ((hx0 + 54, hy0 + 3, 2), (hx0 + 59, hy0 + 2, 2), (hx0 + 64, hy0 + 3, 1)):
        d.ellipse((sx - sr, sy - sr, sx + sr, sy + sr), fill=BONE_SH, outline=None)
    # Rust-terracotta gabled roof
    d.polygon([(hx0 + 20, hy0 + 19), (hx0 + 40, hy0 + 6), (hx0 + 60, hy0 + 19)], fill=RUST, outline=INK)
    d.polygon([(hx0 + 40, hy0 + 7), (hx0 + 59, hy0 + 19), (hx0 + 44, hy0 + 19)], fill=RUST_SH)
    d.line((hx0 + 22, hy0 + 18, hx0 + 40, hy0 + 7), fill=RUST_HI)
    # Weathered bone-stone siding
    d.rectangle((hx0 + 23, hy0 + 19, hx0 + 57, hy1 - 6), fill=BONE, outline=INK)
    d.rectangle((hx0 + 48, hy0 + 20, hx0 + 56, hy1 - 7), fill=BONE_SH)
    # Warm glowing amber windows
    d.rectangle((hx0 + 37, hy0 + 12, hx0 + 42, hy0 + 16), fill=YELLOW, outline=INK)
    d.rectangle((hx0 + 26, hy0 + 21, hx0 + 33, hy0 + 26), fill=YELLOW_HI, outline=INK)
    d.line((hx0 + 29, hy0 + 21, hx0 + 29, hy0 + 26), fill=BRONZE)
    d.rectangle((hx0 + 47, hy0 + 21, hx0 + 54, hy0 + 26), fill=YELLOW, outline=INK)
    d.line((hx0 + 50, hy0 + 21, hx0 + 50, hy0 + 26), fill=BRONZE)
    d.rectangle((hx0 + 37, hy0 + 21, hx0 + 43, hy1 - 6), fill=BRONZE, outline=INK)
    pset(img, hx0 + 41, hy0 + 25, YELLOW_HI)
    d.rectangle((hx0 + 22, hy0 + 19, hx0 + 58, hy0 + 20), fill=INK)
    draw_badge(img, hx0 + 3, hy0 + 3, "AMES", fill=YELLOW, fg=VOID)

    # --- Bottom-Left Mini Panel: Moonlit Abyssal Titanic Ship ---
    tx0, ty0, tx1, ty1 = 5, 51, 75, 84
    draw_brutalist_box(img, tx0, ty0, tx1, ty1, fill=VOID, outline=STEEL, shadow=INK, shadow_dx=2, shadow_dy=2)
    fill_bayer_gradient(img, (tx0 + 1, ty0 + 1, tx1 - 1, ty0 + 21), VOID, FOG, vertical=True)
    # Pale cyan-white moon
    d.ellipse((tx0 + 56, ty0 + 3, tx0 + 64, ty0 + 11), fill=BLUE_HI)
    pset(img, tx0 + 59, ty0 + 5, BONE_HI)
    # Distant iceberg tip
    d.polygon([(tx0 + 58, ty0 + 24), (tx0 + 65, ty0 + 14), (tx0 + 70, ty0 + 24)], fill=BONE_HI, outline=INK)
    d.polygon([(tx0 + 65, ty0 + 15), (tx0 + 69, ty0 + 24), (tx0 + 64, ty0 + 24)], fill=BLUE_SH)
    # 4 smokestacks + smoke trails
    for idx, sx in enumerate((tx0 + 22, tx0 + 30, tx0 + 38, tx0 + 46)):
        if idx < 3:
            for k in range(1, 5):
                pset(img, sx + k * 2, ty0 + 8 - (k // 2), STEEL_HI)
                pset(img, sx + k * 2 + 1, ty0 + 7 - (k // 2), STEEL_SH)
        d.rectangle((sx, ty0 + 10, sx + 4, ty0 + 17), fill=YELLOW_MID, outline=INK)
        d.rectangle((sx, ty0 + 10, sx + 4, ty0 + 11), fill=INK)
        d.line((sx + 1, ty0 + 12, sx + 1, ty0 + 16), fill=YELLOW_HI)
    d.rectangle((tx0 + 16, ty0 + 17, tx0 + 54, ty0 + 21), fill=BONE, outline=INK)
    for wx in range(tx0 + 19, tx0 + 52, 4):
        d.rectangle((wx, ty0 + 18, wx + 1, ty0 + 19), fill=BLUE)
    d.polygon([(tx0 + 6, ty0 + 21), (tx0 + 61, ty0 + 21), (tx0 + 55, ty0 + 27), (tx0 + 12, ty0 + 27)], fill=CONCRETE, outline=INK)
    d.line((tx0 + 8, ty0 + 22, tx0 + 59, ty0 + 22), fill=CORAL)
    for px_dot in range(tx0 + 14, tx0 + 52, 4):
        pset(img, px_dot, ty0 + 24, YELLOW)
    # Cyan-dithered dark abyssal sea
    fill_bayer_gradient(img, (tx0 + 1, ty0 + 26, tx1 - 1, ty1 - 1), BLUE_SH, VOID, vertical=True)
    for wx in range(tx0 + 2, tx1 - 2, 6):
        d.line((wx, ty0 + 26, wx + 3, ty0 + 26), fill=BLUE_HI)
        d.line((wx + 2, ty0 + 30, wx + 4, ty0 + 30), fill=BLUE)
    draw_badge(img, tx0 + 3, ty0 + 3, "SHIP", fill=MINT, fg=VOID)

    # --- Right Panel: Dark-Slate 5-FOLD CV Bar Chart ---
    cx0, cy0, cx1, cy1 = 80, 14, 154, 84
    draw_brutalist_box(img, cx0, cy0, cx1, cy1, fill=SLATE, outline=STEEL, shadow=INK, shadow_dx=3, shadow_dy=3, bevel_hi=STEEL_HI)
    d.rectangle((cx0 + 1, cy0 + 1, cx1 - 1, cy0 + 11), fill=YELLOW)
    d.line((cx0 + 1, cy0 + 11, cx1 - 1, cy0 + 11), fill=INK)
    draw_pixel_text(img, cx0 + 14, cy0 + 4, "5-FOLD CV", VOID)

    base_y = cy1 - 14
    for gy in (cy0 + 22, cy0 + 34, cy0 + 46):
        for gx in range(cx0 + 6, cx1 - 5, 3):
            pset(img, gx, gy, STEEL_SH)
    d.line((cx0 + 6, base_y, cx1 - 6, base_y), fill=BONE_SH)
    d.line((cx0 + 6, cy0 + 18, cx0 + 6, base_y), fill=BONE_SH)

    bars = [
        ("CAT", ".113", 31, MINT, MINT_HI, MINT_SH, "crown"),
        ("RDG", ".118", 25, BLUE, BLUE_HI, BLUE_SH, None),
        ("LAS", ".399", 12, CORAL, CORAL_HI, CORAL_SH, "fail"),
    ]
    for i, (label, score, bh, col, hi, sh, badge) in enumerate(bars):
        bx0 = cx0 + 12 + i * 21
        bx1 = bx0 + 13
        by0 = base_y - bh
        draw_brutalist_box(img, bx0, by0, bx1, base_y, fill=col, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=0, bevel_hi=hi, bevel_sh=sh)
        d.line((bx0 + 3, by0 + 4, bx0 + 9, by0 + 2), fill=hi)
        draw_pixel_text(img, bx0 - 1, by0 - 7, score, BONE_HI)
        draw_pixel_text(img, bx0 + 1, base_y + 4, label, BONE)
        if badge == "crown":
            d.polygon([(bx0 + 2, by0 - 9), (bx0 + 2, by0 - 14), (bx0 + 5, by0 - 11), (bx0 + 7, by0 - 15), (bx0 + 9, by0 - 11), (bx0 + 12, by0 - 14), (bx0 + 12, by0 - 9)], fill=YELLOW, outline=INK)
        elif badge == "fail":
            draw_starburst(img, bx0 + 7, by0 - 15, r_outer=7, r_inner=4, spikes=7, fill=PINK, outline=INK)
            draw_pixel_text(img, bx0 + 6, by0 - 17, "!", VOID)

    return save_pixel_art(img, "banner-ml-benchmarks.png", scale=4)


# ---------------------------------------------------------------------------
# 6. banner-ugm-systems.png (160x90 -> 640x360) — Shelter Dashboard
# ---------------------------------------------------------------------------
def make_banner_ugm_systems() -> Path:
    img = Image.new("RGBA", (160, 90), INSET)
    d = ImageDraw.Draw(img)
    draw_window_frame(img, YELLOW, INSET, "UGM.SYS // LIVE")
    draw_halftone_dots(img, (2, 12, 157, 87), CONCRETE, step=4)

    # Retro Shelter Browser Window
    bx0, by0, bx1, by1 = 6, 15, 92, 82
    draw_brutalist_box(img, bx0, by0, bx1, by1, fill=CONCRETE, outline=STEEL, shadow=INK, shadow_dx=3, shadow_dy=3)
    d.rectangle((bx0 + 1, by0 + 1, bx1 - 1, by0 + 11), fill=BLUE_SH)
    for i, dc in enumerate((CORAL, YELLOW, MINT)):
        d.rectangle((bx0 + 4 + i * 5, by0 + 5, bx0 + 6 + i * 5, by0 + 7), fill=dc)
    d.rectangle((bx0 + 21, by0 + 2, bx1 - 4, by0 + 10), fill=VOID, outline=INK)
    draw_pixel_text(img, bx0 + 24, by0 + 4, "FINDIT.UGM", BLUE_HI)
    d.line((bx0 + 1, by0 + 11, bx1 - 1, by0 + 11), fill=INK)

    # FINDIT! gold hero card
    draw_brutalist_box(img, bx0 + 5, by0 + 14, bx1 - 18, by0 + 31, fill=YELLOW, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=YELLOW_HI, bevel_sh=YELLOW_SH)
    draw_pixel_text(img, bx0 + 9, by0 + 18, "FINDIT!", VOID)
    d.line((bx0 + 9, by0 + 26, bx0 + 46, by0 + 26), fill=VOID)
    d.line((bx0 + 9, by0 + 28, bx0 + 34, by0 + 28), fill=RUST_SH)

    # KPU emerald card
    draw_brutalist_box(img, bx0 + 5, by0 + 36, bx0 + 35, by0 + 54, fill=MINT, outline=INK, shadow=INK, shadow_dx=1, shadow_dy=1, bevel_hi=MINT_HI)
    draw_pixel_text(img, bx0 + 9, by0 + 39, "KPU", VOID)
    d.rectangle((bx0 + 9, by0 + 46, bx0 + 31, by0 + 50), fill=VOID, outline=INK)
    d.rectangle((bx0 + 10, by0 + 47, bx0 + 26, by0 + 49), fill=BLUE)

    # VOTE violet card
    draw_brutalist_box(img, bx0 + 39, by0 + 36, bx0 + 68, by0 + 54, fill=PINK, outline=INK, shadow=INK, shadow_dx=1, shadow_dy=1, bevel_hi=PINK_HI)
    draw_pixel_text(img, bx0 + 43, by0 + 39, "VOTE", VOID)
    for k in range(3):
        d.line((bx0 + 43, by0 + 46 + k * 2, bx0 + 63 - k * 4, by0 + 46 + k * 2), fill=VOID)

    # PR OK cyan ticker
    d.rectangle((bx0 + 5, by0 + 57, bx0 + 68, by0 + 65), fill=VOID, outline=BLUE_SH)
    draw_pixel_text(img, bx0 + 8, by0 + 59, "PR OK", BLUE)

    # Overlapping Dark-Slate Mobile HRIS Handheld
    mx0, my0, mx1, my1 = 76, 25, 113, 84
    draw_brutalist_box(img, mx0, my0, mx1, my1, fill=SLATE, outline=BRONZE_HI, shadow=INK, shadow_dx=3, shadow_dy=3, bevel_hi=STEEL_HI)
    d.line((mx0 + 13, my0 + 2, mx0 + 23, my0 + 2), fill=STEEL)
    d.rectangle((mx0 + 3, my0 + 5, mx1 - 3, my1 - 6), fill=VOID, outline=INK)
    draw_pixel_text(img, mx0 + 6, my0 + 7, "HRIS", BONE_HI)
    for i, (col, hi, checked) in enumerate(((PINK, PINK_HI, True), (MINT, MINT_HI, True), (YELLOW, YELLOW_HI, False))):
        cy = my0 + 14 + i * 12
        draw_brutalist_box(img, mx0 + 6, cy, mx1 - 6, cy + 9, fill=col, outline=INK, shadow=INK, shadow_dx=1, shadow_dy=1, bevel_hi=hi)
        d.rectangle((mx0 + 8, cy + 2, mx0 + 13, cy + 7), fill=VOID, outline=INK)
        pset(img, mx0 + 10, cy + 3, BLUE_HI)
        d.line((mx0 + 9, cy + 6, mx0 + 12, cy + 6), fill=BONE)
        d.line((mx0 + 16, cy + 3, mx0 + 24, cy + 3), fill=VOID)
        d.line((mx0 + 16, cy + 6, mx0 + 21, cy + 6), fill=STEEL_SH)
        if checked:
            pset(img, mx0 + 26, cy + 5, VOID)
            pset(img, mx0 + 27, cy + 6, VOID)
            pset(img, mx0 + 28, cy + 5, VOID)
            pset(img, mx0 + 29, cy + 4, VOID)
    d.line((mx0 + 13, my1 - 3, mx0 + 23, my1 - 3), fill=BONE_SH)

    # Top-Right Karma-Gold & Cyan UGM Sunburst Crest
    draw_starburst(img, 136, 30, r_outer=18, r_inner=13, spikes=12, fill=YELLOW, outline=INK, shadow=INK)
    d.ellipse((125, 19, 147, 41), fill=BLUE, outline=INK)
    d.ellipse((128, 22, 144, 38), fill=VOID, outline=INK)
    draw_pixel_text(img, 131, 28, "UGM", YELLOW_HI)
    draw_pixel_sparkle(img, 121, 16, CORAL, size=1)
    draw_pixel_sparkle(img, 151, 18, MINT, size=1)

    # Bottom-Right GO API Node Cluster
    nx0, ny0, nx1, ny1 = 119, 52, 154, 84
    draw_brutalist_box(img, nx0, ny0, nx1, ny1, fill=SLATE, outline=STEEL, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=STEEL_HI)
    d.line((127, 63, 146, 63), fill=BLUE)
    d.line((127, 63, 136, 75), fill=BLUE)
    d.line((146, 63, 136, 75), fill=BLUE)
    pset(img, 136, 63, YELLOW_HI)
    pset(img, 131, 69, YELLOW_HI)
    pset(img, 141, 69, YELLOW_HI)
    for nx, ny, nc in ((123, 59, MINT), (142, 59, BLUE), (132, 71, RUST)):
        d.rectangle((nx, ny, nx + 7, ny + 7), fill=nc, outline=INK)
        d.line((nx + 1, ny + 1, nx + 6, ny + 1), fill=BONE_HI)
    draw_badge(img, 121, 48, "GO API", fill=MINT, fg=VOID)

    return save_pixel_art(img, "banner-ugm-systems.png", scale=4)


# ---------------------------------------------------------------------------
# 7. banner-alfred-mesh.png (160x90 -> 640x360) — Cavern $0 BGP Mesh
# ---------------------------------------------------------------------------
def make_banner_alfred_mesh() -> Path:
    img = Image.new("RGBA", (160, 90), VOID)
    d = ImageDraw.Draw(img)
    draw_window_frame(img, BLUE, VOID, "MESH // $0 BGP")

    # Deep cavern sky + distant megastructure silhouettes
    fill_bayer_gradient(img, (2, 12, 157, 62), VOID, FOG, vertical=True)
    for tx, ty, tw in ((10, 24, 18), (36, 32, 16), (62, 18, 22), (96, 26, 20), (128, 20, 24)):
        d.rectangle((tx, ty, tx + tw, 62), fill=CONCRETE)
        d.line((tx, ty, tx + tw, ty), fill=STEEL_SH)
        d.line((tx + tw // 2, ty - 6, tx + tw // 2, ty), fill=STEEL_SH)
    draw_halftone_dots(img, (2, 12, 34, 38), BLUE_DEEP, step=4, fade_y=True)
    draw_halftone_dots(img, (126, 12, 157, 38), BLUE_DEEP, step=4, fade_y=True)

    # 9 glowing free LLM provider pips
    pip_cols = (MINT, YELLOW, PINK, CORAL, BLUE, MINT, YELLOW, PINK, RUST)
    for i, pc in enumerate(pip_cols):
        px = 26 + i * 13
        py = 16
        d.rectangle((px, py, px + 5, py + 5), fill=pc, outline=INK)
        pset(img, px + 1, py + 1, BONE_HI)

    # Wet concrete & bronze desk horizon
    d.rectangle((2, 62, 157, 87), fill=SLATE)
    d.line((2, 62, 157, 62), fill=STEEL_HI)
    d.line((2, 63, 157, 63), fill=INK)
    d.rectangle((2, 81, 157, 87), fill=BRONZE)
    d.line((2, 81, 157, 81), fill=BRONZE_HI)
    d.line((2, 82, 157, 82), fill=INK)
    draw_halftone_dots(img, (2, 65, 157, 80), CONCRETE, step=5)
    # Moss flecks on desk edge
    for mx in (6, 7, 56, 148, 149):
        pset(img, mx, 62, MOSS if mx % 2 == 0 else MINT_SH)

    # Glowing Soul-cyan WireGuard mesh arc
    arc_pts = [(33, 39), (48, 29), (66, 25), (94, 25), (112, 29), (127, 39)]
    d.line(arc_pts, fill=INK, width=5)
    d.line(arc_pts, fill=BLUE, width=3)
    d.line(arc_pts, fill=BLUE_HI, width=1)
    for bx, by, bc in ((48, 29, CORAL), (80, 25, YELLOW), (112, 29, PINK)):
        d.rectangle((bx - 2, by - 2, bx + 2, by + 2), fill=bc, outline=INK)
        pset(img, bx - 1, by - 1, BONE_HI)

    # Horizontal crystal-violet data bus
    d.rectangle((51, 51, 108, 56), fill=PINK, outline=INK)
    d.line((52, 52, 107, 52), fill=PINK_HI)

    # Left Node: laptopold (3.2G)
    lx, ly = 10, 38
    draw_brutalist_box(img, lx + 2, ly, lx + 42, ly + 28, fill=STEEL_SH, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=STEEL_HI)
    d.rectangle((lx + 5, ly + 3, lx + 39, ly + 24), fill=VOID, outline=INK)
    d.line((lx + 9, ly + 8, lx + 24, ly + 8), fill=MINT)
    d.line((lx + 9, ly + 12, lx + 33, ly + 12), fill=BLUE)
    d.line((lx + 9, ly + 16, lx + 20, ly + 16), fill=RUST)
    d.rectangle((lx + 22, ly + 15, lx + 25, ly + 17), fill=YELLOW)
    draw_brutalist_box(img, lx - 2, ly + 28, lx + 46, ly + 35, fill=STEEL, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=STEEL_HI)
    d.rectangle((lx + 38, ly + 31, lx + 42, ly + 32), fill=MINT_HI)
    draw_badge(img, lx + 11, ly + 37, "3.2G", fill=MINT, fg=VOID)

    # Right Node: oldlaptop (3.3G)
    rx, ry = 108, 38
    draw_brutalist_box(img, rx + 2, ry, rx + 42, ry + 28, fill=STEEL_SH, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=STEEL_HI)
    d.rectangle((rx + 5, ry + 3, rx + 39, ry + 24), fill=BLUE_DEEP, outline=INK)
    d.rectangle((rx + 8, ry + 6, rx + 20, ry + 20), fill=YELLOW, outline=INK)
    d.line((rx + 10, ry + 10, rx + 18, ry + 10), fill=VOID)
    d.line((rx + 10, ry + 14, rx + 16, ry + 14), fill=RUST_SH)
    d.rectangle((rx + 23, ry + 6, rx + 36, ry + 12), fill=PINK, outline=INK)
    d.rectangle((rx + 23, ry + 14, rx + 36, ry + 20), fill=MINT, outline=INK)
    draw_brutalist_box(img, rx - 2, ry + 28, rx + 46, ry + 35, fill=STEEL, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=STEEL_HI)
    d.rectangle((rx + 38, ry + 31, rx + 42, ry + 32), fill=MINT_HI)
    draw_badge(img, rx + 11, ry + 37, "3.3G", fill=PINK, fg=VOID)

    # Center BGP Router Hub Karma-gold / rust $0 burst
    draw_starburst(img, 80, 50, r_outer=22, r_inner=13, spikes=10, fill=RUST, outline=INK, shadow=INK)
    draw_starburst(img, 80, 50, r_outer=16, r_inner=10, spikes=8, fill=YELLOW, outline=INK)
    draw_pixel_text(img, 76, 47, "$0", VOID)
    draw_badge(img, 72, 68, "90+", fill=YELLOW, fg=VOID)

    draw_pixel_sparkle(img, 59, 34, YELLOW_HI, size=1)
    draw_pixel_sparkle(img, 102, 34, BLUE_HI, size=1)

    return save_pixel_art(img, "banner-alfred-mesh.png", scale=4)


# ---------------------------------------------------------------------------
# 8. banner-chess-ml.png (160x90 -> 640x360) — Shaded Citadel Chess.ML
# ---------------------------------------------------------------------------
def draw_pixel_knight(img: Image.Image, x: int, y: int) -> None:
    rows = [
        "....OO...",
        "...OHHO..",
        "..OHBBO..",
        ".OBEBBO..",
        ".OBBBBO..",
        "..OOBBBO.",
        "...OBBBO.",
        "...OBSSO.",
        "..OBBSSO.",
        ".OOOOOOO.",
        ".OBBBSSO.",
        ".OOOOOOO.",
    ]
    cmap = {"O": INK, "H": BLUE_HI, "B": BLUE, "S": BLUE_SH, "E": BONE_HI}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch != ".":
                pset(img, x + c, y + r, cmap[ch])


def draw_pixel_king(img: Image.Image, x: int, y: int) -> None:
    rows = [
        "....Y....",
        "...YYY...",
        "....Y....",
        "..OOKOO..",
        ".OHCRRCO.",
        ".OCRRSSO.",
        "..ORSSO..",
        "..ORSSO..",
        "..OOOOO..",
        "..ORSSO..",
        ".OHRSSSO.",
        ".OOOOOOO.",
    ]
    cmap = {"O": INK, "Y": YELLOW, "K": YELLOW_HI, "H": CORAL_HI, "C": CORAL, "R": CORAL, "S": CORAL_SH}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch != ".":
                pset(img, x + c, y + r, cmap[ch])


def draw_pixel_rook(img: Image.Image, x: int, y: int) -> None:
    rows = [
        ".O.OO.O.",
        ".OOOOOO.",
        ".OHSSSO.",
        "..OSSO..",
        "..OSSO..",
        "..OSSO..",
        ".OHSSSO.",
        ".OOOOOO.",
    ]
    cmap = {"O": INK, "H": BONE_HI, "S": BONE_SH}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch != ".":
                pset(img, x + c, y + r, cmap[ch])


def draw_pixel_pawn(
    img: Image.Image,
    x: int,
    y: int,
    hi: tuple[int, int, int, int],
    mid: tuple[int, int, int, int],
    sh: tuple[int, int, int, int],
) -> None:
    rows = [
        "..OO..",
        ".OHMO.",
        ".OMSO.",
        "..OO..",
        ".OMSO.",
        "OOOOOO",
    ]
    cmap = {"O": INK, "H": hi, "M": mid, "S": sh}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch != ".":
                pset(img, x + c, y + r, cmap[ch])


def make_banner_chess_ml() -> Path:
    img = Image.new("RGBA", (160, 90), INSET)
    d = ImageDraw.Draw(img)
    draw_window_frame(img, MINT, INSET, "CHESS.ML // 0.749")
    draw_halftone_dots(img, (2, 12, 157, 87), CONCRETE, step=4)

    # Left 6x5 Bone-and-Basalt Checkerboard in oxidized bronze frame
    bx0, by0 = 7, 15
    sq_w, sq_h = 15, 13
    cols, rows = 6, 5
    bx1 = bx0 + cols * sq_w + 3
    by1 = by0 + rows * sq_h + 3
    draw_brutalist_box(img, bx0, by0, bx1, by1, fill=BRONZE_SH, outline=BRONZE_HI, shadow=INK, shadow_dx=3, shadow_dy=3)

    for r in range(rows):
        for c in range(cols):
            sx0 = bx0 + 2 + c * sq_w
            sy0 = by0 + 2 + r * sq_h
            light = (r + c) % 2 == 0
            sq_col = BONE if light else SLATE
            d.rectangle((sx0, sy0, sx0 + sq_w - 1, sy0 + sq_h - 1), fill=sq_col)
            if not light:
                d.line((sx0, sy0, sx0 + sq_w - 1, sy0), fill=STEEL_SH)
            else:
                d.line((sx0, sy0, sx0 + sq_w - 1, sy0), fill=BONE_HI)

    # Glowing Karma-gold L-shaped attack path
    path_pts = [
        (bx0 + 2 + 1 * sq_w + 7, by0 + 2 + 2 * sq_h + 6),
        (bx0 + 2 + 3 * sq_w + 7, by0 + 2 + 2 * sq_h + 6),
        (bx0 + 2 + 3 * sq_w + 7, by0 + 2 + 1 * sq_h + 6),
    ]
    for x in range(path_pts[0][0], path_pts[1][0], 4):
        d.rectangle((x, path_pts[0][1] - 1, x + 2, path_pts[0][1] + 1), fill=YELLOW, outline=INK)
    for y in range(path_pts[2][1], path_pts[1][1], 4):
        d.rectangle((path_pts[1][0] - 1, y, path_pts[1][0] + 1, y + 2), fill=YELLOW, outline=INK)

    draw_pixel_rook(img, bx0 + 2 + 0 * sq_w + 3, by0 + 2 + 0 * sq_h + 3)
    draw_pixel_pawn(img, bx0 + 2 + 4 * sq_w + 4, by0 + 2 + 3 * sq_h + 5, MINT_HI, MINT, MINT_SH)
    draw_pixel_pawn(img, bx0 + 2 + 2 * sq_w + 4, by0 + 2 + 3 * sq_h + 5, CORAL_HI, CORAL, CORAL_SH)
    draw_pixel_pawn(img, bx0 + 2 + 5 * sq_w + 4, by0 + 2 + 1 * sq_h + 5, BONE_HI, BONE, BONE_SH)

    kx_sq = bx0 + 2 + 3 * sq_w
    ky_sq = by0 + 2 + 1 * sq_h
    d.rectangle((kx_sq + 1, ky_sq + 1, kx_sq + sq_w - 2, ky_sq + sq_h - 2), outline=YELLOW)

    draw_pixel_knight(img, bx0 + 2 + 1 * sq_w + 3, by0 + 2 + 2 * sq_h + 1)
    draw_pixel_king(img, kx_sq + 3, ky_sq + 1)
    draw_pixel_sparkle(img, bx0 + 2 + 1 * sq_w + 12, by0 + 2 + 2 * sq_h + 2, BLUE_HI, size=1)

    draw_starburst(img, bx1 - 2, by0 + 4, r_outer=8, r_inner=5, spikes=8, fill=PINK, outline=INK)
    draw_pixel_text(img, bx1 - 3, by0 + 2, "!", VOID)
    draw_badge(img, bx0 + 4, by1 - 12, "M-20", fill=YELLOW, fg=VOID)

    # Right Panel: Dark-Slate CatBoost Eval Gauge
    px0, py0, px1, py1 = 109, 15, 154, 83
    draw_brutalist_box(img, px0, py0, px1, py1, fill=SLATE, outline=STEEL, shadow=INK, shadow_dx=3, shadow_dy=3, bevel_hi=STEEL_HI)
    d.rectangle((px0 + 1, py0 + 1, px1 - 1, py0 + 11), fill=PINK)
    d.line((px0 + 1, py0 + 11, px1 - 1, py0 + 11), fill=INK)
    draw_pixel_text(img, px0 + 11, py0 + 4, "+11.5%", VOID)

    base_y = py1 - 12
    d.line((px0 + 5, base_y, px1 - 5, base_y), fill=BONE_SH)
    draw_brutalist_box(img, px0 + 8, base_y - 36, px0 + 19, base_y, fill=MINT, outline=INK, shadow=INK, shadow_dx=1, shadow_dy=0, bevel_hi=MINT_HI, bevel_sh=MINT_SH)
    draw_pixel_text(img, px0 + 6, base_y - 43, ".749", BONE_HI)
    draw_pixel_text(img, px0 + 7, base_y + 3, "CAT", BONE)
    draw_brutalist_box(img, px0 + 25, base_y - 25, px0 + 36, base_y, fill=YELLOW, outline=INK, shadow=INK, shadow_dx=1, shadow_dy=0, bevel_hi=YELLOW_HI, bevel_sh=YELLOW_SH)
    draw_pixel_text(img, px0 + 23, base_y - 32, ".634", BONE_HI)
    draw_pixel_text(img, px0 + 24, base_y + 3, "ELO", BONE)

    return save_pixel_art(img, "banner-chess-ml.png", scale=4)


def main() -> None:
    generators = [
        make_mascot_alfred,
        make_sprite_skull,
        make_sprite_star,
        make_banner_dune_api,
        make_banner_ml_benchmarks,
        make_banner_ugm_systems,
        make_banner_alfred_mesh,
        make_banner_chess_ml,
    ]
    for fn in generators:
        path = fn()
        im = Image.open(path)
        print(f"EXPORTED {path.name}: {im.size} {im.mode} ({path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
