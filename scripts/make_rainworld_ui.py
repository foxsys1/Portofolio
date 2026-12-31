#!/usr/bin/env python3
"""Generate Rain World x Metroidvania 2D Pixel RPG UI Chrome, Cursors,
Seamless Parallax Backdrops, and Atmospheric Halftone Portraits.

Outputs to public/assets/rpg-ui/:
  - frame-shelter-dark.png       (48x48 RGBA, 16px corners)
  - frame-shelter-light.png      (48x48 RGBA, 16px corners)
  - frame-karma-gold.png         (48x48 RGBA, 16px corners)
  - frame-inset-slate.png        (48x48 RGBA, 16px corners)
  - divider-karma-chain.png      (128x16 RGBA, tileable X)
  - cursor-default.png           (24x24 RGBA, hotspot top-left)
  - cursor-pointer.png           (24x24 RGBA, hotspot top-left)
  - parallax-ruins-dark.png      (640x240 RGBA, tileable X)
  - parallax-ruins-light.png     (640x240 RGBA, tileable X)
  - yazid-rainworld-portrait.png (800x1040 RGB PNG)
  - yazid-rainworld-color.png    (800x1040 RGB PNG)
"""

from __future__ import annotations

import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

ROOT = Path("/workspace/portfolio")
SRC_PORTRAIT = ROOT / "public" / "assets" / "yazid-portrait.webp"
OUT_DIR = ROOT / "public" / "assets" / "rpg-ui"
OUT_DIR.mkdir(parents=True, exist_ok=True)


# ---------------------------------------------------------------------------
# Shared Rain World Palette (RGBA)
# ---------------------------------------------------------------------------
def hex_rgba(h: str, a: int = 255) -> tuple[int, int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)


def hex_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


T = (0, 0, 0, 0)

# Void & Hard Ink
INK = hex_rgba("#050910")
VOID = hex_rgba("#09101A")
D2_BORDER = hex_rgba("#0B101A")

# Atmospheric Fog & Concrete
FOG = hex_rgba("#13212D")
CONCRETE = hex_rgba("#17242B")
SLATE = hex_rgba("#1D2D35")
INSET = hex_rgba("#0F1820")

# Oxidized Steel / Stone
STEEL_SH = hex_rgba("#2D3B42")
STEEL = hex_rgba("#4D5E66")
STEEL_HI = hex_rgba("#6B808A")

# Aged Bronze
BRONZE_SH = hex_rgba("#3A2D24")
BRONZE = hex_rgba("#5C493C")
BRONZE_HI = hex_rgba("#876D59")

# Bone-White (Slugcat)
BONE_SH = hex_rgba("#9AB0B8")
BONE = hex_rgba("#C8D6DA")
BONE_HI = hex_rgba("#EEF4F6")

# Sky Islands Light Mode
SKY_MIST = hex_rgba("#C8D5D2")
SKY_HAZE = hex_rgba("#DCE7E4")
SKY_FAR = hex_rgba("#A9BCB7")
SKY_FAR_SH = hex_rgba("#95ACA7")
SKY_MID = hex_rgba("#7D918B")
SKY_STONE = hex_rgba("#EFECE1")
SKY_LIME = hex_rgba("#F6F3EA")
SKY_RECESS = hex_rgba("#E2DDD0")
SKY_INK = hex_rgba("#2E3833")
SKY_OLIVE = hex_rgba("#4E5852")

# Soul / Five-Pebbles Cyan
CYAN_DEEP = hex_rgba("#08496B")
CYAN_SH = hex_rgba("#0E7AA8")
CYAN = hex_rgba("#34D5FF")
CYAN_HI = hex_rgba("#9CEEFF")

# Karma Gold
GOLD_DEEP = hex_rgba("#734A08")
GOLD_SH = hex_rgba("#B97A12")
GOLD = hex_rgba("#E6B83A")
GOLD_HI = hex_rgba("#FFE28A")

# Outskirts Emerald
EMERALD_DEEP = hex_rgba("#114530")
EMERALD_SH = hex_rgba("#227A54")
EMERALD = hex_rgba("#3EB489")
EMERALD_HI = hex_rgba("#83E3BD")

# Chartreuse Moss
MOSS_SH = hex_rgba("#6E8219")
MOSS = hex_rgba("#B3BF26")
MOSS_HI = hex_rgba("#DBE667")

# Industrial Rust
RUST_SH = hex_rgba("#8F3B1B")
RUST = hex_rgba("#D16236")
RUST_HI = hex_rgba("#F0926B")
TERRACOTTA = hex_rgba("#B84B2A")

# Wormgrass Crimson
CRIMSON_SH = hex_rgba("#991A2D")
CRIMSON = hex_rgba("#E6324B")
CRIMSON_HI = hex_rgba("#FF7D90")

# Crystal Violet
VIOLET_SH = hex_rgba("#8B3FB8")
VIOLET = hex_rgba("#C86DF2")
VIOLET_HI = hex_rgba("#E6B3FF")

BAYER_4X4 = (
    (0, 8, 2, 10),
    (12, 4, 14, 6),
    (3, 11, 1, 9),
    (15, 7, 13, 5),
)


# ---------------------------------------------------------------------------
# Strict Integer Pixel Helpers
# ---------------------------------------------------------------------------
def pset(img: Image.Image, x: int, y: int, col: tuple[int, int, int, int], wrap_x: bool = False) -> None:
    if wrap_x:
        x = x % img.width
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), col)


def pget(img: Image.Image, x: int, y: int, wrap_x: bool = False) -> tuple[int, int, int, int]:
    if wrap_x:
        x = x % img.width
    if 0 <= x < img.width and 0 <= y < img.height:
        return img.getpixel((x, y))
    return T


def blend_over(img: Image.Image, x: int, y: int, col: tuple[int, int, int, int], wrap_x: bool = False) -> None:
    if wrap_x:
        x = x % img.width
    if not (0 <= x < img.width and 0 <= y < img.height):
        return
    sr, sg, sb, sa = col
    if sa == 0:
        return
    if sa == 255:
        img.putpixel((x, y), col)
        return
    dr, dg, db, da = img.getpixel((x, y))
    a = sa / 255.0
    da_f = da / 255.0
    out_a = a + da_f * (1.0 - a)
    if out_a <= 0:
        return
    out_r = int(round((sr * a + dr * da_f * (1.0 - a)) / out_a))
    out_g = int(round((sg * a + dg * da_f * (1.0 - a)) / out_a))
    out_b = int(round((sb * a + db * da_f * (1.0 - a)) / out_a))
    img.putpixel((x, y), (out_r, out_g, out_b, int(round(out_a * 255))))


def fill_rect_wrap(
    img: Image.Image,
    x0: int,
    y0: int,
    x1: int,
    y1: int,
    col: tuple[int, int, int, int],
) -> None:
    w = img.width
    for y in range(max(0, y0), min(img.height, y1 + 1)):
        for x in range(x0, x1 + 1):
            img.putpixel((x % w, y), col)


def draw_line_wrap(
    img: Image.Image,
    x0: int,
    y0: int,
    x1: int,
    y1: int,
    col: tuple[int, int, int, int],
    blend: bool = False,
) -> None:
    dx = abs(x1 - x0)
    dy = abs(y1 - y0)
    sx = 1 if x0 < x1 else -1
    sy = 1 if y0 < y1 else -1
    err = dx - dy
    x, y = x0, y0
    while True:
        if blend:
            blend_over(img, x, y, col, wrap_x=True)
        else:
            pset(img, x, y, col, wrap_x=True)
        if x == x1 and y == y1:
            break
        e2 = 2 * err
        if e2 > -dy:
            err -= dy
            x += sx
        if e2 < dx:
            err += dx
            y += sy


def outline_alpha(img: Image.Image, col: tuple[int, int, int, int] = INK) -> None:
    src = img.copy()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            if src.getpixel((x, y))[3] > 0:
                continue
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if 0 <= nx < w and 0 <= ny < h and src.getpixel((nx, ny))[3] > 0:
                    img.putpixel((x, y), col)
                    break


def save_nearest(img: Image.Image, name: str, scale: int = 2) -> Path:
    out = OUT_DIR / name
    if scale > 1:
        up = img.resize((img.width * scale, img.height * scale), Image.Resampling.NEAREST)
    else:
        up = img
    up.save(out, format="PNG", optimize=True)
    return out


