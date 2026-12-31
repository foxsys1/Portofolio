#!/usr/bin/env python3
"""Deterministic 16-bit Neo-Brutalist Comic Pixel-Pop asset generator.

Generates razor-sharp native-grid pixel art upscaled strictly 4x via
NEAREST neighbor (0 blur, 0 mixels):
  - public/assets/pixel-pop/mascot-alfred.png       (32x32  -> 128x128 RGBA, transparent bg)
  - public/assets/pixel-pop/banner-dune-api.png     (160x90 -> 640x360 RGBA)
  - public/assets/pixel-pop/banner-ml-benchmarks.png(160x90 -> 640x360 RGBA)
  - public/assets/pixel-pop/banner-ugm-systems.png  (160x90 -> 640x360 RGBA)
  - public/assets/pixel-pop/banner-alfred-mesh.png  (160x90 -> 640x360 RGBA, upgraded)
  - public/assets/pixel-pop/banner-chess-ml.png     (160x90 -> 640x360 RGBA, upgraded)
"""

from __future__ import annotations

import math
from pathlib import Path
from PIL import Image, ImageDraw

OUT_DIR = Path("/workspace/portfolio/public/assets/pixel-pop")
OUT_DIR.mkdir(parents=True, exist_ok=True)

# ---------------------------------------------------------------------------
# Neo-Brutalist Comic Pixel-Pop Palette (with hue-shifted ramps)
# ---------------------------------------------------------------------------
TRANSPARENT = (0, 0, 0, 0)
INK = (16, 16, 16, 255)            # #101010
PAPER = (255, 254, 250, 255)       # #FFFEFA
NEWSPRINT = (244, 244, 240, 255)   # #F4F4F0
PAPER_SH = (221, 217, 204, 255)    # #DDD9CC
PAPER_DEEP = (194, 189, 174, 255)

BLUE = (74, 144, 226, 255)         # #4A90E2
BLUE_HI = (140, 194, 255, 255)     # #8CC2FF
BLUE_PALE = (216, 238, 255, 255)   # #D8EEFF
BLUE_SH = (35, 88, 156, 255)       # #23589C
BLUE_DEEP = (20, 50, 96, 255)

YELLOW = (248, 231, 28, 255)       # #F8E71C
YELLOW_HI = (255, 246, 133, 255)   # #FFF685
YELLOW_MID = (229, 184, 11, 255)   # #E5B80B
YELLOW_SH = (200, 155, 8, 255)     # #C89B08
YELLOW_DEEP = (125, 82, 0, 255)    # #7D5200

MINT = (80, 227, 194, 255)         # #50E3C2
MINT_HI = (154, 245, 223, 255)     # #9AF5DF
MINT_SH = (30, 155, 130, 255)      # #1E9B82
MINT_DEEP = (14, 96, 84, 255)

CORAL = (255, 85, 77, 255)         # #FF554D
CORAL_HI = (255, 150, 143, 255)    # #FF968F
CORAL_SH = (181, 38, 32, 255)      # #B52620

PINK = (255, 121, 198, 255)        # #FF79C6
PINK_HI = (255, 179, 224, 255)     # #FFB3E0
PINK_SH = (181, 53, 129, 255)      # #B53581

SLATE = (31, 36, 48, 255)          # #1F2430
SLATE_HI = (53, 61, 79, 255)       # #353D4F
SLATE_MID = (39, 45, 60, 255)      # #272D3C
SLATE_LIGHT = (98, 108, 130, 255)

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
    return sum(2 if ch == "." else (2 if ch == "!" else 4) for ch in text) - 1


def draw_pixel_text(
    img: Image.Image,
    x: int,
    y: int,
    text: str,
    color: tuple[int, int, int, int],
    shadow: tuple[int, int, int, int] | None = None,
) -> int:
    """Render 3x5 bitmap text at native pixels; returns end x."""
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
    fg: tuple[int, int, int, int] = INK,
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
        spts = [(px + 2, py + 2) for px, py in pts]
        d.polygon(spts, fill=shadow)
    d.polygon(pts, fill=fill, outline=outline)


def draw_pixel_sparkle(img: Image.Image, cx: int, cy: int, col: tuple[int, int, int, int], size: int = 1) -> None:
    pset(img, cx, cy, PAPER)
    for k in range(1, size + 1):
        pset(img, cx - k, cy, col)
        pset(img, cx + k, cy, col)
        pset(img, cx, cy - k, col)
        pset(img, cx, cy + k, col)


def draw_window_frame(
    img: Image.Image,
    title_color: tuple[int, int, int, int],
    bg_color: tuple[int, int, int, int],
    title_text: str = "",
) -> None:
    w, h = img.width, img.height
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, w - 1, h - 1), fill=bg_color)
    # Titlebar
    d.rectangle((2, 2, w - 3, 9), fill=title_color)
    # Titlebar subtle top highlight
    d.line((2, 2, w - 3, 2), fill=tuple(min(255, c + 40) for c in title_color[:3]) + (255,))
    # 3 retro dots
    for i, dc in enumerate((CORAL, YELLOW, MINT)):
        dx = 5 + i * 5
        d.rectangle((dx, 4, dx + 2, 6), fill=dc, outline=None)
        pset(img, dx, 4, PAPER)
        d.rectangle((dx - 1, 4, dx - 1, 6), fill=INK)
        d.rectangle((dx + 3, 4, dx + 3, 6), fill=INK)
        d.line((dx, 3, dx + 2, 3), fill=INK)
        d.line((dx, 7, dx + 2, 7), fill=INK)
    # Title text on right
    if title_text:
        tw = text_width(title_text)
        tx = w - 6 - tw
        fg = INK if sum(title_color[:3]) > 380 else PAPER
        draw_pixel_text(img, tx, 3, title_text, fg)
    # Divider + thick outer border (2px)
    d.rectangle((0, 10, w - 1, 11), fill=INK)
    d.rectangle((0, 0, w - 1, h - 1), outline=INK)
    d.rectangle((1, 1, w - 2, h - 2), outline=INK)


