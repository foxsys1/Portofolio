#!/usr/bin/env python3
"""PURE RAIN WORLD OVERHAUL — Stage 1 Asset Generator & QA Suite.

Generates 34 deterministic zero-rainbow Rain World pixel-art UI assets into
/workspace/portfolio/public/assets/rw-ui/ (complementing karma-1..5.png created
via the pixelart MCP for 39 total Stage 1 assets), runs strict automated
palette/geometry/9-slice/seamless checks, and writes 2 composite QA contact
sheets:
  - /tmp/pure_rw_stage1_ui.png
  - /tmp/pure_rw_stage1_portrait.png
"""

from __future__ import annotations

import colorsys
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps

ROOT = Path("/workspace/portfolio")
OUT_DIR = ROOT / "public" / "assets" / "rw-ui"
OUT_DIR.mkdir(parents=True, exist_ok=True)

SRC_PORTRAIT = ROOT / "public" / "assets" / "yazid-portrait.webp"
KENNEY_IND = Path("/opt/data/tools/kenney-industrial/Tiles")
QA_UI_PATH = Path("/tmp/pure_rw_stage1_ui.png")
QA_PORTRAIT_PATH = Path("/tmp/pure_rw_stage1_portrait.png")


# ---------------------------------------------------------------------------
# Strict Zero-Rainbow Rain World Palette
# ---------------------------------------------------------------------------
def hex_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def hex_rgba(h: str, a: int = 255) -> tuple[int, int, int, int]:
    r, g, b = hex_rgb(h)
    return (r, g, b, a)


T = (0, 0, 0, 0)

# Dark Concrete Neutrals
D_VOID = hex_rgba("#0A0B0D")
D_DEEP = hex_rgba("#101216")
D_SURF = hex_rgba("#14161A")
D_CARD = hex_rgba("#1B1E24")
D_STEEL = hex_rgba("#262A32")
D_BEVEL = hex_rgba("#373C46")
D_MUTED = hex_rgba("#4B4653")
D_BORDER = hex_rgba("#6E6A78")
D_BEVEL_LT = hex_rgba("#8B8694")
D_GREY = hex_rgba("#A9A4B2")
D_BONE = hex_rgba("#EAE6DF")

# Light Overcast Neutrals
L_MIST = hex_rgba("#D7D2C7")
L_PARCH = hex_rgba("#E7E2D5")
L_CARD = hex_rgba("#EFEAE0")
L_HI = hex_rgba("#F6F3EC")
L_RECESS = hex_rgba("#CEC7B9")
L_RECESS_DP = hex_rgba("#B8B0A1")
L_MUTED = hex_rgba("#9E988E")
L_STONE_MD = hex_rgba("#7D776F")
L_BORDER = hex_rgba("#5C5751")
L_STONE_DP = hex_rgba("#3B3733")
L_INK = hex_rgba("#1A1918")

# Only 4 Muted Earthy Biome Accents (dark->light tonal ramps)
RUST_DP = hex_rgba("#4E2A22")
RUST_SH = hex_rgba("#733E32")
RUST_MD = hex_rgba("#A65D4B")
RUST_HI = hex_rgba("#BF725F")
RUST_LT = hex_rgba("#8A3F2E")

MOSS_DP = hex_rgba("#2E3B33")
MOSS_SH = hex_rgba("#4B5E51")
MOSS_MD = hex_rgba("#6F8776")
MOSS_HI = hex_rgba("#8CA392")
MOSS_LT = hex_rgba("#3E5948")

RAIN_DP = hex_rgba("#2B3842")
RAIN_SH = hex_rgba("#485C6B")
RAIN_MD = hex_rgba("#6A8496")
RAIN_HI = hex_rgba("#87A0B0")
RAIN_LT = hex_rgba("#3C5366")

OCHRE_DP = hex_rgba("#544225")
OCHRE_SH = hex_rgba("#7D6439")
OCHRE_MD = hex_rgba("#B8965A")
OCHRE_HI = hex_rgba("#D1B179")
OCHRE_LT = hex_rgba("#7D5D22")

BAYER_4X4 = (
    (0, 8, 2, 10),
    (12, 4, 14, 6),
    (3, 11, 1, 9),
    (15, 7, 13, 5),
)


# ---------------------------------------------------------------------------
# Strict Integer Pixel Primitives
# ---------------------------------------------------------------------------
def pset(img: Image.Image, x: int, y: int, col: tuple[int, int, int, int], wrap_x: bool = False) -> None:
    if wrap_x:
        x %= img.width
    if 0 <= x < img.width and 0 <= y < img.height:
        img.putpixel((x, y), col)


def pget(img: Image.Image, x: int, y: int, wrap_x: bool = False) -> tuple[int, int, int, int]:
    if wrap_x:
        x %= img.width
    if 0 <= x < img.width and 0 <= y < img.height:
        return img.getpixel((x, y))
    return T


def hline(img: Image.Image, x0: int, x1: int, y: int, col: tuple[int, int, int, int], wrap_x: bool = False) -> None:
    if x0 > x1:
        x0, x1 = x1, x0
    for x in range(x0, x1 + 1):
        pset(img, x, y, col, wrap_x=wrap_x)


def vline(img: Image.Image, x: int, y0: int, y1: int, col: tuple[int, int, int, int], wrap_x: bool = False) -> None:
    if y0 > y1:
        y0, y1 = y1, y0
    for y in range(y0, y1 + 1):
        pset(img, x, y, col, wrap_x=wrap_x)


def fill_rect(
    img: Image.Image, x0: int, y0: int, x1: int, y1: int, col: tuple[int, int, int, int], wrap_x: bool = False
) -> None:
    for y in range(y0, y1 + 1):
        hline(img, x0, x1, y, col, wrap_x=wrap_x)


def blend_over(img: Image.Image, x: int, y: int, col: tuple[int, int, int, int], wrap_x: bool = False) -> None:
    if wrap_x:
        x %= img.width
    if not (0 <= x < img.width and 0 <= y < img.height):
        return
    sr, sg, sb, sa = col
    if sa == 0:
        return
    if sa == 255:
        img.putpixel((x, y), col)
        return
    dr, dg, db, da = img.getpixel((x, y))
    a_s = sa / 255.0
    a_d = da / 255.0
    out_a = a_s + a_d * (1.0 - a_s)
    if out_a <= 1e-6:
        img.putpixel((x, y), T)
        return
    r = int(round((sr * a_s + dr * a_d * (1.0 - a_s)) / out_a))
    g = int(round((sg * a_s + dg * a_d * (1.0 - a_s)) / out_a))
    b = int(round((sb * a_s + db * a_d * (1.0 - a_s)) / out_a))
    img.putpixel((x, y), (r, g, b, int(round(out_a * 255))))


def save_png(img: Image.Image, name: str, mode: str | None = None) -> Path:
    if mode and img.mode != mode:
        img = img.convert(mode)
    path = OUT_DIR / name
    img.save(path, format="PNG", optimize=True)
    return path


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/workspace/portfolio/public/fonts/departure-mono/DepartureMono-Regular.woff2",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf",
    ]
    for p in candidates:
        if Path(p).exists():
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()


# ---------------------------------------------------------------------------
# A. 6 REAL 9-SLICE STRUCTURAL PANELS (48x48 RGBA, 16px corners, center transparent)
# ---------------------------------------------------------------------------
def _make_9slice_panel_base(
    outer: tuple[int, int, int, int],
    hi: tuple[int, int, int, int],
    mid: tuple[int, int, int, int],
    sh: tuple[int, int, int, int],
    inner: tuple[int, int, int, int],
    clasp_bg: tuple[int, int, int, int],
    clasp_hi: tuple[int, int, int, int],
    clasp_sh: tuple[int, int, int, int],
    rivet: tuple[int, int, int, int],
    recessed: bool = False,
    karma_accent: tuple[int, int, int, int] | None = None,
    karma_sh: tuple[int, int, int, int] | None = None,
    karma_pip: tuple[int, int, int, int] | None = None,
    lichen: tuple[int, int, int, int] | None = None,
) -> Image.Image:
    """Build a crisp 48x48 RGBA 9-slice panel modeled on Kenney Large #19/#13.

    Straight bands x in [16..31] (top/bottom) and y in [16..31] (left/right)
    are strictly uniform so CSS border-image stretch never distorts.
    center[16:32, 16:32] is 100% transparent.
    """
    S = 48
    img = Image.new("RGBA", (S, S), T)

    # 6px-thick structural border frame around transparent center (leaving outer 1px chamfer)
    # Row 0 / Col 0 = outer ink; Rows 1..4 = bevel body; Row 5 = inner ink/trim
    top_col = sh if recessed else hi
    bot_col = hi if recessed else sh
    top_sub = inner if recessed else mid
    bot_sub = mid if recessed else mid

    # Outer outline (chamfered 2px corners)
    hline(img, 2, S - 3, 0, outer)
    hline(img, 2, S - 3, S - 1, outer)
    vline(img, 0, 2, S - 3, outer)
    vline(img, S - 1, 2, S - 3, outer)
    # Chamfer diagonals
    for cx, cy in ((1, 1), (S - 2, 1), (1, S - 2), (S - 2, S - 2)):
        pset(img, cx, cy, outer)

    # Main raised/recessed frame ring (thickness 5px: layers 1..5)
    # Layer 1: primary directional bevel
    hline(img, 2, S - 3, 1, top_col)
    vline(img, 1, 2, S - 3, top_col)
    hline(img, 2, S - 3, S - 2, bot_col)
    vline(img, S - 2, 2, S - 3, bot_col)

    # Layer 2 & 3: concrete/stone mid body (strictly uniform along edges!)
    for d in (2, 3):
        hline(img, 2, S - 3, d, top_sub if d == 2 else mid)
        vline(img, d, 2, S - 3, top_sub if d == 2 else mid)
        hline(img, 2, S - 3, S - 1 - d, bot_sub if d == 2 else mid)
        vline(img, S - 1 - d, 2, S - 3, bot_sub if d == 2 else mid)

    # Layer 4: secondary inner bevel line
    in_hi = sh if recessed else (karma_pip if karma_accent else hi)
    in_sh = hi if recessed else (karma_sh if karma_accent else sh)
    hline(img, 4, S - 5, 4, sh if recessed else mid)
    vline(img, 4, 4, S - 5, sh if recessed else mid)
    hline(img, 4, S - 5, S - 5, bot_col if recessed else sh)
    vline(img, S - 5, 4, S - 5, bot_col if recessed else sh)

    # Layer 5: crisp inner rim separating frame from interior
    hline(img, 5, S - 6, 5, outer if not karma_accent else inner)
    vline(img, 5, 5, S - 6, outer if not karma_accent else inner)
    hline(img, 5, S - 6, S - 6, outer if not karma_accent else inner)
    vline(img, S - 6, 5, S - 6, outer if not karma_accent else inner)

    # Optional thin bone/dark accent rail along Layer 3 for Karma frame
    if karma_accent and karma_pip:
        hline(img, 10, S - 11, 2, karma_pip)
        hline(img, 10, S - 11, S - 3, karma_pip)
        vline(img, 2, 10, S - 11, karma_pip)
        vline(img, S - 3, 10, S - 11, karma_pip)
        hline(img, 10, S - 11, 3, karma_sh)
        hline(img, 10, S - 11, S - 4, karma_sh)
        vline(img, 3, 10, S - 11, karma_sh)
        vline(img, S - 4, 10, S - 11, karma_sh)

    # Corner clasps strictly inside the four 16x16 corner quadrants!
    def draw_corner_clasp(cx0: int, cy0: int, sx: int, sy: int) -> None:
        # sx, sy = +1 (left/top) or -1 (right/bottom)
        def pt(dx: int, dy: int, col: tuple[int, int, int, int]) -> None:
            pset(img, cx0 + dx * sx, cy0 + dy * sy, col)

        # Mitered bracket plate extending 10px along edges, 6px thick, plus inner corner step
        for d in range(2, 11):
            pt(d, 0, outer)
            pt(0, d, outer)
        # Bracket body fill (dx,dy in 1..4)
        for dy in range(1, 5):
            for dx in range(1, 10):
                if dx <= 9 and dy <= 4:
                    c = clasp_hi if (dy == 1 and dx < 9) else (clasp_sh if dy == 4 else clasp_bg)
                    pt(dx, dy, c)
        for dx in range(1, 5):
            for dy in range(1, 10):
                if dy <= 9 and dx <= 4:
                    c = clasp_hi if (dx == 1 and dy < 9) else (clasp_sh if dx == 4 else clasp_bg)
                    pt(dx, dy, c)
        # Re-seal chamfer outer corner pixels
        pt(0, 0, T)
        pt(1, 0, T)
        pt(0, 1, T)
        pt(1, 1, outer)
        pt(2, 0, outer)
        pt(0, 2, outer)

        # Inner corner lug (clean 45deg miter step)
        pt(5, 5, outer)
        pt(6, 5, outer)
        pt(5, 6, outer)
        pt(6, 6, clasp_sh)
        pt(7, 5, outer)
        pt(5, 7, outer)
        pt(7, 6, outer)
        pt(6, 7, outer)
        pt(4, 5, clasp_bg)
        pt(5, 4, clasp_bg)

        # Seam separating clasp from straight rail
        for d in range(1, 6):
            pt(10, d, outer)
            pt(d, 10, outer)

        # Tiny rivet or Karma ring pip
        if karma_accent and karma_pip:
            # 3x3 aged-ochre corner ring with bone glint
            for ry in (1, 2, 3):
                for rx in (1, 2, 3):
                    if rx == 2 and ry == 2:
                        pt(rx, ry, karma_pip)
                    elif rx in (1, 3) and ry in (1, 3):
                        pt(rx, ry, karma_sh)
                    else:
                        pt(rx, ry, karma_accent)
            # Ochre edge finial bars
            pt(7, 2, karma_accent)
            pt(8, 2, karma_sh)
            pt(2, 7, karma_accent)
            pt(2, 8, karma_sh)
        else:
            # Steel corner rivet with 1px specular glint
            pt(2, 2, outer)
            pt(3, 2, rivet)
            pt(2, 3, rivet)
            pt(3, 3, clasp_hi)
            # Side seam bolts inside corner quadrant
            pt(8, 2, rivet)
            pt(2, 8, rivet)

    draw_corner_clasp(0, 0, 1, 1)
    draw_corner_clasp(S - 1, 0, -1, 1)
    draw_corner_clasp(0, S - 1, 1, -1)
    draw_corner_clasp(S - 1, S - 1, -1, -1)

    # Subtle weathered stone notch & optional tiny lichen speck (inside corners only)
    if not recessed and not karma_accent:
        # Micro notch on top-left corner plate
        pset(img, 12, 1, outer)
        pset(img, 12, 2, sh)
        # Micro chip on bottom-right corner plate
        pset(img, S - 13, S - 2, outer)
        pset(img, S - 13, S - 3, hi)
        if lichen:
            pset(img, 6, 4, lichen)
            pset(img, 7, 4, lichen)
            pset(img, S - 7, S - 5, lichen)

    # Guarantee center[16:32, 16:32] and inner interior [6:42, 6:42] outside corner lugs are transparent
    for y in range(6, S - 6):
        for x in range(6, S - 6):
            # Keep only the small corner miter lug pixels inside 6..7
            in_tl = x <= 7 and y <= 7 and (x + y <= 13)
            in_tr = x >= S - 8 and y <= 7 and ((S - 1 - x) + y <= 13)
            in_bl = x <= 7 and y >= S - 8 and (x + (S - 1 - y) <= 13)
            in_br = x >= S - 8 and y >= S - 8 and ((S - 1 - x) + (S - 1 - y) <= 13)
            if not (in_tl or in_tr or in_bl or in_br):
                pset(img, x, y, T)

    # Hard guarantee on exact center slice
    fill_rect(img, 16, 16, 31, 31, T)
    return img


