#!/usr/bin/env python3
"""PURE RAIN WORLD OVERHAUL — Stage 2 Pixel Project Dioramas & Micro-Sprites.

Strict zero-rainbow Rain World palette:
  Neutrals: #0A0B0D, #101216, #14161A, #1B1E24, #262A32, #373C46,
            #4B4653, #6E6A78, #8B8694, #A9A4B2, #EAE6DF
  4 muted earthy biome accents only:
    - Oxidized Rust:   #4E2A22 / #733E32 / #A65D4B / #BF725F
    - Overcast Moss:   #2E3B33 / #4B5E51 / #6F8776 / #8CA392
    - Rain Steel-Blue: #2B3842 / #485C6B / #6A8496 / #87A0B0
    - Aged Ochre:      #544225 / #7D6439 / #B8965A / #D1B179

Outputs (100% native integer pixel grid, 4x NEAREST upscale):
  - public/assets/pixel-pop/mascot-alfred.png        (32x32  -> 128x128 RGBA)
  - public/assets/pixel-pop/sprite-skull.png         (32x32  -> 128x128 RGBA)
  - public/assets/pixel-pop/sprite-star.png          (32x32  -> 128x128 RGBA)
  - public/assets/pixel-pop/banner-alfred-mesh.png   (160x90 -> 640x360 RGBA)
  - public/assets/pixel-pop/banner-chess-ml.png      (160x90 -> 640x360 RGBA)
  - public/assets/pixel-pop/banner-dune-api.png      (160x90 -> 640x360 RGBA)
  - public/assets/pixel-pop/banner-ml-benchmarks.png (160x90 -> 640x360 RGBA)
  - public/assets/pixel-pop/banner-ugm-systems.png   (160x90 -> 640x360 RGBA)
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
# Strict Zero-Rainbow Rain World Palette
# ---------------------------------------------------------------------------
TRANSPARENT = (0, 0, 0, 0)

VOID = hex_rgba("#0A0B0D")       # Deep shelter void / ink outline
RECESSED = hex_rgba("#101216")   # Recessed well / dark slot
SURFACE = hex_rgba("#14161A")    # Weathered concrete surface
CARD = hex_rgba("#1B1E24")       # Shelter card slate
STEEL = hex_rgba("#262A32")      # Industrial dark steel
STONE = hex_rgba("#373C46")      # Wet concrete midtone
RW_MUTED = hex_rgba("#4B4653")   # Exact Rain World muted slate
SLATE = hex_rgba("#6E6A78")      # Mid stone / bevel highlight
BEVEL_LT = hex_rgba("#8B8694")   # Specular concrete edge
BONE_SH = hex_rgba("#A9A4B2")    # Exact Rain World light grey / bone shadow
BONE = hex_rgba("#EAE6DF")       # Slugcat bone-white

# 4 Muted Earthy Biome Accents (dark -> sh -> mid -> hi)
RUST_DP = hex_rgba("#4E2A22")
RUST_SH = hex_rgba("#733E32")
RUST = hex_rgba("#A65D4B")
RUST_HI = hex_rgba("#BF725F")

MOSS_DP = hex_rgba("#2E3B33")
MOSS_SH = hex_rgba("#4B5E51")
MOSS = hex_rgba("#6F8776")
MOSS_HI = hex_rgba("#8CA392")

RAIN_DP = hex_rgba("#2B3842")
RAIN_SH = hex_rgba("#485C6B")
RAIN = hex_rgba("#6A8496")
RAIN_HI = hex_rgba("#87A0B0")

OCHRE_DP = hex_rgba("#544225")
OCHRE_SH = hex_rgba("#7D6439")
OCHRE = hex_rgba("#B8965A")
OCHRE_HI = hex_rgba("#D1B179")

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


def draw_dither_dots(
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
            if fade_y and (y - y0) > h * 0.7 and ((x + y) % 3 == 0):
                continue
            if 0 <= x < img.width and 0 <= y < img.height:
                px[x, y] = dot_col


def draw_beveled_box(
    img: Image.Image,
    x0: int,
    y0: int,
    x1: int,
    y1: int,
    fill: tuple[int, int, int, int],
    outline: tuple[int, int, int, int] = VOID,
    bevel_hi: tuple[int, int, int, int] | None = None,
    bevel_sh: tuple[int, int, int, int] | None = None,
    shadow: tuple[int, int, int, int] | None = None,
) -> None:
    d = ImageDraw.Draw(img)
    if shadow is not None:
        d.rectangle((x0 + 1, y0 + 1, x1 + 1, y1 + 1), fill=shadow)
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
    return sum(2 if ch in (".", "!") else (1 if ch == ":" else 4) for ch in text) - 1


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
        cols = (1,) if ch in (".", "!", ":") else (0, 1, 2)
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


def draw_stone_plaque(
    img: Image.Image,
    x: int,
    y: int,
    text: str,
    fg: tuple[int, int, int, int] = BONE,
    bg: tuple[int, int, int, int] = SURFACE,
    border: tuple[int, int, int, int] = RW_MUTED,
    accent_pip: tuple[int, int, int, int] | None = None,
) -> tuple[int, int]:
    """Quiet carved slate plaque with optional 1px muted status pip."""
    tw = text_width(text)
    extra = 5 if accent_pip is not None else 0
    x1 = x + tw + 5 + extra
    y1 = y + 8
    draw_beveled_box(img, x, y, x1, y1, fill=bg, outline=VOID, bevel_hi=border, bevel_sh=RECESSED)
    tx = x + 3
    if accent_pip is not None:
        pset(img, x + 2, y + 3, accent_pip)
        pset(img, x + 2, y + 4, accent_pip)
        tx = x + 6
    draw_pixel_text(img, tx, y + 2, text, fg, shadow=VOID)
    return x1, y1


def draw_diagonal_rain(
    img: Image.Image,
    box: tuple[int, int, int, int],
    seed: int = 7,
    density: int = 38,
    col_far: tuple[int, int, int, int] = STONE,
    col_near: tuple[int, int, int, int] = RAIN,
    col_glint: tuple[int, int, int, int] = BONE_SH,
) -> None:
    """Subtle atmospheric diagonal Rain World pixel rain streaks."""
    x0, y0, x1, y1 = box
    w = max(1, x1 - x0)
    h = max(1, y1 - y0)
    for i in range(density):
        # Deterministic pseudo-random placement (zero external RNG drift)
        s = (i * 1103515245 + seed * 12345 + 98765) & 0x7FFFFFFF
        rx = x0 + (s % w)
        ry = y0 + ((s >> 8) % h)
        layer = i % 5
        length = 3 + (layer % 3)
        col = col_far if layer < 2 else (col_near if layer < 4 else col_glint)
        for k in range(length):
            px = rx - (k // 2)
            py = ry + k
            if x0 <= px <= x1 and y0 <= py <= y1:
                pset(img, px, py, col)


def draw_karma_segments(
    img: Image.Image,
    x0: int,
    y0: int,
    x1: int,
    y1: int,
    fill_ratio: float,
    fill_col: tuple[int, int, int, int],
    hi_col: tuple[int, int, int, int],
    segs: int = 5,
) -> None:
    """Vertical Rain World Karma-bar segmented meter."""
    d = ImageDraw.Draw(img)
    d.rectangle((x0, y0, x1, y1), fill=RECESSED, outline=VOID)
    d.rectangle((x0 + 1, y0 + 1, x1 - 1, y1 - 1), outline=STEEL)
    inner_h = (y1 - y0) - 3
    filled_px = max(1, int(round(inner_h * max(0.0, min(1.0, fill_ratio)))))
    seg_h = max(2, (inner_h - (segs - 1)) // segs)
    for s in range(segs):
        sy1 = y1 - 2 - s * (seg_h + 1)
        sy0 = max(y0 + 2, sy1 - seg_h + 1)
        if (y1 - 2 - sy1) < filled_px:
            d.rectangle((x0 + 2, sy0, x1 - 2, sy1), fill=fill_col)
            d.line((x0 + 2, sy0, x1 - 2, sy0), fill=hi_col)
        else:
            d.rectangle((x0 + 2, sy0, x1 - 2, sy1), fill=CARD)


def draw_shelter_viewport(
    img: Image.Image,
    title_text: str,
    status_accent: tuple[int, int, int, int] = OCHRE,
    bg_color: tuple[int, int, int, int] = VOID,
) -> None:
    """Weathered Rain World riveted concrete viewport border (zero rainbow dots!)."""
    w, h = img.width, img.height
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, w - 1, h - 1), fill=bg_color)

    # Recessed slate header channel
    d.rectangle((2, 2, w - 3, 10), fill=SURFACE)
    d.line((2, 2, w - 3, 2), fill=STONE)
    d.line((2, 10, w - 3, 10), fill=VOID)
    d.line((2, 11, w - 3, 11), fill=RW_MUTED)

    # Tiny Rain World concrete shelter arch glyph + single muted status pip on left
    d.rectangle((5, 4, 10, 8), fill=RECESSED, outline=SLATE)
    d.rectangle((7, 6, 8, 8), fill=status_accent)
    pset(img, 7, 5, status_accent)
    # 3 subtle rivet pips in slate (monochrome, NOT macOS rainbow traffic lights)
    for rx in (14, 18, 22):
        pset(img, rx, 6, STONE)
        pset(img, rx, 5, RW_MUTED)
    # Small accent indicator line along left top bevel
    d.line((3, 2, 24, 2), fill=status_accent)

    # Quiet carved slate header title on right
    if title_text:
        tw = text_width(title_text)
        tx = w - 6 - tw
        draw_pixel_text(img, tx, 4, title_text, BONE, shadow=VOID)

    # Riveted concrete outer bezel (2px structural frame)
    d.rectangle((0, 0, w - 1, h - 1), outline=VOID)
    d.rectangle((1, 1, w - 2, h - 2), outline=STONE)
    # Subtle inner hairline corners
    d.line((2, 12, 2, h - 3), fill=STEEL)
    d.line((w - 3, 12, w - 3, h - 3), fill=STEEL)
    d.line((2, h - 3, w - 3, h - 3), fill=STEEL)

    # Oxidized brass/ochre corner bolts
    for rx, ry in ((1, 1), (w - 2, 1), (1, h - 2), (w - 2, h - 2)):
        pset(img, rx, ry, OCHRE_SH)
    pset(img, 1, 1, OCHRE)
    # Mid-span steel rivets
    for rx in (w // 3, (2 * w) // 3):
        pset(img, rx, h - 2, SLATE)
    # Sparse overcast moss flecks clinging to concrete edge
    for mx, my, mc in (
        (28, 1, MOSS_SH),
        (29, 1, MOSS),
        (w - 20, 1, MOSS_SH),
        (5, h - 2, MOSS_DP),
        (6, h - 2, MOSS_SH),
        (7, h - 2, MOSS),
    ):
        pset(img, mx, my, mc)


def outline_alpha_sprite(img: Image.Image, outline_col: tuple[int, int, int, int] = VOID) -> None:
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

    # Brass antenna stem & dim aged-ochre spark
    d.rectangle((15, 3, 16, 5), fill=OCHRE_SH)
    pset(img, 15, 3, OCHRE)
    d.rectangle((14, 1, 17, 2), fill=OCHRE)
    pset(img, 15, 1, BONE)
    pset(img, 13, 1, OCHRE_HI)
    pset(img, 18, 2, OCHRE_SH)

    # Oxidized rust / aged brass side dials
    d.rectangle((4, 11, 5, 14), fill=RUST)
    pset(img, 4, 11, RUST_HI)
    pset(img, 4, 14, RUST_SH)
    d.rectangle((26, 11, 27, 14), fill=OCHRE_SH)
    pset(img, 27, 11, OCHRE)
    pset(img, 27, 14, OCHRE_DP)

    # Weathered dark-steel CRT chassis
    d.rectangle((6, 6, 25, 20), fill=STONE)
    for cx, cy in ((6, 6), (25, 6), (6, 20), (25, 20)):
        pset(img, cx, cy, TRANSPARENT)
    d.line((7, 6, 24, 6), fill=SLATE)
    d.line((6, 7, 6, 19), fill=SLATE)
    d.rectangle((7, 18, 24, 19), fill=STEEL)
    d.rectangle((23, 8, 24, 19), fill=STEEL)
    d.line((7, 20, 24, 20), fill=CARD)
    d.line((25, 7, 25, 19), fill=CARD)

    # Brass corner rivets & subtle overcast moss fleck
    for rx, ry in ((7, 7), (24, 7), (7, 19), (24, 19)):
        pset(img, rx, ry, OCHRE if rx < 12 else OCHRE_SH)
    pset(img, 9, 6, MOSS)
    pset(img, 10, 6, MOSS_SH)
    pset(img, 9, 7, MOSS_DP)
    pset(img, 22, 18, MOSS)
    pset(img, 20, 18, RUST)

    # Recessed dark visor screen
    d.rectangle((8, 8, 23, 16), fill=VOID)
    for sy in (10, 12, 14, 16):
        d.line((9, sy, 22, sy), fill=SURFACE)
    d.line((9, 8, 13, 8), fill=STEEL)
    d.rectangle((8, 8, 23, 16), outline=VOID)

    # Soft pale-bone smiling screen eyes & mouth (ZERO neon cyan!)
    d.rectangle((11, 10, 13, 12), fill=BONE)
    pset(img, 13, 12, BONE_SH)
    d.rectangle((18, 10, 20, 12), fill=BONE)
    pset(img, 20, 12, BONE_SH)
    d.line((13, 14, 18, 14), fill=BONE)
    pset(img, 12, 13, BONE_SH)
    pset(img, 19, 13, BONE_SH)

    # Dark steel tuxedo shoulders & bone shirt V-front
    d.rectangle((13, 21, 18, 22), fill=STEEL)
    d.rectangle((8, 23, 23, 29), fill=CARD)
    d.rectangle((7, 24, 24, 29), fill=CARD)
    d.line((8, 23, 11, 23), fill=STONE)
    d.line((7, 24, 7, 28), fill=STONE)
    d.rectangle((21, 24, 24, 29), fill=SURFACE)
    d.polygon([(12, 23), (19, 23), (16, 29), (15, 29)], fill=BONE)
    d.line((12, 23, 15, 29), fill=BONE_SH)
    d.line((11, 23, 14, 28), fill=SLATE)
    d.line((20, 23, 17, 28), fill=STEEL)
    # Aged ochre button & muted moss status LED
    pset(img, 15, 27, OCHRE_HI)
    pset(img, 16, 27, OCHRE)
    pset(img, 15, 28, OCHRE_SH)
    pset(img, 16, 28, OCHRE_DP)
    d.line((9, 26, 10, 26), fill=MOSS)

    # Oxidized rust butler bowtie
    d.rectangle((11, 21, 14, 23), fill=RUST)
    pset(img, 11, 21, RUST_HI)
    pset(img, 12, 21, RUST_HI)
    pset(img, 11, 23, RUST_SH)
    d.rectangle((17, 21, 20, 23), fill=RUST)
    pset(img, 18, 21, RUST_HI)
    pset(img, 19, 21, RUST_HI)
    pset(img, 20, 23, RUST_SH)
    d.rectangle((15, 21, 16, 23), fill=RUST_SH)
    pset(img, 15, 21, RUST)
    pset(img, 14, 22, VOID)
    pset(img, 17, 22, VOID)

    outline_alpha_sprite(img, VOID)
    return save_pixel_art(img, "mascot-alfred.png", scale=4)


# ---------------------------------------------------------------------------
# 2. sprite-skull.png (32x32 -> 128x128 RGBA) — bone skull + muted rust eyes
# ---------------------------------------------------------------------------
def make_sprite_skull() -> Path:
    img = Image.new("RGBA", (32, 32), TRANSPARENT)
    d = ImageDraw.Draw(img)

    # Cranium dome in stark Rain World bone & cool slate shadow
    d.ellipse((6, 4, 25, 21), fill=BONE)
    d.ellipse((8, 5, 20, 14), fill=BONE)
    d.arc((7, 5, 24, 21), start=300, end=110, fill=BONE_SH)
    d.rectangle((20, 10, 24, 17), fill=BONE_SH)
    d.line((23, 11, 23, 16), fill=SLATE)
    # Cheekbones
    d.rectangle((8, 17, 23, 21), fill=BONE)
    d.line((19, 17, 23, 17), fill=BONE_SH)
    d.line((20, 18, 23, 21), fill=BONE_SH)
    # Jaw / teeth block
    d.rectangle((10, 21, 21, 26), fill=BONE)
    d.line((19, 22, 21, 26), fill=BONE_SH)
    d.line((11, 26, 20, 26), fill=BONE_SH)
    for tx in (12, 15, 18):
        d.line((tx, 23, tx, 26), fill=STEEL)
    d.line((10, 22, 21, 22), fill=RW_MUTED)

    # Hairline bone crack
    for cx, cy in ((18, 5), (17, 6), (17, 7), (16, 8), (15, 8), (14, 9)):
        pset(img, cx, cy, RW_MUTED)
    pset(img, 18, 6, STONE)

    # Overcast moss fleck on left temple
    for mx, my, mc in ((8, 7, MOSS), (9, 6, MOSS_HI), (7, 8, MOSS_SH), (8, 8, MOSS_DP), (7, 9, MOSS)):
        pset(img, mx, my, mc)

    # Deep void sockets with muted oxidized-rust ember irises
    for sx0, sx1 in ((9, 14), (17, 22)):
        d.rectangle((sx0, 12, sx1, 17), fill=VOID)
        d.rectangle((sx0 + 1, 14, sx1 - 1, 16), fill=RUST_SH)
        d.rectangle((sx0 + 2, 14, sx1 - 2, 15), fill=RUST)
        pset(img, sx0 + 2, 14, RUST_HI)

    # Nasal cavity
    d.polygon([(15, 17), (16, 17), (14, 20), (17, 20)], fill=VOID)

    outline_alpha_sprite(img, VOID)
    pset(img, 11, 14, BONE)
    pset(img, 19, 14, BONE)
    return save_pixel_art(img, "sprite-skull.png", scale=4)


# ---------------------------------------------------------------------------
# 3. sprite-star.png (32x32 -> 128x128 RGBA) — bone & ochre Karma compass star
# ---------------------------------------------------------------------------
def _draw_diamond_arm_star(img: Image.Image) -> None:
    d = ImageDraw.Draw(img)
    cx, cy = 16, 16

    # Diagonal 4-point aged-ochre secondary compass arms
    diag_arms = [
        [(cx, cy), (cx - 2, cy - 5), (cx - 9, cy - 9), (cx - 5, cy - 2)],
        [(cx, cy), (cx + 2, cy - 5), (cx + 9, cy - 9), (cx + 5, cy - 2)],
        [(cx, cy), (cx - 2, cy + 5), (cx - 9, cy + 9), (cx - 5, cy + 2)],
        [(cx, cy), (cx + 2, cy + 5), (cx + 9, cy + 9), (cx + 5, cy + 2)],
    ]
    for i, poly in enumerate(diag_arms):
        d.polygon(poly, fill=OCHRE if i < 2 else OCHRE_SH, outline=OCHRE_DP)
    # Subtle highlight ridge on upper diagonal points
    d.line((cx - 4, cy - 4, cx - 8, cy - 8), fill=OCHRE_HI)
    d.line((cx + 4, cy - 4, cx + 8, cy - 8), fill=OCHRE_HI)

    # Cardinal 4-point stark Slugcat bone-white main compass arms
    d.polygon([(16, 2), (13, 13), (16, 16)], fill=BONE)
    d.polygon([(16, 2), (19, 13), (16, 16)], fill=BONE_SH)
    d.polygon([(2, 16), (13, 13), (16, 16)], fill=BONE)
    d.polygon([(2, 16), (13, 19), (16, 16)], fill=BONE_SH)
    d.polygon([(30, 16), (19, 13), (16, 16)], fill=BONE)
    d.polygon([(30, 16), (19, 19), (16, 16)], fill=SLATE)
    d.polygon([(16, 30), (13, 19), (16, 16)], fill=BONE_SH)
    d.polygon([(16, 30), (19, 19), (16, 16)], fill=SLATE)

    # Inner ancient Karma ring bezel
    d.ellipse((10, 10, 22, 22), fill=CARD, outline=VOID)
    d.ellipse((11, 11, 21, 21), fill=OCHRE_SH, outline=VOID)
    d.ellipse((12, 12, 20, 20), fill=RECESSED, outline=OCHRE)
    # Minimal concentric Karma glyph inside center
    d.ellipse((14, 14, 18, 18), fill=OCHRE)
    pset(img, 16, 16, BONE)
    pset(img, 16, 12, BONE)
    pset(img, 16, 20, OCHRE_HI)


def make_sprite_star() -> Path:
    img = Image.new("RGBA", (32, 32), TRANSPARENT)
    _draw_diamond_arm_star(img)
    outline_alpha_sprite(img, VOID)
    pset(img, 16, 3, BONE)
    pset(img, 3, 16, BONE)
    return save_pixel_art(img, "sprite-star.png", scale=4)


# ---------------------------------------------------------------------------
# 4. banner-alfred-mesh.png (160x90 -> 640x360) — Shelter Arch BGP Mesh
# ---------------------------------------------------------------------------
def make_banner_alfred_mesh() -> Path:
    img = Image.new("RGBA", (160, 90), VOID)
    d = ImageDraw.Draw(img)
    draw_shelter_viewport(img, "MESH // $0.00 BGP", status_accent=MOSS, bg_color=VOID)

    # Overcast stormy Rain World sky & distant industrial megastructures
    fill_bayer_gradient(img, (2, 12, 157, 56), VOID, CARD, vertical=True)
    for tx, ty, tw, hi_c in (
        (6, 22, 16, STEEL),
        (26, 28, 18, CARD),
        (49, 17, 22, STEEL),
        (78, 25, 16, CARD),
        (100, 19, 24, STEEL),
        (131, 24, 22, CARD),
    ):
        d.rectangle((tx, ty, tx + tw, 62), fill=SURFACE)
        d.line((tx, ty, tx + tw, ty), fill=hi_c)
        d.line((tx + tw // 2, ty - 5, tx + tw // 2, ty), fill=STONE)
        # Subtle rain-lit window slits
        for wy in range(ty + 5, 52, 6):
            pset(img, tx + 3, wy, RAIN_DP)
            pset(img, tx + tw - 4, wy + 2, STONE)

    # Diagonal pixel rain across the shelter sky behind the arch
    draw_diagonal_rain(img, (3, 12, 156, 61), seed=19, density=56, col_far=STEEL, col_near=RAIN_SH, col_glint=RAIN)

    # Heavy weathered concrete shelter arch framing the twin laptops
    # Arch side piers
    d.rectangle((2, 12, 16, 62), fill=CARD)
    d.rectangle((143, 12, 157, 62), fill=CARD)
    d.line((16, 12, 16, 62), fill=STONE)
    d.line((143, 12, 143, 62), fill=STONE)
    # Recessed arch vault header & chamfered inner curve
    d.rectangle((2, 12, 157, 17), fill=STEEL)
    d.line((2, 17, 157, 17), fill=SLATE)
    d.line((2, 18, 157, 18), fill=VOID)
    d.polygon([(16, 18), (34, 18), (16, 36)], fill=CARD)
    d.polygon([(143, 18), (125, 18), (143, 36)], fill=CARD)
    d.line((17, 35, 34, 18), fill=STONE)
    d.line((125, 18, 142, 35), fill=STONE)
    # Vertical concrete rib joints on piers
    for ry in (28, 42, 54):
        d.line((2, ry, 15, ry), fill=VOID)
        d.line((144, ry, 157, ry), fill=VOID)
    # Hanging industrial moss tendrils along the arch lip
    for vx, vl, vc in (
        (24, 9, MOSS_SH), (25, 6, MOSS), (31, 5, MOSS_DP),
        (52, 4, MOSS_SH), (109, 6, MOSS_SH), (129, 10, MOSS), (135, 6, MOSS_DP),
    ):
        d.line((vx, 18, vx, 18 + vl), fill=vc)
        pset(img, vx, 18 + vl, MOSS_HI if vc == MOSS else MOSS)

    # 9 subtle provider status pips carved into arch lintel beam (monochrome/muted only!)
    pip_cols = (MOSS, BONE_SH, RAIN, OCHRE, MOSS, RAIN_HI, BONE_SH, OCHRE_SH, MOSS_SH)
    for i, pc in enumerate(pip_cols):
        px = 38 + i * 10
        d.rectangle((px, 14, px + 3, 16), fill=pc, outline=VOID)

    # Wet concrete shelter bench / plinth floor
    d.rectangle((2, 62, 157, 87), fill=STEEL)
    d.line((2, 62, 157, 62), fill=SLATE)
    d.line((2, 63, 157, 63), fill=VOID)
    d.rectangle((2, 79, 157, 87), fill=SURFACE)
    d.line((2, 79, 157, 79), fill=RW_MUTED)
    draw_dither_dots(img, (2, 64, 157, 78), CARD, step=4)
    # Faint rainwater puddles & moss flecks along bench edge
    d.line((58, 63, 99, 63), fill=RAIN_SH)
    d.line((64, 65, 88, 65), fill=RAIN_DP)
    for mx in (19, 20, 48, 114, 140, 141):
        pset(img, mx, 62, MOSS if mx % 2 == 0 else MOSS_SH)

    # Twin hanging industrial catenary conduit cables pulsing with bone & ochre data dots
    upper_cable = [(36, 40), (49, 29), (66, 25), (94, 25), (111, 29), (124, 40)]
    d.line(upper_cable, fill=VOID, width=4)
    d.line(upper_cable, fill=STONE, width=2)
    d.line(upper_cable, fill=SLATE, width=1)
    # Subtle hanging secondary conduit sag
    lower_cable = [(55, 51), (68, 56), (92, 56), (105, 51)]
    d.line(lower_cable, fill=VOID, width=3)
    d.line(lower_cable, fill=RW_MUTED, width=1)
    # Subtle bone-white & ochre data dots along cables
    for dx, dy, dc in (
        (45, 32, BONE), (58, 26, OCHRE), (73, 25, BONE_SH),
        (87, 25, BONE), (102, 26, OCHRE_HI), (115, 32, BONE_SH),
        (65, 55, OCHRE), (80, 56, BONE), (95, 55, OCHRE),
    ):
        pset(img, dx, dy, dc)

    # Quiet central concrete BGP relay junction box (NO cartoon $0 starburst!)
    draw_beveled_box(img, 70, 38, 90, 54, fill=CARD, outline=VOID, bevel_hi=SLATE, bevel_sh=RECESSED, shadow=VOID)
    d.rectangle((73, 41, 87, 48), fill=RECESSED, outline=STONE)
    # Tiny concentric Karma relay glyph + 2 muted LEDs
    d.ellipse((77, 42, 83, 47), outline=OCHRE)
    pset(img, 80, 44, BONE)
    pset(img, 74, 51, MOSS)
    pset(img, 77, 51, OCHRE)
    pset(img, 85, 51, RAIN)

    # Vertical conduit feed linking upper cable to relay box
    d.line((80, 25, 80, 38), fill=VOID, width=3)
    d.line((80, 25, 80, 38), fill=STONE, width=1)
    pset(img, 80, 31, BONE)
    pset(img, 80, 34, OCHRE)

    # Left weathered laptop: laptopold (3.2G)
    lx, ly = 19, 37
    draw_beveled_box(img, lx, ly, lx + 35, ly + 25, fill=STONE, outline=VOID, bevel_hi=SLATE, bevel_sh=CARD, shadow=VOID)
    d.rectangle((lx + 3, ly + 3, lx + 32, ly + 21), fill=RECESSED, outline=VOID)
    # Quiet terminal output lines in bone, rain-steel, moss & ochre
    d.line((lx + 6, ly + 6, lx + 20, ly + 6), fill=MOSS)
    d.line((lx + 6, ly + 10, lx + 28, ly + 10), fill=RAIN_HI)
    d.line((lx + 6, ly + 14, lx + 24, ly + 14), fill=BONE_SH)
    d.rectangle((lx + 6, ly + 17, lx + 12, ly + 18), fill=OCHRE)
    d.line((lx + 15, ly + 17, lx + 26, ly + 17), fill=STONE)
    draw_beveled_box(img, lx - 3, ly + 25, lx + 38, ly + 31, fill=STONE, outline=VOID, bevel_hi=SLATE, bevel_sh=SURFACE)
    pset(img, lx + 33, ly + 27, MOSS_HI)

    # Right weathered laptop: oldlaptop (3.3G)
    rx, ry = 106, 37
    draw_beveled_box(img, rx, ry, rx + 35, ry + 25, fill=STONE, outline=VOID, bevel_hi=SLATE, bevel_sh=CARD, shadow=VOID)
    d.rectangle((rx + 3, ry + 3, rx + 32, ry + 21), fill=RECESSED, outline=VOID)
    # Stacked worker panes (pgvector, n8n, searx)
    d.rectangle((rx + 6, ry + 6, rx + 16, ry + 18), fill=CARD, outline=STONE)
    d.line((rx + 8, ry + 9, rx + 14, ry + 9), fill=OCHRE)
    d.line((rx + 8, ry + 13, rx + 13, ry + 13), fill=BONE_SH)
    d.rectangle((rx + 19, ry + 6, rx + 29, ry + 11), fill=CARD, outline=RAIN_SH)
    d.line((rx + 21, ry + 8, rx + 27, ry + 8), fill=RAIN_HI)
    d.rectangle((rx + 19, ry + 13, rx + 29, ry + 18), fill=CARD, outline=MOSS_SH)
    d.line((rx + 21, ry + 15, rx + 26, ry + 15), fill=MOSS_HI)
    draw_beveled_box(img, rx - 3, ry + 25, rx + 38, ry + 31, fill=STONE, outline=VOID, bevel_hi=SLATE, bevel_sh=SURFACE)
    pset(img, rx + 33, ry + 27, MOSS_HI)

    # Foreground light diagonal rain streaks over scene edges
    draw_diagonal_rain(img, (18, 22, 142, 61), seed=43, density=16, col_far=RAIN_DP, col_near=RAIN, col_glint=BONE_SH)

    # Quiet carved stone plaques: 3.2G, 90+, 3.3G
    draw_stone_plaque(img, 24, 71, "3.2G", fg=BONE, border=MOSS_SH, accent_pip=MOSS)
    draw_stone_plaque(img, 69, 71, "90+", fg=OCHRE_HI, border=OCHRE_SH, accent_pip=OCHRE)
    draw_stone_plaque(img, 111, 71, "3.3G", fg=BONE, border=RAIN_SH, accent_pip=RAIN)

    return save_pixel_art(img, "banner-alfred-mesh.png", scale=4)


# ---------------------------------------------------------------------------
# 5. banner-chess-ml.png (160x90 -> 640x360) — Obsidian & Bone Chess Shrine
# ---------------------------------------------------------------------------
def draw_pixel_knight(img: Image.Image, x: int, y: int) -> None:
    """Stark Slugcat bone-white pixel Knight."""
    rows = [
        "....OO...",
        "...OBBO..",
        "..OBBBO..",
        ".OKEBBO..",
        ".OBBBBO..",
        "..OOBBBO.",
        "...OBBSO.",
        "...OBSSO.",
        "..OBBSSO.",
        ".OOOOOOO.",
        ".OBBBSSO.",
        ".OOOOOOO.",
    ]
    cmap = {"O": VOID, "B": BONE, "S": BONE_SH, "K": BEVEL_LT, "E": VOID}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch != ".":
                pset(img, x + c, y + r, cmap[ch])


def draw_pixel_king(img: Image.Image, x: int, y: int) -> None:
    """Shadowed stone King with muted oxidized-rust crown band."""
    rows = [
        "....C....",
        "...CCC...",
        "....C....",
        "..OOROO..",
        ".OHTTTTO.",
        ".OHTSTTO.",
        "..OTSSO..",
        "..OTSSO..",
        "..OOOOO..",
        "..OTSSO..",
        ".OHTSSSO.",
        ".OOOOOOO.",
    ]
    cmap = {"O": VOID, "C": OCHRE, "R": RUST, "H": SLATE, "T": STONE, "S": STEEL}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch != ".":
                pset(img, x + c, y + r, cmap[ch])


def draw_pixel_rook(img: Image.Image, x: int, y: int) -> None:
    rows = [
        ".O.OO.O.",
        ".OOOOOO.",
        ".OBSSSO.",
        "..OSSO..",
        "..OSSO..",
        "..OSSO..",
        ".OBSSSO.",
        ".OOOOOO.",
    ]
    cmap = {"O": VOID, "B": BONE_SH, "S": SLATE}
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
    cmap = {"O": VOID, "H": hi, "M": mid, "S": sh}
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch != ".":
                pset(img, x + c, y + r, cmap[ch])


def make_banner_chess_ml() -> Path:
    img = Image.new("RGBA", (160, 90), VOID)
    d = ImageDraw.Draw(img)
    draw_shelter_viewport(img, "CHESS.ML // 0.749", status_accent=RAIN, bg_color=VOID)

    # Misty Rain World stone ruins backdrop
    fill_bayer_gradient(img, (2, 12, 157, 87), VOID, CARD, vertical=True)
    for rx, rw, rh in ((4, 18, 52), (96, 12, 68), (144, 14, 46)):
        d.rectangle((rx, 12, rx + rw, 12 + rh), fill=SURFACE)
        d.line((rx + rw, 12, rx + rw, 12 + rh), fill=STEEL)
    draw_dither_dots(img, (2, 12, 157, 87), SURFACE, step=4, fade_y=True)

    # Left 6x5 Obsidian-and-Bone Chess Shrine Board in weathered stone frame
    bx0, by0 = 7, 15
    sq_w, sq_h = 15, 13
    cols, rows = 6, 5
    bx1 = bx0 + cols * sq_w + 3
    by1 = by0 + rows * sq_h + 3
    draw_beveled_box(img, bx0, by0, bx1, by1, fill=CARD, outline=VOID, bevel_hi=SLATE, bevel_sh=RECESSED, shadow=VOID)

    for r in range(rows):
        for c in range(cols):
            sx0 = bx0 + 2 + c * sq_w
            sy0 = by0 + 2 + r * sq_h
            light = (r + c) % 2 == 0
            sq_col = BONE_SH if light else CARD
            d.rectangle((sx0, sy0, sx0 + sq_w - 1, sy0 + sq_h - 1), fill=sq_col)
            if light:
                d.line((sx0, sy0, sx0 + sq_w - 1, sy0), fill=BONE)
            else:
                d.line((sx0, sy0, sx0 + sq_w - 1, sy0), fill=STEEL)

    # Faint rain-steel trajectory pips along Knight's L-shaped attack path
    p0x, p0y = bx0 + 2 + 1 * sq_w + 7, by0 + 2 + 2 * sq_h + 6
    p1x, p1y = bx0 + 2 + 3 * sq_w + 7, by0 + 2 + 2 * sq_h + 6
    p2x, p2y = bx0 + 2 + 3 * sq_w + 7, by0 + 2 + 1 * sq_h + 6
    for x in range(p0x + 4, p1x + 1, 5):
        d.rectangle((x, p0y - 1, x + 2, p0y + 1), fill=RAIN, outline=VOID)
        pset(img, x, p0y - 1, RAIN_HI)
    for y in range(p2y + 4, p1y, 5):
        d.rectangle((p1x - 1, y, p1x + 1, y + 2), fill=RAIN, outline=VOID)
        pset(img, p1x - 1, y, RAIN_HI)

    # King target square subtle ochre & rain corner ticks
    kx_sq = bx0 + 2 + 3 * sq_w
    ky_sq = by0 + 2 + 1 * sq_h
    d.rectangle((kx_sq + 1, ky_sq + 1, kx_sq + sq_w - 2, ky_sq + sq_h - 2), outline=RUST)
    for cx, cy in ((kx_sq + 1, ky_sq + 1), (kx_sq + sq_w - 2, ky_sq + 1), (kx_sq + 1, ky_sq + sq_h - 2), (kx_sq + sq_w - 2, ky_sq + sq_h - 2)):
        pset(img, cx, cy, OCHRE)

    # Pieces
    draw_pixel_rook(img, bx0 + 2 + 0 * sq_w + 3, by0 + 2 + 0 * sq_h + 3)
    draw_pixel_pawn(img, bx0 + 2 + 4 * sq_w + 4, by0 + 2 + 3 * sq_h + 5, BONE, BONE_SH, SLATE)
    draw_pixel_pawn(img, bx0 + 2 + 2 * sq_w + 4, by0 + 2 + 3 * sq_h + 5, RUST_HI, RUST, RUST_SH)
    draw_pixel_pawn(img, bx0 + 2 + 5 * sq_w + 4, by0 + 2 + 1 * sq_h + 5, STONE, STEEL, CARD)
    draw_pixel_knight(img, bx0 + 2 + 1 * sq_w + 3, by0 + 2 + 2 * sq_h + 1)
    draw_pixel_king(img, kx_sq + 3, ky_sq + 1)

    # Quiet carved M-20 stone plaque
    draw_stone_plaque(img, bx0 + 4, by1 - 12, "M-20", fg=OCHRE_HI, border=OCHRE_SH, accent_pip=OCHRE)

    # Right recessed panel: Rain World monochrome-and-ochre Karma-bar readout
    px0, py0, px1, py1 = 105, 15, 154, 83
    draw_beveled_box(img, px0, py0, px1, py1, fill=SURFACE, outline=VOID, bevel_hi=RW_MUTED, bevel_sh=RECESSED, shadow=VOID)
    d.rectangle((px0 + 1, py0 + 1, px1 - 1, py0 + 11), fill=CARD)
    d.line((px0 + 1, py0 + 11, px1 - 1, py0 + 11), fill=RW_MUTED)
    # Center "+11.5%" cleanly inside panel
    tw_pct = text_width("+11.5%")
    draw_pixel_text(img, px0 + ((px1 - px0 - tw_pct) // 2) + 1, py0 + 4, "+11.5%", OCHRE_HI, shadow=VOID)

    # Segmented vertical Karma bars: .749 CAT (ochre+bone) vs .634 ELO (rain-steel)
    base_y = py1 - 12
    draw_karma_segments(img, px0 + 7, base_y - 38, px0 + 19, base_y, 0.90, OCHRE, OCHRE_HI, segs=6)
    draw_pixel_text(img, px0 + 5, base_y - 46, ".749", BONE, shadow=VOID)
    draw_pixel_text(img, px0 + 7, base_y + 3, "CAT", BONE)

    draw_karma_segments(img, px0 + 30, base_y - 38, px0 + 42, base_y, 0.58, RAIN, RAIN_HI, segs=6)
    draw_pixel_text(img, px0 + 28, base_y - 46, ".634", BONE_SH, shadow=VOID)
    draw_pixel_text(img, px0 + 30, base_y + 3, "ELO", BONE_SH)

    return save_pixel_art(img, "banner-chess-ml.png", scale=4)


# ---------------------------------------------------------------------------
# 6. banner-dune-api.png (160x90 -> 640x360) — Desert Monolith & Go Tower
# ---------------------------------------------------------------------------
def make_banner_dune_api() -> Path:
    img = Image.new("RGBA", (160, 90), VOID)
    d = ImageDraw.Draw(img)
    draw_shelter_viewport(img, "DUNE.GO // API", status_accent=OCHRE, bg_color=VOID)

    # Overcast dusty twilight desert sky
    fill_bayer_gradient(img, (2, 12, 157, 30), VOID, CARD, vertical=True)
    fill_bayer_gradient(img, (2, 30, 157, 46), CARD, RUST_DP, vertical=True)
    fill_bayer_gradient(img, (2, 46, 157, 57), RUST_DP, OCHRE_DP, vertical=True)

    # Shrouded pale ochre-bone desert sun veiled behind overcast mist bands
    d.ellipse((18, 22, 44, 48), fill=RUST_SH)
    d.ellipse((22, 26, 40, 44), fill=OCHRE_SH)
    d.ellipse((25, 29, 37, 41), fill=OCHRE)
    # Horizontal dusty cloud veil stripes cutting across sun
    for cy, cx0, cx1 in ((28, 12, 54), (35, 20, 62), (41, 8, 48)):
        d.line((cx0, cy, cx1, cy), fill=RUST_DP)
    # Subtle blowing dust motes
    for dx, dy, dc in ((58, 24, OCHRE_SH), (72, 30, BONE_SH), (92, 22, OCHRE_DP), (124, 28, BONE_SH), (144, 34, OCHRE_SH)):
        d.line((dx, dy, dx + 4, dy), fill=dc)

    # Layered terracotta / ochre dunes
    back_pts = [(2, 54), (24, 45), (56, 52), (90, 41), (126, 50), (157, 44), (157, 87), (2, 87)]
    d.polygon(back_pts, fill=RUST_DP)
    d.line(back_pts[:6], fill=RUST_SH)

    mid_pts = [(2, 62), (38, 53), (78, 61), (114, 54), (157, 61), (157, 87), (2, 87)]
    d.polygon(mid_pts, fill=RUST_SH)
    d.line(mid_pts[:5], fill=OCHRE_SH)
    draw_dither_dots(img, (2, 62, 157, 86), OCHRE_DP, step=5)

    fore_pts = [(2, 76), (50, 70), (102, 77), (157, 72), (157, 87), (2, 87)]
    d.polygon(fore_pts, fill=OCHRE_DP)
    d.line(fore_pts[:4], fill=VOID)
    d.line([(2, 77), (50, 71), (102, 78), (157, 73)], fill=OCHRE_SH)

    # Left: Atmospheric carved desert monolith with muted ochre Karma glyphs (NO Gopher!)
    mx0, my0, mx1, my1 = 22, 28, 48, 72
    d.polygon([(mx0 + 4, my0), (mx1 - 4, my0), (mx1, my1), (mx0, my1)], fill=CARD, outline=VOID)
    d.polygon([(mx0 + 5, my0 + 1), (mx0 + 12, my0 + 1), (mx0 + 9, my1 - 1), (mx0 + 2, my1 - 1)], fill=STONE)
    d.line((mx0 + 5, my0 + 1, mx1 - 5, my0 + 1), fill=SLATE)
    # Recessed weathered Karma ring & vertical line carved into monolith face
    d.line((35, 34, 35, 65), fill=OCHRE_SH)
    d.ellipse((30, 38, 40, 48), fill=RECESSED, outline=OCHRE)
    d.ellipse((33, 41, 37, 45), fill=OCHRE_HI)
    d.line((31, 53, 39, 53), fill=RUST)
    d.line((32, 58, 38, 58), fill=BONE_SH)
    # Small moss speck at base plinth
    d.rectangle((20, 70, 50, 73), fill=STEEL, outline=VOID)
    pset(img, 24, 70, MOSS_SH)
    pset(img, 25, 70, MOSS)

    # Buried oxidized cable linking monolith to Go server tower
    d.line([(48, 66), (62, 66), (69, 69), (96, 69), (103, 62), (109, 62)], fill=VOID, width=3)
    d.line([(48, 66), (62, 66), (69, 69), (96, 69), (103, 62), (109, 62)], fill=RUST_SH, width=1)
    for px, py in ((59, 66), (82, 69), (102, 63)):
        pset(img, px, py, OCHRE_HI)

    # Hovering carved brass/ochre voxel-style JWT key (centered above between monolith & tower)
    kx, ky = 58, 28
    # Soft subtle ochre glint pixels (NO cartoon starburst)
    pset(img, kx + 7, ky - 2, OCHRE_HI)
    pset(img, kx + 7, ky + 15, OCHRE_SH)
    # Key bow (squared chamfered voxel ring)
    d.rectangle((kx + 1, ky, kx + 12, ky + 12), fill=OCHRE_SH, outline=VOID)
    d.rectangle((kx + 2, ky + 1, kx + 11, ky + 3), fill=OCHRE_HI)
    d.rectangle((kx + 2, ky + 3, kx + 10, ky + 10), fill=OCHRE)
    d.rectangle((kx + 4, ky + 4, kx + 8, ky + 8), fill=RECESSED, outline=VOID)
    pset(img, kx + 6, ky + 6, RAIN_HI)
    # Key shaft & stepped JWT teeth (header.payload.signature)
    d.rectangle((kx + 12, ky + 4, kx + 33, ky + 8), fill=OCHRE, outline=VOID)
    d.line((kx + 13, ky + 5, kx + 32, ky + 5), fill=OCHRE_HI)
    d.line((kx + 13, ky + 7, kx + 32, ky + 7), fill=OCHRE_DP)
    d.rectangle((kx + 19, ky + 8, kx + 22, ky + 13), fill=OCHRE, outline=VOID)
    d.rectangle((kx + 24, ky + 8, kx + 26, ky + 11), fill=OCHRE_HI, outline=VOID)
    d.rectangle((kx + 28, ky + 8, kx + 31, ky + 14), fill=OCHRE, outline=VOID)
    pset(img, kx + 20, ky + 12, RAIN_HI)
    pset(img, kx + 29, ky + 13, RAIN_HI)

    # Right: Weathered steel Go server tower with subtle moss/rain LEDs (NO 200! explosion!)
    rx, ry = 109, 25
    draw_beveled_box(img, rx, ry, rx + 36, ry + 48, fill=CARD, outline=VOID, bevel_hi=SLATE, bevel_sh=RECESSED, shadow=VOID)
    # Top antenna mast & crown vents
    d.line((rx + 18, ry - 8, rx + 18, ry), fill=STEEL)
    pset(img, rx + 18, ry - 9, OCHRE)
    d.rectangle((rx + 2, ry + 2, rx + 34, ry + 6), fill=STEEL)
    for vx in range(rx + 5, rx + 32, 4):
        d.line((vx, ry + 3, vx + 1, ry + 3), fill=VOID)

    # 5 stacked weathered steel server blades
    led_rows = (
        (MOSS, RAIN, MOSS_SH),
        (MOSS_HI, OCHRE, RAIN),
        (RAIN, MOSS, MOSS_SH),
        (OCHRE, RAIN_HI, MOSS),
        (MOSS, MOSS_SH, OCHRE_SH),
    )
    for i, leds in enumerate(led_rows):
        by = ry + 9 + i * 7
        draw_beveled_box(img, rx + 3, by, rx + 33, by + 5, fill=SURFACE, outline=VOID, bevel_hi=STONE)
        for sx in range(rx + 5, rx + 19, 3):
            d.line((sx, by + 2, sx + 1, by + 2), fill=VOID)
        for li, lc in enumerate(leds):
            lx = rx + 22 + li * 4
            d.rectangle((lx, by + 2, lx + 1, by + 3), fill=lc)

    # Quiet carved stone plaques (zero cartoon bursts!)
    draw_stone_plaque(img, 7, 15, "GO", fg=BONE, border=OCHRE_SH, accent_pip=OCHRE)
    draw_stone_plaque(img, 67, 47, "JWT", fg=OCHRE_HI, border=OCHRE_SH, accent_pip=RAIN)
    draw_stone_plaque(img, 110, 74, "GIN", fg=BONE, border=MOSS_SH, accent_pip=MOSS)
    draw_stone_plaque(img, 134, 74, "200", fg=MOSS_HI, border=MOSS_SH)

    return save_pixel_art(img, "banner-dune-api.png", scale=4)


# ---------------------------------------------------------------------------
# 7. banner-ml-benchmarks.png (160x90 -> 640x360) — Rain Cottage, Fog Ship & Ledger
# ---------------------------------------------------------------------------
def make_banner_ml_benchmarks() -> Path:
    img = Image.new("RGBA", (160, 90), VOID)
    d = ImageDraw.Draw(img)
    draw_shelter_viewport(img, "ML.BENCH // 5-CV", status_accent=RUST, bg_color=VOID)
    draw_dither_dots(img, (2, 12, 157, 87), SURFACE, step=4)

    # --- Top-Left Panel: Rain-swept weathered timber/stone cottage (Ames) ---
    hx0, hy0, hx1, hy1 = 5, 14, 75, 48
    draw_beveled_box(img, hx0, hy0, hx1, hy1, fill=CARD, outline=VOID, bevel_hi=RW_MUTED, bevel_sh=RECESSED)
    fill_bayer_gradient(img, (hx0 + 1, hy0 + 1, hx1 - 1, hy0 + 22), VOID, RAIN_DP, vertical=True)
    # Overcast moss hillside yard
    d.rectangle((hx0 + 1, hy1 - 8, hx1 - 1, hy1 - 1), fill=MOSS_DP)
    d.line((hx0 + 1, hy1 - 8, hx1 - 1, hy1 - 8), fill=MOSS_SH)
    # Weathered picket fence
    for fx in range(hx0 + 3, hx0 + 21, 3):
        d.line((fx, hy1 - 11, fx, hy1 - 8), fill=BONE_SH)
    # Chimney + slate smoke drift
    d.rectangle((hx0 + 50, hy0 + 7, hx0 + 55, hy0 + 18), fill=RUST_DP, outline=VOID)
    for sx, sy, sr in ((hx0 + 54, hy0 + 4, 2), (hx0 + 60, hy0 + 3, 2), (hx0 + 65, hy0 + 4, 1)):
        d.ellipse((sx - sr, sy - sr, sx + sr, sy + sr), fill=STONE)
    # Oxidized rust timber roof
    d.polygon([(hx0 + 19, hy0 + 19), (hx0 + 40, hy0 + 6), (hx0 + 61, hy0 + 19)], fill=RUST_SH, outline=VOID)
    d.polygon([(hx0 + 40, hy0 + 7), (hx0 + 59, hy0 + 19), (hx0 + 44, hy0 + 19)], fill=RUST_DP)
    d.line((hx0 + 21, hy0 + 18, hx0 + 40, hy0 + 7), fill=RUST)
    # Stone-and-bone weathered cottage siding
    d.rectangle((hx0 + 23, hy0 + 19, hx0 + 57, hy1 - 6), fill=BONE_SH, outline=VOID)
    d.rectangle((hx0 + 48, hy0 + 20, hx0 + 56, hy1 - 7), fill=SLATE)
    # Dim ochre lantern-lit windows
    d.rectangle((hx0 + 37, hy0 + 12, hx0 + 42, hy0 + 16), fill=OCHRE, outline=VOID)
    d.rectangle((hx0 + 26, hy0 + 21, hx0 + 33, hy0 + 26), fill=OCHRE_HI, outline=VOID)
    d.line((hx0 + 29, hy0 + 21, hx0 + 29, hy0 + 26), fill=OCHRE_DP)
    d.rectangle((hx0 + 47, hy0 + 21, hx0 + 54, hy0 + 26), fill=OCHRE, outline=VOID)
    d.line((hx0 + 50, hy0 + 21, hx0 + 50, hy0 + 26), fill=OCHRE_DP)
    d.rectangle((hx0 + 37, hy0 + 21, hx0 + 43, hy1 - 6), fill=STEEL, outline=VOID)
    pset(img, hx0 + 41, hy0 + 25, OCHRE_HI)
    # Diagonal pixel rain across cottage sky
    draw_diagonal_rain(img, (hx0 + 1, hy0 + 1, hx1 - 1, hy1 - 2), seed=13, density=20, col_far=STEEL, col_near=RAIN_SH, col_glint=RAIN)
    draw_stone_plaque(img, hx0 + 3, hy0 + 3, "AMES", fg=BONE, border=OCHRE_SH, accent_pip=OCHRE)

    # --- Bottom-Left Panel: Riveted iron ship silhouette in ocean fog (Titanic) ---
    tx0, ty0, tx1, ty1 = 5, 51, 75, 84
    draw_beveled_box(img, tx0, ty0, tx1, ty1, fill=VOID, outline=VOID, bevel_hi=RW_MUTED, bevel_sh=RECESSED)
    fill_bayer_gradient(img, (tx0 + 1, ty0 + 1, tx1 - 1, ty0 + 22), VOID, RAIN_DP, vertical=True)
    # Shrouded pale bone moon in fog
    d.ellipse((tx0 + 56, ty0 + 3, tx0 + 64, ty0 + 11), fill=BONE_SH)
    pset(img, tx0 + 59, ty0 + 5, BONE)
    # Distant iceberg silhouette
    d.polygon([(tx0 + 57, ty0 + 24), (tx0 + 64, ty0 + 14), (tx0 + 70, ty0 + 24)], fill=BONE_SH, outline=VOID)
    d.polygon([(tx0 + 64, ty0 + 15), (tx0 + 69, ty0 + 24), (tx0 + 63, ty0 + 24)], fill=RAIN_SH)
    # 4 muted ochre smokestacks + slate fog plumes
    for idx, sx in enumerate((tx0 + 22, tx0 + 30, tx0 + 38, tx0 + 46)):
        if idx < 3:
            for k in range(1, 5):
                pset(img, sx + k * 2, ty0 + 8 - (k // 2), STONE)
                pset(img, sx + k * 2 + 1, ty0 + 7 - (k // 2), STEEL)
        d.rectangle((sx, ty0 + 10, sx + 4, ty0 + 17), fill=OCHRE_SH, outline=VOID)
        d.rectangle((sx, ty0 + 10, sx + 4, ty0 + 11), fill=VOID)
        d.line((sx + 1, ty0 + 12, sx + 1, ty0 + 16), fill=OCHRE)
    # Bone upper deck & riveted iron hull
    d.rectangle((tx0 + 16, ty0 + 17, tx0 + 54, ty0 + 21), fill=BONE_SH, outline=VOID)
    for wx in range(tx0 + 19, tx0 + 52, 4):
        d.rectangle((wx, ty0 + 18, wx + 1, ty0 + 19), fill=OCHRE_HI)
    d.polygon([(tx0 + 6, ty0 + 21), (tx0 + 61, ty0 + 21), (tx0 + 55, ty0 + 27), (tx0 + 12, ty0 + 27)], fill=CARD, outline=VOID)
    d.line((tx0 + 8, ty0 + 22, tx0 + 59, ty0 + 22), fill=RUST)
    for px_dot in range(tx0 + 14, tx0 + 52, 4):
        pset(img, px_dot, ty0 + 24, OCHRE_SH)
    # Dark rain-steel ocean fog waves
    fill_bayer_gradient(img, (tx0 + 1, ty0 + 26, tx1 - 1, ty1 - 1), RAIN_SH, VOID, vertical=True)
    for wx in range(tx0 + 2, tx1 - 2, 6):
        d.line((wx, ty0 + 26, wx + 3, ty0 + 26), fill=RAIN_HI)
        d.line((wx + 2, ty0 + 30, wx + 4, ty0 + 30), fill=RAIN_DP)
    draw_stone_plaque(img, tx0 + 3, ty0 + 3, "SHIP", fg=BONE, border=RAIN_SH, accent_pip=RAIN)

    # --- Right Panel: Stark Rain World Holdout Karma-Bar Ledger ---
    cx0, cy0, cx1, cy1 = 80, 14, 154, 84
    draw_beveled_box(img, cx0, cy0, cx1, cy1, fill=SURFACE, outline=VOID, bevel_hi=RW_MUTED, bevel_sh=RECESSED, shadow=VOID)
    d.rectangle((cx0 + 1, cy0 + 1, cx1 - 1, cy0 + 11), fill=CARD)
    d.line((cx0 + 1, cy0 + 11, cx1 - 1, cy0 + 11), fill=RW_MUTED)
    draw_pixel_text(img, cx0 + 18, cy0 + 4, "5-FOLD CV", BONE, shadow=VOID)

    base_y = cy1 - 12
    for gy in (cy0 + 24, cy0 + 38, cy0 + 52):
        for gx in range(cx0 + 6, cx1 - 5, 3):
            pset(img, gx, gy, STEEL)
    d.line((cx0 + 6, base_y, cx1 - 6, base_y), fill=SLATE)
    d.line((cx0 + 6, cy0 + 18, cx0 + 6, base_y), fill=SLATE)

    bars = [
        ("CAT", ".113", 0.92, MOSS, MOSS_HI, "best"),
        ("RDG", ".118", 0.72, RAIN, RAIN_HI, None),
        ("LAS", ".399", 0.30, RUST, RUST_HI, "fail"),
    ]
    for i, (label, score, ratio, col, hi, tag) in enumerate(bars):
        bx0 = cx0 + 11 + i * 21
        bx1 = bx0 + 13
        draw_karma_segments(img, bx0, cy0 + 29, bx1, base_y, ratio, col, hi, segs=6)
        draw_pixel_text(img, bx0 - 1, cy0 + 21, score, BONE if tag != "fail" else RUST_HI, shadow=VOID)
        draw_pixel_text(img, bx0 + 1, base_y + 3, label, BONE_SH)
        if tag == "best":
            # Subtle Karma ochre diamond pip above CAT winner
            pset(img, bx0 + 6, cy0 + 14, OCHRE_HI)
            pset(img, bx0 + 5, cy0 + 15, OCHRE)
            pset(img, bx0 + 7, cy0 + 15, OCHRE)
            pset(img, bx0 + 6, cy0 + 16, OCHRE_SH)
        elif tag == "fail":
            # Quiet carved FAIL marker (ZERO comic starburst!)
            draw_pixel_text(img, bx0 - 1, cy0 + 13, "FAIL", RUST_HI, shadow=VOID)

    return save_pixel_art(img, "banner-ml-benchmarks.png", scale=4)


# ---------------------------------------------------------------------------
# 8. banner-ugm-systems.png (160x90 -> 640x360) — Overgrown Control Room
# ---------------------------------------------------------------------------
def make_banner_ugm_systems() -> Path:
    img = Image.new("RGBA", (160, 90), VOID)
    d = ImageDraw.Draw(img)
    draw_shelter_viewport(img, "UGM.SYS // LIVE", status_accent=MOSS, bg_color=VOID)

    # Dark concrete control room wall & structural seams
    fill_bayer_gradient(img, (2, 12, 157, 87), SURFACE, CARD, vertical=True)
    for px in (28, 64, 108, 140):
        d.line((px, 12, px, 87), fill=RECESSED)
    d.line((2, 48, 157, 48), fill=STEEL)
    d.line((2, 49, 157, 49), fill=VOID)
    # Industrial overhead pipe run & moss tendrils
    d.rectangle((2, 12, 157, 14), fill=STEEL)
    d.line((2, 14, 157, 14), fill=VOID)
    for vx, vl, vc in ((18, 5, MOSS_SH), (56, 7, MOSS), (104, 6, MOSS_DP), (120, 4, MOSS_SH)):
        d.line((vx, 15, vx, 15 + vl), fill=vc)

    # Stacked weathered CRT Field Monitor (FINDIT.UGM, KPU, VOTE, PR OK)
    bx0, by0, bx1, by1 = 6, 17, 88, 82
    draw_beveled_box(img, bx0, by0, bx1, by1, fill=STONE, outline=VOID, bevel_hi=SLATE, bevel_sh=CARD, shadow=VOID)
    # Recessed CRT bezel & header bar
    d.rectangle((bx0 + 3, by0 + 3, bx1 - 3, by1 - 3), fill=RECESSED, outline=VOID)
    d.rectangle((bx0 + 4, by0 + 4, bx1 - 4, by0 + 12), fill=CARD)
    d.line((bx0 + 4, by0 + 12, bx1 - 4, by0 + 12), fill=STEEL)
    pset(img, bx0 + 7, by0 + 8, MOSS)
    pset(img, bx0 + 10, by0 + 8, OCHRE)
    draw_pixel_text(img, bx0 + 15, by0 + 6, "FINDIT.UGM", BONE, shadow=VOID)

    # FINDIT! muted ochre/bone header strip
    draw_beveled_box(img, bx0 + 6, by0 + 15, bx1 - 14, by0 + 31, fill=CARD, outline=OCHRE_SH, bevel_hi=OCHRE)
    draw_pixel_text(img, bx0 + 10, by0 + 19, "FINDIT!", OCHRE_HI, shadow=VOID)
    d.line((bx0 + 10, by0 + 27, bx0 + 48, by0 + 27), fill=BONE_SH)
    d.line((bx0 + 10, by0 + 29, bx0 + 36, by0 + 29), fill=SLATE)

    # KPU rain-steel card
    draw_beveled_box(img, bx0 + 6, by0 + 35, bx0 + 36, by0 + 51, fill=CARD, outline=RAIN_SH, bevel_hi=RAIN)
    draw_pixel_text(img, bx0 + 10, by0 + 38, "KPU", BONE, shadow=VOID)
    d.rectangle((bx0 + 10, by0 + 45, bx0 + 32, by0 + 48), fill=RECESSED, outline=STEEL)
    d.rectangle((bx0 + 11, by0 + 46, bx0 + 26, by0 + 47), fill=RAIN_HI)

    # VOTE moss card
    draw_beveled_box(img, bx0 + 39, by0 + 35, bx0 + 68, by0 + 51, fill=CARD, outline=MOSS_SH, bevel_hi=MOSS)
    draw_pixel_text(img, bx0 + 43, by0 + 38, "VOTE", BONE, shadow=VOID)
    for k in range(3):
        d.line((bx0 + 43, by0 + 45 + k * 2, bx0 + 63 - k * 4, by0 + 45 + k * 2), fill=MOSS_HI)

    # PR OK monochrome/moss status ticker
    d.rectangle((bx0 + 6, by0 + 54, bx0 + 68, by0 + 60), fill=VOID, outline=MOSS_SH)
    draw_pixel_text(img, bx0 + 9, by0 + 55, "PR OK", MOSS_HI)

    # Subtle CRT horizontal scanline sheen inside monitor
    for sy in range(by0 + 14, by1 - 4, 4):
        pset(img, bx1 - 6, sy, STEEL)

    # Overlapping weathered steel Handheld Terminal (HRIS)
    mx0, my0, mx1, my1 = 76, 26, 114, 84
    draw_beveled_box(img, mx0, my0, mx1, my1, fill=STONE, outline=VOID, bevel_hi=SLATE, bevel_sh=CARD, shadow=VOID)
    d.line((mx0 + 13, my0 + 2, mx0 + 24, my0 + 2), fill=RW_MUTED)
    d.rectangle((mx0 + 3, my0 + 5, mx1 - 3, my1 - 6), fill=RECESSED, outline=VOID)
    draw_pixel_text(img, mx0 + 6, my0 + 8, "HRIS", BONE, shadow=VOID)
    for i, (accent, hi, checked) in enumerate(((OCHRE_SH, OCHRE_HI, True), (MOSS_SH, MOSS_HI, True), (RAIN_SH, RAIN_HI, False))):
        cy = my0 + 16 + i * 12
        draw_beveled_box(img, mx0 + 6, cy, mx1 - 6, cy + 9, fill=CARD, outline=accent, bevel_hi=hi)
        d.rectangle((mx0 + 8, cy + 2, mx0 + 13, cy + 7), fill=VOID, outline=STEEL)
        pset(img, mx0 + 10, cy + 3, BONE)
        d.line((mx0 + 9, cy + 6, mx0 + 12, cy + 6), fill=BONE_SH)
        d.line((mx0 + 16, cy + 4, mx0 + 24, cy + 4), fill=BONE_SH)
        d.line((mx0 + 16, cy + 6, mx0 + 21, cy + 6), fill=SLATE)
        if checked:
            pset(img, mx0 + 26, cy + 5, MOSS_HI)
            pset(img, mx0 + 27, cy + 6, MOSS_HI)
            pset(img, mx0 + 28, cy + 5, MOSS_HI)
            pset(img, mx0 + 29, cy + 4, MOSS_HI)
    d.line((mx0 + 14, my1 - 3, mx0 + 23, my1 - 3), fill=SLATE)

    # Top-Right Carved Concrete & Ochre Circular UGM Seal (ZERO cartoon sunburst!)
    d.ellipse((122, 16, 150, 44), fill=CARD, outline=VOID)
    d.ellipse((124, 18, 148, 42), fill=RECESSED, outline=OCHRE_SH)
    d.ellipse((126, 20, 146, 40), outline=OCHRE)
    draw_pixel_text(img, 131, 28, "UGM", BONE, shadow=VOID)
    # 4 subtle compass rivet ticks
    for rx, ry in ((136, 16), (136, 44), (122, 30), (150, 30)):
        pset(img, rx, ry, OCHRE_HI)

    # Bottom-Right GO API Monitor / Node Cluster
    nx0, ny0, nx1, ny1 = 119, 52, 154, 84
    draw_beveled_box(img, nx0, ny0, nx1, ny1, fill=CARD, outline=VOID, bevel_hi=SLATE, bevel_sh=RECESSED, shadow=VOID)
    d.line((127, 64, 146, 64), fill=RAIN)
    d.line((127, 64, 136, 76), fill=RAIN_SH)
    d.line((146, 64, 136, 76), fill=RAIN_SH)
    pset(img, 136, 64, BONE)
    pset(img, 131, 70, OCHRE)
    pset(img, 141, 70, OCHRE)
    for nx, ny, nc in ((123, 60, MOSS), (142, 60, RAIN), (132, 72, RUST)):
        d.rectangle((nx, ny, nx + 7, ny + 7), fill=nc, outline=VOID)
        d.line((nx + 1, ny + 1, nx + 6, ny + 1), fill=BONE)
    draw_stone_plaque(img, 121, 47, "GO API", fg=BONE, border=MOSS_SH, accent_pip=MOSS)

    return save_pixel_art(img, "banner-ugm-systems.png", scale=4)


def main() -> None:
    generators = [
        make_mascot_alfred,
        make_sprite_skull,
        make_sprite_star,
        make_banner_alfred_mesh,
        make_banner_chess_ml,
        make_banner_dune_api,
        make_banner_ml_benchmarks,
        make_banner_ugm_systems,
    ]
    for fn in generators:
        path = fn()
        im = Image.open(path)
        print(f"EXPORTED {path.name}: {im.size} {im.mode} ({path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