def outline_alpha_sprite(img: Image.Image, outline_col: tuple[int, int, int, int] = INK) -> None:
    """Apply clean 4-neighbor comic outline to transparent RGBA sprite."""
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
# 1. mascot-alfred.png (32x32 -> 128x128 RGBA transparent background)
# ---------------------------------------------------------------------------
def make_mascot_alfred() -> Path:
    img = Image.new("RGBA", (32, 32), TRANSPARENT)
    d = ImageDraw.Draw(img)

    # Antenna stem & yellow spark bulb
    d.rectangle((15, 3, 16, 5), fill=SLATE_HI)
    pset(img, 15, 3, SLATE_LIGHT)
    d.rectangle((14, 1, 17, 2), fill=YELLOW)
    pset(img, 15, 1, PAPER)
    pset(img, 13, 1, YELLOW_HI)
    pset(img, 18, 2, YELLOW_MID)

    # Little CRT ear dials on sides
    d.rectangle((4, 11, 5, 14), fill=CORAL)
    pset(img, 4, 11, CORAL_HI)
    pset(img, 4, 14, CORAL_SH)
    d.rectangle((26, 11, 27, 14), fill=BLUE)
    pset(img, 27, 11, BLUE_HI)
    pset(img, 27, 14, BLUE_SH)

    # Chunky newsprint CRT monitor head (x=6..25, y=6..20)
    d.rectangle((6, 6, 25, 20), fill=PAPER)
    # Remove outer corners for rounded retro CRT feel
    for cx, cy in ((6, 6), (25, 6), (6, 20), (25, 20)):
        pset(img, cx, cy, TRANSPARENT)
    # Top-left bright bevel, bottom-right warm shading
    d.line((7, 6, 24, 6), fill=PAPER)
    d.line((6, 7, 6, 19), fill=PAPER)
    d.rectangle((7, 18, 24, 19), fill=PAPER_SH)
    d.rectangle((23, 8, 24, 19), fill=PAPER_SH)
    d.line((7, 20, 24, 20), fill=PAPER_DEEP)
    d.line((25, 7, 25, 19), fill=PAPER_DEEP)
    # Subtle power LED dot bottom-right bezel
    pset(img, 22, 18, MINT)
    pset(img, 20, 18, CORAL)

    # Recessed dark CRT screen (x=8..23, y=8..16)
    d.rectangle((8, 8, 23, 16), fill=SLATE)
    # CRT glass reflection corner + subtle scanlines
    for sy in (10, 12, 14, 16):
        d.line((9, sy, 22, sy), fill=SLATE_MID)
    d.line((9, 8, 12, 8), fill=SLATE_HI)
    pset(img, 9, 9, SLATE_HI)
    # Screen inner rim outline
    d.rectangle((8, 8, 23, 16), outline=INK)

    # Glowing mint pixel eyes (happy expressive rectangles with white glint)
    d.rectangle((11, 10, 13, 12), fill=MINT)
    pset(img, 11, 10, PAPER)
    pset(img, 13, 12, MINT_SH)
    d.rectangle((18, 10, 20, 12), fill=MINT)
    pset(img, 18, 10, PAPER)
    pset(img, 20, 12, MINT_SH)

    # Happy pixel smile
    d.line((13, 14, 18, 14), fill=MINT)
    pset(img, 12, 13, MINT_HI)
    pset(img, 19, 13, MINT_HI)
    # Tiny blush cheeks
    pset(img, 10, 13, PINK)
    pset(img, 21, 13, PINK)

    # Butler neck & tuxedo shoulders (x=7..24, y=21..29)
    d.rectangle((13, 21, 18, 22), fill=PAPER)
    d.rectangle((8, 23, 23, 29), fill=SLATE)
    d.rectangle((7, 24, 24, 29), fill=SLATE)
    # Tuxedo right-side shading & left-shoulder highlight
    d.line((8, 23, 11, 23), fill=SLATE_HI)
    d.line((7, 24, 7, 28), fill=SLATE_HI)
    d.rectangle((21, 24, 24, 29), fill=INK)
    # Crisp white shirt V-front
    d.polygon([(12, 23), (19, 23), (16, 29), (15, 29)], fill=PAPER)
    d.line((12, 23, 15, 29), fill=PAPER_SH)
    # Tuxedo lapel lines
    d.line((11, 23, 14, 28), fill=SLATE_HI)
    d.line((20, 23, 17, 28), fill=SLATE_HI)
    # Gold butler button
    pset(img, 15, 27, YELLOW)
    pset(img, 16, 27, YELLOW_MID)
    pset(img, 15, 28, YELLOW_SH)
    pset(img, 16, 28, YELLOW_DEEP)
    # Subtle cuff/pocket square pop
    d.line((9, 26, 10, 26), fill=MINT)

    # Coral red butler bowtie (y=21..24)
    # Left wing
    d.rectangle((11, 21, 14, 23), fill=CORAL)
    pset(img, 11, 21, CORAL_HI)
    pset(img, 12, 21, CORAL_HI)
    pset(img, 11, 23, CORAL_SH)
    pset(img, 14, 23, CORAL_SH)
    # Right wing
    d.rectangle((17, 21, 20, 23), fill=CORAL)
    pset(img, 18, 21, CORAL_HI)
    pset(img, 19, 21, CORAL_HI)
    pset(img, 17, 23, CORAL_SH)
    pset(img, 20, 23, CORAL_SH)
    # Bowtie knot
    d.rectangle((15, 21, 16, 23), fill=CORAL_SH)
    pset(img, 15, 21, CORAL)
    pset(img, 16, 22, CORAL_SH)
    # Tiny dark collar separation
    pset(img, 14, 22, INK)
    pset(img, 17, 22, INK)

    # Clean thick #101010 outline pass
    outline_alpha_sprite(img, INK)
    return save_pixel_art(img, "mascot-alfred.png", scale=4)


