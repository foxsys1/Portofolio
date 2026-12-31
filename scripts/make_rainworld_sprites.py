#!/usr/bin/env python3
"""PURE RAIN WORLD OVERHAUL — Stage 2 Animated Character Sprite Sheets.

Strict zero-rainbow Rain World palette (bone-white, dark concrete/steel,
oxidized rust, overcast moss, misty rain-blue, aged Karma ochre).

Outputs to public/assets/sprites/:
  - slug-byte-sheet.png       (768x96 RGBA = 8 frames x 96x96, upscaled 2x from 48x48)
  - lantern-mote-sheet.png    (256x64 RGBA = 4 frames x 64x64, upscaled 2x from 32x32)
  - alfred-sentinel-sheet.png (256x64 RGBA = 4 frames x 64x64, upscaled 2x from 32x32)
"""

from __future__ import annotations

import math
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path("/workspace/portfolio")
OUT_DIR = ROOT / "public" / "assets" / "sprites"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def hex_rgba(h: str, a: int = 255) -> tuple[int, int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)


T = (0, 0, 0, 0)
INK = hex_rgba("#0A0B0D")        # Shelter void / deep charcoal outline & Slugcat eyes
VOID = hex_rgba("#0A0B0D")
CONCRETE = hex_rgba("#14161A")
SLATE = hex_rgba("#1B1E24")
STEEL_SH = hex_rgba("#262A32")
STEEL = hex_rgba("#373C46")
STEEL_HI = hex_rgba("#6E6A78")
RW_MUTED = hex_rgba("#4B4653")

BRONZE_SH = hex_rgba("#544225")
BRONZE = hex_rgba("#7D6439")
BRONZE_HI = hex_rgba("#B8965A")

BONE_HI = hex_rgba("#EAE6DF")    # Stark Slugcat bone-white
BONE = hex_rgba("#EAE6DF")
BONE_SH = hex_rgba("#A9A4B2")    # Exact Rain World light grey shadow
BONE_DP = hex_rgba("#6E6A78")

# Muted Rain Steel-Blue (Overseer / Lumafly mist)
RAIN_SH = hex_rgba("#485C6B")
RAIN = hex_rgba("#6A8496")
RAIN_HI = hex_rgba("#87A0B0")

# Aged Karma Ochre
OCHRE_DEEP = hex_rgba("#544225")
OCHRE_SH = hex_rgba("#7D6439")
OCHRE = hex_rgba("#B8965A")
OCHRE_HI = hex_rgba("#D1B179")

# Overcast Moss
MOSS_SH = hex_rgba("#4B5E51")
MOSS = hex_rgba("#6F8776")
MOSS_HI = hex_rgba("#8CA392")

# Oxidized Rust-Terracotta (Scarf & Bowtie)
RUST_SH = hex_rgba("#733E32")
RUST = hex_rgba("#A65D4B")
RUST_HI = hex_rgba("#BF725F")

SHADOW_ALPHA = (10, 11, 13, 105)


def pset(img: Image.Image, x: int, y: int, col: tuple[int, int, int, int]) -> None:
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), col)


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


def draw_shadow_oval(frame: Image.Image, cx: int, cy: int, rx: int) -> None:
    d = ImageDraw.Draw(frame)
    d.ellipse((cx - rx, cy, cx + rx, cy + 1), fill=SHADOW_ALPHA)


def draw_mini_pearl(frame: Image.Image, px: int, py: int, halo: bool = True) -> None:
    """Tiny pale-ochre floating Rain World pearl with soft translucent halo."""
    if halo:
        pset(frame, px - 2, py, (184, 150, 90, 95))
        pset(frame, px + 2, py, (184, 150, 90, 95))
        pset(frame, px, py - 2, (209, 177, 121, 110))
        pset(frame, px, py + 2, (184, 150, 90, 95))
    d = ImageDraw.Draw(frame)
    d.rectangle((px - 1, py - 1, px + 1, py + 1), fill=OCHRE)
    pset(frame, px, py, BONE_HI)
    pset(frame, px - 1, py - 1, OCHRE_HI)
    pset(frame, px + 1, py + 1, OCHRE_SH)


