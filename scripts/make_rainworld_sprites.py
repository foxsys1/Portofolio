#!/usr/bin/env python3
"""Generate Rain World x Metroidvania animated horizontal pixel sprite sheets.

Outputs to public/assets/sprites/:
  - slug-byte-sheet.png       (768x96 RGBA = 8 frames x 96x96, upscaled 2x from 48x48)
  - lantern-mote-sheet.png    (256x64 RGBA = 4 frames x 64x64, upscaled 2x from 32x32)
  - alfred-sentinel-sheet.png (256x64 RGBA = 4 frames x 64x64, upscaled 2x from 32x32)
"""

from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path("/workspace/portfolio")
OUT_DIR = ROOT / "public" / "assets" / "sprites"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def hex_rgba(h: str, a: int = 255) -> tuple[int, int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)


T = (0, 0, 0, 0)
INK = hex_rgba("#050910")
VOID = hex_rgba("#09101A")
CONCRETE = hex_rgba("#17242B")
SLATE = hex_rgba("#1D2D35")
STEEL_SH = hex_rgba("#2D3B42")
STEEL = hex_rgba("#4D5E66")
STEEL_HI = hex_rgba("#6B808A")
BRONZE_SH = hex_rgba("#3A2D24")
BRONZE = hex_rgba("#5C493C")
BRONZE_HI = hex_rgba("#876D59")

BONE_HI = hex_rgba("#EEF4F6")
BONE = hex_rgba("#C8D6DA")
BONE_SH = hex_rgba("#9AB0B8")

CYAN_DEEP = hex_rgba("#08496B")
CYAN_SH = hex_rgba("#0E7AA8")
CYAN = hex_rgba("#34D5FF")
CYAN_HI = hex_rgba("#9CEEFF")

GOLD_DEEP = hex_rgba("#734A08")
GOLD_SH = hex_rgba("#B97A12")
GOLD = hex_rgba("#E6B83A")
GOLD_HI = hex_rgba("#FFE28A")

EMERALD_SH = hex_rgba("#227A54")
EMERALD = hex_rgba("#3EB489")
EMERALD_HI = hex_rgba("#83E3BD")

MOSS = hex_rgba("#B3BF26")
RUST_SH = hex_rgba("#8F3B1B")
RUST = hex_rgba("#D16236")
RUST_HI = hex_rgba("#F0926B")

CRIMSON_SH = hex_rgba("#991A2D")
CRIMSON = hex_rgba("#E6324B")
CRIMSON_HI = hex_rgba("#FF7D90")

SHADOW_ALPHA = (5, 9, 16, 105)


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
    if halo:
        pset(frame, px - 2, py, (52, 213, 255, 110))
        pset(frame, px + 2, py, (52, 213, 255, 110))
        pset(frame, px, py - 2, (230, 184, 58, 125))
        pset(frame, px, py + 2, (52, 213, 255, 110))
    d = ImageDraw.Draw(frame)
    d.rectangle((px - 1, py - 1, px + 1, py + 1), fill=CYAN)
    pset(frame, px, py, BONE_HI)
    pset(frame, px - 1, py - 1, CYAN_HI)
    pset(frame, px + 1, py + 1, CYAN_SH)