def make_panels() -> list[Path]:
    paths = []
    # 1. Dark weathered concrete
    paths.append(save_png(
        _make_9slice_panel_base(
            outer=D_VOID, hi=D_BORDER, mid=D_BEVEL, sh=D_CARD, inner=D_DEEP,
            clasp_bg=D_STEEL, clasp_hi=D_MUTED, clasp_sh=D_CARD, rivet=D_GREY,
            recessed=False, lichen=MOSS_MD,
        ),
        "panel-concrete-dark.png",
    ))
    # 2. Light Sky Islands overcast limestone
    paths.append(save_png(
        _make_9slice_panel_base(
            outer=L_STONE_DP, hi=L_HI, mid=L_RECESS, sh=L_STONE_MD, inner=L_BORDER,
            clasp_bg=L_RECESS_DP, clasp_hi=L_CARD, clasp_sh=L_STONE_MD, rivet=L_INK,
            recessed=False, lichen=MOSS_SH,
        ),
        "panel-concrete-light.png",
    ))
    # 3. Dark recessed inverted bevel
    paths.append(save_png(
        _make_9slice_panel_base(
            outer=D_VOID, hi=D_BORDER, mid=D_STEEL, sh=D_DEEP, inner=D_VOID,
            clasp_bg=D_CARD, clasp_hi=D_MUTED, clasp_sh=D_VOID, rivet=D_BORDER,
            recessed=True,
        ),
        "panel-recessed-dark.png",
    ))
    # 4. Light recessed inverted bevel
    paths.append(save_png(
        _make_9slice_panel_base(
            outer=L_BORDER, hi=L_HI, mid=L_RECESS, sh=L_STONE_MD, inner=L_MUTED,
            clasp_bg=L_RECESS_DP, clasp_hi=L_HI, clasp_sh=L_STONE_MD, rivet=L_BORDER,
            recessed=True,
        ),
        "panel-recessed-light.png",
    ))
    # 5. Dark monolithic Karma bone + aged ochre
    paths.append(save_png(
        _make_9slice_panel_base(
            outer=D_VOID, hi=D_BONE, mid=D_STEEL, sh=D_CARD, inner=D_VOID,
            clasp_bg=D_BEVEL, clasp_hi=OCHRE_HI, clasp_sh=OCHRE_DP, rivet=D_BONE,
            recessed=False, karma_accent=OCHRE_MD, karma_sh=OCHRE_SH, karma_pip=D_BONE,
        ),
        "panel-karma-dark.png",
    ))
    # 6. Light monolithic Karma frame
    paths.append(save_png(
        _make_9slice_panel_base(
            outer=L_INK, hi=L_HI, mid=L_RECESS_DP, sh=L_STONE_MD, inner=L_INK,
            clasp_bg=L_STONE_DP, clasp_hi=OCHRE_MD, clasp_sh=OCHRE_DP, rivet=L_CARD,
            recessed=False, karma_accent=OCHRE_LT, karma_sh=OCHRE_DP, karma_pip=L_CARD,
        ),
        "panel-karma-light.png",
    ))
    return paths


# ---------------------------------------------------------------------------
# B. 11 REAL 9-SLICE 3-STATE PIXEL BUTTONS (36x36 RGBA, 12px corners, FILL INCLUDED)
# ---------------------------------------------------------------------------
def _make_9slice_button(
    outline: tuple[int, int, int, int],
    face: tuple[int, int, int, int],
    face_alt: tuple[int, int, int, int],
    top_spec: tuple[int, int, int, int],
    bevel_side: tuple[int, int, int, int],
    extrude_dark: tuple[int, int, int, int],
    extrude_mid: tuple[int, int, int, int],
    corner_pip: tuple[int, int, int, int],
    state: str = "normal",  # "normal" | "hover" | "pressed"
    bracket_col: tuple[int, int, int, int] | None = None,
) -> Image.Image:
    """Create a 36x36 RGBA 3D extruded pixel RPG button with textured fill."""
    S = 36
    img = Image.new("RGBA", (S, S), T)

    is_pressed = state == "pressed"
    is_hover = state == "hover"

    y_top = 2 if is_pressed else 0
    y_bot = S - 1  # bottom always lands at S-1
    extrude_h = 0 if is_pressed else 3  # 2px extrude + 1px bottom outline collapse

    # Outer outline (1px chamfered corners)
    hline(img, 2, S - 3, y_top, outline)
    hline(img, 2, S - 3, y_bot, outline)
    vline(img, 0, y_top + 2, y_bot - 2, outline)
    vline(img, S - 1, y_top + 2, y_bot - 2, outline)
    for cx, cy in ((1, y_top + 1), (S - 2, y_top + 1), (1, y_bot - 1), (S - 2, y_bot - 1)):
        pset(img, cx, cy, outline)

    # Bottom 3D bevel extrusion (only when not pressed)
    face_y0 = y_top + 1
    face_y1 = y_bot - 1 - (2 if not is_pressed else 0)
    if not is_pressed:
        hline(img, 2, S - 3, y_bot - 1, extrude_dark)
        hline(img, 2, S - 3, y_bot - 2, extrude_mid)
        # Keep side outline crisp on extrusion rows
        pset(img, 1, y_bot - 2, extrude_dark)
        pset(img, S - 2, y_bot - 2, extrude_dark)
        # Soft inner corner tuck
        pset(img, 1, y_top + 2, outline)

    # Fill textured face with ultra-subtle uniform Bayer 4x4 concrete grain
    # (period 4 divides center width 12 cleanly -> seamless CSS border-image fill!)
    for y in range(face_y0, face_y1 + 1):
        for x in range(1, S - 1):
            if (x == 1 or x == S - 2) and (y == face_y0 or y == face_y1):
                continue
            b_val = BAYER_4X4[y & 3][x & 3]
            if is_pressed:
                col = face_alt if b_val >= 11 else face
            else:
                col = face_alt if (b_val in (3, 11, 14)) else face
            pset(img, x, y, col)

    # Inner bevel rim
    if is_pressed:
        # Pressed top inner shadow + subtle bottom catchlight lip
        hline(img, 2, S - 3, face_y0, extrude_dark)
        hline(img, 2, S - 3, face_y0 + 1, bevel_side)
        vline(img, 1, face_y0 + 1, face_y1 - 1, extrude_dark)
        vline(img, S - 2, face_y0 + 1, face_y1 - 1, bevel_side)
        hline(img, 2, S - 3, face_y1, top_spec)
    else:
        # Crisp 1px top specular highlight rim
        hline(img, 2, S - 3, face_y0, top_spec)
        # Secondary faint upper bevel on hover
        if is_hover:
            hline(img, 3, S - 4, face_y0 + 1, bevel_side)
        # Left/right side bevels
        vline(img, 1, face_y0 + 1, face_y1 - 1, bevel_side)
        vline(img, S - 2, face_y0 + 1, face_y1 - 1, extrude_mid)
        # Bottom edge of top face
        hline(img, 2, S - 3, face_y1, bevel_side)

    # Corner rivet pips strictly inside 12x12 corners
    pip_y_top = face_y0 + 2
    pip_y_bot = face_y1 - 2
    for px, py in ((3, pip_y_top), (S - 4, pip_y_top), (3, pip_y_bot), (S - 4, pip_y_bot)):
        pset(img, px, py, corner_pip)

    # Small recessed rivet shadow next to corner pips for crisp depth
    if not is_pressed:
        for px, py in ((4, pip_y_top + 1), (S - 5, pip_y_top + 1), (4, pip_y_bot - 1), (S - 5, pip_y_bot - 1)):
            pset(img, px, py, extrude_mid)

    # Crisp 1px Rain World bone/ink corner brackets on hover/active
    if bracket_col:
        # Top-left L
        hline(img, 2, 5, face_y0 + 1, bracket_col)
        vline(img, 2, face_y0 + 1, face_y0 + 4, bracket_col)
        # Top-right L
        hline(img, S - 6, S - 3, face_y0 + 1, bracket_col)
        vline(img, S - 3, face_y0 + 1, face_y0 + 4, bracket_col)
        # Bottom-left L
        hline(img, 2, 5, face_y1 - 1, bracket_col)
        vline(img, 2, face_y1 - 4, face_y1 - 1, bracket_col)
        # Bottom-right L
        hline(img, S - 6, S - 3, face_y1 - 1, bracket_col)
        vline(img, S - 3, face_y1 - 4, face_y1 - 1, bracket_col)

    # Guarantee chamfered corners clean
    pset(img, 0, y_top, T)
    pset(img, 1, y_top, T)
    pset(img, 0, y_top + 1, T)
    pset(img, S - 1, y_top, T)
    pset(img, S - 2, y_top, T)
    pset(img, S - 1, y_top + 1, T)
    pset(img, 0, y_bot, T)
    pset(img, 1, y_bot, T)
    pset(img, 0, y_bot - 1, T)
    pset(img, S - 1, y_bot, T)
    pset(img, S - 2, y_bot, T)
    pset(img, S - 1, y_bot - 1, T)
    return img