# ---------------------------------------------------------------------------
# 1. Four 9-Slice Pixel RPG Frames (24x24 logical -> 48x48 RGBA, 16px corners)
#    Logical center [8:16, 8:16] => Real center [16:32, 16:32] STRICTLY TRANSPARENT
# ---------------------------------------------------------------------------
def _apply_stepped_outer_shell(
    img: Image.Image,
    outline: tuple[int, int, int, int],
    outer_fill: tuple[int, int, int, int],
    mid_fill: tuple[int, int, int, int],
    inner_bevel: tuple[int, int, int, int],
    top_hi: tuple[int, int, int, int],
    bot_sh: tuple[int, int, int, int],
    inner_trim: tuple[int, int, int, int],
) -> None:
    """Paint a crisp 6px thick stepped NES.css/RPGUI border leaving 8..15 center strictly clear."""
    s = 24
    # Fill border band thickness=6 (rings 0..5); keep inner 6..17 transparent, and definitely 8..15!
    # Ring 0: outer outline with stepped corners cut out
    for i in range(s):
        for j in range(s):
            d = min(i, j, s - 1 - i, s - 1 - j)
            if d > 5:
                continue
            # Stepped NES corner cutout at exact corners (0,0), (0,23), (23,0), (23,23)
            if (i in (0, s - 1)) and (j in (0, s - 1)):
                continue
            if d == 0:
                img.putpixel((i, j), outline)
            elif d == 1:
                if i == 1 or j == 1:
                    img.putpixel((i, j), top_hi)
                else:
                    img.putpixel((i, j), bot_sh)
            elif d == 2 or d == 3:
                img.putpixel((i, j), mid_fill if d == 2 else outer_fill)
            elif d == 4:
                img.putpixel((i, j), inner_bevel)
            elif d == 5:
                img.putpixel((i, j), inner_trim)

    # Diagonal corner outline pixels to complete the stepped NES.css curve
    for cx, cy in ((1, 1), (s - 2, 1), (1, s - 2), (s - 2, s - 2)):
        img.putpixel((cx, cy), outline)
    # Corner 2nd-step reinforcement
    for cx, cy in ((2, 1), (1, 2), (s - 3, 1), (s - 2, 2), (1, s - 3), (2, s - 2), (s - 3, s - 2), (s - 2, s - 3)):
        img.putpixel((cx, cy), top_hi if cy < 12 else bot_sh)


def _clear_center(img: Image.Image) -> None:
    """Guarantee strict zero-alpha center [8:16, 8:16] logical."""
    for y in range(8, 16):
        for x in range(8, 16):
            img.putpixel((x, y), T)


def _paint_corner_rivet(img: Image.Image, x: int, y: int, outer: tuple, mid: tuple, glint: tuple) -> None:
    for dy in range(3):
        for dx in range(3):
            img.putpixel((x + dx, y + dy), outer)
    img.putpixel((x + 1, y + 1), mid)
    img.putpixel((x, y), glint)


def make_frame_shelter_dark() -> Path:
    img = Image.new("RGBA", (24, 24), T)
    _apply_stepped_outer_shell(
        img,
        outline=INK,
        outer_fill=CONCRETE,
        mid_fill=STEEL,
        inner_bevel=STEEL_SH,
        top_hi=STEEL_HI,
        bot_sh=STEEL_SH,
        inner_trim=INK,
    )
    # Subtle stone masonry joints on tileable middle span (x in 8..15, y in 8..15)
    for x in (8, 12):
        img.putpixel((x, 2), STEEL_SH)
        img.putpixel((x, 3), INSET)
        img.putpixel((x, 20), INSET)
        img.putpixel((x, 21), STEEL_SH)
    for y in (8, 12):
        img.putpixel((2, y), STEEL_SH)
        img.putpixel((3, y), INSET)
        img.putpixel((20, y), INSET)
        img.putpixel((21, y), STEEL_SH)

    # Subtle weathered grain / Bayer concrete texture on middle edges (repeating period 4)
    for x in range(8, 16):
        if (x & 1) == 0:
            img.putpixel((x, 3), STEEL_SH)
            img.putpixel((x, 20), CONCRETE)
        else:
            img.putpixel((x, 2), STEEL_HI if x % 4 == 1 else STEEL)
    for y in range(8, 16):
        if (y & 1) == 0:
            img.putpixel((3, y), STEEL_SH)
            img.putpixel((20, y), CONCRETE)

    # Oxidized bronze corner brackets + rusted corner bolts (inside 8x8 corners!)
    corners = ((1, 1), (17, 1), (1, 17), (17, 17))
    for cx, cy in corners:
        for dy in range(6):
            for dx in range(6):
                px, py = cx + dx, cy + dy
                if (px in (0, 23)) or (py in (0, 23)):
                    continue
                if dx in (0, 5) or dy in (0, 5):
                    continue
                # Keep stepped outer corner transparent/outline
                if (px, py) in ((1, 1), (22, 1), (1, 22), (22, 22)):
                    continue
                img.putpixel((px, py), BRONZE if (dx + dy) % 2 == 0 else BRONZE_SH)
        # Bracket highlight top-left inside
        bx, by = cx + 1, cy + 1
        img.putpixel((bx, by), BRONZE_HI)
        # Rusted corner bolt
        if cx < 12 and cy < 12:
            rx, ry = 2, 2
        elif cx >= 12 and cy < 12:
            rx, ry = 19, 2
        elif cx < 12 and cy >= 12:
            rx, ry = 2, 19
        else:
            rx, ry = 19, 19
        _paint_corner_rivet(img, rx, ry, RUST_SH, RUST, RUST_HI)

    # Subtle hairline cracks on corners (stay inside 0..7 / 16..23)
    for px, py in ((6, 2), (6, 3), (7, 4), (17, 20), (16, 19)):
        img.putpixel((px, py), INSET)

    # Rain World chartreuse moss flecks tucked in corners & repeating edge accent
    for mx, my, mc in (
        (6, 1, MOSS_SH), (7, 1, MOSS), (6, 2, EMERALD_SH),
        (1, 6, MOSS), (2, 6, EMERALD), (1, 7, MOSS_SH),
        (16, 1, MOSS), (17, 1, MOSS_HI),
        (22, 16, MOSS_SH), (21, 17, MOSS),
        (9, 1, MOSS_SH), (10, 1, MOSS),
        (13, 22, MOSS_SH), (14, 22, EMERALD_SH),
    ):
        img.putpixel((mx, my), mc)

    # Subtle cyan rain-shelter pin glints on inner corners
    for gx, gy in ((5, 5), (18, 5), (5, 18), (18, 18)):
        img.putpixel((gx, gy), CYAN_SH)

    # Also keep ring 6..7 empty inside corners so 16px corners breathe around content nicely
    for y in range(6, 18):
        for x in range(6, 18):
            img.putpixel((x, y), T)
    _clear_center(img)
    return save_nearest(img, "frame-shelter-dark.png", scale=2)


def make_frame_shelter_light() -> Path:
    img = Image.new("RGBA", (24, 24), T)
    _apply_stepped_outer_shell(
        img,
        outline=SKY_INK,
        outer_fill=SKY_RECESS,
        mid_fill=SKY_STONE,
        inner_bevel=SKY_MIST,
        top_hi=SKY_LIME,
        bot_sh=SKY_MID,
        inner_trim=SKY_INK,
    )
    # Sunlit bone-stone masonry joints (repeating period 4 on 8..15)
    for x in (8, 12):
        img.putpixel((x, 2), SKY_MIST)
        img.putpixel((x, 3), SKY_MID)
        img.putpixel((x, 20), SKY_MID)
        img.putpixel((x, 21), SKY_OLIVE)
    for y in (8, 12):
        img.putpixel((2, y), SKY_MIST)
        img.putpixel((3, y), SKY_MID)
        img.putpixel((20, y), SKY_MID)
        img.putpixel((21, y), SKY_OLIVE)

    # Warm bronze corner mounts + rivets
    for rx, ry in ((2, 2), (19, 2), (2, 19), (19, 19)):
        _paint_corner_rivet(img, rx, ry, BRONZE_SH, BRONZE, BRONZE_HI)

    # Corner stone bevel accents
    for x, y, c in (
        (5, 2, SKY_LIME), (6, 2, SKY_LIME), (2, 5, SKY_LIME),
        (18, 2, SKY_LIME), (17, 2, SKY_RECESS),
        (5, 21, SKY_OLIVE), (18, 21, SKY_OLIVE),
        (5, 5, SKY_OLIVE), (18, 5, SKY_OLIVE), (5, 18, SKY_OLIVE), (18, 18, SKY_OLIVE),
    ):
        img.putpixel((x, y), c)

    # Outskirts lush moss & emerald clusters clinging to sunlit stone
    for mx, my, mc in (
        (6, 1, EMERALD_SH), (7, 1, MOSS), (6, 2, MOSS_HI), (7, 2, MOSS_SH),
        (8, 1, EMERALD_SH), (9, 1, MOSS),
        (1, 6, EMERALD_SH), (1, 7, MOSS), (2, 6, EMERALD),
        (16, 1, MOSS), (17, 1, EMERALD_SH), (16, 2, EMERALD),
        (21, 7, MOSS_SH), (22, 6, EMERALD_SH), (22, 7, MOSS),
        (6, 22, MOSS_SH), (7, 22, EMERALD_SH), (16, 22, MOSS_SH), (17, 22, EMERALD_SH),
        (13, 22, EMERALD_SH), (14, 22, MOSS_SH),
    ):
        img.putpixel((mx, my), mc)

    # Subtle weathered cracks
    for px, py in ((6, 3), (7, 4), (17, 20), (16, 20)):
        img.putpixel((px, py), SKY_MID)

    for y in range(6, 18):
        for x in range(6, 18):
            img.putpixel((x, y), T)
    _clear_center(img)
    return save_nearest(img, "frame-shelter-light.png", scale=2)