# ---------------------------------------------------------------------------
# 2. banner-dune-api.png (160x90 -> 640x360)
# ---------------------------------------------------------------------------
def make_banner_dune_api() -> Path:
    img = Image.new("RGBA", (160, 90), PAPER)
    d = ImageDraw.Draw(img)
    draw_window_frame(img, BLUE, BLUE_PALE, "DUNE.GO")

    # Bayer-dithered Arrakis sky
    fill_bayer_gradient(img, (2, 12, 157, 56), BLUE, BLUE_HI, vertical=True)
    draw_halftone_dots(img, (2, 12, 46, 36), BLUE_SH, step=4, fade_y=True)
    draw_halftone_dots(img, (112, 12, 157, 30), BLUE_PALE, step=4, fade_y=True)

    # Blazing twin Arrakis suns (top-left/center sky)
    d.ellipse((20, 18, 52, 50), fill=CORAL, outline=INK)
    d.ellipse((24, 22, 48, 46), fill=YELLOW, outline=None)
    d.ellipse((28, 25, 42, 39), fill=YELLOW_HI, outline=None)
    # Second smaller moon/sun
    d.ellipse((55, 20, 67, 32), fill=PAPER, outline=INK)
    d.ellipse((57, 22, 63, 28), fill=YELLOW_HI, outline=None)
    # Comic heat lines around main sun
    for ang_deg in (-145, -120, -90, -60, -35):
        rad = math.radians(ang_deg)
        x0 = round(36 + math.cos(rad) * 19)
        y0 = round(34 + math.sin(rad) * 19)
        x1 = round(36 + math.cos(rad) * 23)
        y1 = round(34 + math.sin(rad) * 23)
        d.line((x0, y0, x1, y1), fill=YELLOW_HI)

    # Layered golden spice dunes (back -> mid -> fore)
    # Back dune
    back_pts = [(2, 54), (24, 44), (58, 51), (92, 39), (128, 48), (157, 42), (157, 87), (2, 87)]
    d.polygon(back_pts, fill=YELLOW_MID)
    d.line(back_pts[:6], fill=INK)
    # Shadow face on back dune
    d.polygon([(92, 40), (128, 49), (112, 62), (76, 62)], fill=YELLOW_SH)

    # Mid dune with rich shaded ridge
    mid_pts = [(2, 62), (38, 52), (78, 60), (114, 52), (157, 60), (157, 87), (2, 87)]
    d.polygon(mid_pts, fill=YELLOW)
    d.line(mid_pts[:5], fill=INK)
    d.polygon([(38, 53), (78, 61), (66, 75), (22, 75)], fill=YELLOW_MID)
    # Crisp halftone spice texture along dune shadow
    draw_halftone_dots(img, (2, 62, 157, 86), YELLOW_SH, step=5)

    # Foreground dune ridge
    fore_pts = [(2, 76), (50, 70), (102, 78), (157, 71), (157, 87), (2, 87)]
    d.polygon(fore_pts, fill=YELLOW_DEEP)
    d.line(fore_pts[:4], fill=INK)
    d.line([(2, 77), (50, 71), (102, 79), (157, 72)], fill=YELLOW_SH)

    # Floating spice sparkles
    for sx, sy, sc in ((14, 50, PINK), (74, 45, MINT), (84, 34, PINK_HI), (108, 66, PINK), (146, 56, MINT)):
        draw_pixel_sparkle(img, sx, sy, sc, size=1)

    # Glowing electric blue cable connecting Go Gopher/key to server rack
    cable_pts = [(68, 66), (78, 66), (82, 70), (96, 70), (100, 62), (108, 62)]
    d.line(cable_pts, fill=INK, width=3)
    d.line(cable_pts, fill=BLUE_HI, width=1)
    for px, py in ((76, 66), (89, 70), (103, 62)):
        pset(img, px, py, YELLOW)

    # --- Go Gopher (left-center, standing on sand) ---
    gx, gy = 26, 36
    # Shadow oval under gopher
    d.ellipse((gx + 1, gy + 36, gx + 31, gy + 43), fill=INK)
    # Little ears
    d.ellipse((gx + 2, gy + 1, gx + 9, gy + 8), fill=MINT, outline=INK)
    d.ellipse((gx + 23, gy + 1, gx + 30, gy + 8), fill=MINT, outline=INK)
    pset(img, gx + 5, gy + 4, PINK)
    pset(img, gx + 26, gy + 4, PINK)
    # Body silhouette
    d.rounded_rectangle((gx + 3, gy + 4, gx + 29, gy + 38), radius=10, fill=MINT, outline=INK)
    # Shading crescent on right/bottom side
    d.rectangle((gx + 22, gy + 12, gx + 27, gy + 33), fill=MINT_SH)
    d.line((gx + 8, gy + 36, gx + 24, gy + 36), fill=MINT_SH)
    # Specular head highlight
    d.line((gx + 9, gy + 6, gx + 16, gy + 6), fill=MINT_HI)
    d.line((gx + 6, gy + 9, gx + 6, gy + 17), fill=MINT_HI)
    # Big comic white eyes
    d.ellipse((gx + 7, gy + 10, gx + 15, gy + 18), fill=PAPER, outline=INK)
    d.ellipse((gx + 17, gy + 10, gx + 25, gy + 18), fill=PAPER, outline=INK)
    # Pupils looking toward JWT key
    d.rectangle((gx + 12, gy + 13, gx + 14, gy + 15), fill=INK)
    pset(img, gx + 12, gy + 13, PAPER)
    d.rectangle((gx + 22, gy + 13, gx + 24, gy + 15), fill=INK)
    pset(img, gx + 22, gy + 13, PAPER)
    # Cute pink snout & nose
    d.ellipse((gx + 11, gy + 18, gx + 21, gy + 24), fill=PINK_HI, outline=INK)
    d.rectangle((gx + 14, gy + 18, gx + 18, gy + 20), fill=INK)
    # Two white buck teeth
    d.rectangle((gx + 13, gy + 24, gx + 15, gy + 27), fill=PAPER, outline=INK)
    d.rectangle((gx + 16, gy + 24, gx + 18, gy + 27), fill=PAPER, outline=INK)
    # Coral red desert neckerchief tucked under chin/teeth
    d.polygon([(gx + 6, gy + 26), (gx + 26, gy + 26), (gx + 23, gy + 30), (gx + 9, gy + 30)], fill=CORAL, outline=INK)
    d.polygon([(gx + 14, gy + 28), (gx + 19, gy + 28), (gx + 16, gy + 34)], fill=CORAL_SH, outline=INK)
    d.line((gx + 8, gy + 27, gx + 22, gy + 27), fill=CORAL_HI)
    # Feet
    d.rectangle((gx + 7, gy + 37, gx + 13, gy + 40), fill=PINK_HI, outline=INK)
    d.rectangle((gx + 19, gy + 37, gx + 25, gy + 40), fill=PINK_HI, outline=INK)
    # Arm raised holding JWT key
    d.rectangle((gx + 27, gy + 22, gx + 34, gy + 27), fill=MINT, outline=INK)
    d.rectangle((gx + 32, gy + 21, gx + 36, gy + 26), fill=PINK_HI, outline=INK)

    # --- Ornate Golden JWT Key (center) ---
    kx, ky = 65, 36
    # Key halo glow
    draw_pixel_sparkle(img, kx + 4, ky - 2, YELLOW_HI, size=2)
    # Key bow (ornate circle)
    d.ellipse((kx, ky, kx + 14, ky + 14), fill=YELLOW, outline=INK)
    d.ellipse((kx + 4, ky + 4, kx + 10, ky + 10), fill=BLUE_HI, outline=INK)
    d.line((kx + 3, ky + 2, kx + 9, ky + 2), fill=PAPER)
    # Key shaft pointing down-right
    d.rectangle((kx + 12, ky + 5, kx + 33, ky + 9), fill=YELLOW, outline=INK)
    d.line((kx + 13, ky + 6, kx + 32, ky + 6), fill=PAPER)
    d.line((kx + 13, ky + 8, kx + 32, ky + 8), fill=YELLOW_SH)
    # Key teeth
    d.rectangle((kx + 22, ky + 9, kx + 25, ky + 15), fill=YELLOW, outline=INK)
    d.rectangle((kx + 28, ky + 9, kx + 31, ky + 13), fill=YELLOW, outline=INK)
    # Crisp JWT badge below key
    draw_badge(img, 69, 54, "JWT", fill=PINK, fg=INK)

    # --- Neo-Brutalist Server Rack (right-center) ---
    rx, ry = 109, 34
    draw_brutalist_box(img, rx, ry, rx + 36, ry + 45, fill=SLATE, outline=INK, shadow=INK, shadow_dx=3, shadow_dy=3, bevel_hi=SLATE_HI, bevel_sh=INK)
    # Top vent cap
    d.rectangle((rx + 2, ry + 2, rx + 34, ry + 5), fill=SLATE_HI)
    for vx in range(rx + 5, rx + 32, 4):
        d.line((vx, ry + 3, vx + 1, ry + 3), fill=INK)
    # 4 detailed server blades
    led_rows = (
        (MINT, MINT, YELLOW),
        (MINT, CORAL, BLUE_HI),
        (MINT, MINT, MINT),
        (YELLOW, BLUE_HI, PINK),
    )
    for i, leds in enumerate(led_rows):
        by = ry + 8 + i * 9
        draw_brutalist_box(img, rx + 3, by, rx + 33, by + 6, fill=SLATE_MID, outline=INK, shadow=None, bevel_hi=SLATE_HI)
        # Vent slots left
        for sx in range(rx + 5, rx + 19, 3):
            d.line((sx, by + 2, sx + 1, by + 2), fill=INK)
            d.line((sx, by + 4, sx + 1, by + 4), fill=INK)
        # Status LEDs right
        for li, lc in enumerate(leds):
            lx = rx + 22 + li * 4
            d.rectangle((lx, by + 2, lx + 1, by + 4), fill=lc)
            pset(img, lx, by + 2, PAPER)
    # Rack label badge
    draw_badge(img, rx + 6, ry + 40, "GIN", fill=MINT, fg=INK)

    # --- Top-Right Comic Burst ("200!") cleanly below titlebar ---
    draw_starburst(img, 134, 29, r_outer=16, r_inner=10, spikes=11, fill=CORAL, outline=INK, shadow=INK)
    draw_starburst(img, 134, 29, r_outer=11, r_inner=7, spikes=9, fill=YELLOW, outline=INK)
    draw_pixel_text(img, 126, 27, "200!", INK)

    # Crisp inner corner badge
    draw_badge(img, 7, 15, "GO", fill=YELLOW, fg=INK)

    return save_pixel_art(img, "banner-dune-api.png", scale=4)