def make_buttons() -> list[Path]:
    specs = [
        # Dark stone 3-state
        ("btn-stone-normal.png", D_VOID, D_STEEL, hex_rgba("#2C3039"), D_BORDER, D_BEVEL, D_DEEP, D_CARD, D_GREY, "normal", None),
        ("btn-stone-hover.png", D_VOID, D_BEVEL, hex_rgba("#3F4550"), D_BONE, D_MUTED, D_CARD, D_STEEL, D_BONE, "hover", D_BONE),
        ("btn-stone-pressed.png", D_VOID, D_CARD, D_SURF, D_CARD, D_STEEL, D_VOID, D_DEEP, D_MUTED, "pressed", None),
        # Light overcast limestone 3-state
        ("btn-stone-light-normal.png", L_STONE_DP, L_PARCH, L_CARD, L_HI, L_RECESS, L_STONE_MD, L_MUTED, L_BORDER, "normal", None),
        ("btn-stone-light-hover.png", L_INK, L_CARD, L_HI, L_HI, L_PARCH, L_BORDER, L_STONE_MD, L_INK, "hover", L_INK),
        ("btn-stone-light-pressed.png", L_INK, L_RECESS, L_RECESS_DP, L_RECESS, L_MUTED, L_STONE_DP, L_STONE_MD, L_BORDER, "pressed", None),
        # Aged Karma ochre active button
        ("btn-ochre-active.png", D_VOID, OCHRE_MD, hex_rgba("#A8874F"), OCHRE_HI, OCHRE_SH, OCHRE_DP, OCHRE_SH, D_BONE, "hover", D_BONE),
        # Oxidized rust hazard button
        ("btn-rust-normal.png", D_VOID, RUST_MD, hex_rgba("#945040"), RUST_HI, RUST_SH, RUST_DP, RUST_SH, D_BONE, "normal", None),
        ("btn-rust-hover.png", D_VOID, hex_rgba("#B36653"), RUST_HI, D_BONE, RUST_MD, RUST_DP, RUST_SH, D_BONE, "hover", D_BONE),
        # Overcast moss positive CTA button
        ("btn-moss-normal.png", D_VOID, MOSS_MD, hex_rgba("#607667"), MOSS_HI, MOSS_SH, MOSS_DP, MOSS_SH, D_BONE, "normal", None),
        ("btn-moss-hover.png", D_VOID, hex_rgba("#7A9481"), MOSS_HI, D_BONE, MOSS_MD, MOSS_DP, MOSS_SH, D_BONE, "hover", D_BONE),
    ]
    paths = []
    for name, *args in specs:
        paths.append(save_png(_make_9slice_button(*args), name))
    return paths


# ---------------------------------------------------------------------------
# C. INVENTORY SLOTS, GROOVED BARS, SLIDER GEM, MASONRY TILES, PIPE DIVIDER
# ---------------------------------------------------------------------------
def _make_slot_inventory(
    outer: tuple[int, int, int, int],
    rim_tl: tuple[int, int, int, int],
    rim_br: tuple[int, int, int, int],
    well_shadow: tuple[int, int, int, int],
    well: tuple[int, int, int, int],
    pip: tuple[int, int, int, int],
) -> Image.Image:
    S = 24
    img = Image.new("RGBA", (S, S), well)
    # 1px chamfered outer outline
    hline(img, 1, S - 2, 0, outer)
    hline(img, 1, S - 2, S - 1, outer)
    vline(img, 0, 1, S - 2, outer)
    vline(img, S - 1, 1, S - 2, outer)
    for cx, cy in ((0, 0), (S - 1, 0), (0, S - 1), (S - 1, S - 1)):
        pset(img, cx, cy, T)
    # Recessed inner bevel (top-left dark, bottom-right catchlight)
    hline(img, 1, S - 2, 1, rim_tl)
    vline(img, 1, 1, S - 2, rim_tl)
    hline(img, 1, S - 2, S - 2, rim_br)
    vline(img, S - 2, 1, S - 2, rim_br)
    # Second inner recessed well shadow on top & left
    hline(img, 2, S - 3, 2, well_shadow)
    vline(img, 2, 2, S - 3, well_shadow)
    # Crisp corner notch pips inside 8x8 corners
    for px, py in ((2, 2), (S - 3, 2), (2, S - 3), (S - 3, S - 3)):
        pset(img, px, py, pip)
    # Very subtle well bottom-right highlight inside 8x8 corner
    pset(img, S - 3, S - 3, rim_br)
    return img


def _make_bar_housing(
    outer: tuple[int, int, int, int],
    cap_bg: tuple[int, int, int, int],
    cap_hi: tuple[int, int, int, int],
    cap_sh: tuple[int, int, int, int],
    well_bg: tuple[int, int, int, int],
    well_sh: tuple[int, int, int, int],
    tick: tuple[int, int, int, int],
    rivet: tuple[int, int, int, int],
) -> Image.Image:
    W, H = 48, 16
    img = Image.new("RGBA", (W, H), T)
    # Outer capsule frame (1px chamfer)
    hline(img, 1, W - 2, 0, outer)
    hline(img, 1, W - 2, H - 1, outer)
    vline(img, 0, 1, H - 2, outer)
    vline(img, W - 1, 1, H - 2, outer)
    # Top & bottom metallic rims
    hline(img, 1, W - 2, 1, cap_hi)
    hline(img, 1, W - 2, 2, cap_sh)
    hline(img, 1, W - 2, H - 3, cap_bg)
    hline(img, 1, W - 2, H - 2, cap_hi)
    # Recessed interior trough (y=3..12) — strictly uniform across [12:W-12] so 9-slice stretch never smears!
    fill_rect(img, 3, 3, W - 4, H - 4, well_bg)
    hline(img, 3, W - 4, 3, well_sh)
    hline(img, 3, W - 4, 4, well_sh)
    hline(img, 3, W - 4, H - 4, cap_bg)
    # Subtle fixed end-tick notches tucked strictly inside the 12px end-caps
    for x in (9, W - 10):
        pset(img, x, 5, tick)
        pset(img, x, 10, tick)
    # Riveted steel left & right end-caps (within 12px 9-slice ends)
    for x0 in (1, W - 6):
        fill_rect(img, x0, 1, x0 + 4, H - 2, cap_bg)
        hline(img, x0, x0 + 4, 1, cap_hi)
        hline(img, x0, x0 + 4, H - 2, cap_sh)
        # Inner seam
        seam_x = x0 + 4 if x0 == 1 else x0
        vline(img, seam_x, 2, H - 3, outer)
        # Rivets
        rx = x0 + 2
        pset(img, rx, 4, rivet)
        pset(img, rx, H - 5, rivet)
        pset(img, rx, 7, outer)
        pset(img, rx, 8, outer)
    # Subtle shoulder brackets inside end-caps (x=6..8 & W-9..W-7)
    vline(img, 6, 3, H - 4, well_sh)
    vline(img, W - 7, 3, H - 4, well_sh)
    pset(img, 7, 3, cap_sh)
    pset(img, 7, H - 4, cap_bg)
    pset(img, W - 8, 3, cap_sh)
    pset(img, W - 8, H - 4, cap_bg)
    return img


def _make_bar_fill(
    dp: tuple[int, int, int, int],
    sh: tuple[int, int, int, int],
    md: tuple[int, int, int, int],
    hi: tuple[int, int, int, int],
) -> Image.Image:
    W, H = 16, 10
    img = Image.new("RGBA", (W, H), md)
    hline(img, 0, W - 1, 0, dp)
    hline(img, 0, W - 1, 1, hi)  # crisp 1px specular strip
    hline(img, 0, W - 1, 2, md)
    for y in (3, 4, 5, 6):
        hline(img, 0, W - 1, y, md)
    hline(img, 0, W - 1, 7, sh)
    hline(img, 0, W - 1, 8, sh)
    hline(img, 0, W - 1, 9, dp)
    # Tileable 8px segmented cell notch (at x=7 and x=15 -> wraps cleanly)
    for sx in (7, 15):
        for y in range(1, 9):
            pset(img, sx, y, sh if y in (2, 3, 4, 5, 6) else dp)
        pset(img, (sx + 1) % W, 1, hi)
        pset(img, (sx + 1) % W, 2, hi)
    return img


def make_slider_gem_ochre() -> Image.Image:
    S = 16
    img = Image.new("RGBA", (S, S), T)
    cx, cy = 7.5, 7.5
    for y in range(S):
        for x in range(S):
            dist = abs(x - cx) + abs(y - cy)
            if dist <= 6.5:
                if dist >= 5.5:
                    col = D_VOID
                elif dist >= 4.5:
                    col = OCHRE_HI if (x + y < 14) else OCHRE_DP
                elif dist >= 3.0:
                    col = OCHRE_HI if (x < 7 and y < 7) else (OCHRE_SH if (x > 8 or y > 8) else OCHRE_MD)
                else:
                    # Inner bone glint facet
                    if x in (6, 7) and y in (5, 6):
                        col = D_BONE
                    elif x in (7, 8) and y in (7, 8):
                        col = OCHRE_MD
                    else:
                        col = OCHRE_HI if (x + y < 15) else OCHRE_SH
                pset(img, x, y, col)
    # Side diamond micro-lugs for industrial precision
    pset(img, 0, 7, D_VOID)
    pset(img, 0, 8, D_VOID)
    pset(img, 15, 7, D_VOID)
    pset(img, 15, 8, D_VOID)
    pset(img, 7, 0, D_VOID)
    pset(img, 8, 0, D_VOID)
    pset(img, 7, 15, D_VOID)
    pset(img, 8, 15, D_VOID)
    return img


def _make_tile_masonry(
    base: tuple[int, int, int, int],
    mortar: tuple[int, int, int, int],
    catch: tuple[int, int, int, int],
    speck: tuple[int, int, int, int],
    seed: int = 11,
) -> Image.Image:
    """64x64 seamlessly tileable ultra-subtle Rain World concrete masonry."""
    S = 64
    img = Image.new("RGBA", (S, S), base)
    rng = np.random.default_rng(seed)

    # Staggered ashlar blocks: 4 rows of 16px, each 32px wide offset by 16px
    row_h = 16
    for row in range(4):
        y = row * row_h
        offset = 16 if (row % 2 == 1) else 0
        # Horizontal thin mortar groove (wraps across x)
        hline(img, 0, S - 1, y, mortar, wrap_x=True)
        # Subtle catchlight right under groove (very low contrast)
        for x in range(S):
            if (x + row * 7) % 5 != 0:
                pset(img, x, (y + 1) % S, catch)
        # Vertical mortar joints
        for vx in (offset, (offset + 32) % S):
            for dy in range(row_h):
                pset(img, vx, (y + dy) % S, mortar)
            # Subtle adjacent catch
            for dy in range(2, row_h - 1):
                if dy % 3 != 0:
                    pset(img, (vx + 1) % S, (y + dy) % S, catch)
        # Subtle form-tie dimples in alternate blocks
        for bx in ((offset + 6) % S, (offset + 26) % S):
            pset(img, bx, (y + 8) % S, mortar)

    # Very subtle weathering specks (kept tiny and low-contrast so text reads effortlessly)
    for _ in range(28):
        px = int(rng.integers(0, S))
        py = int(rng.integers(0, S))
        pset(img, px, py, speck if rng.random() < 0.6 else catch)

    return img


def make_divider_pipe_chain() -> Image.Image:
    """128x16 seamlessly tileable X industrial pipe divider derived from
    actual CC0 Kenney Industrial tiles (tile_0108..tile_0111.png) with a
    central bone-white + aged-ochre Rain World Karma ring coupler.
    """
    W, H = 128, 16
    canvas = Image.new("RGBA", (W, H), T)

    # Load actual CC0 Kenney industrial pipe tiles (18x18 P mode -> RGBA)
    def load_repal_pipe(tile_num: int) -> Image.Image:
        src = Image.open(KENNEY_IND / f"tile_{tile_num:04d}.png").convert("RGBA")
        # Crop middle 16 rows (y=1..17) so tile height is exact 16px
        crop = src.crop((0, 1, 18, 17))
        out = Image.new("RGBA", crop.size, T)
        arr = np.array(crop)
        for y in range(crop.height):
            for x in range(crop.width):
                r, g, b, a = arr[y, x]
                if a < 128:
                    continue
                lum = 0.299 * r + 0.587 * g + 0.114 * b
                if lum < 75:
                    col = D_VOID
                elif lum < 115:
                    col = D_CARD
                elif lum < 150:
                    col = D_STEEL
                elif lum < 185:
                    col = D_MUTED
                elif lum < 215:
                    col = D_BORDER
                else:
                    col = D_GREY
                out.putpixel((x, y), col)
        return out

    t_left = load_repal_pipe(108)   # flange left cap
    t_mid = load_repal_pipe(109)    # straight ribbed pipe
    t_joint = load_repal_pipe(110)  # flanged center collar joint
    t_right = load_repal_pipe(111)  # flange right cap

    # Stitch seamlessly across 128px using exact Kenney pipe tile bodies
    # Background straight pipe run from x=0..127 (crop seamless center 16px of t_mid)
    pipe_seg = t_mid.crop((1, 0, 17, 16))
    for ox in range(0, W, 16):
        canvas.paste(pipe_seg, (ox, 0), pipe_seg)

    # Stamp Kenney flanged joints symmetrically at x=16 and x=94
    canvas.paste(t_joint, (16, 0), t_joint)
    canvas.paste(t_joint, (94, 0), t_joint)

    # Add subtle end-flange bolts mirrored at x=0 and x=W-1 for seamless X wrap
    left_cap = t_left.crop((2, 0, 10, 16))
    right_cap = t_right.crop((8, 0, 16, 16))
    canvas.paste(right_cap, (W - 8, 0), right_cap)
    canvas.paste(left_cap, (0, 0), left_cap)
    # Match exact x=0 and x=W-1 columns from straight pipe seam so wrap delta == 0
    for y in range(H):
        c_seam = pget(pipe_seg, 0, y)
        pset(canvas, 0, y, c_seam)
        pset(canvas, W - 1, y, c_seam)

    # Weathering rivets & subtle aged ochre pipe bands
    for bx in (42, 85):
        vline(canvas, bx, 3, 12, D_VOID)
        vline(canvas, bx + 1, 3, 12, OCHRE_SH)
        pset(canvas, bx + 1, 5, OCHRE_MD)
        pset(canvas, bx + 1, 6, OCHRE_HI)
        vline(canvas, bx + 2, 3, 12, D_VOID)

    # Center 14x14 bone-white + aged-ochre Rain World Karma ring coupler (x=57..70)
    cx, cy = 63.5, 7.5
    for y in range(H):
        for x in range(56, 72):
            dist = math.hypot(x - cx, y - cy)
            if dist <= 7.4:
                if dist >= 6.4:
                    pset(canvas, x, y, D_VOID)
                elif dist >= 5.3:
                    pset(canvas, x, y, OCHRE_MD if (x + y < 71) else OCHRE_SH)
                elif dist >= 4.0:
                    pset(canvas, x, y, D_BONE if y <= 8 else D_GREY)
                elif dist >= 2.8:
                    pset(canvas, x, y, D_VOID)
                elif dist >= 1.4:
                    pset(canvas, x, y, D_CARD)
                else:
                    pset(canvas, x, y, OCHRE_HI)

    # Micro cardinal ticks on center Karma ring
    pset(canvas, 63, 0, D_VOID)
    pset(canvas, 64, 0, D_VOID)
    pset(canvas, 63, 15, D_VOID)
    pset(canvas, 64, 15, D_VOID)
    return canvas