def draw_sparkle(frame: Image.Image, cx: int, cy: int, col: tuple[int, int, int, int], core: tuple[int, int, int, int] = BONE_HI) -> None:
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

    # Frame parameters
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
        arm_r = (29, 26, 34, 18)  # Raised waving paw!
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

    # Helper to draw a chunky tapered pixel tail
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
                d.ellipse((tx - r, ty - r, tx + r, ty + r), fill=BONE)
                if r >= 2:
                    pset(f, tx, ty + r, BONE_SH)
                    pset(f, tx - r + 1, ty - r + 1, BONE_HI)
                else:
                    pset(f, tx, ty - 1, BONE_HI)

    # 1. Tail behind body (except huddle wrap drawn in front later)
    if idx != 7:
        draw_tail(tail_pts)

    # 2. Legs
    for lx0, ly0, lx1, ly1 in legs:
        fy = min(42, ly1)
        d.line((lx0, ly0, lx1, fy), fill=BONE, width=4)
        d.line((lx0 + 1, ly0 + 1, lx1 + 1, fy), fill=BONE_SH, width=1)
        # Grounded foot pad clamped to y=42 (so 1px outline ends strictly at y=43 -> y=87..91)
        d.rectangle((lx1 - 1, fy - 1, lx1 + 3, fy), fill=BONE)
        pset(f, lx1 + 2, fy, BONE_SH)

    # 3. Torso (pear-shaped Slugcat body)
    if idx == 7:
        d.ellipse((bx - 9, by - 5, bx + 9, by + 9), fill=BONE)
        d.arc((bx - 8, by - 4, bx + 8, by + 8), start=180, end=330, fill=BONE_HI)
        d.ellipse((bx - 5, by + 2, bx + 8, by + 8), fill=BONE_SH)
        d.ellipse((bx - 7, by + 1, bx + 6, by + 7), fill=BONE)
    elif idx == 6:
        d.ellipse((bx - 7, by - 7, bx + 7, by + 10), fill=BONE)
        d.ellipse((bx - 5, by - 5, bx + 2, by + 6), fill=BONE_HI)
        d.arc((bx - 6, by - 6, bx + 7, by + 10), start=300, end=90, fill=BONE_SH)
    else:
        d.ellipse((bx - 6, by - 6, bx + 6, by + 11), fill=BONE)
        d.ellipse((bx - 4, by - 4, bx + 2, by + 7), fill=BONE_HI)
        d.arc((bx - 5, by - 5, bx + 6, by + 10), start=295, end=95, fill=BONE_SH)

    # 4. Left & right paws/arms
    ax0, ay0, ax1, ay1 = arm_l
    d.line((ax0, ay0, ax1, ay1), fill=BONE, width=3)
    d.ellipse((ax1 - 1, ay1 - 1, ax1 + 1, ay1 + 1), fill=BONE_HI)

    rx0, ry0, rx1, ry1 = arm_r
    d.line((rx0, ry0, rx1, ry1), fill=BONE, width=3)
    d.ellipse((rx1 - 1, ry1 - 1, rx1 + 1, ry1 + 1), fill=BONE_HI)

    # 5. Swept-back Slugcat ears (drawn behind head top)
    for ex0, ey0, ex1, ey1 in ears:
        d.line((ex0, ey0, ex1, ey1), fill=BONE, width=3)
        pset(f, ex1, ey1, BONE_HI)
        pset(f, ex0, ey0 + 1, BONE_SH)

    # 6. Head (roundedSlugcat dome)
    d.ellipse((hx - 7, hy - 6, hx + 7, hy + 6), fill=BONE)
    d.ellipse((hx - 5, hy - 5, hx + 3, hy + 1), fill=BONE_HI)
    d.arc((hx - 6, hy - 5, hx + 7, hy + 6), start=320, end=80, fill=BONE_SH)

    # 7. Glowing #34D5FF cyan eyes
    if eye_mode == "open":
        for ex in (hx - 2, hx + 4):
            d.rectangle((ex - 1, hy - 2, ex, hy + 1), fill=CYAN)
            pset(f, ex - 1, hy - 2, BONE_HI)
            pset(f, ex, hy + 1, CYAN_SH)
    elif eye_mode == "blink":
        for ex in (hx - 2, hx + 4):
            d.line((ex - 1, hy, ex + 1, hy), fill=CYAN_SH)
            pset(f, ex, hy, CYAN)
    elif eye_mode == "happy":
        # ^ ^ smiling cyan eyes
        for ex in (hx - 2, hx + 4):
            pset(f, ex - 1, hy, CYAN)
            pset(f, ex, hy - 1, CYAN_HI)
            pset(f, ex + 1, hy, CYAN)
    elif eye_mode == "peek":
        # Big glowing eyes peeking out of huddle
        for ex in (hx - 1, hx + 4):
            d.rectangle((ex - 1, hy - 1, ex, hy + 1), fill=CYAN)
            pset(f, ex - 1, hy - 1, BONE_HI)

    # Tiny soft nose pixel
    pset(f, hx + 2, hy + 2, BONE_SH)

    # 8. #D16236 rust-orange scarf & trailing fluttering tail
    sc_y = hy + 6
    d.rectangle((hx - 6, sc_y - 1, hx + 5, sc_y + 1), fill=RUST)
    d.line((hx - 5, sc_y - 1, hx + 4, sc_y - 1), fill=RUST_HI)
    d.line((hx - 5, sc_y + 1, hx + 4, sc_y + 1), fill=RUST_SH)
    for i in range(len(scarf_pts) - 1):
        d.line((scarf_pts[i], scarf_pts[i + 1]), fill=RUST, width=2)
        pset(f, scarf_pts[i][0], scarf_pts[i][1] - 1, RUST_HI)
    pset(f, scarf_pts[-1][0], scarf_pts[-1][1], RUST_SH)

    # 9. Huddle wrap tail drawn in front of belly for frame 7
    if idx == 7:
        draw_tail(tail_pts)

    # Apply crisp 1px #050910 outline around solid character sprite first
    outline_alpha(f, INK)

    # Floating glowing mini-pearl + celebratory sparkle (drawn AFTER outline so it stays luminous)
    draw_mini_pearl(f, pearl_pos[0], pearl_pos[1], halo=True)
    if idx == 6:
        draw_sparkle(f, 38, 13, GOLD, core=GOLD_HI)
        pset(f, 41, 18, CYAN_HI)

    # Soft translucent ground shadow at baseline y=44
    sh = Image.new("RGBA", (48, 48), T)
    draw_shadow_oval(sh, 24, 44, sh_rx)
    # Composite shadow UNDER sprite
    return Image.alpha_composite(sh, f)