def make_frame_karma_gold() -> Path:
    img = Image.new("RGBA", (24, 24), T)
    _apply_stepped_outer_shell(
        img,
        outline=INK,
        outer_fill=GOLD_SH,
        mid_fill=GOLD,
        inner_bevel=GOLD_DEEP,
        top_hi=GOLD_HI,
        bot_sh=BRONZE_SH,
        inner_trim=INK,
    )
    # Ornate repeating gold filigree notches on tileable 8..15 edges (period 4)
    for x in range(8, 16):
        m = x % 4
        if m == 0:
            img.putpixel((x, 1), GOLD_HI)
            img.putpixel((x, 2), GOLD_DEEP)
            img.putpixel((x, 3), GOLD_HI)
            img.putpixel((x, 20), GOLD_DEEP)
            img.putpixel((x, 21), GOLD_HI)
            img.putpixel((x, 22), GOLD_DEEP)
        elif m == 2:
            img.putpixel((x, 2), BRONZE)
            img.putpixel((x, 3), GOLD)
            img.putpixel((x, 20), GOLD)
            img.putpixel((x, 21), BRONZE)
        else:
            img.putpixel((x, 2), GOLD_HI if m == 1 else GOLD)
            img.putpixel((x, 21), GOLD_SH)
    for y in range(8, 16):
        m = y % 4
        if m == 0:
            img.putpixel((1, y), GOLD_HI)
            img.putpixel((2, y), GOLD_DEEP)
            img.putpixel((3, y), GOLD_HI)
            img.putpixel((20, y), GOLD_DEEP)
            img.putpixel((21, y), GOLD_HI)
            img.putpixel((22, y), GOLD_DEEP)
        elif m == 2:
            img.putpixel((2, y), BRONZE)
            img.putpixel((3, y), GOLD)
            img.putpixel((20, y), GOLD)
            img.putpixel((21, y), BRONZE)

    # Oxidized bronze corner caps + glowing cyan Karma rivets
    for cx, cy in ((2, 2), (18, 2), (2, 18), (18, 18)):
        for dy in range(4):
            for dx in range(4):
                img.putpixel((cx + dx, cy + dy), BRONZE_SH if (dx == 3 or dy == 3) else BRONZE)
        # Inner bronze highlight
        img.putpixel((cx, cy), GOLD_HI)
    # 4 luminous Soul-cyan corner jewel rivets with bone-white glint
    for rx, ry in ((2, 2), (19, 2), (2, 19), (19, 19)):
        _paint_corner_rivet(img, rx, ry, CYAN_DEEP, CYAN, BONE_HI)

    # Crisp corner gold prongs facing inward
    for px, py in ((5, 5), (18, 5), (5, 18), (18, 18)):
        img.putpixel((px, py), GOLD_HI)

    for y in range(6, 18):
        for x in range(6, 18):
            img.putpixel((x, y), T)
    _clear_center(img)
    return save_nearest(img, "frame-karma-gold.png", scale=2)


def make_frame_inset_slate() -> Path:
    img = Image.new("RGBA", (24, 24), T)
    s = 24
    # Recessed bevel: dark top/left shadow lip, brighter steel catch-light bottom/right lip!
    for y in range(s):
        for x in range(s):
            d = min(x, y, s - 1 - x, s - 1 - y)
            if d > 5:
                continue
            if (x in (0, s - 1)) and (y in (0, s - 1)):
                continue
            is_top_or_left = (y == d or x == d) and not (y == s - 1 - d and x == s - 1 - d)
            is_bot_or_right = (y == s - 1 - d or x == s - 1 - d)
            if d == 0:
                img.putpixel((x, y), INK)
            elif d == 1:
                if y == 1 or x == 1:
                    img.putpixel((x, y), INSET)
                else:
                    img.putpixel((x, y), STEEL_HI)
            elif d == 2 or d == 3:
                if y <= 3 or x <= 3:
                    img.putpixel((x, y), CONCRETE if d == 2 else SLATE)
                else:
                    img.putpixel((x, y), STEEL if d == 2 else STEEL_SH)
            elif d == 4:
                if is_bot_or_right and not (x < 5 or y < 5):
                    img.putpixel((x, y), STEEL_SH)
                elif is_top_or_left:
                    img.putpixel((x, y), INK)
                else:
                    img.putpixel((x, y), SLATE)
            elif d == 5:
                img.putpixel((x, y), VOID if (y == 5 or x == 5) else CONCRETE)

    # Corner diagonals
    for cx, cy in ((1, 1), (s - 2, 1), (1, s - 2), (s - 2, s - 2)):
        img.putpixel((cx, cy), INK)

    # Repeating subtle slate groove ticks on 8..15 edges
    for k in (9, 13):
        img.putpixel((k, 2), INSET)
        img.putpixel((k, 21), STEEL_SH)
        img.putpixel((2, k), INSET)
        img.putpixel((21, k), STEEL_SH)

    # Steel corner pins + faint cyan inner corner ticks
    for rx, ry in ((2, 2), (20, 2), (2, 20), (20, 20)):
        img.putpixel((rx, ry), STEEL_SH)
        img.putpixel((rx + 1, ry), STEEL)
        img.putpixel((rx, ry + 1), STEEL)
        img.putpixel((rx + 1, ry + 1), INK)
    for cx, cy in ((5, 5), (18, 5), (5, 18), (18, 18)):
        img.putpixel((cx, cy), CYAN_SH)
    for cx, cy in ((6, 5), (5, 6), (17, 5), (18, 6), (5, 17), (6, 18), (18, 17), (17, 18)):
        img.putpixel((cx, cy), CYAN)

    for y in range(6, 18):
        for x in range(6, 18):
            if (x, y) in ((6, 5), (5, 6), (17, 5), (18, 6), (5, 17), (6, 18), (18, 17), (17, 18)):
                continue
            img.putpixel((x, y), T)
    _clear_center(img)
    return save_nearest(img, "frame-inset-slate.png", scale=2)