def make_slots_bars_tiles() -> list[Path]:
    paths = [
        save_png(_make_slot_inventory(D_VOID, D_DEEP, D_MUTED, D_VOID, D_DEEP, D_BORDER), "slot-inventory-dark.png"),
        save_png(_make_slot_inventory(L_BORDER, L_STONE_MD, L_HI, L_MUTED, L_RECESS, L_STONE_DP), "slot-inventory-light.png"),
        save_png(_make_bar_housing(D_VOID, D_STEEL, D_BORDER, D_CARD, D_DEEP, D_VOID, D_BEVEL, D_GREY), "bar-housing-dark.png"),
        save_png(_make_bar_housing(L_STONE_DP, L_RECESS_DP, L_HI, L_STONE_MD, L_RECESS, L_MUTED, L_STONE_MD, L_INK), "bar-housing-light.png"),
        save_png(_make_bar_fill(OCHRE_DP, OCHRE_SH, OCHRE_MD, OCHRE_HI), "bar-fill-ochre.png"),
        save_png(_make_bar_fill(MOSS_DP, MOSS_SH, MOSS_MD, MOSS_HI), "bar-fill-moss.png"),
        save_png(_make_bar_fill(RAIN_DP, RAIN_SH, RAIN_MD, RAIN_HI), "bar-fill-rain.png"),
        save_png(make_slider_gem_ochre(), "slider-gem-ochre.png"),
        save_png(
            _make_tile_masonry(
                base=hex_rgba("#14161A"),
                mortar=hex_rgba("#101216"),
                catch=hex_rgba("#191C22"),
                speck=hex_rgba("#1C1F26"),
                seed=19,
            ),
            "tile-masonry-dark.png",
        ),
        save_png(
            _make_tile_masonry(
                base=hex_rgba("#E7E2D5"),
                mortar=hex_rgba("#DFD9CB"),
                catch=hex_rgba("#ECE8DC"),
                speck=hex_rgba("#D8D2C5"),
                seed=29,
            ),
            "tile-masonry-light.png",
        ),
        save_png(make_divider_pipe_chain(), "divider-pipe-chain.png"),
    ]
    return paths


# ---------------------------------------------------------------------------
# D. CURSORS (24x24 RGBA) & SEAMLESS PARALLAX RUINS (640x240 RGBA)
# ---------------------------------------------------------------------------
def _apply_outline_4(img: Image.Image, outline: tuple[int, int, int, int]) -> Image.Image:
    out = img.copy()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            if pget(img, x, y)[3] == 0:
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    if pget(img, x + dx, y + dy)[3] > 0:
                        pset(out, x, y, outline)
                        break
    return out


def make_cursor_default() -> Image.Image:
    """24x24 stark bone-white Rain World spear cursor (hotspot 1,1). ZERO neon."""
    img = Image.new("RGBA", (24, 24), T)
    # Tapered spear tip pointing to (1,1) along 45deg diagonal
    tip_pixels = [
        # (x, y, col)
        (1, 1, D_BONE),
        (2, 1, D_BONE), (1, 2, D_BONE),
        (2, 2, D_BONE), (3, 2, D_BONE), (2, 3, D_GREY),
        (3, 3, D_BONE), (4, 3, D_BONE), (3, 4, D_GREY),
        (4, 4, D_BONE), (5, 4, D_BONE), (4, 5, D_GREY),
        (5, 5, D_BONE), (6, 5, D_GREY), (5, 6, D_MUTED),
        (6, 6, D_BONE), (7, 6, D_GREY), (6, 7, D_MUTED),
        (7, 7, D_GREY),
        # Spear cross-binding (aged ochre lashing wrap)
        (7, 8, OCHRE_SH), (8, 7, OCHRE_HI), (8, 8, OCHRE_MD),
        (9, 8, OCHRE_SH), (8, 9, OCHRE_DP),
        (9, 9, OCHRE_MD), (10, 9, OCHRE_HI), (9, 10, OCHRE_SH),
        # Slender dark-steel/bone shaft extending diagonally to (19,19)
        (10, 10, D_BONE), (11, 10, D_GREY), (10, 11, D_MUTED),
        (11, 11, D_BORDER), (12, 11, D_BONE), (11, 12, D_MUTED),
        (12, 12, D_BORDER), (13, 12, D_GREY), (12, 13, D_BEVEL),
        (13, 13, D_BORDER), (14, 13, D_GREY), (13, 14, D_BEVEL),
        (14, 14, D_MUTED), (15, 14, D_BORDER), (14, 15, D_STEEL),
        (15, 15, D_MUTED), (16, 15, D_BORDER), (15, 16, D_STEEL),
        (16, 16, D_MUTED), (17, 16, D_MUTED), (16, 17, D_STEEL),
        # Butt ochre pommel wrap
        (17, 17, OCHRE_MD), (18, 17, OCHRE_HI), (17, 18, OCHRE_SH),
        (18, 18, OCHRE_MD), (19, 18, OCHRE_SH), (18, 19, OCHRE_DP),
        (19, 19, D_GREY), (20, 20, D_MUTED),
    ]
    for x, y, c in tip_pixels:
        pset(img, x, y, c)
    return _apply_outline_4(img, D_VOID)


def make_cursor_pointer() -> Image.Image:
    """24x24 RPG gauntleted bone-white pointing hand with aged-ochre cuff (hotspot 5,1)."""
    # '.' transparent, 'B' bone, 'G' grey shade, 'M' muted, 'O' ochre mid, 'H' ochre hi, 'D' ochre deep
    art = [
        ".....B..................",
        "....BBG.................",
        "....BBG.................",
        "....BBG.................",
        "....BBG.................",
        "....BBG.................",
        "....BBGBB.BB.B..........",
        "....BBGBBGBBGBG.........",
        ".BB.BBBBBBBBBBG.........",
        ".BBBBBBBBBBBBGG.........",
        "..BBBBBBBBBBBGG.........",
        "..GBBBBBBBBBBG..........",
        "...GBBBBBBBBBG..........",
        "...GBBBBBBBBBG..........",
        "....GBBBBBBBBG..........",
        "....GMMMMMMMG...........",
        "....HOOOOOOOD...........",
        "....HOOHHOOOD...........",
        "....DDDDDDDDD...........",
        "........................",
    ]
    cmap = {"B": D_BONE, "G": D_GREY, "M": D_MUTED, "O": OCHRE_MD, "H": OCHRE_HI, "D": OCHRE_SH}
    img = Image.new("RGBA", (24, 24), T)
    for y, row in enumerate(art):
        for x, ch in enumerate(row):
            if ch in cmap:
                pset(img, x + 2, y + 1, cmap[ch])
    return _apply_outline_4(img, D_VOID)


def _draw_catenary(
    img: Image.Image, x0: int, y0: int, span: int, sag: float, col: tuple[int, int, int, int]
) -> None:
    for i in range(span + 1):
        t = i / max(1, span)
        y = int(round(y0 + 4.0 * sag * t * (1.0 - t)))
        blend_over(img, x0 + i, y, col, wrap_x=True)