def make_slug_byte_sheet() -> Path:
    sheet = Image.new("RGBA", (48 * 8, 48), T)
    for i in range(8):
        frame = _draw_slug_body_frame(i)
        sheet.paste(frame, (i * 48, 0))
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

    # Fluttering pixel wings (4 smooth wing angles)
    wing_dy = (-4, -1, 3, 0)[idx]
    wing_spread = (9, 11, 9, 10)[idx]

    # Left & right translucent-cyan moth/lumafly wings
    for side in (-1, 1):
        pts_hi = [
            (cx + side * 4, cy - 1),
            (cx + side * wing_spread, cy + wing_dy - 4),
            (cx + side * (wing_spread + 1), cy + wing_dy + 1),
            (cx + side * 5, cy + 2),
        ]
        d.polygon(pts_hi, fill=CYAN_HI)
        # Inner wing vein shading
        d.line((cx + side * 5, cy, cx + side * (wing_spread - 1), cy + wing_dy - 1), fill=CYAN)
        d.line((cx + side * 5, cy + 1, cx + side * (wing_spread - 2), cy + wing_dy + 1), fill=CYAN_SH)
        # Lower tiny winglet
        pts_lo = [
            (cx + side * 4, cy + 2),
            (cx + side * (wing_spread - 3), cy + 5 + wing_dy // 2),
            (cx + side * 4, cy + 5),
        ]
        d.polygon(pts_lo, fill=CYAN)

    # Overseer glowing cyan spirit orb core
    d.ellipse((cx - 5, cy - 5, cx + 5, cy + 5), fill=CYAN)
    d.ellipse((cx - 4, cy - 4, cx + 4, cy + 4), fill=CYAN_HI)
    d.ellipse((cx - 2, cy - 2, cx + 2, cy + 2), fill=BONE_HI)
    # Dark Overseer eye ring motif
    pset(f, cx - 2, cy, VOID)
    pset(f, cx + 2, cy, VOID)
    pset(f, cx, cy - 1, CYAN_HI)

    # Crisp 1px #050910 outline around wings & core
    outline_alpha(f, INK)

    # Soft bioluminescent cyan halo + rotating golden Karma halo pips (post-outline!)
    halo = Image.new("RGBA", (32, 32), T)
    hd = ImageDraw.Draw(halo)
    hd.ellipse((cx - 8, cy - 8, cx + 8, cy + 8), outline=(52, 213, 255, 85), width=1)
    # 4 orbiting Karma gold pips advancing 22.5 deg each frame
    import math
    for k in range(4):
        ang = (idx * 0.25 + k) * (math.tau / 4.0) + 0.3
        gx = int(round(cx + math.cos(ang) * 9.0))
        gy = int(round(cy + math.sin(ang) * 7.5))
        pset(halo, gx, gy, GOLD_HI if k % 2 == 0 else GOLD)
        pset(halo, gx, gy + 1, (230, 184, 58, 120))
    # Trailing pixel sparkles
    sp_coords = (
        [(10, 26), (22, 7)],
        [(12, 27), (20, 6)],
        [(14, 26), (23, 8)],
        [(11, 25), (19, 7)],
    )[idx]
    for sx, sy in sp_coords:
        pset(halo, sx, sy, CYAN_HI)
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

    # Brass antenna stem
    d.rectangle((15, 3 + dy, 16, 5 + dy), fill=BRONZE)
    pset(f, 15, 3 + dy, BRONZE_HI)
    # Antenna tip bulb (animates cyan/gold spark across frames)
    d.rectangle((14, 1 + dy, 17, 2 + dy), fill=GOLD if idx != 2 else CYAN)
    pset(f, 15, 1 + dy, BONE_HI)

    # Little oxidized bronze/rust side dials
    d.rectangle((4, 11 + dy, 5, 14 + dy), fill=RUST)
    pset(f, 4, 11 + dy, RUST_HI)
    pset(f, 4, 14 + dy, RUST_SH)
    d.rectangle((26, 11 + dy, 27, 14 + dy), fill=BRONZE)
    pset(f, 27, 11 + dy, BRONZE_HI)
    pset(f, 27, 14 + dy, BRONZE_SH)

    # Weathered Rain World / Soul Knight dungeon-stone CRT chassis
    d.rectangle((6, 6 + dy, 25, 20 + dy), fill=STEEL)
    for cx, cy in ((6, 6 + dy), (25, 6 + dy), (6, 20 + dy), (25, 20 + dy)):
        pset(f, cx, cy, T)
    # Top/left rain highlight & bottom/right shadow bevel
    d.line((7, 6 + dy, 24, 6 + dy), fill=STEEL_HI)
    d.line((6, 7 + dy, 6, 19 + dy), fill=STEEL_HI)
    d.rectangle((7, 18 + dy, 24, 19 + dy), fill=STEEL_SH)
    d.rectangle((23, 8 + dy, 24, 19 + dy), fill=STEEL_SH)
    d.line((7, 20 + dy, 24, 20 + dy), fill=CONCRETE)
    d.line((25, 7 + dy, 25, 19 + dy), fill=CONCRETE)

    # Bronze corner rivets on chassis
    for rx, ry in ((7, 7 + dy), (24, 7 + dy), (7, 19 + dy), (24, 19 + dy)):
        pset(f, rx, ry, BRONZE_HI if rx < 12 else BRONZE)
    # Moss speck on upper-left casing
    pset(f, 9, 6 + dy, MOSS)
    pset(f, 10, 6 + dy, EMERALD_SH)
    pset(f, 9, 7 + dy, MOSS)

    # Power LEDs on lower bezel
    pset(f, 22, 18 + dy, EMERALD_HI if idx == 3 else EMERALD)
    pset(f, 20, 18 + dy, CRIMSON if idx != 1 else GOLD)

    # Recessed dark visor screen
    d.rectangle((8, 8 + dy, 23, 16 + dy), fill=VOID)
    for sy in (10, 12, 14, 16):
        d.line((9, sy + dy, 22, sy + dy), fill=CONCRETE if (idx != 1 or sy != 12) else SLATE)
    d.line((9, 8 + dy, 13, 8 + dy), fill=STEEL_SH)
    d.rectangle((8, 8 + dy, 23, 16 + dy), outline=INK)

    # Animated glowing #34D5FF cyan visor eyes
    if idx == 2:
        # Friendly horizontal blink
        d.line((11, 11 + dy, 13, 11 + dy), fill=CYAN)
        d.line((18, 11 + dy, 20, 11 + dy), fill=CYAN)
        pset(f, 12, 11 + dy, CYAN_HI)
        pset(f, 19, 11 + dy, CYAN_HI)
    else:
        eye_col = CYAN_HI if idx == 3 else CYAN
        d.rectangle((11, 10 + dy, 13, 12 + dy), fill=eye_col)
        pset(f, 11, 10 + dy, BONE_HI)
        pset(f, 13, 12 + dy, CYAN_SH)
        d.rectangle((18, 10 + dy, 20, 12 + dy), fill=eye_col)
        pset(f, 18, 10 + dy, BONE_HI)
        pset(f, 20, 12 + dy, CYAN_SH)

    # Smiling pixel visor mouth
    d.line((13, 14 + dy, 18, 14 + dy), fill=CYAN)
    pset(f, 12, 13 + dy, CYAN_HI)
    pset(f, 19, 13 + dy, CYAN_HI)

    # Neck & iron tuxedo shoulders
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

    # Gold Karma button
    pset(f, 15, 27 + dy, GOLD_HI)
    pset(f, 16, 27 + dy, GOLD)
    pset(f, 15, 28 + dy, GOLD_SH)
    pset(f, 16, 28 + dy, GOLD_DEEP)
    # Emerald chest LED pulse (flares on frame 3!)
    d.line((9, 26 + dy, 10, 26 + dy), fill=EMERALD_HI if idx == 3 else EMERALD)
    if idx == 3:
        pset(f, 9, 25 + dy, (131, 227, 189, 255))

    # Wormgrass crimson butler bowtie
    d.rectangle((11, 21 + dy, 14, 23 + dy), fill=CRIMSON)
    pset(f, 11, 21 + dy, CRIMSON_HI)
    pset(f, 12, 21 + dy, CRIMSON_HI)
    pset(f, 11, 23 + dy, CRIMSON_SH)
    d.rectangle((17, 21 + dy, 20, 23 + dy), fill=CRIMSON)
    pset(f, 18, 21 + dy, CRIMSON_HI)
    pset(f, 19, 21 + dy, CRIMSON_HI)
    pset(f, 20, 23 + dy, CRIMSON_SH)
    d.rectangle((15, 21 + dy, 16, 23 + dy), fill=CRIMSON_SH)
    pset(f, 15, 21 + dy, CRIMSON)
    pset(f, 14, 22 + dy, INK)
    pset(f, 17, 22 + dy, INK)

    # Thick 1px #050910 outline
    outline_alpha(f, INK)

    # Floating animated antenna sparks (post-outline for crisp glow)
    if idx == 0:
        pset(f, 19, 1, GOLD)
    elif idx == 1:
        draw_sparkle(f, 20, 2, CYAN, core=BONE_HI)
        pset(f, 11, 1, GOLD_HI)
    elif idx == 2:
        pset(f, 12, 2, CYAN_HI)
        pset(f, 19, 3, GOLD_HI)
    elif idx == 3:
        draw_sparkle(f, 12, 1, GOLD, core=GOLD_HI)
        pset(f, 19, 2, CYAN_HI)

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