# ---------------------------------------------------------------------------
# 2. Tileable Industrial Chain + Karma Ring Divider (64x8 -> 128x16 RGBA)
# ---------------------------------------------------------------------------
def make_divider_karma_chain() -> Path:
    img = Image.new("RGBA", (64, 8), T)

    # Draw interlocking pixel chain links wrapping seamlessly modulo 64
    # Link period = 8px across 0..63
    for lx in range(0, 64, 8):
        # Leave small alcove for center Karma ring at x=27..37
        if 26 <= lx <= 36:
            continue
        if (lx // 8) % 2 == 0:
            # Horizontal oval link
            for dx in range(1, 7):
                pset(img, lx + dx, 2, STEEL_HI if dx <= 4 else STEEL, wrap_x=True)
                pset(img, lx + dx, 5, STEEL_SH, wrap_x=True)
            pset(img, lx + 0, 3, STEEL, wrap_x=True)
            pset(img, lx + 0, 4, STEEL_SH, wrap_x=True)
            pset(img, lx + 7, 3, BRONZE, wrap_x=True)
            pset(img, lx + 7, 4, BRONZE_SH, wrap_x=True)
            # Rust fleck on alternating links
            if lx in (0, 16, 48):
                pset(img, lx + 4, 2, RUST, wrap_x=True)
                pset(img, lx + 5, 5, RUST_SH, wrap_x=True)
        else:
            # Flat edge-on joining bar
            for dx in range(-1, 9):
                y_c = 3 if dx < 4 else 4
                pset(img, lx + dx, 3, BRONZE_HI if dx in (2, 3) else STEEL, wrap_x=True)
                pset(img, lx + dx, 4, STEEL_SH if y_c == 3 else BRONZE_SH, wrap_x=True)

    # Bridge links right into the Karma medallion edges
    for x in (26, 27, 37, 38):
        pset(img, x, 3, GOLD_SH)
        pset(img, x, 4, BRONZE_SH)

    # Seamless outline pass wrapped modulo 64
    src = img.copy()
    for y in range(8):
        for x in range(64):
            if src.getpixel((x, y))[3] > 0:
                continue
            for nx, ny in (((x - 1) % 64, y), ((x + 1) % 64, y), (x, y - 1), (x, y + 1)):
                if 0 <= ny < 8 and src.getpixel((nx, ny))[3] > 0:
                    img.putpixel((x, y), INK)
                    break

    # Center concentric Rain World Karma ring medallion at x=32, y=3..4 (radius 4)
    # Draw manually for razor-sharp 8px height symmetry
    medallion = [
        "..OOOO..",
        ".OGGGGO.",
        "OGYVVYGO",
        "OGVCCVGO",
        "OGVCCVGO",
        "OGYVVYGO",
        ".OSSSSO.",
        "..OOOO..",
    ]
    cmap = {
        "O": INK,
        "G": GOLD,
        "Y": GOLD_HI,
        "S": GOLD_SH,
        "V": VOID,
        "C": CYAN,
    }
    ox = 28
    for ry, row in enumerate(medallion):
        for rx, ch in enumerate(row):
            if ch != ".":
                pset(img, ox + rx, ry, cmap[ch])
    # Single bright bone glint inside cyan core
    pset(img, 31, 3, BONE_HI)

    return save_nearest(img, "divider-karma-chain.png", scale=2)


# ---------------------------------------------------------------------------
# 3. Custom 8-bit RPG Pixel Cursors (24x24 RGBA native, hotspot top-left)
# ---------------------------------------------------------------------------
def make_cursor_default() -> Path:
    """Luminous cyan pearl-tipped Rain World spear pointer, hotspot at (1,1)."""
    img = Image.new("RGBA", (24, 24), T)

    # Tip sits cleanly at (1, 1); dark outline hugs (0, 0) / (0, 1) / (1, 0)
    # Pearl spearhead
    spearhead = [
        (1, 1, BONE_HI), (2, 1, BONE_HI), (1, 2, BONE_HI),
        (2, 2, CYAN_HI), (3, 2, CYAN_HI), (2, 3, CYAN_HI),
        (3, 1, CYAN), (4, 1, CYAN), (1, 3, CYAN), (1, 4, CYAN),
        (3, 3, CYAN), (4, 2, CYAN), (2, 4, CYAN),
        (4, 3, CYAN_SH), (3, 4, CYAN_SH), (5, 2, CYAN_SH), (2, 5, CYAN_SH),
        (4, 4, CYAN_SH), (5, 3, CYAN_DEEP), (3, 5, CYAN_DEEP),
        (5, 4, BONE), (4, 5, BONE),
        (6, 3, STEEL_HI), (3, 6, STEEL_HI),
        (6, 4, STEEL), (4, 6, STEEL),
        (5, 5, CYAN_HI),
    ]
    for x, y, c in spearhead:
        pset(img, x, y, c)

    # Subtle steel cross-barb collar behind spearhead
    for x, y, c in (
        (6, 5, STEEL_HI), (5, 6, STEEL_HI),
        (7, 4, STEEL), (4, 7, STEEL),
        (7, 5, STEEL_SH), (5, 7, STEEL_SH),
        (6, 6, GOLD), (7, 6, GOLD_SH), (6, 7, GOLD_SH),
    ):
        pset(img, x, y, c)

    # Diagonal barbed steel shaft with rust grip wrap & gold pommel ring
    for i in range(7, 19):
        # 2px thick shaft
        if 11 <= i <= 15:
            # Rust-orange leather grip wrap
            col_a = RUST_HI if (i % 2 == 1) else RUST
            col_b = RUST_SH if (i % 2 == 1) else RUST
            pset(img, i, i, col_a)
            pset(img, i + 1, i, col_a)
            pset(img, i, i + 1, col_b)
        else:
            pset(img, i, i, STEEL_HI)
            pset(img, i + 1, i, STEEL)
            pset(img, i, i + 1, STEEL_SH)

    # Rear barb near tail
    pset(img, 16, 15, STEEL_HI)
    pset(img, 15, 16, STEEL_SH)

    # Gold Karma pommel ring at (19..21, 19..21)
    for x, y, c in (
        (19, 18, GOLD_HI), (18, 19, GOLD_HI),
        (19, 19, GOLD), (20, 19, GOLD_HI), (19, 20, GOLD),
        (21, 19, GOLD_SH), (19, 21, GOLD_SH),
        (20, 20, CYAN), (21, 20, GOLD), (20, 21, GOLD),
        (21, 21, GOLD_DEEP),
    ):
        pset(img, x, y, c)

    # Full crisp 1px #050910 dark outline
    outline_alpha(img, INK)
    # Tiny cyan spark mote floating off blade (unconnected or crisp)
    pset(img, 9, 2, CYAN)
    pset(img, 9, 1, CYAN_HI)
    pset(img, 10, 2, INK)
    pset(img, 8, 2, INK)
    return save_nearest(img, "cursor-default.png", scale=1)


def make_cursor_pointer() -> Path:
    """Karma-gold RPG gauntleted hand/spark pointer, hotspot at top-left (2,1)."""
    img = Image.new("RGBA", (24, 24), T)

    # 22x22 hand grid drawn cleanly on (1..22, 1..22) so 1px outline stays inside 24x24
    # Index finger tip at (3, 2) -> with spark pixel near top-left (1..2, 1)
    grid = [
        "........................",  # 0
        "....OO..................",  # 1
        "...OHGO.................",  # 2
        "...OGSO.................",  # 3
        "...OGSO.................",  # 4
        "...OGSO.................",  # 5
        "...OGSO.OO..OO..........",  # 6
        "...OGSOOHGOOHGO.OO......",  # 7
        "..OOGGOOGSOOGSOOHGO.....",  # 8
        ".OHGGGOOGGOOGSOOGSO.....",  # 9
        ".OGGGGGGGGGGGGGGGSO.....",  # 10
        ".OGGHHGGGGGGGGGGSSO.....",  # 11
        ".OOGGGGGGGGGGGGGSSO.....",  # 12
        "..OGGGGGGGGGGSSSSO......",  # 13
        "..OOGGGGGGGGGSSSO.......",  # 14
        "...OOGGGGGGGSSSO........",  # 15
        "....OOBBBBBBBBO.........",  # 16
        "....OOBCCBBCCBO.........",  # 17
        "....OORRRRRRRRO.........",  # 18
        "....OOBBBBBBBBO.........",  # 19
        ".....OOOOOOOOO..........",  # 20
        "........................",  # 21
        "........................",  # 22
        "........................",  # 23
    ]
    cmap = {
        "O": INK,
        "H": GOLD_HI,
        "G": GOLD,
        "S": GOLD_SH,
        "B": BRONZE,
        "R": BRONZE_SH,
        "C": CYAN,
    }
    for y, row in enumerate(grid):
        for x, ch in enumerate(row):
            if ch in cmap:
                pset(img, x, y, cmap[ch])

    # Tiny luminous cyan/gold spark pixels near pointing fingertip (hotspot top-left)
    pset(img, 1, 1, BONE_HI)
    pset(img, 2, 1, CYAN)
    pset(img, 1, 2, CYAN_HI)
    pset(img, 7, 1, GOLD_HI)
    pset(img, 7, 2, CYAN)

    # Articulated knuckle plate glints
    for x, y in ((5, 10), (8, 9), (11, 9), (15, 10)):
        pset(img, x, y, GOLD_HI)
    # Bronze cuff pin highlight
    pset(img, 7, 17, CYAN_HI)
    pset(img, 11, 17, CYAN_HI)
    pset(img, 5, 16, BRONZE_HI)
    pset(img, 13, 19, BRONZE_SH)

    return save_nearest(img, "cursor-pointer.png", scale=1)


# ---------------------------------------------------------------------------
# 4. Seamless Tileable Parallax Ruins Backdrops (320x120 -> 640x240 RGBA)
# ---------------------------------------------------------------------------
def _draw_catenary_cable(
    img: Image.Image,
    x0: int,
    y0: int,
    x1: int,
    y1: int,
    sag: float,
    col: tuple[int, int, int, int],
) -> None:
    steps = max(2, abs(x1 - x0))
    px, py = x0, y0
    for i in range(1, steps + 1):
        t = i / steps
        x = int(round(x0 + (x1 - x0) * t))
        y = int(round(y0 + (y1 - y0) * t + sag * 4.0 * t * (1.0 - t)))
        draw_line_wrap(img, px, py, x, y, col)
        px, py = x, y


def make_parallax_ruins_dark() -> Path:
    W, H = 320, 120
    img = Image.new("RGBA", (W, H), T)
    rng = np.random.default_rng(101)

    # 1. Upper sky Bayer-dithered from transparent alpha into #09101A / #13212D mist
    for y in range(H):
        for x in range(W):
            b = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16.0
            if y < 28:
                t = y / 28.0
                if t > b:
                    img.putpixel((x, y), VOID)
            elif y < 58:
                t = (y - 28) / 30.0
                img.putpixel((x, y), FOG if t > b else VOID)
            else:
                img.putpixel((x, y), FOG)

    # 2. Far distant Rain World megastructure monoliths & antenna spires
    far_towers = [
        (4, 24, 34), (48, 36, 28), (82, 16, 44), (132, 32, 22),
        (162, 20, 40), (210, 38, 32), (248, 18, 48), (300, 30, 24),
    ]
    for tx, ty, tw in far_towers:
        fill_rect_wrap(img, tx, ty, tx + tw - 1, H - 1, CONCRETE)
        # Stepped superstructure cap
        fill_rect_wrap(img, tx + 4, ty - 6, tx + tw - 5, ty - 1, CONCRETE)
        # Antenna spire
        sx = tx + tw // 2
        draw_line_wrap(img, sx, max(4, ty - 18), sx, ty - 6, STEEL_SH)
        pset(img, sx, max(4, ty - 18), CYAN_SH, wrap_x=True)
        # Faint vertical truss windows
        for wy in range(ty + 6, H - 20, 9):
            fill_rect_wrap(img, tx + 4, wy, tx + tw - 5, wy + 1, VOID)

    # Distant suspension bridge viaduct arches across the whole 320px loop
    fill_rect_wrap(img, 0, 56, W - 1, 59, VOID)
    for ax in range(0, W, 32):
        fill_rect_wrap(img, ax, 56, ax + 3, 98, VOID)
        # Arch curve cutouts
        for dx in range(4, 28):
            rel = (dx - 16) / 12.0
            ay = 60 + int(round((1.0 - rel * rel) * 10))
            draw_line_wrap(img, ax + dx, ay, ax + dx, 59, VOID)

    # Far catenary suspension cables wrapping seamlessly across 320
    anchors = [(21, 18), (104, 10), (182, 14), (272, 12), (341, 18)]
    for i in range(len(anchors) - 1):
        _draw_catenary_cable(img, anchors[i][0], anchors[i][1], anchors[i + 1][0], anchors[i + 1][1], 14, STEEL_SH)
        _draw_catenary_cable(img, anchors[i][0], anchors[i][1] + 5, anchors[i + 1][0], anchors[i + 1][1] + 5, 19, VOID)

    # 3. Mid-layer wet-concrete silos, industrial pipes & truss towers
    mid_structures = [
        (4, 68, 28), (38, 52, 24), (72, 74, 30), (114, 48, 26),
        (150, 66, 36), (196, 56, 22), (228, 72, 28), (266, 44, 30),
        (300, 66, 18),
    ]
    for mx, my, mw in mid_structures:
        fill_rect_wrap(img, mx, my, mx + mw - 1, H - 1, SLATE)
        # Left rain-lit steel rim highlight & right shadow
        draw_line_wrap(img, mx, my, mx, H - 1, STEEL)
        draw_line_wrap(img, mx, my, mx + mw - 1, my, STEEL_HI)
        draw_line_wrap(img, mx + mw - 1, my, mx + mw - 1, H - 1, VOID)
        # Horizontal pipe flange bands
        for py in range(my + 8, H - 12, 14):
            fill_rect_wrap(img, mx + 1, py, mx + mw - 2, py + 1, STEEL_SH)
            # Rust streak drips
            rx = mx + 3 + (int(rng.integers(0, max(1, mw - 6))))
            for ry in range(py + 2, min(H - 6, py + 7)):
                pset(img, rx, ry, RUST_SH if ry % 2 == 0 else BRONZE, wrap_x=True)
        # Small moss flecks on upper ledges
        for k in range(3):
            kx = mx + 2 + int(rng.integers(0, max(1, mw - 4)))
            pset(img, kx, my, MOSS if k == 0 else EMERALD_SH, wrap_x=True)
            pset(img, kx, my + 1, MOSS_SH, wrap_x=True)
        # Glowing cyan & Karma-gold shelter beacon slits
        if mw >= 24:
            bx = mx + mw // 2 - 2
            by = my + 5
            col = CYAN if (mx % 2 == 0) else GOLD
            fill_rect_wrap(img, bx, by, bx + 3, by + 1, col)
            pset(img, bx + 1, by, BONE_HI, wrap_x=True)
            if my < 60:
                fill_rect_wrap(img, bx, by + 16, bx + 2, by + 16, CYAN_SH if col == CYAN else RUST)

    # Thick industrial horizontal overhead pipes (tileable across 0..319)
    for py, main_c, hi_c, sh_c in (
        (82, STEEL_SH, STEEL, VOID),
        (94, BRONZE_SH, BRONZE, VOID),
    ):
        fill_rect_wrap(img, 0, py, W - 1, py + 2, main_c)
        draw_line_wrap(img, 0, py, W - 1, py, hi_c)
        draw_line_wrap(img, 0, py + 2, W - 1, py + 2, sh_c)
        # Pipe collar bolts every 20px (divides 320 cleanly!)
        for cx in range(0, W, 20):
            fill_rect_wrap(img, cx, py - 1, cx + 2, py + 3, STEEL)
            pset(img, cx + 1, py, RUST, wrap_x=True)

    # Subtle diagonal rain streaks wrapped mod 320
    for i in range(65):
        rx = int(rng.integers(0, W))
        ry = int(rng.integers(10, H - 14))
        ln = int(rng.integers(4, 10))
        rc = (156, 238, 255, 70) if i % 4 == 0 else (154, 176, 184, 52)
        draw_line_wrap(img, rx, ry, rx - ln // 2, ry + ln, rc, blend=True)

    # Foreground dark ground silhouette band & stepped curb
    fill_rect_wrap(img, 0, H - 8, W - 1, H - 1, VOID)
    draw_line_wrap(img, 0, H - 8, W - 1, H - 8, STEEL_SH)
    for x in range(0, W, 16):
        pset(img, x + 3, H - 8, MOSS_SH, wrap_x=True)
        pset(img, x + 4, H - 8, EMERALD_SH, wrap_x=True)

    return save_nearest(img, "parallax-ruins-dark.png", scale=2)


def make_parallax_ruins_light() -> Path:
    W, H = 320, 120
    img = Image.new("RGBA", (W, H), T)
    rng = np.random.default_rng(202)

    # 1. Top Bayer-dithered from transparent into Sky Islands pearl mist (#DCE7E4 / #C8D5D2)
    for y in range(H):
        for x in range(W):
            b = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16.0
            if y < 26:
                t = y / 26.0
                if t > b:
                    img.putpixel((x, y), SKY_HAZE)
            elif y < 56:
                t = (y - 26) / 30.0
                img.putpixel((x, y), SKY_MIST if t > b else SKY_HAZE)
            else:
                img.putpixel((x, y), SKY_MIST)

    # Pixel clouds wrapping cleanly modulo 320
    clouds = [(24, 18, 36), (112, 24, 42), (206, 16, 38), (288, 26, 36)]
    for cx, cy, cw in clouds:
        fill_rect_wrap(img, cx, cy, cx + cw, cy + 5, SKY_LIME)
        fill_rect_wrap(img, cx + 6, cy - 3, cx + cw - 8, cy - 1, SKY_LIME)
        fill_rect_wrap(img, cx + 3, cy + 5, cx + cw - 3, cy + 6, SKY_HAZE)

    # 2. Far pale limestone towers, arches & hanging cables
    far_towers = [
        (10, 28, 30), (54, 38, 26), (92, 20, 38), (144, 34, 24),
        (182, 22, 34), (228, 40, 28), (266, 18, 42),
    ]
    for tx, ty, tw in far_towers:
        fill_rect_wrap(img, tx, ty, tx + tw - 1, H - 1, SKY_FAR)
        draw_line_wrap(img, tx, ty, tx, H - 1, SKY_STONE)
        draw_line_wrap(img, tx + tw - 1, ty, tx + tw - 1, H - 1, SKY_FAR_SH)
        # Crown cornice
        fill_rect_wrap(img, tx - 1, ty, tx + tw, ty + 2, SKY_LIME)
        # Tall slit windows
        for wy in range(ty + 10, H - 24, 12):
            fill_rect_wrap(img, tx + tw // 2 - 2, wy, tx + tw // 2 + 1, wy + 5, SKY_HAZE)

    # Hanging mist cables across towers
    anchors = [(25, 28), (111, 20), (199, 22), (287, 18), (345, 28)]
    for i in range(len(anchors) - 1):
        _draw_catenary_cable(img, anchors[i][0], anchors[i][1], anchors[i + 1][0], anchors[i + 1][1], 13, SKY_MID)

    # Subtle Shoreline-blue distant mist waterfalls
    for wx in (64, 168, 250):
        for y in range(50, H - 8):
            for dx in range(4):
                col = CYAN_SH if (dx in (1, 2) and (y + dx) % 3 != 0) else SKY_LIME
                blend_over(img, wx + dx, y, (*col[:3], 135), wrap_x=True)

    # 3. Mid-layer sunlit bone-stone ruins with terracotta brick accents & moss vines
    mid_ruins = [
        (4, 62, 32), (44, 52, 26), (82, 70, 32), (124, 48, 30),
        (166, 66, 36), (212, 54, 26), (248, 72, 30), (288, 56, 28),
    ]
    for mx, my, mw in mid_ruins:
        fill_rect_wrap(img, mx, my, mx + mw - 1, H - 1, SKY_STONE)
        # Sunlit top/left edge & olive-slate shaded right face
        draw_line_wrap(img, mx, my, mx + mw - 1, my, SKY_LIME)
        draw_line_wrap(img, mx, my, mx, H - 1, SKY_LIME)
        fill_rect_wrap(img, mx + mw - 5, my + 1, mx + mw - 1, H - 1, SKY_MID)
        draw_line_wrap(img, mx + mw - 1, my, mx + mw - 1, H - 1, SKY_OLIVE)
        # Terracotta brick accent courses
        for by in (my + 10, my + 24):
            if by < H - 12:
                fill_rect_wrap(img, mx + 2, by, mx + mw - 6, by + 2, TERRACOTTA)
                draw_line_wrap(img, mx + 2, by, mx + mw - 6, by, RUST_HI)
        # Arched ruin window
        if mw >= 26 and my < 74:
            ax = mx + 7
            fill_rect_wrap(img, ax, my + 14, ax + 8, my + 22, SKY_OLIVE)
            fill_rect_wrap(img, ax + 1, my + 13, ax + 7, my + 14, SKY_OLIVE)
        # Cascading Outskirts pixel moss vines
        for v in range(3):
            vx = mx + 3 + int(rng.integers(0, max(1, mw - 6)))
            vlen = int(rng.integers(8, 26))
            fill_rect_wrap(img, vx - 1, my - 1, vx + 1, my + 1, EMERALD_SH)
            pset(img, vx, my - 1, MOSS_HI, wrap_x=True)
            for vy in range(my + 2, min(H - 8, my + vlen)):
                mc = EMERALD if (vy % 3 == 0) else (MOSS if (vy % 3 == 1) else EMERALD_SH)
                pset(img, vx + (1 if vy % 7 == 0 else 0), vy, mc, wrap_x=True)
                if vy % 4 == 0:
                    pset(img, vx - 1, vy, MOSS_SH, wrap_x=True)

    # Foreground sunlit grass & mossy concrete ledge
    fill_rect_wrap(img, 0, H - 8, W - 1, H - 1, SKY_INK)
    fill_rect_wrap(img, 0, H - 9, W - 1, H - 7, EMERALD_SH)
    for x in range(W):
        if x % 3 == 0:
            pset(img, x, H - 10, MOSS, wrap_x=True)
        elif x % 5 == 0:
            pset(img, x, H - 10, EMERALD, wrap_x=True)

    return save_nearest(img, "parallax-ruins-light.png", scale=2)


# ---------------------------------------------------------------------------
# 5. Rain World Atmospheric Halftone Cutout Portraits (800x1040 RGB PNG)
# ---------------------------------------------------------------------------
PW, PH = 800, 1040


def make_halftone_dots(
    gray: np.ndarray,
    pitch: float = 7.0,
    angle_deg: float = 45.0,
    min_dot: float = 0.0,
    max_ratio: float = 0.56,
    gamma: float = 1.0,
) -> np.ndarray:
    h, w = gray.shape
    rad = math.radians(angle_deg)
    ca, sa = math.cos(rad), math.sin(rad)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    cx, cy = w * 0.5, h * 0.5
    u = (xx - cx) * ca + (yy - cy) * sa
    v = -(xx - cx) * sa + (yy - cy) * ca
    du = (u / pitch) - np.floor(u / pitch) - 0.5
    dv = (v / pitch) - np.floor(v / pitch) - 0.5
    dist = np.sqrt(du * du + dv * dv) * pitch
    darkness = np.clip(1.0 - gray / 255.0, 0.0, 1.0) ** gamma
    radius = np.clip(darkness * max_ratio * pitch, min_dot, max_ratio * pitch)
    return np.clip(radius + 0.55 - dist, 0.0, 1.0)


def draw_rain_streaks(
    size: tuple[int, int],
    color: tuple[int, int, int],
    count: int = 120,
    alpha: int = 72,
    seed: int = 77,
) -> Image.Image:
    w, h = size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    rng = np.random.default_rng(seed)
    for _ in range(count):
        x0 = float(rng.uniform(-40, w + 80))
        y0 = float(rng.uniform(-40, h))
        ln = float(rng.uniform(45, 165))
        wid = int(rng.choice([1, 2, 2, 3]))
        a = int(rng.uniform(alpha * 0.45, alpha))
        draw.line([(x0, y0), (x0 - ln * 0.24, y0 + ln)], fill=(*color, a), width=wid)
    return layer


def draw_speedlines(
    size: tuple[int, int],
    center: tuple[float, float],
    count: int,
    ink_color: tuple[int, int, int],
    seed: int,
    alpha: int,
) -> Image.Image:
    w, h = size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    rng = np.random.default_rng(seed)
    max_r = math.hypot(w, h) * 1.15
    cx, cy = center
    for i in range(count):
        base = (i / count) * math.tau + float(rng.uniform(-0.04, 0.04))
        spread = float(rng.uniform(0.012, 0.032))
        inner = float(rng.uniform(180, 290))
        x0 = cx + math.cos(base) * inner
        y0 = cy + math.sin(base) * inner
        x1 = cx + math.cos(base - spread) * max_r
        y1 = cy + math.sin(base - spread) * max_r
        x2 = cx + math.cos(base + spread) * max_r
        y2 = cy + math.sin(base + spread) * max_r
        draw.polygon([(x0, y0), (x1, y1), (x2, y2)], fill=(*ink_color, alpha))
    return layer


def build_rainworld_backdrop(color_mode: bool = False) -> Image.Image:
    base_col = hex_rgb("#09101A") if not color_mode else hex_rgb("#0F1820")
    img = Image.new("RGB", (PW, PH), base_col)

    if not color_mode:
        panels = [
            {
                "poly": [(0, 0), (500, 0), (310, 390), (0, 285)],
                "fill": hex_rgb("#13212D"),
                "kind": "halftone",
                "tone": 145,
                "pitch": 13.0,
                "angle": 38.0,
                "dot_col": hex_rgb("#34D5FF"),
                "dot_alpha": 0.42,
            },
            {
                "poly": [(500, 0), (PW, 0), (PW, 430), (310, 390)],
                "fill": hex_rgb("#1D2D35"),
                "kind": "speedlines",
                "dot_col": hex_rgb("#E6B83A"),
            },
            {
                "poly": [(0, 285), (310, 390), (260, 740), (0, 820)],
                "fill": hex_rgb("#17242B"),
                "kind": "halftone",
                "tone": 135,
                "pitch": 11.0,
                "angle": 25.0,
                "dot_col": hex_rgb("#4D5E66"),
                "dot_alpha": 0.65,
            },
            {
                "poly": [(310, 390), (PW, 430), (PW, PH), (440, PH), (260, 740)],
                "fill": hex_rgb("#13212D"),
                "kind": "halftone",
                "tone": 138,
                "pitch": 10.5,
                "angle": 45.0,
                "dot_col": hex_rgb("#3EB489"),
                "dot_alpha": 0.36,
            },
            {
                "poly": [(0, 820), (260, 740), (440, PH), (0, PH)],
                "fill": hex_rgb("#09101A"),
                "kind": "halftone",
                "tone": 120,
                "pitch": 9.5,
                "angle": 22.0,
                "dot_col": hex_rgb("#E6B83A"),
                "dot_alpha": 0.38,
            },
        ]
    else:
        panels = [
            {
                "poly": [(0, 0), (500, 0), (310, 390), (0, 285)],
                "fill": hex_rgb("#144963"),
                "kind": "halftone",
                "tone": 130,
                "pitch": 13.0,
                "angle": 38.0,
                "dot_col": hex_rgb("#34D5FF"),
                "dot_alpha": 0.72,
            },
            {
                "poly": [(500, 0), (PW, 0), (PW, 430), (310, 390)],
                "fill": hex_rgb("#E6B83A"),
                "kind": "speedlines",
                "dot_col": hex_rgb("#09101A"),
            },
            {
                "poly": [(0, 285), (310, 390), (260, 740), (0, 820)],
                "fill": hex_rgb("#8B3FB8"),
                "kind": "halftone",
                "tone": 128,
                "pitch": 11.0,
                "angle": 28.0,
                "dot_col": hex_rgb("#C86DF2"),
                "dot_alpha": 0.72,
            },
            {
                "poly": [(310, 390), (PW, 430), (PW, PH), (440, PH), (260, 740)],
                "fill": hex_rgb("#227A54"),
                "kind": "halftone",
                "tone": 132,
                "pitch": 11.0,
                "angle": 45.0,
                "dot_col": hex_rgb("#3EB489"),
                "dot_alpha": 0.75,
            },
            {
                "poly": [(0, 820), (260, 740), (440, PH), (0, PH)],
                "fill": hex_rgb("#D16236"),
                "kind": "halftone",
                "tone": 122,
                "pitch": 9.5,
                "angle": 22.0,
                "dot_col": hex_rgb("#E6324B"),
                "dot_alpha": 0.58,
            },
        ]

    for idx, p in enumerate(panels):
        mask = Image.new("L", (PW, PH), 0)
        ImageDraw.Draw(mask).polygon(p["poly"], fill=255)
        panel_img = Image.new("RGB", (PW, PH), p["fill"])
        if p["kind"] == "halftone":
            yy = np.linspace(0.0, 1.0, PH, dtype=np.float32)[:, None]
            xx = np.linspace(0.0, 1.0, PW, dtype=np.float32)[None, :]
            grad = np.clip(p["tone"] + 58.0 * (yy - 0.5) + 28.0 * (xx - 0.5), 40, 235)
            dots = make_halftone_dots(grad, pitch=p["pitch"], angle_deg=p["angle"], max_ratio=0.52)
            dots *= p["dot_alpha"]
            arr = np.array(panel_img, dtype=np.float32)
            dc = np.array(p["dot_col"], dtype=np.float32)
            out = arr * (1.0 - dots[..., None]) + dc * dots[..., None]
            panel_img = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGB")
        else:
            sl = draw_speedlines(
                (PW, PH),
                center=(PW * 0.52, PH * 0.38),
                count=40 + idx * 4,
                ink_color=p["dot_col"],
                seed=31 + idx,
                alpha=36 if not color_mode else 46,
            )
            panel_img = Image.alpha_composite(panel_img.convert("RGBA"), sl).convert("RGB")
        img.paste(panel_img, (0, 0), mask)

    # Diagonal shelter rain streaks across the backdrop
    rain_rgba = draw_rain_streaks(
        (PW, PH),
        color=hex_rgb("#9CEEFF") if not color_mode else hex_rgb("#EEF4F6"),
        count=135,
        alpha=66 if not color_mode else 78,
        seed=402 if not color_mode else 409,
    )
    img = Image.alpha_composite(img.convert("RGBA"), rain_rgba).convert("RGB")

    # Subtle geometric Karma halo ring centered behind head/shoulders
    halo = Image.new("RGBA", (PW, PH), (0, 0, 0, 0))
    hd = ImageDraw.Draw(halo)
    cx, cy = PW // 2, int(PH * 0.34)
    gold_c = hex_rgb("#E6B83A")
    cyan_c = hex_rgb("#34D5FF")
    hd.ellipse((cx - 250, cy - 250, cx + 250, cy + 250), outline=(*gold_c, 150), width=5)
    hd.ellipse((cx - 226, cy - 226, cx + 226, cy + 226), outline=(*cyan_c, 130), width=3)
    # Cardinal Karma ticks
    for deg in range(0, 360, 45):
        rad = math.radians(deg)
        x0 = cx + math.cos(rad) * 214
        y0 = cy + math.sin(rad) * 214
        x1 = cx + math.cos(rad) * 262
        y1 = cy + math.sin(rad) * 262
        hd.line([(x0, y0), (x1, y1)], fill=(*gold_c, 165), width=4)
    img = Image.alpha_composite(img.convert("RGBA"), halo).convert("RGB")

    # Thick comic gutters: #050910 outer strip + glowing cyan/gold inner trim
    gutter_lines = [
        ((500, -10), (310, 390), hex_rgb("#34D5FF")),
        ((310, 390), (-10, 285), hex_rgb("#E6B83A")),
        ((310, 390), (PW + 10, 430), hex_rgb("#34D5FF")),
        ((310, 390), (260, 740), hex_rgb("#E6B83A")),
        ((260, 740), (-10, 820), hex_rgb("#34D5FF")),
        ((260, 740), (440, PH + 10), hex_rgb("#E6B83A")),
    ]
    draw = ImageDraw.Draw(img)
    for a, b, _ in gutter_lines:
        draw.line([a, b], fill=hex_rgb("#050910"), width=15)
    for a, b, trim in gutter_lines:
        draw.line([a, b], fill=trim, width=4)

    return img


def build_jagged_sticker_polygon(alpha_mask: np.ndarray, pad: int = 26) -> list[tuple[int, int]]:
    h, w = alpha_mask.shape
    ys, xs = np.where(alpha_mask > 20)
    if len(xs) == 0:
        return [(0, 0), (w, 0), (w, h), (0, h)]
    pil_m = Image.fromarray((alpha_mask > 20).astype(np.uint8) * 255, "L")
    steps = max(1, pad // 6)
    for _ in range(steps):
        pil_m = pil_m.filter(ImageFilter.MaxFilter(13))
    exp = np.array(pil_m) > 127
    cy = float(np.mean(ys))
    cx = float(np.mean(xs))
    n_pts = 34
    rng = np.random.default_rng(42)
    pts: list[tuple[int, int]] = []
    max_dist = math.hypot(w, h)
    for i in range(n_pts):
        ang = (i / n_pts) * math.tau
        dx, dy = math.cos(ang), math.sin(ang)
        rs = np.arange(0, max_dist, 3.0)
        rx = np.clip((cx + dx * rs).astype(np.int32), 0, w - 1)
        ry = np.clip((cy + dy * rs).astype(np.int32), 0, h - 1)
        hits = exp[ry, rx]
        r_hit = float(rs[int(np.where(hits)[0][-1])]) if np.any(hits) else 120.0
        spike = float(rng.choice([12.0, 24.0, 36.0, 18.0])) if i % 2 == 0 else float(rng.uniform(-4.0, 10.0))
        r_out = r_hit + spike
        px = int(round(cx + dx * r_out))
        py = int(round(cy + dy * r_out))
        pts.append((max(16, min(w - 16, px)), max(16, min(h - 16, py))))
    return [(px, h + 18 if py > h - 85 else py) for px, py in pts]


def compute_sobel_edges(gray: np.ndarray) -> np.ndarray:
    g = gray.astype(np.float32) / 255.0
    gx = -g[:-2, :-2] + g[:-2, 2:] - 2 * g[1:-1, :-2] + 2 * g[1:-1, 2:] - g[2:, :-2] + g[2:, 2:]
    gy = -g[:-2, :-2] - 2 * g[:-2, 1:-1] - g[:-2, 2:] + g[2:, :-2] + 2 * g[2:, 1:-1] + g[2:, 2:]
    mag = np.zeros_like(g)
    mag[1:-1, 1:-1] = np.sqrt(gx * gx + gy * gy)
    return np.clip(mag, 0.0, 1.0)


def process_rainworld_portrait(color_mode: bool = False) -> Image.Image:
    backdrop = build_rainworld_backdrop(color_mode=color_mode).convert("RGBA")

    src = Image.open(SRC_PORTRAIT).convert("RGBA")
    bbox = src.getbbox()
    if bbox:
        src = src.crop(bbox)

    target_h = int(PH * 0.91)
    scale = target_h / src.height
    target_w = int(round(src.width * scale))
    if target_w > int(PW * 0.92):
        scale = (PW * 0.92) / src.width
        target_w = int(round(src.width * scale))
        target_h = int(round(src.height * scale))
    src = src.resize((target_w, target_h), Image.Resampling.LANCZOS)

    canvas_rgba = Image.new("RGBA", (PW, PH), (0, 0, 0, 0))
    ox = (PW - target_w) // 2
    oy = PH - target_h + 12
    canvas_rgba.paste(src, (ox, oy), src)

    alpha = np.array(canvas_rgba.getchannel("A"))
    alpha_clean = np.clip((alpha.astype(np.float32) - 42.0) / 170.0, 0.0, 1.0)
    alpha_u8 = (alpha_clean * 255.0).astype(np.uint8)

    # Jagged comic sticker plate behind Yazid: dark shadow + #050910 ink + #E6B83A gold rim + #0F1820 fill
    sticker_poly = build_jagged_sticker_polygon(alpha_u8, pad=26)
    fill_mask = Image.new("L", (PW, PH), 0)
    ImageDraw.Draw(fill_mask).polygon(sticker_poly, fill=255)
    gold_mask = fill_mask.filter(ImageFilter.MaxFilter(11))
    outer_mask = fill_mask.filter(ImageFilter.MaxFilter(23))
    shadow_mask = Image.new("L", (PW, PH), 0)
    ImageDraw.Draw(shadow_mask).polygon([(x + 8, y + 8) for x, y in sticker_poly], fill=255)
    shadow_mask = shadow_mask.filter(ImageFilter.MaxFilter(21))

    for mask, rgb in (
        (shadow_mask, hex_rgb("#050910")),
        (outer_mask, hex_rgb("#050910")),
        (gold_mask, hex_rgb("#E6B83A")),
        (fill_mask, hex_rgb("#0F1820")),
    ):
        layer = Image.new("RGBA", (PW, PH), (*rgb, 0))
        layer.putalpha(mask)
        backdrop = Image.alpha_composite(backdrop, layer)

    # Subtle glowing cyan radial backing behind subject shoulders
    sil_pil = Image.fromarray(alpha_u8, "L")
    glow_mask = sil_pil.filter(ImageFilter.MaxFilter(27)).filter(ImageFilter.GaussianBlur(10))
    glow_layer = Image.new("RGBA", (PW, PH), (*hex_rgb("#34D5FF"), 0))
    glow_arr = (np.array(glow_mask, dtype=np.float32) * (0.58 if not color_mode else 0.72)).astype(np.uint8)
    glow_layer.putalpha(Image.fromarray(glow_arr, "L"))
    backdrop = Image.alpha_composite(backdrop, glow_layer)

    # Crisp dual rim outline hugging silhouette: #E6B83A gold outer + #34D5FF cyan inner
    sil_outer_gold = sil_pil.filter(ImageFilter.MaxFilter(13))
    sil_outer_cyan = sil_pil.filter(ImageFilter.MaxFilter(7))
    gold_edge = np.clip((np.array(sil_outer_gold, dtype=np.float32) - np.array(sil_outer_cyan, dtype=np.float32)) / 255.0, 0.0, 1.0)
    cyan_edge = np.clip((np.array(sil_outer_cyan, dtype=np.float32) - np.array(sil_pil, dtype=np.float32)) / 255.0, 0.0, 1.0)

    gold_rim = Image.new("RGBA", (PW, PH), (*hex_rgb("#E6B83A"), 0))
    gold_rim.putalpha(Image.fromarray((gold_edge * 255).astype(np.uint8), "L"))
    cyan_rim = Image.new("RGBA", (PW, PH), (*hex_rgb("#34D5FF"), 0))
    cyan_rim.putalpha(Image.fromarray((cyan_edge * 255).astype(np.uint8), "L"))
    backdrop = Image.alpha_composite(backdrop, gold_rim)
    backdrop = Image.alpha_composite(backdrop, cyan_rim)

    # High-contrast grayscale for halftone & Sobel contour ink
    gray_pil = ImageOps.grayscale(canvas_rgba.convert("RGB"))
    gray_pil = ImageEnhance.Contrast(gray_pil).enhance(1.18)
    gray_pil = ImageEnhance.Brightness(gray_pil).enhance(0.98)
    gray_pil = ImageEnhance.Sharpness(gray_pil).enhance(1.25)
    gray = np.array(gray_pil, dtype=np.float32)
    norm = gray / 255.0
    scurve = np.clip(norm + 0.08 * np.sin((norm - 0.5) * math.pi), 0.0, 1.0)
    gray_sc = scurve * 255.0

    # Ben-Day halftone + face protection
    dots = make_halftone_dots(gray_sc, pitch=6.2, angle_deg=45.0, max_ratio=0.52, gamma=1.18)
    yy, xx = np.mgrid[0:PH, 0:PW].astype(np.float32)
    face_dist = ((xx - PW * 0.5) / 150.0) ** 2 + ((yy - PH * 0.25) / 165.0) ** 2
    face_protect = np.exp(-face_dist * 1.65)
    dot_strength = np.clip(0.34 * (1.0 - 0.88 * face_protect), 0.03, 0.34)

    edge = compute_sobel_edges(gray_sc)
    ink_line = np.clip((edge - 0.22) / 0.28, 0.0, 1.0)
    ink_line_strength = 0.44 * (1.0 - 0.82 * face_protect)

    if not color_mode:
        # Weathered Rain World slate-and-bone duotone ramp: #09101A -> #1D2D35 -> #9AB0B8 -> #EEF4F6
        t = np.clip(scurve, 0.0, 1.0)
        stops = np.array([0.0, 0.32, 0.68, 1.0], dtype=np.float32)
        palette = np.array([
            hex_rgb("#09101A"),
            hex_rgb("#223640"),
            hex_rgb("#9AB0B8"),
            hex_rgb("#EEF4F6"),
        ], dtype=np.float32)
        out_rgb = np.zeros((PH, PW, 3), dtype=np.float32)
        for ch in range(3):
            out_rgb[..., ch] = np.interp(t, stops, palette[:, ch])
        # Blend halftone dots (#050910) & ink contours (#050910)
        ink_col = np.array(hex_rgb("#050910"), dtype=np.float32)
        out_rgb = out_rgb * (1.0 - dot_strength[..., None] * dots[..., None]) + ink_col * (
            dot_strength[..., None] * dots[..., None]
        )
        out_rgb = out_rgb * (1.0 - ink_line[..., None] * ink_line_strength[..., None]) + ink_col * (
            ink_line[..., None] * ink_line_strength[..., None]
        )
        # Subtle luminous cyan/gold edge-light graze on silhouette interior
        sil_inner = sil_pil.filter(ImageFilter.MinFilter(9))
        inner_rim = np.clip((np.array(sil_pil, dtype=np.float32) - np.array(sil_inner, dtype=np.float32)) / 255.0, 0.0, 1.0)
        left_mask = np.clip(1.0 - xx / (PW * 0.72), 0.0, 1.0)
        cyan_tint = np.array(hex_rgb("#34D5FF"), dtype=np.float32)
        gold_tint = np.array(hex_rgb("#E6B83A"), dtype=np.float32)
        rim_col = cyan_tint * left_mask[..., None] + gold_tint * (1.0 - left_mask[..., None])
        out_rgb = out_rgb * (1.0 - inner_rim[..., None] * 0.35) + rim_col * (inner_rim[..., None] * 0.35)
    else:
        # Vibrant color-pop hover variant
        color_pil = ImageEnhance.Color(canvas_rgba.convert("RGB")).enhance(1.28)
        color_pil = ImageEnhance.Contrast(color_pil).enhance(1.22)
        color_pil = ImageEnhance.Sharpness(color_pil).enhance(1.18)
        c_arr = np.array(color_pil, dtype=np.float32)
        ink_col = np.array(hex_rgb("#09101A"), dtype=np.float32)
        out_rgb = c_arr * (1.0 - dot_strength[..., None] * dots[..., None] * 0.62) + ink_col * (
            dot_strength[..., None] * dots[..., None] * 0.62
        )
        out_rgb = out_rgb * (1.0 - ink_line[..., None] * ink_line_strength[..., None] * 0.85) + ink_col * (
            ink_line[..., None] * ink_line_strength[..., None] * 0.85
        )

    subject_layer = Image.fromarray(
        np.concatenate([np.clip(out_rgb, 0, 255).astype(np.uint8), alpha_u8[..., None]], axis=-1),
        "RGBA",
    )
    backdrop = Image.alpha_composite(backdrop, subject_layer)

    # Final crisp stepped outer shelter border (double ink + cyan corner ticks)
    final_rgb = backdrop.convert("RGB")
    fd = ImageDraw.Draw(final_rgb)
    fd.rectangle([0, 0, PW - 1, PH - 1], outline=hex_rgb("#050910"), width=10)
    fd.rectangle([10, 10, PW - 11, PH - 11], outline=hex_rgb("#34D5FF" if not color_mode else "#E6B83A"), width=3)
    for cx, cy in ((10, 10), (PW - 38, 10), (10, PH - 38), (PW - 38, PH - 38)):
        fd.rectangle([cx, cy, cx + 28, cy + 28], outline=hex_rgb("#E6B83A" if not color_mode else "#34D5FF"), width=4)
    return final_rgb


def main() -> None:
    tasks = [
        make_frame_shelter_dark,
        make_frame_shelter_light,
        make_frame_karma_gold,
        make_frame_inset_slate,
        make_divider_karma_chain,
        make_cursor_default,
        make_cursor_pointer,
        make_parallax_ruins_dark,
        make_parallax_ruins_light,
    ]
    for fn in tasks:
        path = fn()
        im = Image.open(path)
        print(f"EXPORTED {path.relative_to(ROOT)}: {im.size} {im.mode} ({path.stat().st_size} bytes)")

    p_dark = OUT_DIR / "yazid-rainworld-portrait.png"
    img_dark = process_rainworld_portrait(color_mode=False)
    img_dark.save(p_dark, format="PNG", optimize=True)
    print(f"EXPORTED {p_dark.relative_to(ROOT)}: {img_dark.size} {img_dark.mode} ({p_dark.stat().st_size} bytes)")

    p_col = OUT_DIR / "yazid-rainworld-color.png"
    img_col = process_rainworld_portrait(color_mode=True)
    img_col.save(p_col, format="PNG", optimize=True)
    print(f"EXPORTED {p_col.relative_to(ROOT)}: {img_col.size} {img_col.mode} ({p_col.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