def _make_parallax_ruins(dark: bool) -> Image.Image:
    """640x240 RGBA seamlessly tileable X Rain World distant megastructures."""
    W, H = 640, 240
    img = Image.new("RGBA", (W, H), T)

    if dark:
        far_col = hex_rgba("#14161A", 220)
        far_hi = hex_rgba("#1B1E24", 220)
        mid_col = hex_rgba("#1B1E24", 240)
        mid_hi = hex_rgba("#262A32", 240)
        mid_rim = hex_rgba("#373C46", 240)
        near_col = hex_rgba("#0E1014", 252)
        near_rim = hex_rgba("#262A32", 252)
        cable_col = hex_rgba("#4B4653", 170)
        rain_col = hex_rgba("#6A8496", 55)
        rain_hi = hex_rgba("#A9A4B2", 40)
        mist_col = hex_rgba("#0A0B0D")
        pip_a = OCHRE_MD
        pip_b = RUST_MD
    else:
        far_col = hex_rgba("#C5C0B4", 215)
        far_hi = hex_rgba("#CEC7B9", 215)
        mid_col = hex_rgba("#B0AA9E", 235)
        mid_hi = hex_rgba("#9E988E", 235)
        mid_rim = hex_rgba("#D7D2C7", 235)
        near_col = hex_rgba("#8C867B", 245)
        near_rim = hex_rgba("#7D776F", 245)
        cable_col = hex_rgba("#5C5751", 150)
        rain_col = hex_rgba("#6A8496", 48)
        rain_hi = hex_rgba("#5C5751", 34)
        mist_col = hex_rgba("#D7D2C7")
        pip_a = OCHRE_LT
        pip_b = RUST_LT

    # Layer 1: Towering distant Iterator megastructure silhouettes (wrap_x=True)
    far_towers = [
        (16, 48, 84, 192), (108, 22, 62, 218), (186, 62, 92, 178),
        (292, 34, 70, 206), (380, 16, 98, 224), (496, 52, 74, 188), (582, 38, 72, 202),
    ]
    for tx, ty, tw, th in far_towers:
        fill_rect(img, tx, ty, tx + tw - 1, H - 1, far_col, wrap_x=True)
        # Stepped superstructure cap
        fill_rect(img, tx + 8, ty - 10, tx + tw - 9, ty - 1, far_col, wrap_x=True)
        hline(img, tx, tx + tw - 1, ty, far_hi, wrap_x=True)
        # Faint vertical pilaster slits
        for sx in range(tx + 10, tx + tw - 8, 16):
            vline(img, sx, ty + 14, H - 40, far_hi, wrap_x=True)

    # Distant thin horizontal aqueduct bridge (spans full 640px cleanly)
    fill_rect(img, 0, 96, W - 1, 102, far_col, wrap_x=True)
    hline(img, 0, W - 1, 96, far_hi, wrap_x=True)

    # Layer 2: Mid-ground broken concrete aqueducts & industrial arches
    mid_blocks = [
        (0, 128, 118, 112), (144, 112, 88, 128), (264, 138, 122, 102),
        (414, 104, 108, 136), (548, 126, 92, 114),
    ]
    for bx, by, bw, bh in mid_blocks:
        fill_rect(img, bx, by, bx + bw - 1, H - 1, mid_col, wrap_x=True)
        hline(img, bx, bx + bw - 1, by, mid_rim, wrap_x=True)
        vline(img, bx, by, H - 1, mid_hi, wrap_x=True)
        # Horizontal poured-concrete slab seams
        for sy in range(by + 20, H - 18, 22):
            hline(img, bx + 2, bx + bw - 3, sy, mid_hi, wrap_x=True)
        # Arched drainage cutout
        if bw >= 92:
            ax0, ax1 = bx + bw // 2 - 14, bx + bw // 2 + 13
            for ay in range(by + 36, by + 76):
                for ax in range(ax0, ax1 + 1):
                    if ay >= by + 48 or math.hypot(ax - (bx + bw / 2 - 0.5), ay - (by + 48)) <= 13.5:
                        pset(img, ax, ay, far_col, wrap_x=True)

    # Connecting truss pipes between mid-ground blocks
    for px0, pw, py in ((112, 38, 134), (226, 46, 122), (380, 42, 142), (516, 40, 130)):
        fill_rect(img, px0, py, px0 + pw, py + 5, mid_hi, wrap_x=True)
        hline(img, px0, px0 + pw, py, mid_rim, wrap_x=True)

    # Layer 3: Hanging catenary cables (seamless across seam!)
    cables = [
        (40, 62, 160, 34), (190, 56, 185, 42), (370, 44, 175, 38), (535, 62, 145, 34),
        (10, 118, 210, 26), (260, 122, 195, 22), (480, 116, 170, 24),
    ]
    for cx0, cy0, span, sag in cables:
        _draw_catenary(img, cx0, cy0, span, sag, cable_col)

    # Layer 4: Sparse foreground silhouetted girder ribs
    for gx, gy, gw in ((76, 164, 52), (242, 176, 44), (456, 158, 60), (602, 172, 36)):
        fill_rect(img, gx, gy, gx + gw - 1, H - 1, near_col, wrap_x=True)
        hline(img, gx, gx + gw - 1, gy, near_rim, wrap_x=True)
        vline(img, gx, gy, H - 1, near_rim, wrap_x=True)

    # Only 4 tiny muted shelter status pips (ochre / rust — ZERO neon cyan/green!)
    pips = [(156, 132, pip_a), (318, 154, pip_b), (434, 124, pip_a), (590, 142, pip_b)]
    for px, py, pc in pips:
        pset(img, px, py, (pc[0], pc[1], pc[2], 210), wrap_x=True)
        pset(img, px + 1, py, (pc[0], pc[1], pc[2], 140), wrap_x=True)

    # Subtle diagonal pixel rain streaks (wrap_x=True)
    rng = np.random.default_rng(701 if dark else 709)
    for _ in range(110):
        rx = int(rng.integers(0, W))
        ry = int(rng.integers(0, H - 20))
        rlen = int(rng.integers(10, 26))
        rc = rain_col if rng.random() < 0.7 else rain_hi
        for i in range(rlen):
            blend_over(img, rx - i // 3, ry + i, rc, wrap_x=True)

    # Soft Bayer 4x4 dithered atmospheric mist fading up from bottom edge
    for y in range(H - 56, H):
        t = (y - (H - 56)) / 55.0
        for x in range(W):
            thresh = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16.0
            if t * 0.88 > thresh:
                alpha = int(round(min(1.0, (t - 0.15) * 0.95) * 210))
                if alpha > 0:
                    blend_over(img, x, y, (mist_col[0], mist_col[1], mist_col[2], alpha), wrap_x=True)

    return img


def make_cursors_and_parallax() -> list[Path]:
    return [
        save_png(make_cursor_default(), "cursor-default.png"),
        save_png(make_cursor_pointer(), "cursor-pointer.png"),
        save_png(_make_parallax_ruins(dark=True), "parallax-ruins-dark.png"),
        save_png(_make_parallax_ruins(dark=False), "parallax-ruins-light.png"),
    ]


# ---------------------------------------------------------------------------
# E. ZERO-RAINBOW RAIN WORLD SHELTER PORTRAITS (800x1040 RGB PNG)
# ---------------------------------------------------------------------------
def _make_bayer_grid(h: int, w: int, cell: int = 2) -> np.ndarray:
    b = np.array(BAYER_4X4, dtype=np.float32) / 16.0 - 0.5  # [-0.5, 0.4375]
    yy = (np.arange(h) // cell) % 4
    xx = (np.arange(w) // cell) % 4
    return b[yy[:, None], xx[None, :]]


def _build_shelter_alcove(w: int, h: int, warm: bool = False) -> Image.Image:
    """Architectural Rain World poured-concrete shelter alcove with engraved
    concentric Karma circle, side pipe shafts & fine falling pixel rain.
    """
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx = (xx - w * 0.5) / (w * 0.5)
    ny = (yy - h * 0.36) / (h * 0.58)
    dist = np.sqrt(nx * nx + ny * ny)

    # Base concrete wall gradient (vignetted deep void at edges)
    base = np.zeros((h, w, 3), dtype=np.float32)
    c_void = np.array(hex_rgb("#0A0B0D"), dtype=np.float32)
    c_wall = np.array(hex_rgb("#1B1E24"), dtype=np.float32)
    c_mid = np.array(hex_rgb("#262A32"), dtype=np.float32)
    radial = np.clip(1.0 - dist * 0.72, 0.0, 1.0) ** 1.35
    base = c_void + (c_mid - c_void) * radial[..., None] * 0.85

    # Warm amber/ochre shelter lantern glow behind/above Yazid (ONLY subtle earthy ochre!)
    if warm:
        lx, ly = w * 0.52, h * 0.34
        ldist = np.sqrt(((xx - lx) / (w * 0.56)) ** 2 + ((yy - ly) / (h * 0.48)) ** 2)
        lantern = np.exp(-(ldist ** 1.85) * 2.1)
        c_ochre_dp = np.array(hex_rgb("#7D6439"), dtype=np.float32)
        c_ochre = np.array(hex_rgb("#B8965A"), dtype=np.float32)
        glow_col = c_ochre_dp * 0.65 + c_ochre * 0.35 * lantern[..., None]
        base = base * (1.0 - lantern[..., None] * 0.58) + glow_col * (lantern[..., None] * 0.62)

    # Subtle poured-concrete grain
    rng = np.random.default_rng(104)
    grain = rng.normal(0.0, 3.2, size=(h, w, 1)).astype(np.float32)
    base = np.clip(base + grain, 0, 255)

    img = Image.fromarray(base.astype(np.uint8), "RGB").convert("RGBA")
    draw = ImageDraw.Draw(img)

    # Poured concrete ashlar slab seams & form-tie dimples
    seam_dark = (10, 11, 13, 135)
    seam_hi = (75, 70, 83, 62) if not warm else (184, 150, 90, 48)
    for idx, sy in enumerate(range(108, h, 132)):
        draw.line([(40, sy), (w - 40, sy)], fill=seam_dark, width=3)
        draw.line([(40, sy + 3), (w - 40, sy + 3)], fill=seam_hi, width=1)
        # Staggered vertical joints
        vx_list = [210, 590] if (idx % 2 == 0) else [340, 460]
        for vx in vx_list:
            draw.line([(vx, sy), (vx, min(h, sy + 132))], fill=seam_dark, width=2)
            draw.line([(vx + 2, sy + 2), (vx + 2, min(h, sy + 132))], fill=seam_hi, width=1)
        # Form-tie dimples
        for tx in (110, 290, 510, 690):
            draw.ellipse((tx - 4, sy + 60, tx + 4, sy + 68), fill=(10, 11, 13, 160), outline=seam_hi)

    # Vertical recessed alcove side pilasters & industrial conduits
    for px0, pw in ((0, 52), (w - 52, 52)):
        draw.rectangle([px0, 0, px0 + pw, h], fill=(14, 16, 20, 225))
        pipe_x = px0 + 20 if px0 == 0 else px0 + 18
        draw.rectangle([pipe_x, 0, pipe_x + 14, h], fill=(27, 30, 36, 255))
        draw.rectangle([pipe_x + 2, 0, pipe_x + 5, h], fill=(55, 60, 70, 255) if not warm else (112, 92, 58, 220))
        draw.line([(pipe_x, 0), (pipe_x, h)], fill=(10, 11, 13, 255), width=2)
        draw.line([(pipe_x + 14, 0), (pipe_x + 14, h)], fill=(10, 11, 13, 255), width=2)
        # Horizontal pipe clamps
        for cy in range(90, h, 180):
            draw.rectangle([pipe_x - 4, cy, pipe_x + 18, cy + 12], fill=(38, 42, 50, 255), outline=(10, 11, 13, 255))
            draw.line([(pipe_x - 3, cy + 2), (pipe_x + 17, cy + 2)], fill=(110, 106, 120, 180), width=1)

    # Monumental stone-engraved concentric Karma circle centered behind head/shoulders
    cx, cy = w // 2, int(h * 0.34)
    carve_sh = (10, 11, 13, 175)
    carve_hi = (75, 70, 83, 135) if not warm else (184, 150, 90, 155)
    carve_gold = (184, 150, 90, 82) if not warm else (209, 177, 121, 150)

    for r, w_px, col in (
        (274, 6, carve_sh),
        (271, 2, carve_hi),
        (244, 5, carve_sh),
        (241, 2, carve_gold),
        (206, 3, carve_sh),
        (204, 1, carve_hi),
    ):
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=col, width=w_px)

    # Subtle cardinal & intercardinal Karma engraving ticks
    for deg in range(0, 360, 45):
        rad = math.radians(deg)
        r0 = 224 if deg % 90 == 0 else 234
        r1 = 286 if deg % 90 == 0 else 264
        x0, y0 = cx + math.cos(rad) * r0, cy + math.sin(rad) * r0
        x1, y1 = cx + math.cos(rad) * r1, cy + math.sin(rad) * r1
        draw.line([(x0, y0), (x1, y1)], fill=carve_sh, width=5)
        draw.line([(x0, y0), (x1, y1)], fill=carve_gold if deg % 90 == 0 else carve_hi, width=2)

    # Delicate diagonal pixel rain streaks inside alcove haze
    rain_layer = Image.new("RGBA", (w, h), T)
    rd = ImageDraw.Draw(rain_layer)
    rrng = np.random.default_rng(512 if not warm else 519)
    for _ in range(135):
        rx = int(rrng.integers(48, w - 48))
        ry = int(rrng.integers(-40, h))
        rlen = int(rrng.integers(26, 78))
        rc = (106, 132, 150, 52) if not warm else (209, 177, 121, 36)
        if rrng.random() < 0.35:
            rc = (169, 164, 178, 44) if not warm else (234, 230, 223, 30)
        rd.line([(rx, ry), (rx - rlen // 4, ry + rlen)], fill=rc, width=1 if rrng.random() < 0.7 else 2)
    img = Image.alpha_composite(img, rain_layer)

    # Subtle bottom-edge mist anchor so portrait grounds into concrete shelter floor
    arr = np.array(img, dtype=np.float32)
    mist_t = np.clip((yy - h * 0.70) / (h * 0.30), 0.0, 1.0) ** 1.6
    arr[..., :3] = arr[..., :3] * (1.0 - mist_t[..., None] * 0.58) + c_void * (mist_t[..., None] * 0.58)
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGBA")


def _process_shelter_portrait(warm: bool = False) -> Image.Image:
    W, H = 800, 1040
    backdrop = _build_shelter_alcove(W, H, warm=warm)

    src = Image.open(SRC_PORTRAIT).convert("RGBA")
    bbox = src.getbbox()
    if bbox:
        src = src.crop(bbox)

    # Fit cleanly (~91% height) centered and anchored at bottom edge
    target_h = int(H * 0.91)
    scale = target_h / src.height
    target_w = int(round(src.width * scale))
    if target_w > int(W * 0.88):
        scale = (W * 0.88) / src.width
        target_w = int(round(src.width * scale))
        target_h = int(round(src.height * scale))
    src = src.resize((target_w, target_h), Image.Resampling.LANCZOS)

    layer = Image.new("RGBA", (W, H), T)
    ox = (W - target_w) // 2
    oy = H - target_h + 10
    layer.paste(src, (ox, oy), src)

    alpha = np.array(layer.getchannel("A"), dtype=np.float32)
    alpha_clean = np.clip((alpha - 36.0) / 176.0, 0.0, 1.0)
    alpha_u8 = (alpha_clean * 255.0).astype(np.uint8)
    sil = Image.fromarray(alpha_u8, "L")

    # Subtle ambient drop shadow behind subject onto concrete wall
    sh_mask = sil.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(14))
    sh_layer = Image.new("RGBA", (W, H), (10, 11, 13, 0))
    sh_layer.putalpha(Image.fromarray((np.array(sh_mask, dtype=np.float32) * 0.65).astype(np.uint8), "L"))
    backdrop = Image.alpha_composite(backdrop, sh_layer)

    # Soft directional rim glow hugging silhouette (restrained atmospheric, NO sticker aura!)
    glow_mask = sil.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(10))
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    right_w = np.clip((xx - W * 0.34) / (W * 0.48), 0.0, 1.0)
    glow_rgb = np.zeros((H, W, 3), dtype=np.float32)
    if not warm:
        c_left = np.array(hex_rgb("#4B4653"), dtype=np.float32)
        c_right = np.array(hex_rgb("#B8965A"), dtype=np.float32)
        glow_rgb = c_left * (1.0 - right_w[..., None]) + c_right * right_w[..., None]
        g_alpha = (np.array(glow_mask, dtype=np.float32) * 0.14).astype(np.uint8)
    else:
        c_left = np.array(hex_rgb("#7D6439"), dtype=np.float32)
        c_right = np.array(hex_rgb("#B8965A"), dtype=np.float32)
        glow_rgb = c_left * (1.0 - right_w[..., None]) + c_right * right_w[..., None]
        g_alpha = (np.array(glow_mask, dtype=np.float32) * 0.24).astype(np.uint8)
    glow_layer = Image.fromarray(np.concatenate([glow_rgb.astype(np.uint8), g_alpha[..., None]], axis=-1), "RGBA")
    backdrop = Image.alpha_composite(backdrop, glow_layer)

    # Face protection mask (so Yazid's likeness stays sharp & undistorted)
    face_dist = ((xx - W * 0.50) / 145.0) ** 2 + ((yy - H * 0.28) / 165.0) ** 2
    face_protect = np.exp(-face_dist * 1.55)

    # Build silhouette interior rim light (2-4px edge graze)
    sil_in = sil.filter(ImageFilter.MinFilter(7))
    inner_rim = np.clip((np.array(sil, dtype=np.float32) - np.array(sil_in, dtype=np.float32)) / 255.0, 0.0, 1.0)

    if not warm:
        # Rain World charcoal-concrete -> warm bone ramp with 2px Bayer 4x4 ordered dithering
        # Soft shoulder roll-off so white jacket preserves rich concrete folds & Bayer texture!
        gray_pil = ImageOps.grayscale(layer.convert("RGB"))
        gray_pil = ImageEnhance.Brightness(gray_pil).enhance(0.90)
        gray_pil = ImageEnhance.Contrast(gray_pil).enhance(1.10)
        gray_pil = ImageEnhance.Sharpness(gray_pil).enhance(1.22)
        g = np.array(gray_pil, dtype=np.float32) / 255.0
        # Gentle highlight compression + midtone protection for face clarity
        g_comp = np.where(g > 0.55, 0.55 + (g - 0.55) * 0.72, g)
        g = g_comp * (1.0 - 0.55 * face_protect) + np.clip(g * 1.04, 0.0, 1.0) * (0.55 * face_protect)
        g = np.clip(g, 0.0, 1.0)

        palette = np.array([
            hex_rgb("#0A0B0D"),
            hex_rgb("#1B1E24"),
            hex_rgb("#4B4653"),
            hex_rgb("#A9A4B2"),
            hex_rgb("#EAE6DF"),
        ], dtype=np.float32)
        stops = np.array([0.0, 0.22, 0.48, 0.76, 1.0], dtype=np.float32)

        # Continuous smooth ramp (for protected face & soft highlights)
        smooth_rgb = np.zeros((H, W, 3), dtype=np.float32)
        for ch in range(3):
            smooth_rgb[..., ch] = np.interp(g, stops, palette[:, ch])

        # Quantized 2px-cell Bayer 4x4 ordered dither across jacket/folds/shadows
        bayer = _make_bayer_grid(H, W, cell=2)
        dither_amt = 0.25 * (1.0 - 0.80 * face_protect)
        g_dith = np.clip(g + bayer * dither_amt, 0.0, 0.999)
        idx_f = g_dith * (len(palette) - 1)
        idx_q = np.clip(np.round(idx_f).astype(np.int32), 0, len(palette) - 1)
        dith_rgb = palette[idx_q]

        # Blend: face stays crisp continuous duotone, jacket/shadows carry iconic pixel Bayer texture
        dith_mix = np.clip(0.64 * (1.0 - 0.88 * face_protect) + 0.14 * (1.0 - g), 0.0, 0.76)
        out_rgb = smooth_rgb * (1.0 - dith_mix[..., None]) + dith_rgb * dith_mix[..., None]

        # Whisper-subtle aged ochre rim graze on right edge & cool stone rim on left
        rim_c = np.array(hex_rgb("#6E6A78"), dtype=np.float32) * (1.0 - right_w[..., None]) + \
                np.array(hex_rgb("#B8965A"), dtype=np.float32) * right_w[..., None]
        out_rgb = out_rgb * (1.0 - inner_rim[..., None] * 0.30) + rim_c * (inner_rim[..., None] * 0.30)
    else:
        # Hover state: warm lantern-lit natural-tone portrait inside SAME concrete alcove
        col_pil = ImageEnhance.Color(layer.convert("RGB")).enhance(1.04)
        col_pil = ImageEnhance.Contrast(col_pil).enhance(1.06)
        col_pil = ImageEnhance.Brightness(col_pil).enhance(0.92)
        col_pil = ImageEnhance.Sharpness(col_pil).enhance(1.14)
        c_arr = np.array(col_pil, dtype=np.float32)

        # Gentle highlight roll-off on jacket sleeves so natural folds hold cleanly
        high_t = np.clip((c_arr - 180.0) / 75.0, 0.0, 1.0)
        c_arr = c_arr - high_t * (c_arr - 180.0) * 0.32

        # Gentle warm amber/ochre lantern film grade (balanced, NOT yellow/orange blasted!)
        luma = (0.299 * c_arr[..., 0] + 0.587 * c_arr[..., 1] + 0.114 * c_arr[..., 2]) / 255.0
        warm_tint = np.array([1.05, 0.99, 0.90], dtype=np.float32)
        out_rgb = c_arr * warm_tint
        shadow_w = np.clip(1.0 - luma * 1.65, 0.0, 1.0)
        c_shadow = np.array(hex_rgb("#1E1915"), dtype=np.float32)
        out_rgb = out_rgb * (1.0 - shadow_w[..., None] * 0.24) + c_shadow * (shadow_w[..., None] * 0.24)

        # Subtle pixel-dither texture ONLY in deep jacket shadows
        bayer = _make_bayer_grid(H, W, cell=2)
        deep_sh = np.clip((0.36 - luma) / 0.36, 0.0, 1.0) * (1.0 - 0.9 * face_protect)
        out_rgb = out_rgb + (bayer * 18.0)[..., None] * deep_sh[..., None]

        # Soft warm ochre lantern rim light along right silhouette
        rim_c = np.array(hex_rgb("#B8965A"), dtype=np.float32) * (0.45 + 0.55 * right_w[..., None])
        out_rgb = out_rgb * (1.0 - inner_rim[..., None] * 0.28) + rim_c * (inner_rim[..., None] * 0.28)

    subject = Image.fromarray(
        np.concatenate([np.clip(out_rgb, 0, 255).astype(np.uint8), alpha_u8[..., None]], axis=-1),
        "RGBA",
    )
    backdrop = Image.alpha_composite(backdrop, subject)

    # Subtle bottom dark concrete vignette anchoring Yazid into the frame
    final_rgb = backdrop.convert("RGB")
    fd = ImageDraw.Draw(final_rgb)
    # Clean monolithic stepped shelter border (ZERO neon, ZERO comic ticks!)
    fd.rectangle([0, 0, W - 1, H - 1], outline=hex_rgb("#0A0B0D"), width=8)
    fd.rectangle([8, 8, W - 9, H - 9], outline=hex_rgb("#4B4653" if not warm else "#7D6439"), width=2)
    fd.rectangle([12, 12, W - 13, H - 13], outline=hex_rgb("#1B1E24" if not warm else "#544225"), width=1)
    tick_col = hex_rgb("#B8965A") if not warm else hex_rgb("#EAE6DF")
    for cx0, cy0, dx, dy in ((8, 8, 1, 1), (W - 9, 8, -1, 1), (8, H - 9, 1, -1), (W - 9, H - 9, -1, -1)):
        fd.line([(cx0, cy0), (cx0 + dx * 28, cy0)], fill=tick_col, width=3)
        fd.line([(cx0, cy0), (cx0, cy0 + dy * 28)], fill=tick_col, width=3)
    return final_rgb


def make_portraits() -> list[Path]:
    p1 = save_png(_process_shelter_portrait(warm=False), "yazid-shelter-portrait.png", mode="RGB")
    p2 = save_png(_process_shelter_portrait(warm=True), "yazid-shelter-warm.png", mode="RGB")
    return [p1, p2]


# ---------------------------------------------------------------------------
# F. 9-SLICE PREVIEW HELPER & AUTOMATED SELF-CHECKS
# ---------------------------------------------------------------------------
def render_9slice(src: Image.Image, target_w: int, target_h: int, slice_px: int, fill: bool = False) -> Image.Image:
    """Nearest-neighbor pixel-perfect CSS border-image 9-slice compositor."""
    sw, sh = src.size
    c = slice_px
    out = Image.new("RGBA", (target_w, target_h), T)

    # Corners (1:1 crisp)
    out.paste(src.crop((0, 0, c, c)), (0, 0))
    out.paste(src.crop((sw - c, 0, sw, c)), (target_w - c, 0))
    out.paste(src.crop((0, sh - c, c, sh)), (0, target_h - c))
    out.paste(src.crop((sw - c, sh - c, sw, sh)), (target_w - c, target_h - c))

    mw = target_w - 2 * c
    mh = target_h - 2 * c
    if mw > 0:
        top = src.crop((c, 0, sw - c, c)).resize((mw, c), Image.Resampling.NEAREST)
        bot = src.crop((c, sh - c, sw - c, sh)).resize((mw, c), Image.Resampling.NEAREST)
        out.paste(top, (c, 0))
        out.paste(bot, (c, target_h - c))
    if mh > 0:
        left = src.crop((0, c, c, sh - c)).resize((c, mh), Image.Resampling.NEAREST)
        right = src.crop((sw - c, c, sw, sh - c)).resize((c, mh), Image.Resampling.NEAREST)
        out.paste(left, (0, c))
        out.paste(right, (target_w - c, c))
    if fill and mw > 0 and mh > 0:
        cen = src.crop((c, c, sw - c, sh - c)).resize((mw, mh), Image.Resampling.NEAREST)
        out.paste(cen, (c, c))
    return out


def verify_all() -> dict:
    expected = {
        # Panels
        "panel-concrete-dark.png": ((48, 48), "RGBA"),
        "panel-concrete-light.png": ((48, 48), "RGBA"),
        "panel-recessed-dark.png": ((48, 48), "RGBA"),
        "panel-recessed-light.png": ((48, 48), "RGBA"),
        "panel-karma-dark.png": ((48, 48), "RGBA"),
        "panel-karma-light.png": ((48, 48), "RGBA"),
        # Buttons
        "btn-stone-normal.png": ((36, 36), "RGBA"),
        "btn-stone-hover.png": ((36, 36), "RGBA"),
        "btn-stone-pressed.png": ((36, 36), "RGBA"),
        "btn-stone-light-normal.png": ((36, 36), "RGBA"),
        "btn-stone-light-hover.png": ((36, 36), "RGBA"),
        "btn-stone-light-pressed.png": ((36, 36), "RGBA"),
        "btn-ochre-active.png": ((36, 36), "RGBA"),
        "btn-rust-normal.png": ((36, 36), "RGBA"),
        "btn-rust-hover.png": ((36, 36), "RGBA"),
        "btn-moss-normal.png": ((36, 36), "RGBA"),
        "btn-moss-hover.png": ((36, 36), "RGBA"),
        # Slots, Bars, Gem, Masonry, Divider
        "slot-inventory-dark.png": ((24, 24), "RGBA"),
        "slot-inventory-light.png": ((24, 24), "RGBA"),
        "bar-housing-dark.png": ((48, 16), "RGBA"),
        "bar-housing-light.png": ((48, 16), "RGBA"),
        "bar-fill-ochre.png": ((16, 10), "RGBA"),
        "bar-fill-moss.png": ((16, 10), "RGBA"),
        "bar-fill-rain.png": ((16, 10), "RGBA"),
        "slider-gem-ochre.png": ((16, 16), "RGBA"),
        "tile-masonry-dark.png": ((64, 64), "RGBA"),
        "tile-masonry-light.png": ((64, 64), "RGBA"),
        "divider-pipe-chain.png": ((128, 16), "RGBA"),
        # Karma glyphs (from pixelart MCP)
        "karma-1.png": ((48, 48), "RGBA"),
        "karma-2.png": ((48, 48), "RGBA"),
        "karma-3.png": ((48, 48), "RGBA"),
        "karma-4.png": ((48, 48), "RGBA"),
        "karma-5.png": ((48, 48), "RGBA"),
        # Cursors & Parallax
        "cursor-default.png": ((24, 24), "RGBA"),
        "cursor-pointer.png": ((24, 24), "RGBA"),
        "parallax-ruins-dark.png": ((640, 240), "RGBA"),
        "parallax-ruins-light.png": ((640, 240), "RGBA"),
        # Portraits
        "yazid-shelter-portrait.png": ((800, 1040), "RGB"),
        "yazid-shelter-warm.png": ((800, 1040), "RGB"),
    }

    errors: list[str] = []
    manifest: list[dict] = []

    for fname, (exp_size, exp_mode) in expected.items():
        path = OUT_DIR / fname
        if not path.exists():
            errors.append(f"MISSING: {fname}")
            continue
        im = Image.open(path)
        if im.size != exp_size:
            errors.append(f"SIZE MISMATCH {fname}: got {im.size}, expected {exp_size}")
        if im.mode != exp_mode:
            errors.append(f"MODE MISMATCH {fname}: got {im.mode}, expected {exp_mode}")
        arr = np.array(im.convert("RGBA"))

        # Panel center transparency check
        if fname.startswith("panel-"):
            max_a = int(arr[16:32, 16:32, 3].max())
            if max_a != 0:
                errors.append(f"PANEL CENTER NOT TRANSPARENT {fname}: max_a={max_a}")

        # Button interior fill & pressed top-shift check
        if fname.startswith("btn-"):
            min_a = int(arr[14:22, 14:22, 3].min())
            if min_a != 255:
                errors.append(f"BUTTON INTERIOR NOT OPAQUE {fname}: min_a={min_a}")
            if "pressed" in fname:
                top_max_a = int(arr[0:2, :, 3].max())
                if top_max_a != 0:
                    errors.append(f"PRESSED TOP 2 ROWS NOT TRANSPARENT {fname}: max_a={top_max_a}")

        # Zero-Rainbow / Zero-Neon HSV Audit (skip warm natural-color portrait)
        neon_count = 0
        if fname != "yazid-shelter-warm.png":
            vis = arr[arr[:, :, 3] > 32, :3]
            if len(vis) > 0:
                uniq = np.unique(vis.reshape(-1, 3), axis=0)
                for r, g, b in uniq:
                    h_deg, sat, val = colorsys.rgb_to_hsv(r / 255.0, g / 255.0, b / 255.0)
                    h_deg *= 360.0
                    is_neon_cyan = (170 <= h_deg <= 205 and sat > 0.55 and val > 0.60)
                    is_hot_pink_purple = (260 <= h_deg <= 345 and sat > 0.45 and val > 0.50)
                    is_banana_yellow = (48 <= h_deg <= 70 and sat > 0.62 and val > 0.72)
                    is_bright_mint = (135 <= h_deg <= 170 and sat > 0.48 and val > 0.65)
                    if is_neon_cyan or is_hot_pink_purple or is_banana_yellow or is_bright_mint:
                        neon_count += 1
                        errors.append(
                            f"NEON/RAINBOW VIOLATION {fname}: rgb=({r},{g},{b}) hsv=({h_deg:.1f},{sat:.2f},{val:.2f})"
                        )

        manifest.append({
            "name": fname,
            "size": f"{im.size[0]}x{im.size[1]}",
            "mode": im.mode,
            "bytes": path.stat().st_size,
            "neon_colors": neon_count,
        })

    # Seamless edge wrap metric for key tileables
    wrap_metrics = {}
    for wname in (
        "divider-pipe-chain.png",
        "bar-fill-ochre.png",
        "bar-fill-moss.png",
        "bar-fill-rain.png",
        "tile-masonry-dark.png",
        "tile-masonry-light.png",
        "parallax-ruins-dark.png",
        "parallax-ruins-light.png",
    ):
        arr = np.array(Image.open(OUT_DIR / wname).convert("RGBA"), dtype=np.float32)
        dx = float(np.abs(arr[:, 0, :] - arr[:, -1, :]).mean())
        wrap_metrics[wname] = round(dx, 2)
        if wname.startswith("tile-masonry-"):
            dy = float(np.abs(arr[0, :, :] - arr[-1, :, :]).mean())
            wrap_metrics[wname + " (Y)"] = round(dy, 2)

    print("=== AUTOMATED VERIFICATION ===")
    print(f"TOTAL ASSETS: {len(manifest)}/39")
    print("WRAP EDGE DELTAS (mean RGBA abs diff x=0 vs x=W-1):")
    for k, v in wrap_metrics.items():
        print(f"  {k}: {v}")
    if errors:
        print("FAILURES:")
        for e in errors:
            print("  ERROR:", e)
        raise SystemExit(1)
    print("ZERO-RAINBOW / 9-SLICE / DIMENSION / FILL AUDIT: PASS (0 errors)")
    return {"manifest": manifest, "wrap_metrics": wrap_metrics}


# ---------------------------------------------------------------------------
# G. 2 COMPOSITE QA CONTACT SHEETS
# ---------------------------------------------------------------------------
def build_qa_ui_sheet() -> Path:
    W, H = 1600, 1340
    sheet = Image.new("RGB", (W, H), hex_rgb("#0E1014"))
    draw = ImageDraw.Draw(sheet)
    f_title = load_font(18, bold=True)
    f_sec = load_font(14, bold=True)
    f_lbl = load_font(11, bold=False)

    # Top header bar
    draw.rectangle([0, 0, W, 48], fill=hex_rgb("#14161A"))
    draw.line([(0, 48), (W, 48)], fill=hex_rgb("#4B4653"), width=2)
    draw.text((24, 14), "PURE RAIN WORLD STAGE 1 — ZERO-RAINBOW PIXEL UI KIT (39 ASSETS)", fill=hex_rgb("#EAE6DF"), font=f_title)
    draw.text((W - 330, 17), "PALETTE: CONCRETE / BONE / 4 MUTED BIOMES", fill=hex_rgb("#B8965A"), font=f_lbl)

    def section_hdr(y: int, text: str) -> None:
        draw.rectangle([20, y, W - 20, y + 26], fill=hex_rgb("#1B1E24"), outline=hex_rgb("#373C46"))
        draw.text((30, y + 6), text, fill=hex_rgb("#EAE6DF"), font=f_sec)

    # --- SECTION 1: 6 REAL 9-SLICE STRUCTURAL PANELS ---
    section_hdr(64, "1. REAL 9-SLICE STRUCTURAL PANELS (48x48, 16px corners, center transparent) — 2x Native + Stretched 156x64")
    panels = [
        ("panel-concrete-dark.png", True),
        ("panel-concrete-light.png", False),
        ("panel-recessed-dark.png", True),
        ("panel-recessed-light.png", False),
        ("panel-karma-dark.png", True),
        ("panel-karma-light.png", False),
    ]
    for i, (name, is_dark) in enumerate(panels):
        col_i = i % 3
        row_i = i // 3
        x0 = 28 + col_i * 520
        y0 = 100 + row_i * 116
        bg = hex_rgb("#0A0B0D") if is_dark else hex_rgb("#D7D2C7")
        inner_bg = hex_rgb("#14161A") if is_dark else hex_rgb("#E7E2D5")
        txt = hex_rgb("#A9A4B2") if is_dark else hex_rgb("#1A1918")
        draw.rectangle([x0, y0, x0 + 500, y0 + 106], fill=bg, outline=hex_rgb("#373C46"))
        src = Image.open(OUT_DIR / name).convert("RGBA")
        # 2x native
        nat = src.resize((96, 96), Image.Resampling.NEAREST)
        sheet.paste(nat, (x0 + 8, y0 + 5), nat)
        # Stretched 9-slice preview over realistic surface
        draw.rectangle([x0 + 124, y0 + 18, x0 + 280, y0 + 82], fill=inner_bg)
        st = render_9slice(src, 156, 64, 16, fill=False)
        sheet.paste(st, (x0 + 124, y0 + 18), st)
        draw.text((x0 + 144, y0 + 44), "9-SLICE CARD", fill=txt, font=f_lbl)
        # Wide bar stretch
        draw.rectangle([x0 + 296, y0 + 28, x0 + 486, y0 + 72], fill=inner_bg)
        st2 = render_9slice(src, 190, 44, 16, fill=False)
        sheet.paste(st2, (x0 + 296, y0 + 28), st2)
        draw.text((x0 + 306, y0 + 86), name.replace(".png", ""), fill=txt, font=f_lbl)

    # --- SECTION 2: 11 REAL 9-SLICE 3-STATE PIXEL BUTTONS ---
    section_hdr(344, "2. REAL 9-SLICE 3-STATE PIXEL BUTTONS (36x36, 12px corners, textured fill included) — 2x Native + Stretched 136x38")
    buttons = [
        ("btn-stone-normal.png", "NORMAL", True, "#EAE6DF"),
        ("btn-stone-hover.png", "HOVER", True, "#EAE6DF"),
        ("btn-stone-pressed.png", "PRESSED", True, "#A9A4B2"),
        ("btn-stone-light-normal.png", "LIGHT NRM", False, "#1A1918"),
        ("btn-stone-light-hover.png", "LIGHT HOV", False, "#1A1918"),
        ("btn-stone-light-pressed.png", "LIGHT PRS", False, "#3B3733"),
        ("btn-ochre-active.png", "KARMA ACT", True, "#0A0B0D"),
        ("btn-rust-normal.png", "DANGER", True, "#EAE6DF"),
        ("btn-rust-hover.png", "DANGER HOV", True, "#EAE6DF"),
        ("btn-moss-normal.png", "RESTORE", True, "#EAE6DF"),
        ("btn-moss-hover.png", "RESTORE+", True, "#EAE6DF"),
    ]
    for i, (name, label, is_dark, tcol) in enumerate(buttons):
        col_i = i % 4
        row_i = i // 4
        x0 = 28 + col_i * 388
        y0 = 380 + row_i * 88
        bg = hex_rgb("#14161A") if is_dark else hex_rgb("#E7E2D5")
        draw.rectangle([x0, y0, x0 + 372, y0 + 78], fill=bg, outline=hex_rgb("#373C46"))
        src = Image.open(OUT_DIR / name).convert("RGBA")
        # 1.5x native (54x54)
        nat = src.resize((54, 54), Image.Resampling.NEAREST)
        sheet.paste(nat, (x0 + 10, y0 + 12), nat)
        # Stretched button
        btn_im = render_9slice(src, 140, 40, 12, fill=True)
        sheet.paste(btn_im, (x0 + 82, y0 + 14), btn_im)
        ty = y0 + 28 if "pressed" not in name else y0 + 30
        draw.text((x0 + 114, ty), label, fill=hex_rgb(tcol), font=f_lbl)
        draw.text((x0 + 82, y0 + 58), name.replace(".png", ""), fill=hex_rgb("#A9A4B2" if is_dark else "#4A4744"), font=f_lbl)

    # --- SECTION 3: SLOTS, GROOVED BARS, SLIDER GEM & CURSORS ---
    section_hdr(654, "3. INVENTORY SLOTS (24x24), GROOVED BARS (48x16 + 16x10 FILLS), SLIDER GEM (16x16) & CURSORS (24x24)")
    draw.rectangle([28, 690, W - 28, 846], fill=hex_rgb("#14161A"), outline=hex_rgb("#373C46"))

    # Slots
    for idx, (sname, is_dark, lbl, tcol) in enumerate([
        ("slot-inventory-dark.png", True, "PYTHON", "#EAE6DF"),
        ("slot-inventory-light.png", False, "GO API", "#1A1918"),
    ]):
        bx = 44 + idx * 240
        bg = hex_rgb("#0A0B0D") if is_dark else hex_rgb("#E7E2D5")
        draw.rectangle([bx, 704, bx + 224, 830], fill=bg, outline=hex_rgb("#373C46"))
        im = Image.open(OUT_DIR / sname).convert("RGBA")
        sheet.paste(im.resize((48, 48), Image.Resampling.NEAREST), (bx + 12, 718), im.resize((48, 48), Image.Resampling.NEAREST))
        pill = render_9slice(im, 128, 32, 8, fill=True)
        sheet.paste(pill, (bx + 76, 726), pill)
        draw.text((bx + 110, 736), lbl, fill=hex_rgb(tcol), font=f_lbl)
        draw.text((bx + 12, 796), sname.replace(".png", ""), fill=hex_rgb("#A9A4B2" if is_dark else "#4A4744"), font=f_lbl)

    # Grooved bars composited with all 3 tileable fills
    hx = 532
    draw.rectangle([hx, 704, hx + 540, 830], fill=hex_rgb("#0E1014"), outline=hex_rgb("#373C46"))
    h_dark = Image.open(OUT_DIR / "bar-housing-dark.png").convert("RGBA")
    h_light = Image.open(OUT_DIR / "bar-housing-light.png").convert("RGBA")
    fills = [
        ("bar-fill-ochre.png", h_dark, 0.78, "OCHRE (DARK)"),
        ("bar-fill-moss.png", h_dark, 0.64, "MOSS (DARK)"),
        ("bar-fill-rain.png", h_light, 0.56, "RAIN (LIGHT)"),
    ]
    gem = Image.open(OUT_DIR / "slider-gem-ochre.png").convert("RGBA")
    for fi, (fname, hous, pct, flbl) in enumerate(fills):
        by = 716 + fi * 36
        bar_w, bar_h = 312, 24
        # Stretched housing (2x height approx: use 1.5x or exact 12px end caps scaled 1.5)
        h_scaled = render_9slice(hous, bar_w, 16, 12, fill=True)
        f_tile = Image.open(OUT_DIR / fname).convert("RGBA")
        fill_w = int((bar_w - 16) * pct)
        for ox in range(0, fill_w, f_tile.width):
            seg = f_tile.crop((0, 0, min(f_tile.width, fill_w - ox), 10))
            h_scaled.paste(seg, (8 + ox, 3), seg)
        # Draw at 1x native and crisp vertical stretch to 24px height? Better crisp 1x or exact 2x!
        if fi == 0:
            # Show slider gem riding on Ochre bar!
            gx = 8 + fill_w - 8
            h_scaled.paste(gem, (gx, 0), gem)
        bar_2x = h_scaled.resize((bar_w, 24), Image.Resampling.NEAREST)
        sheet.paste(bar_2x, (hx + 16, by), bar_2x)
        draw.text((hx + 344, by + 6), flbl, fill=hex_rgb("#A9A4B2"), font=f_lbl)
    # Also show slider gem 3x zoomed
    sheet.paste(gem.resize((48, 48), Image.Resampling.NEAREST), (hx + 476, 748), gem.resize((48, 48), Image.Resampling.NEAREST))

    # Cursors (4x on dark & light checkerboards)
    cx0 = 1090
    draw.rectangle([cx0, 704, W - 44, 830], fill=hex_rgb("#1B1E24"), outline=hex_rgb("#373C46"))
    for ci, (cname, light_bg) in enumerate([
        ("cursor-default.png", False),
        ("cursor-pointer.png", False),
        ("cursor-default.png", True),
        ("cursor-pointer.png", True),
    ]):
        bx = cx0 + 18 + ci * 108
        by = 716
        for ry in range(0, 96, 12):
            for rx in range(0, 96, 12):
                odd = ((rx + ry) // 12) % 2 == 0
                c = (hex_rgb("#E7E2D5") if odd else hex_rgb("#CEC7B9")) if light_bg else (hex_rgb("#14161A") if odd else hex_rgb("#262A32"))
                draw.rectangle([bx + rx, by + ry, bx + rx + 11, by + ry + 11], fill=c)
        cur = Image.open(OUT_DIR / cname).convert("RGBA").resize((96, 96), Image.Resampling.NEAREST)
        sheet.paste(cur, (bx, by), cur)
        draw.text((bx, by + 98), cname.replace("cursor-", "").replace(".png", ""), fill=hex_rgb("#A9A4B2"), font=f_lbl)

    # --- SECTION 4: 5 KARMA GLYPHS (PIXELART MCP), PIPE DIVIDER & MASONRY TILES ---
    section_hdr(860, "4. KARMA RING GLYPHS (48x48 pixelart MCP), KENNEY INDUSTRIAL PIPE DIVIDER (128x16 tiled 3x) & MASONRY TILES (64x64)")
    draw.rectangle([28, 896, W - 28, 1084], fill=hex_rgb("#14161A"), outline=hex_rgb("#373C46"))

    # 5 Karma glyphs (2x on dark and 1.5x on light)
    for ki in range(1, 6):
        kx = 46 + (ki - 1) * 190
        g_im = Image.open(OUT_DIR / f"karma-{ki}.png").convert("RGBA")
        # Dark tile
        draw.rectangle([kx, 912, kx + 104, 1016], fill=hex_rgb("#0A0B0D"), outline=hex_rgb("#373C46"))
        g2 = g_im.resize((96, 96), Image.Resampling.NEAREST)
        sheet.paste(g2, (kx + 4, 916), g2)
        # Light tile next to it
        draw.rectangle([kx + 110, 912, kx + 180, 982], fill=hex_rgb("#E7E2D5"), outline=hex_rgb("#5C5751"))
        g15 = g_im.resize((60, 60), Image.Resampling.NEAREST)
        sheet.paste(g15, (kx + 115, 917), g15)
        draw.text((kx + 112, 992), f"KARMA {ki}", fill=hex_rgb("#B8965A"), font=f_lbl)

    # Masonry tiles (2x2 tiled preview each)
    for mi, (mname, mlbl) in enumerate([("tile-masonry-dark.png", "MASONRY DARK 2x2"), ("tile-masonry-light.png", "MASONRY LIGHT 2x2")]):
        mx = 1018 + mi * 268
        m_im = Image.open(OUT_DIR / mname).convert("RGBA")
        for ty in range(2):
            for tx in range(2):
                sheet.paste(m_im, (mx + tx * 64, 912 + ty * 64), m_im)
        draw.rectangle([mx, 912, mx + 128, 1040], outline=hex_rgb("#6E6A78"))
        draw.text((mx, 1048), mlbl, fill=hex_rgb("#A9A4B2"), font=f_lbl)

    # Pipe divider tiled 3x across (2x scale for crisp inspection)
    div_im = Image.open(OUT_DIR / "divider-pipe-chain.png").convert("RGBA")
    for rep in range(3):
        dx = 46 + rep * 256
        seg2 = div_im.resize((256, 32), Image.Resampling.NEAREST)
        sheet.paste(seg2, (dx, 1036), seg2)
    draw.text((826, 1046), "pipe-chain (3x @ 2x)", fill=hex_rgb("#A9A4B2"), font=f_lbl)

    # --- SECTION 5: SEAMLESS PARALLAX RUINS (tiled 2x horizontally!) ---
    section_hdr(1098, "5. SEAMLESS PARALLAX RUINS (640x240 tiled 2x horizontally — center dashed tick marks wrap seam)")
    for pi, (pname, bg_hex, lbl) in enumerate([
        ("parallax-ruins-dark.png", "#0A0B0D", "DARK RUINS (2x WRAP)"),
        ("parallax-ruins-light.png", "#D7D2C7", "LIGHT RUINS (2x WRAP)"),
    ]):
        px0 = 28 + pi * 784
        py0 = 1134
        pw_half = 376
        ph = 141
        bg_tile = Image.new("RGBA", (pw_half * 2, ph), hex_rgba(bg_hex))
        p_im = Image.open(OUT_DIR / pname).convert("RGBA").resize((pw_half, ph), Image.Resampling.NEAREST)
        bg_tile.paste(p_im, (0, 0), p_im)
        bg_tile.paste(p_im, (pw_half, 0), p_im)
        sheet.paste(bg_tile.convert("RGB"), (px0, py0))
        draw.rectangle([px0, py0, px0 + pw_half * 2, py0 + ph], outline=hex_rgb("#4B4653"))
        # Subtle top seam indicator tick
        draw.line([(px0 + pw_half, py0), (px0 + pw_half, py0 + 12)], fill=hex_rgb("#B8965A"), width=2)
        draw.text((px0, py0 + ph + 8), lbl, fill=hex_rgb("#A9A4B2"), font=f_lbl)

    # Bottom palette swatch bar verifying ZERO rainbow
    swatch_y = 1300
    swatches = [
        "#0A0B0D", "#14161A", "#1B1E24", "#262A32", "#373C46", "#4B4653", "#6E6A78", "#A9A4B2", "#EAE6DF",
        "#D7D2C7", "#E7E2D5", "#EFEAE0", "#CEC7B9", "#9E988E", "#5C5751", "#1A1918",
        "#A65D4B", "#6F8776", "#6A8496", "#B8965A",
    ]
    draw.text((28, swatch_y + 6), "STRICT PALETTE:", fill=hex_rgb("#A9A4B2"), font=f_lbl)
    for si, hx in enumerate(swatches):
        sx = 152 + si * 44
        draw.rectangle([sx, swatch_y, sx + 36, swatch_y + 24], fill=hex_rgb(hx), outline=hex_rgb("#373C46"))

    sheet.save(QA_UI_PATH, format="PNG", optimize=True)
    return QA_UI_PATH


def build_qa_portrait_sheet() -> Path:
    W, H = 1680, 1140
    sheet = Image.new("RGB", (W, H), hex_rgb("#0A0B0D"))
    draw = ImageDraw.Draw(sheet)
    f_title = load_font(18, bold=True)
    f_lbl = load_font(12, bold=False)

    draw.rectangle([0, 0, W, 48], fill=hex_rgb("#14161A"))
    draw.line([(0, 48), (W, 48)], fill=hex_rgb("#4B4653"), width=2)
    draw.text((24, 14), "PURE RAIN WORLD STAGE 1 — ZERO-RAINBOW SHELTER PORTRAITS (800x1040)", fill=hex_rgb("#EAE6DF"), font=f_title)
    draw.text((W - 410, 17), "DEFAULT (DITHERED BONE)  vs  HOVER (WARM LANTERN)", fill=hex_rgb("#B8965A"), font=f_lbl)

    p_dark = Image.open(OUT_DIR / "yazid-shelter-portrait.png").convert("RGB")
    p_warm = Image.open(OUT_DIR / "yazid-shelter-warm.png").convert("RGB")

    # Display side by side scaled cleanly to 660x858 + 1:1 face/edge zoom insets!
    dw, dh = 640, 832
    sheet.paste(p_dark.resize((dw, dh), Image.Resampling.LANCZOS), (28, 72))
    draw.rectangle([28, 72, 28 + dw, 72 + dh], outline=hex_rgb("#4B4653"), width=2)
    draw.text((28, 914), "yazid-shelter-portrait.png  (DEFAULT — concrete/bone ordered dither)", fill=hex_rgb("#EAE6DF"), font=f_lbl)

    sheet.paste(p_warm.resize((dw, dh), Image.Resampling.LANCZOS), (696, 72))
    draw.rectangle([696, 72, 696 + dw, 72 + dh], outline=hex_rgb("#7D6439"), width=2)
    draw.text((696, 914), "yazid-shelter-warm.png  (HOVER — warm lantern glow, zero rainbow)", fill=hex_rgb("#D1B179"), font=f_lbl)

    # Right column: 1:1 native zoom insets for face + shoulder dither/rim check
    ix = 1364
    face_box = (260, 150, 540, 430)
    f_d = p_dark.crop(face_box)
    f_w = p_warm.crop(face_box)
    sheet.paste(f_d, (ix, 72))
    draw.rectangle([ix, 72, ix + 280, 352], outline=hex_rgb("#6E6A78"), width=2)
    draw.text((ix, 358), "1:1 FACE INSET (DEFAULT)", fill=hex_rgb("#A9A4B2"), font=f_lbl)

    sheet.paste(f_w, (ix, 396))
    draw.rectangle([ix, 396, ix + 280, 676], outline=hex_rgb("#B8965A"), width=2)
    draw.text((ix, 682), "1:1 FACE INSET (WARM)", fill=hex_rgb("#D1B179"), font=f_lbl)

    # Dither detail inset (shaded sleeve, collar & arm dither)
    sh_box = (300, 680, 580, 880)
    sheet.paste(p_dark.crop(sh_box), (ix, 720))
    draw.rectangle([ix, 720, ix + 280, 920], outline=hex_rgb("#6E6A78"), width=2)
    draw.text((ix, 926), "1:1 DITHER + ALCOVE INSET", fill=hex_rgb("#A9A4B2"), font=f_lbl)

    # Extract dominant palette swatches from each portrait via median-cut quantization
    for idx, (im, lbl, sy) in enumerate([
        (p_dark, "DEFAULT DOMINANT SWATCHES (quantized 10):", 968),
        (p_warm, "WARM HOVER DOMINANT SWATCHES (quantized 10):", 1046),
    ]):
        q = im.quantize(colors=10, method=Image.Quantize.MEDIANCUT)
        pal = q.getpalette()[:30]
        draw.text((28, sy), lbl, fill=hex_rgb("#A9A4B2"), font=f_lbl)
        for ci in range(10):
            rgb = (pal[ci * 3], pal[ci * 3 + 1], pal[ci * 3 + 2])
            hx = f"#{rgb[0]:02X}{rgb[1]:02X}{rgb[2]:02X}"
            bx = 28 + ci * 130
            draw.rectangle([bx, sy + 20, bx + 114, sy + 52], fill=rgb, outline=hex_rgb("#373C46"))
            lum = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]
            draw.text((bx + 26, sy + 30), hx, fill=(10, 11, 13) if lum > 130 else (234, 230, 223), font=f_lbl)

    sheet.save(QA_PORTRAIT_PATH, format="PNG", optimize=True)
    return QA_PORTRAIT_PATH


def main() -> None:
    generated = []
    generated.extend(make_panels())
    generated.extend(make_buttons())
    generated.extend(make_slots_bars_tiles())
    generated.extend(make_cursors_and_parallax())
    generated.extend(make_portraits())
    print(f"GENERATED {len(generated)} assets in {OUT_DIR.relative_to(ROOT)}")

    res = verify_all()
    p_ui = build_qa_ui_sheet()
    p_port = build_qa_portrait_sheet()
    print(f"QA SHEET UI: {p_ui} ({p_ui.stat().st_size} bytes)")
    print(f"QA SHEET PORTRAIT: {p_port} ({p_port.stat().st_size} bytes)")

    print("\n=== ASSET MANIFEST ===")
    for item in res["manifest"]:
        print(f"  {item['name']:30s} {item['size']:>9s} {item['mode']:>4s} {item['bytes']:>7d} bytes")


if __name__ == "__main__":
    main()