# ---------------------------------------------------------------------------
# 3. banner-ml-benchmarks.png (160x90 -> 640x360)
# ---------------------------------------------------------------------------
def make_banner_ml_benchmarks() -> Path:
    img = Image.new("RGBA", (160, 90), NEWSPRINT)
    d = ImageDraw.Draw(img)
    draw_window_frame(img, PINK, NEWSPRINT, "ML.BENCH // 5-CV")
    draw_halftone_dots(img, (2, 12, 157, 87), PAPER_SH, step=4)

    # --- Top-Left Mini Panel: Ames Craftsman House ---
    hx0, hy0, hx1, hy1 = 5, 14, 75, 47
    draw_brutalist_box(img, hx0, hy0, hx1, hy1, fill=BLUE_PALE, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2)
    fill_bayer_gradient(img, (hx0 + 1, hy0 + 1, hx1 - 1, hy0 + 20), BLUE_HI, BLUE_PALE, vertical=True)
    # Lawn
    d.rectangle((hx0 + 1, hy1 - 8, hx1 - 1, hy1 - 1), fill=MINT)
    d.line((hx0 + 1, hy1 - 8, hx1 - 1, hy1 - 8), fill=MINT_SH)
    # Tiny picket fence dots
    for fx in range(hx0 + 3, hx0 + 22, 3):
        d.line((fx, hy1 - 11, fx, hy1 - 8), fill=PAPER)
        pset(img, fx, hy1 - 12, INK)
    # Chimney + pixel smoke puffs
    d.rectangle((hx0 + 50, hy0 + 6, hx0 + 55, hy0 + 17), fill=CORAL_SH, outline=INK)
    for sx, sy, sr in ((hx0 + 54, hy0 + 3, 2), (hx0 + 59, hy0 + 2, 2), (hx0 + 64, hy0 + 3, 1)):
        d.ellipse((sx - sr, sy - sr, sx + sr, sy + sr), fill=PAPER, outline=None)
    # Gabled terracotta roof
    d.polygon([(hx0 + 20, hy0 + 19), (hx0 + 40, hy0 + 6), (hx0 + 60, hy0 + 19)], fill=CORAL, outline=INK)
    d.polygon([(hx0 + 40, hy0 + 7), (hx0 + 59, hy0 + 19), (hx0 + 44, hy0 + 19)], fill=CORAL_SH)
    d.line((hx0 + 22, hy0 + 18, hx0 + 40, hy0 + 7), fill=CORAL_HI)
    # House body (cream siding)
    d.rectangle((hx0 + 23, hy0 + 19, hx0 + 57, hy1 - 6), fill=PAPER, outline=INK)
    d.rectangle((hx0 + 48, hy0 + 20, hx0 + 56, hy1 - 7), fill=PAPER_SH)
    # Upper gable triangle window
    d.rectangle((hx0 + 37, hy0 + 12, hx0 + 42, hy0 + 16), fill=YELLOW, outline=INK)
    # Ground floor lit windows & front door
    d.rectangle((hx0 + 26, hy0 + 21, hx0 + 33, hy0 + 26), fill=YELLOW, outline=INK)
    d.line((hx0 + 29, hy0 + 21, hx0 + 29, hy0 + 26), fill=INK)
    d.rectangle((hx0 + 47, hy0 + 21, hx0 + 54, hy0 + 26), fill=YELLOW, outline=INK)
    d.line((hx0 + 50, hy0 + 21, hx0 + 50, hy0 + 26), fill=INK)
    d.rectangle((hx0 + 37, hy0 + 21, hx0 + 43, hy1 - 6), fill=YELLOW_SH, outline=INK)
    pset(img, hx0 + 41, hy0 + 25, YELLOW_HI)
    # Craftsman porch pillars
    d.rectangle((hx0 + 22, hy0 + 19, hx0 + 58, hy0 + 20), fill=INK)
    draw_badge(img, hx0 + 3, hy0 + 3, "AMES", fill=YELLOW, fg=INK, shadow_dx=1, shadow_dy=1)

    # --- Bottom-Left Mini Panel: Titanic Ship ---
    tx0, ty0, tx1, ty1 = 5, 51, 75, 84
    draw_brutalist_box(img, tx0, ty0, tx1, ty1, fill=BLUE_PALE, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2)
    fill_bayer_gradient(img, (tx0 + 1, ty0 + 1, tx1 - 1, ty0 + 20), BLUE_HI, PAPER, vertical=True)
    # Tiny distant iceberg tip
    d.polygon([(tx0 + 58, ty0 + 24), (tx0 + 65, ty0 + 14), (tx0 + 70, ty0 + 24)], fill=PAPER, outline=INK)
    d.polygon([(tx0 + 65, ty0 + 15), (tx0 + 69, ty0 + 24), (tx0 + 64, ty0 + 24)], fill=BLUE_HI)
    # Diagonal smoke trails from 4 iconic smokestacks
    stack_xs = (tx0 + 22, tx0 + 30, tx0 + 38, tx0 + 46)
    for idx, sx in enumerate(stack_xs):
        if idx < 3:
            for k in range(1, 5):
                pset(img, sx + k * 2, ty0 + 8 - (k // 2), SLATE_LIGHT)
                pset(img, sx + k * 2 + 1, ty0 + 7 - (k // 2), PAPER_SH)
        d.rectangle((sx, ty0 + 10, sx + 4, ty0 + 17), fill=YELLOW_MID, outline=INK)
        d.rectangle((sx, ty0 + 10, sx + 4, ty0 + 11), fill=INK)
        d.line((sx + 1, ty0 + 12, sx + 1, ty0 + 16), fill=YELLOW_HI)
    # White upper superstructure deck
    d.rectangle((tx0 + 16, ty0 + 17, tx0 + 54, ty0 + 21), fill=PAPER, outline=INK)
    for wx in range(tx0 + 19, tx0 + 52, 4):
        d.rectangle((wx, ty0 + 18, wx + 1, ty0 + 19), fill=BLUE)
    # Dark hull
    hull_pts = [(tx0 + 6, ty0 + 21), (tx0 + 61, ty0 + 21), (tx0 + 55, ty0 + 27), (tx0 + 12, ty0 + 27)]
    d.polygon(hull_pts, fill=SLATE, outline=INK)
    d.line((tx0 + 8, ty0 + 22, tx0 + 59, ty0 + 22), fill=CORAL)
    for px_dot in range(tx0 + 14, tx0 + 52, 4):
        pset(img, px_dot, ty0 + 24, YELLOW)
    # Bayer-dithered ocean waves
    fill_bayer_gradient(img, (tx0 + 1, ty0 + 26, tx1 - 1, ty1 - 1), BLUE, BLUE_SH, vertical=True)
    for wx in range(tx0 + 2, tx1 - 2, 6):
        d.line((wx, ty0 + 26, wx + 3, ty0 + 26), fill=MINT_HI)
        d.line((wx + 2, ty0 + 30, wx + 4, ty0 + 30), fill=BLUE_HI)
    draw_badge(img, tx0 + 3, ty0 + 3, "SHIP", fill=MINT, fg=INK, shadow_dx=1, shadow_dy=1)

    # --- Right Panel: Bold Benchmark Bar Chart ---
    cx0, cy0, cx1, cy1 = 80, 14, 154, 84
    draw_brutalist_box(img, cx0, cy0, cx1, cy1, fill=PAPER, outline=INK, shadow=INK, shadow_dx=3, shadow_dy=3)
    # Chart header bar
    d.rectangle((cx0 + 1, cy0 + 1, cx1 - 1, cy0 + 11), fill=YELLOW)
    d.line((cx0 + 1, cy0 + 11, cx1 - 1, cy0 + 11), fill=INK)
    draw_pixel_text(img, cx0 + 14, cy0 + 4, "5-FOLD CV", INK)

    # Subtle dotted horizontal gridlines
    base_y = cy1 - 14
    for gy in (cy0 + 22, cy0 + 34, cy0 + 46):
        for gx in range(cx0 + 6, cx1 - 5, 3):
            pset(img, gx, gy, PAPER_SH)
    # Baseline axis
    d.line((cx0 + 6, base_y, cx1 - 6, base_y), fill=INK)
    d.line((cx0 + 6, cy0 + 18, cx0 + 6, base_y), fill=INK)

    # 3 Bold Shaded Bars (CAT winner tall, RDG runner-up, LAS failure mode)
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
        # Diagonal comic stripe sheen
        d.line((bx0 + 3, by0 + 4, bx0 + 9, by0 + 2), fill=hi)
        # Score label above bar
        draw_pixel_text(img, bx0 - 1, by0 - 7, score, INK)
        # Model label below baseline
        draw_pixel_text(img, bx0 + 1, base_y + 4, label, INK)
        if badge == "crown":
            # Gold star/crown cleanly above score & below header bar
            d.polygon([(bx0 + 2, by0 - 9), (bx0 + 2, by0 - 14), (bx0 + 5, by0 - 11), (bx0 + 7, by0 - 15), (bx0 + 9, by0 - 11), (bx0 + 12, by0 - 14), (bx0 + 12, by0 - 9)], fill=YELLOW, outline=INK)
        elif badge == "fail":
            # Jagged coral failure "!" burst
            draw_starburst(img, bx0 + 7, by0 - 15, r_outer=7, r_inner=4, spikes=7, fill=PINK, outline=INK)
            draw_pixel_text(img, bx0 + 6, by0 - 17, "!", INK)

    return save_pixel_art(img, "banner-ml-benchmarks.png", scale=4)


# ---------------------------------------------------------------------------
# 4. banner-ugm-systems.png (160x90 -> 640x360)
# ---------------------------------------------------------------------------
def make_banner_ugm_systems() -> Path:
    img = Image.new("RGBA", (160, 90), NEWSPRINT)
    d = ImageDraw.Draw(img)
    draw_window_frame(img, YELLOW, NEWSPRINT, "UGM.SYS // LIVE")
    draw_halftone_dots(img, (2, 12, 157, 87), MINT_HI, step=4)

    # --- Retro Browser OS Window (left/center) ---
    bx0, by0, bx1, by1 = 6, 15, 92, 82
    draw_brutalist_box(img, bx0, by0, bx1, by1, fill=PAPER, outline=INK, shadow=INK, shadow_dx=3, shadow_dy=3)
    # Browser chrome bar
    d.rectangle((bx0 + 1, by0 + 1, bx1 - 1, by0 + 11), fill=BLUE)
    for i, dc in enumerate((CORAL, YELLOW, MINT)):
        d.rectangle((bx0 + 4 + i * 5, by0 + 5, bx0 + 6 + i * 5, by0 + 7), fill=dc)
    # URL bar (tall enough for crisp 5px bitmap font padding)
    d.rectangle((bx0 + 21, by0 + 2, bx1 - 4, by0 + 10), fill=PAPER, outline=INK)
    draw_pixel_text(img, bx0 + 24, by0 + 4, "FINDIT.UGM", INK)
    d.line((bx0 + 1, by0 + 11, bx1 - 1, by0 + 11), fill=INK)

    # Dashboard Hero strip inside browser
    draw_brutalist_box(img, bx0 + 5, by0 + 14, bx1 - 18, by0 + 31, fill=YELLOW, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=YELLOW_HI, bevel_sh=YELLOW_SH)
    draw_pixel_text(img, bx0 + 9, by0 + 18, "FINDIT!", INK)
    d.line((bx0 + 9, by0 + 26, bx0 + 46, by0 + 26), fill=INK)
    d.line((bx0 + 9, by0 + 28, bx0 + 34, by0 + 28), fill=CORAL)

    # Stat cards inside browser
    draw_brutalist_box(img, bx0 + 5, by0 + 36, bx0 + 35, by0 + 54, fill=MINT, outline=INK, shadow=INK, shadow_dx=1, shadow_dy=1, bevel_hi=MINT_HI)
    draw_pixel_text(img, bx0 + 9, by0 + 39, "KPU", INK)
    d.rectangle((bx0 + 9, by0 + 46, bx0 + 31, by0 + 50), fill=PAPER, outline=INK)
    d.rectangle((bx0 + 10, by0 + 47, bx0 + 26, by0 + 49), fill=BLUE)

    draw_brutalist_box(img, bx0 + 39, by0 + 36, bx0 + 68, by0 + 54, fill=PINK, outline=INK, shadow=INK, shadow_dx=1, shadow_dy=1, bevel_hi=PINK_HI)
    draw_pixel_text(img, bx0 + 43, by0 + 39, "VOTE", INK)
    for k in range(3):
        d.line((bx0 + 43, by0 + 46 + k * 2, bx0 + 63 - k * 4, by0 + 46 + k * 2), fill=INK)

    # Bottom status ticker
    d.rectangle((bx0 + 5, by0 + 57, bx0 + 68, by0 + 65), fill=SLATE, outline=INK)
    draw_pixel_text(img, bx0 + 8, by0 + 59, "PR OK", MINT)

    # --- Overlapping Mobile HRIS Phone Frame (center-right) ---
    mx0, my0, mx1, my1 = 76, 25, 113, 84
    draw_brutalist_box(img, mx0, my0, mx1, my1, fill=SLATE, outline=INK, shadow=INK, shadow_dx=3, shadow_dy=3, bevel_hi=SLATE_HI)
    # Speaker notch
    d.line((mx0 + 13, my0 + 2, mx0 + 23, my0 + 2), fill=SLATE_LIGHT)
    # Phone inner screen
    d.rectangle((mx0 + 3, my0 + 5, mx1 - 3, my1 - 6), fill=PAPER, outline=INK)
    draw_pixel_text(img, mx0 + 6, my0 + 7, "HRIS", INK)
    # 3 stacked Neo-Brutalist HRIS cards
    cards = (
        (PINK, PINK_HI, True),
        (MINT, MINT_HI, True),
        (YELLOW, YELLOW_HI, False),
    )
    for i, (col, hi, checked) in enumerate(cards):
        cy = my0 + 14 + i * 12
        draw_brutalist_box(img, mx0 + 6, cy, mx1 - 6, cy + 9, fill=col, outline=INK, shadow=INK, shadow_dx=1, shadow_dy=1, bevel_hi=hi)
        # Pixel avatar square
        d.rectangle((mx0 + 8, cy + 2, mx0 + 13, cy + 7), fill=PAPER, outline=INK)
        pset(img, mx0 + 10, cy + 3, SLATE)
        d.line((mx0 + 9, cy + 6, mx0 + 12, cy + 6), fill=BLUE)
        # Text stub lines
        d.line((mx0 + 16, cy + 3, mx0 + 24, cy + 3), fill=INK)
        d.line((mx0 + 16, cy + 6, mx0 + 21, cy + 6), fill=SLATE_HI)
        # Checkmark badge
        if checked:
            pset(img, mx0 + 26, cy + 5, INK)
            pset(img, mx0 + 27, cy + 6, INK)
            pset(img, mx0 + 28, cy + 5, INK)
            pset(img, mx0 + 29, cy + 4, INK)
    # Home bar
    d.line((mx0 + 13, my1 - 3, mx0 + 23, my1 - 3), fill=PAPER)

    # --- Top-Right UGM Pixel Sunburst Shield Badge ---
    draw_starburst(img, 136, 30, r_outer=18, r_inner=13, spikes=12, fill=YELLOW, outline=INK, shadow=INK)
    d.ellipse((125, 19, 147, 41), fill=BLUE, outline=INK)
    d.ellipse((128, 22, 144, 38), fill=PAPER, outline=INK)
    draw_pixel_text(img, 131, 28, "UGM", INK)
    draw_pixel_sparkle(img, 121, 16, CORAL, size=1)
    draw_pixel_sparkle(img, 151, 18, MINT, size=1)

    # --- Bottom-Right Go API Node Cluster ---
    nx0, ny0, nx1, ny1 = 119, 52, 154, 84
    draw_brutalist_box(img, nx0, ny0, nx1, ny1, fill=SLATE, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=SLATE_HI)
    # Connectors between 3 API nodes
    d.line((127, 63, 146, 63), fill=PAPER)
    d.line((127, 63, 136, 75), fill=PAPER)
    d.line((146, 63, 136, 75), fill=PAPER)
    # Packet beads
    pset(img, 136, 63, YELLOW)
    pset(img, 131, 69, YELLOW)
    pset(img, 141, 69, YELLOW)
    # 3 Shaded nodes
    for nx, ny, nc in ((123, 59, MINT), (142, 59, BLUE_HI), (132, 71, CORAL)):
        d.rectangle((nx, ny, nx + 7, ny + 7), fill=nc, outline=INK)
        d.line((nx + 1, ny + 1, nx + 6, ny + 1), fill=PAPER)
    draw_badge(img, 121, 48, "GO API", fill=MINT, fg=INK, shadow_dx=1, shadow_dy=1)

    return save_pixel_art(img, "banner-ugm-systems.png", scale=4)


# ---------------------------------------------------------------------------
# 5. UPGRADE banner-alfred-mesh.png (160x90 -> 640x360)
# ---------------------------------------------------------------------------
def make_banner_alfred_mesh() -> Path:
    img = Image.new("RGBA", (160, 90), PAPER)
    d = ImageDraw.Draw(img)
    draw_window_frame(img, BLUE, BLUE_PALE, "MESH // $0 BGP")

    # Sky gradient + corner comic Ben-Day dots
    fill_bayer_gradient(img, (2, 12, 157, 62), BLUE_PALE, PAPER, vertical=True)
    draw_halftone_dots(img, (2, 12, 34, 40), BLUE_HI, step=4, fade_y=True)
    draw_halftone_dots(img, (126, 12, 157, 40), BLUE_HI, step=4, fade_y=True)

    # 9 Free LLM provider pips along top horizon
    pip_cols = (MINT, YELLOW, PINK, CORAL, BLUE, MINT, YELLOW, PINK, CORAL)
    for i, pc in enumerate(pip_cols):
        px = 26 + i * 13
        py = 16
        d.rectangle((px, py, px + 5, py + 5), fill=pc, outline=INK)
        pset(img, px + 1, py + 1, PAPER)

    # Desk horizon surface
    d.rectangle((2, 62, 157, 87), fill=NEWSPRINT)
    d.line((2, 62, 157, 62), fill=INK)
    d.line((2, 63, 157, 63), fill=INK)
    # Warm comic yellow desk accent strip
    d.rectangle((2, 81, 157, 87), fill=YELLOW)
    d.line((2, 81, 157, 81), fill=INK)
    draw_halftone_dots(img, (2, 65, 157, 80), PAPER_SH, step=5)

    # Curved overhead Tailscale WireGuard mesh arc linking laptops
    arc_pts = [(33, 39), (48, 29), (66, 25), (94, 25), (112, 29), (127, 39)]
    d.line(arc_pts, fill=INK, width=5)
    d.line(arc_pts, fill=MINT, width=3)
    d.line(arc_pts, fill=MINT_HI, width=1)
    # Animated-feel packet beads along arc
    for bx, by, bc in ((48, 29, CORAL), (80, 25, YELLOW), (112, 29, PINK)):
        d.rectangle((bx - 2, by - 2, bx + 2, by + 2), fill=bc, outline=INK)
        pset(img, bx - 1, by - 1, PAPER)

    # Horizontal pink data bus behind router
    d.rectangle((51, 51, 108, 56), fill=PINK, outline=INK)
    d.line((52, 52, 107, 52), fill=PINK_HI)

    # --- Left Node: laptopold (3.2 GiB Linux terminal) ---
    lx, ly = 10, 38
    # Laptop lid
    draw_brutalist_box(img, lx + 2, ly, lx + 42, ly + 28, fill=SLATE, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=SLATE_HI)
    # Glowing mint screen
    d.rectangle((lx + 5, ly + 3, lx + 39, ly + 24), fill=MINT_DEEP, outline=INK)
    d.rectangle((lx + 6, ly + 4, lx + 38, ly + 23), fill=SLATE)
    # Terminal lines
    d.line((lx + 9, ly + 8, lx + 24, ly + 8), fill=MINT)
    d.line((lx + 9, ly + 12, lx + 33, ly + 12), fill=MINT_HI)
    d.line((lx + 9, ly + 16, lx + 20, ly + 16), fill=CORAL)
    d.rectangle((lx + 22, ly + 15, lx + 25, ly + 17), fill=YELLOW)
    # Laptop base deck
    draw_brutalist_box(img, lx - 2, ly + 28, lx + 46, ly + 35, fill=PAPER_SH, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=PAPER)
    d.rectangle((lx + 38, ly + 31, lx + 42, ly + 32), fill=MINT)
    draw_badge(img, lx + 11, ly + 37, "3.2G", fill=MINT, fg=INK)

    # --- Right Node: oldlaptop (3.3 GiB pgvector/n8n workers) ---
    rx, ry = 108, 38
    draw_brutalist_box(img, rx + 2, ry, rx + 42, ry + 28, fill=SLATE, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=SLATE_HI)
    d.rectangle((rx + 5, ry + 3, rx + 39, ry + 24), fill=BLUE, outline=INK)
    # pgvector / n8n card blocks on screen
    d.rectangle((rx + 8, ry + 6, rx + 20, ry + 20), fill=YELLOW, outline=INK)
    d.line((rx + 10, ry + 10, rx + 18, ry + 10), fill=INK)
    d.line((rx + 10, ry + 14, rx + 16, ry + 14), fill=CORAL)
    d.rectangle((rx + 23, ry + 6, rx + 36, ry + 12), fill=PINK, outline=INK)
    d.rectangle((rx + 23, ry + 14, rx + 36, ry + 20), fill=MINT, outline=INK)
    # Laptop base deck
    draw_brutalist_box(img, rx - 2, ry + 28, rx + 46, ry + 35, fill=PAPER_SH, outline=INK, shadow=INK, shadow_dx=2, shadow_dy=2, bevel_hi=PAPER)
    d.rectangle((rx + 38, ry + 31, rx + 42, ry + 32), fill=MINT)
    draw_badge(img, rx + 11, ry + 37, "3.3G", fill=PINK, fg=INK)

    # --- Center BGP Router Hub Comic Starburst ---
    draw_starburst(img, 80, 50, r_outer=22, r_inner=13, spikes=10, fill=CORAL, outline=INK, shadow=INK)
    draw_starburst(img, 80, 50, r_outer=16, r_inner=10, spikes=8, fill=YELLOW, outline=INK)
    draw_pixel_text(img, 76, 47, "$0", INK)
    # 90+ badge just below hub
    draw_badge(img, 72, 68, "90+", fill=YELLOW, fg=INK)

    # Tiny sparkles
    draw_pixel_sparkle(img, 59, 34, YELLOW, size=1)
    draw_pixel_sparkle(img, 102, 34, MINT, size=1)

    return save_pixel_art(img, "banner-alfred-mesh.png", scale=4)


# ---------------------------------------------------------------------------
# 6. UPGRADE banner-chess-ml.png (160x90 -> 640x360)
# ---------------------------------------------------------------------------
def draw_pixel_knight(img: Image.Image, x: int, y: int) -> None:
    """Detailed 16-bit electric-blue chess knight."""
    d = ImageDraw.Draw(img)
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
    cmap = {"O": INK, "H": BLUE_HI, "B": BLUE, "S": BLUE_SH, "E": PAPER}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch != ".":
                pset(img, x + c, y + r, cmap[ch])


def draw_pixel_king(img: Image.Image, x: int, y: int) -> None:
    """Detailed 16-bit coral-red chess king with golden crown."""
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
    cmap = {"O": INK, "H": PAPER, "S": PAPER_SH}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch != ".":
                pset(img, x + c, y + r, cmap[ch])


def draw_pixel_pawn(img: Image.Image, x: int, y: int, hi: tuple[int, int, int, int], mid: tuple[int, int, int, int], sh: tuple[int, int, int, int]) -> None:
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
    img = Image.new("RGBA", (160, 90), NEWSPRINT)
    d = ImageDraw.Draw(img)
    draw_window_frame(img, MINT, NEWSPRINT, "CHESS.ML // 0.749")
    draw_halftone_dots(img, (2, 12, 157, 87), PAPER_SH, step=4)

    # --- Left 6x5 Checkerboard inside Neo-Brutalist Frame ---
    bx0, by0 = 7, 15
    sq_w, sq_h = 15, 13
    cols, rows = 6, 5
    bx1 = bx0 + cols * sq_w + 3
    by1 = by0 + rows * sq_h + 3
    draw_brutalist_box(img, bx0, by0, bx1, by1, fill=INK, outline=INK, shadow=INK, shadow_dx=3, shadow_dy=3)

    for r in range(rows):
        for c in range(cols):
            sx0 = bx0 + 2 + c * sq_w
            sy0 = by0 + 2 + r * sq_h
            light = (r + c) % 2 == 0
            sq_col = PAPER if light else SLATE_MID
            d.rectangle((sx0, sy0, sx0 + sq_w - 1, sy0 + sq_h - 1), fill=sq_col)
            if not light:
                d.line((sx0, sy0, sx0 + sq_w - 1, sy0), fill=SLATE_HI)

    # Dashed yellow L-shaped attack path from Knight (col 1, row 2) to King (col 3, row 1)
    path_pts = [
        (bx0 + 2 + 1 * sq_w + 7, by0 + 2 + 2 * sq_h + 6),
        (bx0 + 2 + 3 * sq_w + 7, by0 + 2 + 2 * sq_h + 6),
        (bx0 + 2 + 3 * sq_w + 7, by0 + 2 + 1 * sq_h + 6),
    ]
    for x in range(path_pts[0][0], path_pts[1][0], 4):
        d.rectangle((x, path_pts[0][1] - 1, x + 2, path_pts[0][1] + 1), fill=YELLOW, outline=INK)
    for y in range(path_pts[2][1], path_pts[1][1], 4):
        d.rectangle((path_pts[1][0] - 1, y, path_pts[1][0] + 1, y + 2), fill=YELLOW, outline=INK)

    # Supporting Rook & Pawns
    draw_pixel_rook(img, bx0 + 2 + 0 * sq_w + 3, by0 + 2 + 0 * sq_h + 3)
    draw_pixel_pawn(img, bx0 + 2 + 4 * sq_w + 4, by0 + 2 + 3 * sq_h + 5, MINT_HI, MINT, MINT_SH)
    draw_pixel_pawn(img, bx0 + 2 + 2 * sq_w + 4, by0 + 2 + 3 * sq_h + 5, CORAL_HI, CORAL, CORAL_SH)
    draw_pixel_pawn(img, bx0 + 2 + 5 * sq_w + 4, by0 + 2 + 1 * sq_h + 5, PAPER, PAPER_SH, PAPER_DEEP)

    # Highlight fork square under King with subtle mint tint ring
    kx_sq = bx0 + 2 + 3 * sq_w
    ky_sq = by0 + 2 + 1 * sq_h
    d.rectangle((kx_sq + 1, ky_sq + 1, kx_sq + sq_w - 2, ky_sq + sq_h - 2), outline=YELLOW)

    # Electric-blue Knight & Coral-red King (centered neatly inside squares)
    draw_pixel_knight(img, bx0 + 2 + 1 * sq_w + 3, by0 + 2 + 2 * sq_h + 1)
    draw_pixel_king(img, kx_sq + 3, ky_sq + 1)

    # Comic "!" fork burst top-right of board
    draw_starburst(img, bx1 - 2, by0 + 4, r_outer=8, r_inner=5, spikes=8, fill=PINK, outline=INK)
    draw_pixel_text(img, bx1 - 3, by0 + 2, "!", INK)

    # Move-20 micro-badge
    draw_badge(img, bx0 + 4, by1 - 12, "M-20", fill=YELLOW, fg=INK)

    # --- Right Panel: CatBoost Eval Gauge vs Elo Baseline ---
    px0, py0, px1, py1 = 109, 15, 154, 83
    draw_brutalist_box(img, px0, py0, px1, py1, fill=PAPER, outline=INK, shadow=INK, shadow_dx=3, shadow_dy=3)
    d.rectangle((px0 + 1, py0 + 1, px1 - 1, py0 + 11), fill=PINK)
    d.line((px0 + 1, py0 + 11, px1 - 1, py0 + 11), fill=INK)
    draw_pixel_text(img, px0 + 11, py0 + 4, "+11.5%", INK)

    # Eval bars baseline
    base_y = py1 - 12
    d.line((px0 + 5, base_y, px1 - 5, base_y), fill=INK)
    # CatBoost bar (.749)
    draw_brutalist_box(img, px0 + 8, base_y - 36, px0 + 19, base_y, fill=MINT, outline=INK, shadow=INK, shadow_dx=1, shadow_dy=0, bevel_hi=MINT_HI, bevel_sh=MINT_SH)
    draw_pixel_text(img, px0 + 6, base_y - 43, ".749", INK)
    draw_pixel_text(img, px0 + 7, base_y + 3, "CAT", INK)
    # Elo bar (.634)
    draw_brutalist_box(img, px0 + 25, base_y - 25, px0 + 36, base_y, fill=YELLOW, outline=INK, shadow=INK, shadow_dx=1, shadow_dy=0, bevel_hi=YELLOW_HI, bevel_sh=YELLOW_SH)
    draw_pixel_text(img, px0 + 23, base_y - 32, ".634", INK)
    draw_pixel_text(img, px0 + 24, base_y + 3, "ELO", INK)

    return save_pixel_art(img, "banner-chess-ml.png", scale=4)


def main() -> None:
    generators = [
        make_mascot_alfred,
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