def draw_sparkle(
    frame: Image.Image,
    cx: int,
    cy: int,
    col: tuple[int, int, int, int],
    core: tuple[int, int, int, int] = BONE_HI,
) -> None:
    pset(frame, cx, cy, core)
    pset(frame, cx - 1, cy, col)
    pset(frame, cx + 1, cy, col)
    pset(frame, cx, cy - 1, col)
    pset(frame, cx, cy + 1, col)


# ---------------------------------------------------------------------------
# 1. Slug-Byte Sheet (8 frames x 48x48 -> 384x48 -> 2x NEAREST = 768x96 RGBA)
#    Ground/foot baseline locked strictly at y=43; shadow at y=44..45
# ---------------------------------------------------------------------------
def _draw_slug_body_frame(idx: int) -> Image.Image:
    f = Image.new("RGBA", (48, 48), T)
    d = ImageDraw.Draw(f)

    if idx == 0:  # Idle stand
        bx, by = 24, 28
        hx, hy = 25, 16
        eye_mode = "open"
        tail_pts = [(19, 34), (14, 34), (10, 31), (8, 26), (9, 22)]
        scarf_pts = [(20, 22), (16, 23), (12, 24), (9, 26)]
        legs = [(21, 39, 23, 43), (26, 39, 28, 43)]
        arm_l = (20, 25, 18, 29)
        arm_r = (29, 26, 32, 30)
        pearl_pos = (36, 15)
        ears = [(21, 10, 18, 5), (27, 10, 25, 5)]
        sh_rx = 9
    elif idx == 1:  # Idle breathe (+1 down) & blink
        bx, by = 24, 29
        hx, hy = 25, 17
        eye_mode = "blink"
        tail_pts = [(19, 35), (14, 35), (10, 32), (8, 28), (10, 24)]
        scarf_pts = [(20, 23), (16, 24), (12, 26), (10, 28)]
        legs = [(21, 39, 23, 43), (26, 39, 28, 43)]
        arm_l = (20, 26, 18, 30)
        arm_r = (29, 27, 32, 31)
        pearl_pos = (37, 13)
        ears = [(21, 11, 17, 6), (27, 11, 25, 6)]
        sh_rx = 9
    elif idx == 2:  # Walk contact R
        bx, by = 24, 28
        hx, hy = 26, 16
        eye_mode = "open"
        tail_pts = [(19, 33), (13, 33), (8, 31), (6, 29)]
        scarf_pts = [(21, 22), (16, 22), (11, 21), (7, 23)]
        legs = [(20, 38, 17, 43), (27, 38, 31, 43)]
        arm_l = (21, 25, 18, 28)
        arm_r = (29, 25, 33, 28)
        pearl_pos = (38, 16)
        ears = [(22, 10, 18, 6), (28, 10, 25, 5)]
        sh_rx = 10
    elif idx == 3:  # Walk passing high (-1 up)
        bx, by = 24, 26
        hx, hy = 26, 14
        eye_mode = "open"
        tail_pts = [(19, 32), (13, 31), (9, 28), (6, 24)]
        scarf_pts = [(21, 20), (16, 21), (12, 23), (8, 22)]
        legs = [(23, 37, 22, 43), (26, 37, 27, 41)]
        arm_l = (21, 24, 19, 28)
        arm_r = (29, 24, 32, 27)
        pearl_pos = (37, 13)
        ears = [(22, 8, 19, 3), (28, 8, 26, 3)]
        sh_rx = 8
    elif idx == 4:  # Walk contact L
        bx, by = 24, 28
        hx, hy = 26, 16
        eye_mode = "open"
        tail_pts = [(19, 34), (13, 32), (9, 28), (7, 23)]
        scarf_pts = [(21, 22), (16, 23), (11, 22), (8, 20)]
        legs = [(21, 38, 29, 43), (26, 38, 19, 43)]
        arm_l = (21, 25, 24, 29)
        arm_r = (29, 25, 32, 29)
        pearl_pos = (38, 17)
        ears = [(22, 10, 18, 6), (28, 10, 25, 5)]
        sh_rx = 10
    elif idx == 5:  # Walk passing low (+1 down)
        bx, by = 24, 29
        hx, hy = 26, 17
        eye_mode = "open"
        tail_pts = [(19, 35), (13, 35), (8, 33), (6, 30)]
        scarf_pts = [(21, 23), (16, 24), (12, 25), (9, 26)]
        legs = [(22, 38, 21, 41), (25, 38, 26, 43)]
        arm_l = (21, 26, 19, 30)
        arm_r = (29, 26, 31, 30)
        pearl_pos = (36, 15)
        ears = [(22, 11, 17, 7), (28, 11, 24, 6)]
        sh_rx = 9
    elif idx == 6:  # Joyful sit & wave greeting
        bx, by = 23, 32
        hx, hy = 24, 19
        eye_mode = "happy"
        tail_pts = [(19, 39), (13, 40), (10, 38), (11, 34), (14, 33)]
        scarf_pts = [(19, 25), (15, 26), (12, 28)]
        legs = [(21, 39, 26, 43), (26, 39, 31, 43)]
        arm_l = (19, 29, 17, 34)
        arm_r = (29, 26, 34, 18)
        pearl_pos = (13, 19)
        ears = [(20, 13, 17, 7), (26, 13, 25, 7)]
        sh_rx = 11
    else:  # Frame 7: Crouch / shelter huddle
        bx, by = 24, 33
        hx, hy = 26, 25
        eye_mode = "peek"
        tail_pts = [(18, 39), (14, 41), (18, 42), (24, 42), (29, 41)]
        scarf_pts = [(20, 30), (16, 32), (14, 35)]
        legs = [(20, 39, 23, 43), (26, 39, 30, 43)]
        arm_l = (21, 32, 23, 36)
        arm_r = (28, 32, 29, 36)
        pearl_pos = (33, 34)
        ears = [(21, 20, 15, 21), (26, 19, 20, 19)]
        sh_rx = 11

    def draw_tail(pts: list[tuple[int, int]]) -> None:
        n = len(pts)
        for i in range(n - 1):
            x0, y0 = pts[i]
            x1, y1 = pts[i + 1]
            r = 3 if i == 0 else (2 if i == 1 else 1)
            steps = max(1, abs(x1 - x0), abs(y1 - y0))
            for s in range(steps + 1):
                t = s / steps
                tx = int(round(x0 + (x1 - x0) * t))
                ty = int(round(y0 + (y1 - y0) * t))
                # Clamp tail bottom strictly to y<=42 so outline locks at y=43
                d.ellipse((tx - r, ty - r, tx + r, min(42, ty + r)), fill=BONE)
                if r >= 2 and ty + r <= 42:
                    pset(f, tx, ty + r, BONE_SH)
                    pset(f, tx - r + 1, ty - r + 1, BONE_HI)

    if idx != 7:
        draw_tail(tail_pts)

    # 2. Legs — draw strictly so every foot pad touches the SAME locked baseline y=42 (outline -> y=43 -> 2x y_max=87)
    for lx0, ly0, lx1, ly1 in legs:
        fy = min(42, ly1)
        # Keep angled thick lines from bleeding below fy-1
        d.line((lx0, ly0, lx1, fy - 1), fill=BONE, width=3)
        d.line((lx0 + 1, ly0 + 1, lx1 + 1, fy - 1), fill=BONE_SH, width=1)
        if ly1 >= 42:
            d.rectangle((lx1 - 1, fy - 1, lx1 + 3, fy), fill=BONE)
            pset(f, lx1 + 2, fy, BONE_SH)
        else:
            d.rectangle((lx1 - 1, fy - 1, lx1 + 2, fy), fill=BONE)
            pset(f, lx1 + 1, fy, BONE_SH)

    # 3. Pear-shaped stark bone-white Slugcat torso (clamped <= y=42)
    if idx == 7:
        d.ellipse((bx - 9, by - 5, bx + 9, min(42, by + 9)), fill=BONE)
        d.ellipse((bx - 5, by + 2, bx + 8, min(42, by + 8)), fill=BONE_SH)
        d.ellipse((bx - 7, by + 1, bx + 6, min(42, by + 7)), fill=BONE)
    elif idx == 6:
        d.ellipse((bx - 7, by - 7, bx + 7, min(42, by + 10)), fill=BONE)
        d.arc((bx - 6, by - 6, bx + 7, min(42, by + 10)), start=300, end=90, fill=BONE_SH)
    else:
        d.ellipse((bx - 6, by - 6, bx + 6, min(42, by + 11)), fill=BONE)
        d.arc((bx - 5, by - 5, bx + 6, min(42, by + 10)), start=295, end=95, fill=BONE_SH)

    # Paws / arms
    ax0, ay0, ax1, ay1 = arm_l
    d.line((ax0, ay0, ax1, ay1), fill=BONE, width=3)
    d.ellipse((ax1 - 1, ay1 - 1, ax1 + 1, ay1 + 1), fill=BONE_HI)

    rx0, ry0, rx1, ry1 = arm_r
    d.line((rx0, ry0, rx1, ry1), fill=BONE, width=3)
    d.ellipse((rx1 - 1, ry1 - 1, rx1 + 1, ry1 + 1), fill=BONE_HI)

    # Swept-back Slugcat ears
    for ex0, ey0, ex1, ey1 in ears:
        d.line((ex0, ey0, ex1, ey1), fill=BONE, width=3)
        pset(f, ex1, ey1, BONE_HI)
        pset(f, ex0, ey0 + 1, BONE_SH)

    # Head dome
    d.ellipse((hx - 7, hy - 6, hx + 7, hy + 6), fill=BONE)
    d.arc((hx - 6, hy - 5, hx + 7, hy + 6), start=320, end=80, fill=BONE_SH)

    # Deep charcoal expressive Slugcat eyes (#0A0B0D — ZERO neon cyan!)
    if eye_mode == "open":
        for ex in (hx - 2, hx + 4):
            d.rectangle((ex - 1, hy - 2, ex, hy + 1), fill=INK)
            pset(f, ex - 1, hy - 2, STEEL_HI)
    elif eye_mode == "blink":
        for ex in (hx - 2, hx + 4):
            d.line((ex - 1, hy, ex + 1, hy), fill=INK)
    elif eye_mode == "happy":
        for ex in (hx - 2, hx + 4):
            pset(f, ex - 1, hy, INK)
            pset(f, ex, hy - 1, INK)
            pset(f, ex + 1, hy, INK)
    elif eye_mode == "peek":
        for ex in (hx - 1, hx + 4):
            d.rectangle((ex - 1, hy - 1, ex, hy + 1), fill=INK)
            pset(f, ex - 1, hy - 1, STEEL_HI)

    # Soft nose shadow pixel
    pset(f, hx + 2, hy + 2, BONE_SH)

    # Weathered oxidized rust-terracotta scarf (#A65D4B)
    sc_y = hy + 6
    d.rectangle((hx - 6, sc_y - 1, hx + 5, sc_y + 1), fill=RUST)
    d.line((hx - 5, sc_y - 1, hx + 4, sc_y - 1), fill=RUST_HI)
    d.line((hx - 5, sc_y + 1, hx + 4, sc_y + 1), fill=RUST_SH)
    for i in range(len(scarf_pts) - 1):
        d.line((scarf_pts[i], scarf_pts[i + 1]), fill=RUST, width=2)
        pset(f, scarf_pts[i][0], scarf_pts[i][1] - 1, RUST_HI)
    pset(f, scarf_pts[-1][0], scarf_pts[-1][1], RUST_SH)

    if idx == 7:
        draw_tail(tail_pts)

    # Hard clamp: clear any stray solid pixel below y=42 before applying 1px outline at y=43
    for cy in range(43, 48):
        for cx in range(48):
            pset(f, cx, cy, T)
    outline_alpha(f, INK)

    # Tiny pale-ochre floating pearl (post-outline for quiet luminescence)
    draw_mini_pearl(f, pearl_pos[0], pearl_pos[1], halo=True)
    if idx == 6:
        draw_sparkle(f, 38, 13, OCHRE, core=BONE_HI)
        pset(f, 41, 18, OCHRE_HI)

    sh = Image.new("RGBA", (48, 48), T)
    draw_shadow_oval(sh, 24, 44, sh_rx)
    return Image.alpha_composite(sh, f)


def make_slug_byte_sheet() -> Path:
    sheet = Image.new("RGBA", (48 * 8, 48), T)
    for i in range(8):
        sheet.paste(_draw_slug_body_frame(i), (i * 48, 0))
    up = sheet.resize((sheet.width * 2, sheet.height * 2), Image.Resampling.NEAREST)
    out = OUT_DIR / "slug-byte-sheet.png"
    up.save(out, format="PNG", optimize=True)
    return out


# ---------------------------------------------------------------------------
# 2. Lantern-Mote Sheet (4 frames x 32x32 -> 128x32 -> 2x NEAREST = 256x64 RGBA)
# ---------------------------------------------------------------------------
def _draw_lantern_mote_frame(idx: int) -> Image.Image:
    f = Image.new("RGBA", (32, 32), T)
    d = ImageDraw.Draw(f)

    bob = (0, -2, 0, 2)[idx]
    cx, cy = 16, 16 + bob
    wing_dy = (-4, -1, 3, 0)[idx]
    wing_spread = (9, 11, 9, 10)[idx]

    # Pale bone-white & misty rain-blue Lumafly/Overseer wings
    for side in (-1, 1):
        pts_hi = [
            (cx + side * 4, cy - 1),
            (cx + side * wing_spread, cy + wing_dy - 4),
            (cx + side * (wing_spread + 1), cy + wing_dy + 1),
            (cx + side * 5, cy + 2),
        ]
        d.polygon(pts_hi, fill=RAIN_HI)
        d.line((cx + side * 5, cy, cx + side * (wing_spread - 1), cy + wing_dy - 1), fill=BONE_SH)
        d.line((cx + side * 5, cy + 1, cx + side * (wing_spread - 2), cy + wing_dy + 1), fill=RAIN_SH)
        pts_lo = [
            (cx + side * 4, cy + 2),
            (cx + side * (wing_spread - 3), cy + 5 + wing_dy // 2),
            (cx + side * 4, cy + 5),
        ]
        d.polygon(pts_lo, fill=RAIN)

    # Pale bone-white & misty rain-blue lantern core
    d.ellipse((cx - 5, cy - 5, cx + 5, cy + 5), fill=RAIN)
    d.ellipse((cx - 4, cy - 4, cx + 4, cy + 4), fill=BONE_SH)
    d.ellipse((cx - 2, cy - 2, cx + 2, cy + 2), fill=BONE_HI)
    pset(f, cx - 2, cy, INK)
    pset(f, cx + 2, cy, INK)
    pset(f, cx, cy - 1, RAIN_HI)

    outline_alpha(f, INK)

    # Delicate misty rain-blue ring + orbiting aged-ochre Karma halo pips
    halo = Image.new("RGBA", (32, 32), T)
    hd = ImageDraw.Draw(halo)
    hd.ellipse((cx - 8, cy - 8, cx + 8, cy + 8), outline=(106, 132, 150, 85), width=1)
    for k in range(4):
        ang = (idx * 0.25 + k) * (math.tau / 4.0) + 0.3
        gx = int(round(cx + math.cos(ang) * 9.0))
        gy = int(round(cy + math.sin(ang) * 7.5))
        pset(halo, gx, gy, OCHRE_HI if k % 2 == 0 else OCHRE)
        pset(halo, gx, gy + 1, (184, 150, 90, 110))
    sp_coords = (
        [(10, 26), (22, 7)],
        [(12, 27), (20, 6)],
        [(14, 26), (23, 8)],
        [(11, 25), (19, 7)],
    )[idx]
    for sx, sy in sp_coords:
        pset(halo, sx, sy, RAIN_HI)
    pset(halo, cx + (idx - 1) * 2, cy + 9, BONE_HI)

    return Image.alpha_composite(halo, f)


def make_lantern_mote_sheet() -> Path:
    sheet = Image.new("RGBA", (32 * 4, 32), T)
    for i in range(4):
        sheet.paste(_draw_lantern_mote_frame(i), (i * 32, 0))
    up = sheet.resize((sheet.width * 2, sheet.height * 2), Image.Resampling.NEAREST)
    out = OUT_DIR / "lantern-mote-sheet.png"
    up.save(out, format="PNG", optimize=True)
    return out


# ---------------------------------------------------------------------------
# 3. Alfred Sentinel Sheet (4 frames x 32x32 -> 128x32 -> 2x NEAREST = 256x64 RGBA)
# ---------------------------------------------------------------------------
def _draw_alfred_sentinel_frame(idx: int) -> Image.Image:
    f = Image.new("RGBA", (32, 32), T)
    d = ImageDraw.Draw(f)

    dy = (0, -1, 0, 0)[idx]

    # Brass antenna stem & dim aged-ochre spark bulb
    d.rectangle((15, 3 + dy, 16, 5 + dy), fill=BRONZE)
    pset(f, 15, 3 + dy, BRONZE_HI)
    d.rectangle((14, 1 + dy, 17, 2 + dy), fill=OCHRE if idx != 2 else OCHRE_HI)
    pset(f, 15, 1 + dy, BONE_HI)

    # Oxidized rust / aged brass side dials
    d.rectangle((4, 11 + dy, 5, 14 + dy), fill=RUST)
    pset(f, 4, 11 + dy, RUST_HI)
    pset(f, 4, 14 + dy, RUST_SH)
    d.rectangle((26, 11 + dy, 27, 14 + dy), fill=BRONZE)
    pset(f, 27, 11 + dy, BRONZE_HI)
    pset(f, 27, 14 + dy, BRONZE_SH)

    # Weathered dark-steel CRT chassis
    d.rectangle((6, 6 + dy, 25, 20 + dy), fill=STEEL)
    for cx, cy in ((6, 6 + dy), (25, 6 + dy), (6, 20 + dy), (25, 20 + dy)):
        pset(f, cx, cy, T)
    d.line((7, 6 + dy, 24, 6 + dy), fill=STEEL_HI)
    d.line((6, 7 + dy, 6, 19 + dy), fill=STEEL_HI)
    d.rectangle((7, 18 + dy, 24, 19 + dy), fill=STEEL_SH)
    d.rectangle((23, 8 + dy, 24, 19 + dy), fill=STEEL_SH)
    d.line((7, 20 + dy, 24, 20 + dy), fill=CONCRETE)
    d.line((25, 7 + dy, 25, 19 + dy), fill=CONCRETE)

    # Brass rivets & overcast moss speck
    for rx, ry in ((7, 7 + dy), (24, 7 + dy), (7, 19 + dy), (24, 19 + dy)):
        pset(f, rx, ry, BRONZE_HI if rx < 12 else BRONZE)
    pset(f, 9, 6 + dy, MOSS)
    pset(f, 10, 6 + dy, MOSS_SH)
    pset(f, 9, 7 + dy, MOSS)

    # Muted power LEDs
    pset(f, 22, 18 + dy, MOSS_HI if idx == 3 else MOSS)
    pset(f, 20, 18 + dy, RUST if idx != 1 else OCHRE)

    # Recessed dark visor screen
    d.rectangle((8, 8 + dy, 23, 16 + dy), fill=VOID)
    for sy in (10, 12, 14, 16):
        d.line((9, sy + dy, 22, sy + dy), fill=CONCRETE if (idx != 1 or sy != 12) else SLATE)
    d.line((9, 8 + dy, 13, 8 + dy), fill=STEEL_SH)
    d.rectangle((8, 8 + dy, 23, 16 + dy), outline=INK)

    # Soft pale-bone smiling screen eyes & mouth (ZERO neon cyan!)
    if idx == 2:
        d.line((11, 11 + dy, 13, 11 + dy), fill=BONE_SH)
        d.line((18, 11 + dy, 20, 11 + dy), fill=BONE_SH)
        pset(f, 12, 11 + dy, BONE_HI)
        pset(f, 19, 11 + dy, BONE_HI)
    else:
        eye_col = BONE_HI if idx == 3 else BONE
        d.rectangle((11, 10 + dy, 13, 12 + dy), fill=eye_col)
        pset(f, 13, 12 + dy, BONE_SH)
        d.rectangle((18, 10 + dy, 20, 12 + dy), fill=eye_col)
        pset(f, 20, 12 + dy, BONE_SH)

    d.line((13, 14 + dy, 18, 14 + dy), fill=BONE)
    pset(f, 12, 13 + dy, BONE_SH)
    pset(f, 19, 13 + dy, BONE_SH)

    # Neck & dark-steel tuxedo shoulders
    d.rectangle((13, 21 + dy, 18, 22 + dy), fill=STEEL_SH)
    d.rectangle((8, 23 + dy, 23, 29 + dy), fill=SLATE)
    d.rectangle((7, 24 + dy, 24, 29 + dy), fill=SLATE)
    d.line((8, 23 + dy, 11, 23 + dy), fill=STEEL)
    d.line((7, 24 + dy, 7, 28 + dy), fill=STEEL)
    d.rectangle((21, 24 + dy, 24, 29 + dy), fill=CONCRETE)

    # Bone-white inner shirt V-front & lapels
    d.polygon([(12, 23 + dy), (19, 23 + dy), (16, 29 + dy), (15, 29 + dy)], fill=BONE)
    d.line((12, 23 + dy, 15, 29 + dy), fill=BONE_SH)
    d.line((11, 23 + dy, 14, 28 + dy), fill=STEEL_HI)
    d.line((20, 23 + dy, 17, 28 + dy), fill=STEEL_SH)

    # Aged ochre Karma button & moss chest LED
    pset(f, 15, 27 + dy, OCHRE_HI)
    pset(f, 16, 27 + dy, OCHRE)
    pset(f, 15, 28 + dy, OCHRE_SH)
    pset(f, 16, 28 + dy, OCHRE_DEEP)
    d.line((9, 26 + dy, 10, 26 + dy), fill=MOSS_HI if idx == 3 else MOSS)
    if idx == 3:
        pset(f, 9, 25 + dy, MOSS_HI)

    # Oxidized rust butler bowtie
    d.rectangle((11, 21 + dy, 14, 23 + dy), fill=RUST)
    pset(f, 11, 21 + dy, RUST_HI)
    pset(f, 12, 21 + dy, RUST_HI)
    pset(f, 11, 23 + dy, RUST_SH)
    d.rectangle((17, 21 + dy, 20, 23 + dy), fill=RUST)
    pset(f, 18, 21 + dy, RUST_HI)
    pset(f, 19, 21 + dy, RUST_HI)
    pset(f, 20, 23 + dy, RUST_SH)
    d.rectangle((15, 21 + dy, 16, 23 + dy), fill=RUST_SH)
    pset(f, 15, 21 + dy, RUST)
    pset(f, 14, 22 + dy, INK)
    pset(f, 17, 22 + dy, INK)

    outline_alpha(f, INK)

    # Dim aged-ochre animated antenna sparks
    if idx == 0:
        pset(f, 19, 1, OCHRE)
    elif idx == 1:
        draw_sparkle(f, 20, 2, OCHRE, core=BONE_HI)
        pset(f, 11, 1, OCHRE_SH)
    elif idx == 2:
        pset(f, 12, 2, OCHRE_SH)
        pset(f, 19, 3, OCHRE_HI)
    elif idx == 3:
        draw_sparkle(f, 12, 1, OCHRE, core=OCHRE_HI)
        pset(f, 19, 2, BONE_SH)

    return f


def make_alfred_sentinel_sheet() -> Path:
    sheet = Image.new("RGBA", (32 * 4, 32), T)
    for i in range(4):
        sheet.paste(_draw_alfred_sentinel_frame(i), (i * 32, 0))
    up = sheet.resize((sheet.width * 2, sheet.height * 2), Image.Resampling.NEAREST)
    out = OUT_DIR / "alfred-sentinel-sheet.png"
    up.save(out, format="PNG", optimize=True)
    return out


def main() -> None:
    for fn in (make_slug_byte_sheet, make_lantern_mote_sheet, make_alfred_sentinel_sheet):
        path = fn()
        im = Image.open(path)
        print(f"EXPORTED {path.relative_to(ROOT)}: {im.size} {im.mode} ({path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
