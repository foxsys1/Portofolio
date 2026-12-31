#!/usr/bin/env python3
"""Build 4 bespoke Rain World x Metroidvania 3D voxel relics via Froxel v0.10.6.

Outputs:
  models/<name>.vox                        (source MagicaVoxel files)
  public/assets/models/<name>.glb          (glTF 2.0, colorAtlas + baked AO)
  public/assets/models/<name>.png          (512x512 path-traced dark poster)
  /tmp/stage_b_voxel_sheet.png             (2x2 QA composite contact sheet)
"""

from __future__ import annotations

import argparse
import json
import math
import struct
import subprocess
import sys
import time
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/workspace/portfolio")
MODELS_DIR = ROOT / "models"
OUT_DIR = ROOT / "public" / "assets" / "models"
SHEET_PATH = Path("/tmp/stage_b_voxel_sheet.png")
FROXEL_BIN = Path("/opt/data/.local/bin/froxel")

# Shared strict zero-rainbow Rain World palette.
# Neutrals, weathered bronze/brass, oxidized rust, overcast moss, soft rain-steel/mist, aged Karma ochre.
# Note: Froxel emission formula = (emission / 100) * power * 20 * color.
# Keeping emission 8..11 with power=1 produces quiet atmospheric glow without neon washout.
PALETTE_ENTRIES: list[dict[str, Any]] = [
    {"index": 1, "color": "#0A0B0D", "material": "diffuse"},
    {"index": 2, "color": "#14161A", "material": "diffuse"},
    {"index": 3, "color": "#1B1E24", "material": "diffuse"},
    {"index": 4, "color": "#262A32", "material": "diffuse"},
    {"index": 5, "color": "#373C46", "material": "diffuse"},
    {"index": 6, "color": "#4B4653", "material": "metal", "metallic": 0.55, "roughness": 0.48},
    {"index": 7, "color": "#6E6A78", "material": "metal", "metallic": 0.72, "roughness": 0.34},
    {"index": 8, "color": "#3B3227", "material": "metal", "metallic": 0.58, "roughness": 0.55},
    {"index": 9, "color": "#544225", "material": "metal", "metallic": 0.68, "roughness": 0.42},
    {"index": 10, "color": "#7D6439", "material": "metal", "metallic": 0.74, "roughness": 0.34},
    {"index": 11, "color": "#6A8496", "material": "emissive", "emission": 8, "power": 1},
    {"index": 12, "color": "#8DB2C2", "material": "emissive", "emission": 11, "power": 1},
    {"index": 13, "color": "#485C6B", "material": "diffuse"},
    {"index": 14, "color": "#B8965A", "material": "emissive", "emission": 8, "power": 1},
    {"index": 15, "color": "#D4B377", "material": "emissive", "emission": 11, "power": 1},
    {"index": 16, "color": "#9E7E46", "material": "metal", "metallic": 0.80, "roughness": 0.28},
    {"index": 17, "color": "#2E3B33", "material": "diffuse"},
    {"index": 18, "color": "#4B5E51", "material": "diffuse"},
    {"index": 19, "color": "#6F8776", "material": "diffuse"},
    {"index": 20, "color": "#8CA392", "material": "diffuse"},
    {"index": 21, "color": "#4E2A22", "material": "diffuse"},
    {"index": 22, "color": "#733E32", "material": "diffuse"},
    {"index": 23, "color": "#B8965A", "material": "diffuse"},
    {"index": 24, "color": "#9E7256", "material": "diffuse"},
    {"index": 25, "color": "#734A38", "material": "diffuse"},
    {"index": 26, "color": "#6B3529", "material": "diffuse"},
    {"index": 27, "color": "#A65D4B", "material": "diffuse"},
    {"index": 28, "color": "#A9A4B2", "material": "diffuse"},
    {"index": 29, "color": "#EAE6DF", "material": "diffuse"},
    {"index": 30, "color": "#14161A", "material": "metal", "metallic": 0.35, "roughness": 0.38},
    {"index": 31, "color": "#262A32", "material": "metal", "metallic": 0.40, "roughness": 0.32},
    {"index": 32, "color": "#0E1014", "material": "diffuse"},
    {"index": 33, "color": "#EAE6DF", "material": "emissive", "emission": 9, "power": 1},
]

# Palette index aliases
OBS = 1
BASALT = 2
CONC_DARK = 3
CONC_MID = 4
CONC_LT = 5
STEEL = 6
STEEL_LT = 7
BRZ_DARK = 8
BRZ = 9
BRZ_LT = 10
CYAN = 11
CYAN_BR = 12
TEAL = 13
GOLD_EM = 14
GOLD_BR = 15
GOLD_MET = 16
MOSS_DK = 17
EMERALD = 18
MOSS_MID = 19
MOSS_BR = 20
RUST_DK = 21
RUST = 22
SAND_LT = 23
SAND_MID = 24
SAND_DK = 25
CRIM_DK = 26
CRIM = 27
BONE_SH = 28
BONE = 29
OBSK = 30
OBSK_HI = 31
CRT_WELL = 32
BONE_EM = 33


def op(tool: str, **kwargs: Any) -> dict[str, Any]:
    return {"tool": tool, "arguments": kwargs}


def box(x0: int, y0: int, z0: int, x1: int, y1: int, z1: int, pal: int, **kw: Any) -> dict[str, Any]:
    return op("fill_box", x0=x0, y0=y0, z0=z0, x1=x1, y1=y1, z1=z1, palette=pal, **kw)


def rbox(x0: int, y0: int, z0: int, x1: int, y1: int, z1: int, r: float, pal: int, **kw: Any) -> dict[str, Any]:
    return op("fill_rounded_box", x0=x0, y0=y0, z0=z0, x1=x1, y1=y1, z1=z1, radius=r, palette=pal, **kw)


def ellip(x0: int, y0: int, z0: int, x1: int, y1: int, z1: int, pal: int, **kw: Any) -> dict[str, Any]:
    return op("fill_ellipsoid", x0=x0, y0=y0, z0=z0, x1=x1, y1=y1, z1=z1, palette=pal, **kw)


def carve_box(x0: int, y0: int, z0: int, x1: int, y1: int, z1: int) -> dict[str, Any]:
    return op("carve", shape="box", x0=x0, y0=y0, z0=z0, x1=x1, y1=y1, z1=z1)


def carve_ellip(x0: int, y0: int, z0: int, x1: int, y1: int, z1: int) -> dict[str, Any]:
    return op("carve", shape="ellipsoid", x0=x0, y0=y0, z0=z0, x1=x1, y1=y1, z1=z1)


def ring_points_xy(cx: float, cy: float, cz: float, rx: float, ry: float, steps: int = 24) -> list[list[float]]:
    pts = []
    for i in range(steps + 1):
        a = 2.0 * math.pi * i / steps
        pts.append([round(cx + rx * math.cos(a), 2), round(cy + ry * math.sin(a), 2), round(cz, 2)])
    return pts


def ring_points_xz(cx: float, cy: float, cz: float, rx: float, rz: float, steps: int = 24) -> list[list[float]]:
    pts = []
    for i in range(steps + 1):
        a = 2.0 * math.pi * i / steps
        pts.append([round(cx + rx * math.cos(a), 2), round(cy, 2), round(cz + rz * math.sin(a), 2)])
    return pts


def build_shelter_homelab() -> list[dict[str, Any]]:
    """Rain World concrete shelter arch with moss/vines, twin glowing laptops, BGP arc, Karma halo."""
    ops: list[dict[str, Any]] = [op("set_palette", entries=PALETTE_ENTRIES)]

    # 1. Clean stepped weathered concrete shelter platform (x: 4..44, y: 4..32, z: 0..5)
    ops += [
        rbox(4, 4, 0, 44, 32, 1, 1.5, BASALT),
        rbox(5, 5, 2, 43, 31, 3, 1.0, CONC_DARK),
        rbox(5, 5, 4, 43, 31, 5, 0.8, CONC_MID),
        # Front glowing cyan step strip
        box(16, 5, 4, 32, 5, 4, CYAN),
        box(22, 5, 4, 26, 5, 4, CYAN_BR),
        # Bronze corner bollards
        box(5, 5, 4, 7, 7, 6, BRZ),
        box(41, 5, 4, 43, 7, 6, BRZ),
        box(5, 29, 4, 7, 31, 6, BRZ),
        box(41, 29, 4, 43, 31, 6, BRZ),
        # Floor deck inlay
        box(8, 8, 5, 40, 27, 5, CONC_DARK),
        box(22, 8, 5, 26, 26, 5, STEEL),
    ]

    # 2. Thick Rain World industrial concrete shelter vault archway (y: 16..30, z: 5..34)
    ops += [
        rbox(6, 17, 5, 42, 30, 34, 2.5, CONC_MID),
        # Crown coping trim in lighter concrete for readable silhouette
        box(5, 16, 30, 43, 31, 34, CONC_LT),
        box(7, 16, 34, 41, 30, 35, CONC_MID),
        # Deep rear bunker wall
        box(10, 28, 6, 38, 31, 29, CONC_DARK),
        # Carve vaulted arch opening
        carve_box(12, 14, 6, 36, 26, 20),
        carve_ellip(12, 14, 12, 36, 26, 29),
        # Dark recessed shelter back wall + subtle glowing Rain World shelter symbol
        box(13, 27, 6, 35, 27, 25, BASALT),
        op("set_voxels", cells=[
            [24, 26, 21, CYAN], [23, 26, 20, CYAN], [25, 26, 20, CYAN],
            [22, 26, 19, TEAL], [26, 26, 19, TEAL],
            [22, 26, 18, CYAN], [26, 26, 18, CYAN],
            [23, 26, 17, CYAN], [25, 26, 17, CYAN], [24, 26, 17, CYAN_BR],
        ]),
        # Inner steel arch ribs & front pier buttresses
        box(11, 16, 6, 12, 18, 24, STEEL_LT),
        box(36, 16, 6, 37, 18, 24, STEEL_LT),
        box(6, 14, 5, 11, 17, 22, CONC_LT),
        box(37, 14, 5, 42, 17, 22, CONC_LT),
        box(5, 13, 5, 11, 16, 9, STEEL),
        box(37, 13, 5, 43, 16, 9, STEEL),
        # Side architectural recessed slots so the side face has rich industrial detail
        box(42, 20, 12, 42, 26, 22, CONC_DARK),
        box(42, 22, 14, 42, 24, 20, STEEL),
        box(6, 20, 12, 6, 26, 22, CONC_DARK),
        # Hazard-rust industrial conduit pipe on left pier
        op("fill_tube", points=[[7.5, 13, 6], [7.5, 13, 27], [10.5, 15, 30]], radius=1.1, palette=RUST, caps="flat"),
        box(6, 12, 14, 9, 14, 14, BRZ_LT),
        box(6, 12, 22, 9, 14, 22, BRZ_LT),
        # Right pier bronze junction box + tiny status lamps
        box(38, 13, 13, 41, 14, 19, BRZ),
        box(39, 12, 15, 40, 12, 16, GOLD_EM),
        box(39, 12, 17, 39, 12, 17, EMERALD),
        # Light controlled weathering so .glb stays lightweight (<250 KB)
        op(
            "weather",
            x0=5, y0=14, z0=5, x1=43, y1=31, z1=35,
            only=[CONC_MID, CONC_LT],
            broken=CONC_DARK,
            noise=[CONC_DARK, CONC_MID],
            noiseDensity=0.14,
            chip=0.05,
            chipSize=1,
            pits=0.01,
            pitDepth=1,
            seed=11,
            exclude=[[7, 6, 6, 41, 18, 19]],
        ),
    ]

    # 3. Clean chartreuse & emerald moss patches + sculpted hanging vine tendrils
    ops += [
        op(
            "moss",
            x0=5, y0=16, z0=29, x1=43, y1=31, z1=36,
            only=[CONC_MID, CONC_LT, CONC_DARK],
            palettes=[EMERALD, MOSS_MID, MOSS_BR],
            style="cushions",
            layer="grow",
            amount=0.40,
            size=[3, 5],
            gap=2,
            thickness=1,
            drapes=0.25,
            length=[2, 4],
            seed=23,
        ),
        # Clean hanging vine tendrils along the front arch lip (no noisy scatter!)
        op("fill_tube", points=[[13, 16, 29], [13.2, 15.5, 25], [12.5, 15.5, 21.5]], radius=0.65, curve="smooth", palettes=[EMERALD, MOSS_BR]),
        op("fill_tube", points=[[16, 16, 30], [16.2, 15.5, 27.5], [16, 15.5, 25]], radius=0.55, curve="smooth", palettes=[MOSS_MID, MOSS_BR]),
        op("fill_tube", points=[[35, 16, 29], [34.6, 15.5, 24.5], [35.2, 15.5, 20.5]], radius=0.65, curve="smooth", palettes=[EMERALD, MOSS_MID]),
        op("fill_tube", points=[[31.5, 16, 30], [31.5, 15.5, 27], [32, 15.5, 24.5]], radius=0.55, curve="smooth", palettes=[MOSS_DK, MOSS_BR]),
        # Small corner plinth moss accents
        box(7, 7, 6, 10, 8, 6, EMERALD),
        box(8, 7, 7, 9, 7, 7, MOSS_BR),
        box(38, 26, 6, 40, 29, 6, MOSS_MID),
        box(39, 27, 7, 40, 28, 7, MOSS_BR),
    ]

    # 4. Twin Open Voxel Laptops seated cleanly on plinth (z=6..15, y=7..16)
    # Left laptop: laptopold (x=8..19, glowing CYAN pixel terminal)
    ops += [
        box(8, 7, 6, 19, 14, 7, STEEL),
        box(9, 8, 7, 18, 13, 7, OBS),
        box(10, 7, 6, 17, 7, 6, CYAN),
        box(8, 14, 8, 19, 15, 15, CONC_DARK),
        box(9, 14, 9, 18, 14, 14, OBS),
        box(8, 15, 8, 19, 16, 15, STEEL_LT),
        op("set_voxels", cells=[
            # Keyboard keys
            [10, 10, 7, STEEL_LT], [12, 10, 7, STEEL_LT], [14, 10, 7, STEEL_LT], [16, 10, 7, STEEL_LT],
            [10, 12, 7, STEEL_LT], [12, 12, 7, CYAN], [14, 12, 7, STEEL_LT], [16, 12, 7, STEEL_LT],
            # Crisp cyan terminal code bars
            [10, 14, 13, CYAN_BR], [11, 14, 13, CYAN], [12, 14, 13, CYAN], [14, 14, 13, EMERALD], [15, 14, 13, EMERALD],
            [10, 14, 12, CYAN], [11, 14, 12, CYAN_BR], [13, 14, 12, CYAN], [14, 14, 12, CYAN], [16, 14, 12, CYAN],
            [10, 14, 11, CYAN], [12, 14, 11, CYAN_BR], [13, 14, 11, CYAN], [15, 14, 11, CYAN], [17, 14, 11, CYAN_BR],
            [10, 14, 10, EMERALD], [11, 14, 10, CYAN], [12, 14, 10, CYAN], [14, 14, 10, CYAN_BR], [16, 14, 10, CYAN],
        ]),
        box(12, 16, 11, 15, 16, 12, CYAN),
    ]

    # Right laptop: oldlaptop (x=29..40, glowing GOLD + CYAN telemetry)
    ops += [
        box(29, 7, 6, 40, 14, 7, STEEL),
        box(30, 8, 7, 39, 13, 7, OBS),
        box(31, 7, 6, 38, 7, 6, GOLD_EM),
        box(29, 14, 8, 40, 15, 15, CONC_DARK),
        box(30, 14, 9, 39, 14, 14, OBS),
        box(29, 15, 8, 40, 16, 15, BRZ),
        op("set_voxels", cells=[
            [31, 10, 7, STEEL_LT], [33, 10, 7, STEEL_LT], [35, 10, 7, GOLD_MET], [37, 10, 7, STEEL_LT],
            [31, 12, 7, STEEL_LT], [33, 12, 7, GOLD_EM], [35, 12, 7, STEEL_LT], [37, 12, 7, STEEL_LT],
            [31, 14, 13, GOLD_BR], [32, 14, 13, GOLD_EM], [34, 14, 13, CYAN], [35, 14, 13, CYAN_BR], [37, 14, 13, GOLD_EM],
            [31, 14, 12, GOLD_EM], [33, 14, 12, CYAN], [34, 14, 12, CYAN_BR], [36, 14, 12, GOLD_EM], [37, 14, 12, GOLD_BR],
            [31, 14, 11, CYAN], [32, 14, 11, GOLD_EM], [34, 14, 11, GOLD_BR], [36, 14, 11, CYAN], [37, 14, 11, CYAN_BR],
            [31, 14, 10, GOLD_EM], [32, 14, 10, GOLD_BR], [34, 14, 10, EMERALD], [35, 14, 10, EMERALD], [37, 14, 10, GOLD_BR],
        ]),
        box(33, 16, 11, 36, 16, 12, GOLD_EM),
    ]

    # 5. Arcing glowing cyan BGP conduit bridge connecting both laptops + central relay node
    ops += [
        op(
            "fill_tube",
            points=[
                [13.5, 16, 14],
                [16.5, 15.5, 18.8],
                [21, 15.5, 21.5],
                [24, 15.5, 22.0],
                [27, 15.5, 21.5],
                [31.5, 15.5, 18.8],
                [34.5, 16, 14],
            ],
            radius=0.82,
            curve="smooth",
            palettes=[CYAN, TEAL, CYAN_BR],
            pattern="rings",
            period=2.0,
        ),
        # Central BGP relay node bezel
        rbox(22, 14, 20, 26, 17, 24, 0.7, BRZ),
        box(23, 13, 21, 25, 18, 23, CYAN),
        box(24, 13, 22, 24, 13, 22, GOLD_BR),
        # Lower deck cable
        op("fill_tube", points=[[19, 12, 6.4], [22, 10, 6.2], [26, 10, 6.2], [29, 12, 6.4]], radius=0.55, curve="smooth", palette=CYAN),
    ]

    # 6. Crisp hollow floating golden Karma halo ring (GOLD_MET body + GOLD_EM highlights!)
    ops += [
        op("fill_tube", points=ring_points_xy(24, 23, 42.5, 9.0, 6.5, 24), radius=0.95, curve="smooth", palettes=[GOLD_MET, GOLD_EM], pattern="rings", period=3.0),
        box(23, 16, 42, 25, 17, 43, GOLD_BR),
        box(23, 29, 42, 25, 30, 43, GOLD_BR),
        box(14, 22, 42, 15, 24, 43, CYAN_BR),
        box(33, 22, 42, 34, 24, 43, CYAN_BR),
        # Crisp central floating Karma diamond pip
        box(24, 23, 41, 24, 23, 44, GOLD_EM),
        box(23, 23, 42, 25, 23, 43, GOLD_MET),
        box(24, 22, 42, 24, 24, 43, GOLD_BR),
        box(24, 23, 42, 24, 23, 43, CYAN_BR),
    ]

    return ops


def build_chess_knight_relic() -> list[dict[str, Any]]:
    """Carved Hollow Knight / Rain World obsidian-and-bone Chess Knight on 4x4 checkered board with cyan move runes."""
    ops: list[dict[str, Any]] = [op("set_palette", entries=PALETTE_ENTRIES)]

    # 1. Multi-tier obsidian, bronze, and Karma gold pedestal (x: 3..35, y: 3..35, z: 0..7)
    ops += [
        rbox(3, 3, 0, 35, 35, 1, 1.5, OBS),
        rbox(4, 4, 2, 34, 34, 4, 1.0, CONC_DARK),
        box(4, 4, 2, 7, 7, 4, GOLD_MET),
        box(31, 4, 2, 34, 7, 4, GOLD_MET),
        box(4, 31, 2, 7, 34, 4, GOLD_MET),
        box(31, 31, 2, 34, 34, 4, GOLD_MET),
        # Glowing cyan side rune dashes
        box(13, 4, 3, 15, 4, 3, CYAN),
        box(18, 4, 3, 20, 4, 3, CYAN_BR),
        box(23, 4, 3, 25, 4, 3, CYAN),
        box(34, 13, 3, 34, 15, 3, CYAN),
        box(34, 18, 3, 34, 20, 3, CYAN_BR),
        box(34, 23, 3, 34, 25, 3, CYAN),
        rbox(5, 5, 5, 33, 33, 7, 0.8, BRZ),
        box(6, 6, 7, 32, 32, 7, GOLD_MET),
    ]

    # 2. Crisp 4x4 Checkered Basalt-and-Pearl Board
    for row in range(4):
        for col in range(4):
            tx0 = 7 + col * 6
            ty0 = 7 + row * 6
            tx1 = tx0 + 5
            ty1 = ty0 + 5
            is_light = (row + col) % 2 == 0
            pal = BONE if is_light else BASALT
            ops.append(box(tx0, ty0, 7, tx1, ty1, 7, pal))
            if is_light:
                ops.append(box(tx0, ty0, 7, tx1, ty0, 7, BONE_SH))
                ops.append(box(tx0, ty0, 7, tx0, ty1, 7, BONE_SH))

    # Glowing cyan Knight L-shaped move-trail runes inlaid into front-right tiles
    ops.append(op("set_voxels", cells=[
        [21, 15, 7, CYAN], [21, 14, 7, CYAN_BR], [21, 13, 7, CYAN],
        [21, 12, 7, CYAN_BR], [21, 11, 7, CYAN], [21, 10, 7, CYAN_BR],
        [22, 10, 7, CYAN], [23, 10, 7, CYAN_BR], [24, 10, 7, CYAN],
        [25, 10, 7, CYAN_BR], [26, 10, 7, CYAN], [27, 10, 7, CYAN_BR],
        [27, 9, 7, CYAN_BR], [27, 11, 7, CYAN_BR], [28, 10, 7, CYAN_BR],
        [27, 10, 7, GOLD_EM],
        [9, 9, 7, CYAN], [10, 9, 7, CYAN_BR], [10, 10, 7, CYAN], [9, 10, 7, CYAN],
    ]))

    # 3. Stepped circular obsidian Knight base collar (z=8..13)
    ops += [
        ellip(11, 12, 8, 27, 28, 9, OBSK),
        ellip(12, 13, 10, 26, 27, 10, GOLD_MET),
        ellip(13, 14, 11, 25, 26, 13, OBSK_HI),
        op("set_voxels", cells=[
            [12, 14, 8, EMERALD], [13, 13, 8, MOSS_BR], [12, 13, 8, MOSS_DK],
            [25, 26, 8, EMERALD], [26, 25, 8, MOSS_MID], [26, 26, 8, MOSS_DK],
        ]),
    ]

    # 4. Sculpted Hollow Knight / Rain World Chess Knight body, proud chest, muscular neck & strong muzzle
    ops.append(op(
        "blend_shapes",
        k=1.8,
        colors="last",
        shapes=[
            {"shape": "ellipsoid", "center": [19, 20, 15], "radii": [5.8, 6.2, 4.5], "palette": OBSK},
            {"shape": "capsule", "from": [19, 18.2, 16], "to": [19, 16.0, 27], "radii": [5.4, 4.4], "palette": OBSK_HI},
            {"shape": "capsule", "from": [19, 21.8, 18], "to": [19, 23.0, 30], "radii": [4.6, 4.1], "palette": OBSK_HI},
            {"shape": "capsule", "from": [19, 22.0, 30], "to": [19, 18.0, 37.5], "radii": [4.2, 4.1], "palette": OBSK},
            {"shape": "ellipsoid", "center": [19, 17.2, 37.5], "radii": [4.5, 5.4, 4.3], "palette": OBSK},
            # Stronger, farther-jutting equine muzzle for unmistakable Knight silhouette
            {"shape": "capsule", "from": [19, 15.6, 36.2], "to": [19, 7.6, 30.2], "radii": [3.5, 2.3], "palette": OBSK},
            # Clean hollow jaw undercut
            {"shape": "ellipsoid", "center": [19, 11.6, 26.2], "radii": [5.0, 4.4, 4.6], "op": "subtract", "k": 1.0},
            {"shape": "box", "center": [19, 13.4, 28.6], "size": [10.4, 5.4, 2.8], "op": "subtract", "k": 0.6},
            {"shape": "ellipsoid", "center": [13.0, 18.5, 28], "radii": [2.2, 5.0, 6.0], "op": "subtract", "k": 1.2},
            {"shape": "ellipsoid", "center": [25.0, 18.5, 28], "radii": [2.2, 5.0, 6.0], "op": "subtract", "k": 1.2},
        ],
    ))

    # 5. Pale Slugcat Bone-White Hollow Knight Mask Crest + Twin Swept-Back Horned Ears
    ops += [
        op("fill_tube", points=[[19, 18.0, 41.4], [19, 14.4, 38.6], [19, 10.6, 34.0], [19, 7.5, 30.6]], radius=2.7, curve="smooth", palette=BONE, mode="replace"),
        box(15, 13, 34, 23, 18, 39, BONE, mode="empty"),
        op("fill_box", x0=15, y0=12, z0=33, x1=23, y1=16, z1=38, palette=BONE, mode="paint"),
        op("fill_box", x0=17, y0=7, z0=28, x1=21, y1=9, z1=31, palette=BONE_SH, mode="paint"),
        op("fill_tube", points=[[16.0, 19.0, 40.5], [14.6, 20.5, 44.6], [13.6, 22.8, 49.2]], radius=1.55, curve="smooth", palettes=[BONE, BONE_SH]),
        op("fill_tube", points=[[22.0, 19.0, 40.5], [23.4, 20.5, 44.6], [24.4, 22.8, 49.2]], radius=1.55, curve="smooth", palettes=[BONE, BONE_SH]),
        op("set_voxels", cells=[
            [15, 19, 43, OBS], [15, 20, 44, OBS], [14, 20, 45, OBSK],
            [23, 19, 43, OBS], [23, 20, 44, OBS], [24, 20, 45, OBSK],
        ]),
    ]

    # 6. Angular Gothic Sawtooth Mane down back of neck with Karma Gold crest tips
    mane_teeth = [
        [(23, 38), (27, 40), (26, 36)],
        [(24, 34), (29, 35), (27, 30)],
        [(24, 28), (30, 29), (27, 24)],
        [(23, 22), (29, 23), (26, 18)],
        [(22, 16), (27, 17), (25, 13)],
    ]
    for tri in mane_teeth:
        ops.append(op("fill_polygon", plane="yz", points=tri, **{"from": 18, "to": 20}, palette=OBSK))
        tip_y, tip_z = tri[1]
        ops.append(box(18, tip_y - 1, tip_z - 1, 20, tip_y, tip_z, GOLD_MET))
        ops.append(op("set_voxels", cells=[[19, tip_y, tip_z, GOLD_EM]]))

    # 7. Crisp glowing Soul-Cyan Eyes, mask notch, nostrils, chest rune stripe
    ops.append(op("set_voxels", cells=[
        [15, 13, 36, OBS], [15, 13, 37, OBS], [15, 12, 36, CYAN], [15, 12, 37, CYAN_BR], [14, 13, 36, CYAN_BR],
        [23, 13, 36, OBS], [23, 13, 37, OBS], [23, 12, 36, CYAN], [23, 12, 37, CYAN_BR], [24, 13, 36, CYAN_BR],
        [19, 10, 33, OBS], [19, 11, 34, OBS], [19, 12, 35, OBS],
        [17, 7, 30, OBS], [21, 7, 30, OBS],
        [19, 14, 24, CYAN_BR], [19, 14, 23, CYAN], [19, 14, 22, CYAN_BR],
        [18, 14, 21, CYAN], [20, 14, 21, CYAN],
        [19, 14, 20, CYAN], [19, 14, 19, CYAN_BR], [19, 14, 18, CYAN],
        [19, 13, 17, GOLD_EM], [19, 13, 16, GOLD_MET],
        [19, 12, 10, CYAN_BR], [12, 20, 10, CYAN], [26, 20, 10, CYAN], [19, 28, 10, CYAN_BR],
    ]))

    ops.append(op(
        "cavity_tint",
        x0=10, y0=6, z0=11, x1=28, y1=31, z1=49,
        only=[OBSK, OBSK_HI, BONE, BONE_SH],
        pairs=[[OBSK_HI, OBSK, 0], [BONE, BONE_SH, 0]],
        radius=2,
    ))

    return ops


def build_dune_spice_rack() -> list[dict[str, Any]]:
    """Stepped terracotta/ochre desert dune base with Go/Gin server rack & hovering golden JWT key."""
    ops: list[dict[str, Any]] = [op("set_palette", entries=PALETTE_ENTRIES)]

    # 1. Stepped Terracotta/Ochre Desert-Dune Base (cleanly layered to stay lightweight)
    ops += [
        rbox(2, 3, 0, 42, 39, 1, 2.0, SAND_DK),
        ellip(3, 3, 1, 41, 38, 4, SAND_DK),
        ellip(5, 5, 2, 39, 36, 5, RUST),
        ellip(7, 7, 4, 37, 34, 7, SAND_MID),
        ellip(10, 9, 5, 34, 32, 9, SAND_LT),
        # Clean asymmetric dune drift
        ellip(4, 16, 2, 21, 35, 8, SAND_MID),
        ellip(7, 18, 4, 19, 33, 9, SAND_LT),
        ellip(25, 6, 2, 40, 22, 7, RUST),
        # Flat concrete pad crest
        rbox(12, 12, 8, 32, 30, 10, 1.0, CONC_DARK),
        box(13, 13, 10, 31, 29, 10, STEEL),
        # Bronze dune anchor & sandstone outcrop
        box(5, 8, 3, 7, 10, 6, BRZ_DARK),
        box(36, 28, 3, 39, 31, 7, BRZ),
        box(37, 29, 7, 38, 30, 8, SAND_LT),
        # Subtle cyan spice-crystal specks
        op("set_voxels", cells=[
            [8, 12, 5, CYAN], [9, 12, 5, CYAN_BR],
            [35, 16, 7, GOLD_EM], [11, 29, 8, CYAN],
        ]),
    ]

    # 2. Detailed Go/Gin Voxel Server Rack (x: 13..31, y: 13..29, z: 11..34)
    ops += [
        box(14, 14, 11, 30, 28, 33, CONC_MID),
        carve_box(16, 14, 13, 28, 15, 31),
        box(16, 15, 13, 28, 15, 31, OBS),
        # 4 aged-bronze corner rails
        box(13, 13, 11, 15, 15, 34, BRZ),
        box(29, 13, 11, 31, 15, 34, BRZ),
        box(13, 27, 11, 15, 29, 34, BRZ),
        box(29, 27, 11, 31, 29, 34, BRZ),
        box(13, 13, 12, 13, 13, 33, BRZ_LT),
        box(31, 13, 12, 31, 13, 33, BRZ_LT),
        box(13, 13, 11, 31, 29, 12, BRZ_DARK),
        box(13, 13, 32, 31, 29, 34, BRZ),
        box(14, 14, 34, 30, 28, 34, STEEL),
        # Side cooling louver ribs
        box(13, 17, 14, 13, 25, 15, STEEL_LT),
        box(13, 17, 18, 13, 25, 19, STEEL_LT),
        box(13, 17, 22, 13, 25, 23, STEEL_LT),
        box(13, 17, 26, 13, 25, 27, STEEL_LT),
        box(31, 17, 14, 31, 25, 15, STEEL_LT),
        box(31, 17, 18, 31, 25, 19, STEEL_LT),
        box(31, 17, 22, 31, 25, 23, STEEL_LT),
        box(31, 17, 26, 31, 25, 27, STEEL_LT),
        # Rear rust cooling pipes diving into dune
        op("fill_tube", points=[[18, 29, 29], [18, 32, 26], [18, 32, 10], [18, 34, 7]], radius=1.0, curve="smooth", palette=RUST),
        op("fill_tube", points=[[26, 29, 24], [26, 32, 21], [26, 32, 10], [26, 34, 7]], radius=1.0, curve="smooth", palette=RUST_DK),
        # Top louver hood + crisp cyan emitter ring
        rbox(15, 15, 34, 29, 27, 35, 0.5, STEEL),
        box(18, 18, 35, 26, 24, 35, OBS),
        op("fill_tube", points=ring_points_xy(22, 21, 35.3, 3.6, 3.2, 16), radius=0.6, curve="smooth", palette=CYAN),
        box(21, 20, 35, 23, 22, 35, CYAN_BR),
    ]

    # 4 crisp stacked Go/Gin server blades on front face (y=14)
    blade_zs = [(14, 16), (19, 21), (24, 26), (29, 31)]
    led_cells: list[list[int]] = []
    for bi, (z0, z1) in enumerate(blade_zs):
        ops.append(box(16, 14, z0, 28, 14, z1, CONC_MID))
        ops.append(box(16, 14, z1, 28, 14, z1, STEEL_LT))
        led_cells.extend([
            [16, 13, z0, STEEL_LT], [16, 13, z0 + 1, STEEL_LT],
            [28, 13, z0, STEEL_LT], [28, 13, z0 + 1, STEEL_LT],
        ])
        for x in range(18, 25):
            led_cells.append([x, 14, z0, CYAN_BR if (bi + x) % 3 == 0 else CYAN])
        led_cells.append([26, 14, z0, EMERALD if bi % 2 == 0 else GOLD_EM])
        led_cells.append([27, 14, z0, GOLD_BR if bi == 2 else EMERALD])
        if bi < 3:
            ops.append(box(17, 14, z1 + 1, 27, 14, z1 + 2, OBS))
    ops.append(op("set_voxels", cells=led_cells))

    # 3. Razor-sharp hovering Golden Voxel JWT Key (z=39..50, x=10..34, y=20..22)
    # Mostly GOLD_MET metallic gold body + selective GOLD_EM / GOLD_BR trim so every voxel edge is razor crisp!
    ops += [
        op("fill_tube", points=ring_points_xz(15.0, 21.0, 44.5, 4.6, 4.6, 18), radius=1.05, curve="smooth", palettes=[GOLD_MET, GOLD_MET, GOLD_EM], pattern="rings", period=2.5),
        # Central glowing cyan crystal suspended inside the bow
        ellip(14, 20, 43, 16, 22, 46, CYAN),
        box(15, 20, 44, 15, 22, 45, CYAN_BR),
        # Cardinal crown nibs on bow
        box(14, 20, 49, 16, 22, 50, GOLD_EM),
        box(14, 20, 39, 16, 22, 40, GOLD_EM),
        box(9, 20, 44, 10, 22, 45, GOLD_EM),
        # Collar flange
        box(20, 19, 42, 21, 23, 47, GOLD_MET),
        box(20, 19, 44, 21, 23, 45, GOLD_EM),
        # Sleek golden key shaft
        box(21, 20, 43, 34, 22, 45, GOLD_MET),
        box(22, 20, 44, 33, 22, 44, GOLD_EM),
        box(33, 20, 43, 34, 22, 45, GOLD_BR),
        # 3 crisp stepped JWT key teeth hanging downward (header.payload.signature)
        box(24, 20, 39, 25, 22, 42, GOLD_MET),
        box(27, 20, 40, 28, 22, 42, GOLD_EM),
        box(30, 20, 38, 32, 22, 42, GOLD_MET),
        # Subtle cyan rune tips on teeth
        op("set_voxels", cells=[
            [24, 20, 39, CYAN], [25, 22, 39, CYAN],
            [27, 20, 40, CYAN_BR], [28, 22, 40, CYAN_BR],
            [31, 20, 38, CYAN_BR], [31, 22, 38, CYAN_BR],
        ]),
    ]

    return ops


def build_alfred_sentinel_3d() -> list[dict[str, Any]]:
    """3D voxel Alfred CRT-Automaton on mossy plinth: smiling cyan visor, crimson bowtie, gold halo, Overseer pearl."""
    ops: list[dict[str, Any]] = [op("set_palette", entries=PALETTE_ENTRIES)]

    # 1. Mossy Stone Plinth (x: 6..36, y: 7..31, z: 0..6)
    ops += [
        rbox(6, 7, 0, 36, 31, 1, 1.5, BASALT),
        rbox(7, 8, 2, 35, 30, 4, 1.0, CONC_DARK),
        rbox(8, 9, 5, 34, 29, 6, 0.8, CONC_MID),
        box(7, 8, 3, 35, 8, 3, BRZ),
        box(7, 30, 3, 35, 30, 3, BRZ),
        box(7, 8, 3, 7, 30, 3, BRZ),
        box(35, 8, 3, 35, 30, 3, BRZ),
        box(18, 7, 3, 24, 7, 3, CYAN),
        op(
            "weather",
            x0=6, y0=7, z0=0, x1=36, y1=31, z1=6,
            only=[CONC_DARK, CONC_MID],
            broken=BASALT,
            noise=[CONC_DARK, CONC_MID],
            noiseDensity=0.22,
            chip=0.10,
            chipSize=1,
            pits=0.02,
            pitDepth=1,
            seed=55,
            exclude=[[13, 12, 5, 29, 25, 6]],
        ),
        op(
            "moss",
            x0=6, y0=7, z0=1, x1=36, y1=31, z1=7,
            only=[CONC_DARK, CONC_MID, BASALT],
            palettes=[MOSS_DK, EMERALD, MOSS_MID, MOSS_BR],
            style="cushions",
            layer="grow",
            amount=0.40,
            size=[2, 4],
            gap=2,
            thickness=1,
            drapes=0.35,
            length=[1, 3],
            seed=67,
            exclude=[[13, 12, 6, 29, 25, 7]],
        ),
    ]

    # 2. Automaton Legs, Feet, Torso, Arms
    ops += [
        rbox(15, 14, 7, 19, 21, 9, 0.5, STEEL),
        rbox(23, 14, 7, 27, 21, 9, 0.5, STEEL),
        box(15, 13, 7, 19, 14, 8, BRZ),
        box(23, 13, 7, 27, 14, 8, BRZ),
        box(16, 16, 10, 18, 19, 12, CONC_DARK),
        box(24, 16, 10, 26, 19, 12, CONC_DARK),
        box(15, 15, 12, 27, 22, 13, BRZ_DARK),
        rbox(14, 14, 13, 28, 23, 21, 1.0, CONC_MID),
        box(16, 13, 14, 26, 14, 19, STEEL),
        box(19, 13, 15, 23, 13, 17, OBS),
        box(20, 13, 16, 22, 13, 16, CYAN_BR),
        box(21, 13, 15, 21, 13, 17, CYAN),
        box(20, 14, 12, 22, 14, 13, GOLD_MET),
        op("set_voxels", cells=[
            [17, 13, 18, BRZ_LT], [25, 13, 18, BRZ_LT],
            [17, 13, 14, BRZ_LT], [25, 13, 14, BRZ_LT],
        ]),
        rbox(11, 15, 17, 14, 21, 21, 0.8, RUST),
        rbox(28, 15, 17, 31, 21, 21, 0.8, RUST),
        box(11, 16, 14, 13, 19, 16, BRZ),
        box(11, 15, 11, 13, 19, 13, STEEL),
        box(11, 14, 10, 13, 16, 11, STEEL_LT),
        box(29, 16, 14, 31, 19, 16, BRZ),
        box(29, 15, 11, 31, 19, 13, STEEL),
        box(29, 14, 10, 31, 16, 11, STEEL_LT),
        rbox(16, 23, 14, 26, 25, 20, 0.6, BRZ_DARK),
        box(18, 25, 16, 24, 25, 18, CYAN),
        box(18, 16, 21, 24, 21, 22, STEEL),
    ]

    # 3. Crisp Sculpted Crimson Bowtie
    ops.append(op("set_voxels", cells=[
        [20, 12, 20, CRIM_DK], [21, 12, 20, CRIM_DK], [22, 12, 20, CRIM_DK],
        [20, 13, 20, CRIM_DK], [21, 13, 20, CRIM_DK], [22, 13, 20, CRIM_DK],
        [21, 12, 19, CRIM_DK], [21, 12, 21, CRIM_DK],
        [19, 12, 19, CRIM], [19, 12, 20, CRIM], [19, 12, 21, CRIM],
        [18, 12, 19, CRIM], [18, 12, 20, CRIM], [18, 12, 21, CRIM],
        [17, 12, 19, CRIM_DK], [17, 12, 20, CRIM], [17, 12, 21, CRIM_DK],
        [17, 13, 20, CRIM], [18, 13, 20, CRIM], [19, 13, 20, CRIM],
        [23, 12, 19, CRIM], [23, 12, 20, CRIM], [23, 12, 21, CRIM],
        [24, 12, 19, CRIM], [24, 12, 20, CRIM], [24, 12, 21, CRIM],
        [25, 12, 19, CRIM_DK], [25, 12, 20, CRIM], [25, 12, 21, CRIM_DK],
        [23, 13, 20, CRIM], [24, 13, 20, CRIM], [25, 13, 20, CRIM],
    ]))

    # 4. Weathered Stone-Steel CRT Head
    ops += [
        rbox(10, 11, 22, 32, 25, 37, 1.8, STEEL),
        box(12, 12, 37, 30, 24, 37, CONC_LT),
        rbox(13, 25, 24, 29, 28, 35, 1.2, CONC_DARK),
        rbox(16, 28, 26, 26, 30, 33, 0.8, CONC_MID),
        box(9, 15, 31, 10, 18, 34, BRZ),
        box(9, 16, 32, 9, 17, 33, GOLD_MET),
        box(32, 15, 31, 33, 18, 34, BRZ),
        box(33, 16, 32, 33, 17, 33, GOLD_MET),
        box(32, 15, 26, 33, 17, 28, RUST),
        box(28, 11, 34, 31, 12, 36, RUST),
        op("set_voxels", cells=[
            [11, 13, 37, EMERALD], [12, 13, 37, MOSS_BR], [12, 14, 37, MOSS_MID],
            [11, 13, 38, MOSS_BR], [12, 13, 38, MOSS_BR], [11, 14, 37, MOSS_DK],
            [13, 12, 37, EMERALD],
        ]),
        carve_box(13, 11, 25, 29, 12, 34),
        box(13, 12, 25, 29, 12, 34, CRT_WELL),
        box(14, 12, 26, 28, 12, 33, OBS),
        op("set_voxels", cells=[[28, 11, 23, EMERALD], [26, 11, 23, GOLD_EM]]),
    ]

    # Soft pale-bone smiling pixel eyes & smile on CRT screen (y=12)
    face_cells = [
        [16, 12, 30, BONE_SH], [16, 12, 31, BONE_EM],
        [17, 12, 32, BONE_EM], [18, 12, 32, BONE_EM],
        [19, 12, 31, BONE_EM], [19, 12, 30, BONE_SH],
        [23, 12, 30, BONE_SH], [23, 12, 31, BONE_EM],
        [24, 12, 32, BONE_EM], [25, 12, 32, BONE_EM],
        [26, 12, 31, BONE_EM], [26, 12, 30, BONE_SH],
        [17, 12, 28, BONE_SH], [18, 12, 27, BONE_EM],
        [19, 12, 26, BONE_EM], [20, 12, 26, BONE_EM], [21, 12, 26, BONE_EM], [22, 12, 26, BONE_EM], [23, 12, 26, BONE_EM],
        [24, 12, 27, BONE_EM], [25, 12, 28, BONE_SH],
        [15, 12, 28, GOLD_EM], [27, 12, 28, GOLD_EM],
    ]
    ops.append(op("set_voxels", cells=face_cells))

    # 5. Crisp hollow Gold Antenna Halo (GOLD_MET base + subtle GOLD_EM highlights!)
    ops += [
        op("fill_tube", points=[[16, 18, 37], [15, 18, 41], [15, 18, 43]], radius=0.65, curve="smooth", palette=BRZ_LT),
        op("fill_tube", points=[[26, 18, 37], [27, 18, 41], [27, 18, 43]], radius=0.65, curve="smooth", palette=BRZ_LT),
        op("fill_tube", points=ring_points_xy(21, 18, 44.5, 8.2, 6.2, 24), radius=0.90, curve="smooth", palettes=[GOLD_MET, GOLD_MET, GOLD_EM], pattern="rings", period=3.0),
        box(21, 18, 39, 21, 18, 41, BRZ),
        box(20, 17, 42, 22, 19, 43, GOLD_EM),
    ]

    # 6. Crisp Floating Glowing Cyan Rain World Overseer Pearl (separated cleanly on right side)
    ops += [
        ellip(38, 15, 27, 43, 20, 32, CYAN),
        ellip(39, 16, 28, 42, 19, 31, CYAN_BR),
        op("fill_tube", points=ring_points_xy(40.5, 17.5, 29.5, 3.8, 3.8, 20), radius=0.55, curve="smooth", palettes=[GOLD_MET, GOLD_EM]),
        op("set_voxels", cells=[
            [40, 15, 29, OBS], [41, 15, 29, OBS], [40, 15, 30, CYAN_BR],
        ]),
        op("fill_tube", points=[[40.5, 17.5, 26.5], [41.0, 17.5, 24.0], [40.0, 18.0, 22.0]], radius=0.5, curve="smooth", palettes=[TEAL, CYAN, GOLD_MET]),
    ]

    return ops


RELICS = [
    ("shelter-homelab", build_shelter_homelab, -52, 24),
    ("chess-knight-relic", build_chess_knight_relic, -36, 22),
    ("dune-spice-rack", build_dune_spice_rack, -56, 24),
    ("alfred-sentinel-3d", build_alfred_sentinel_3d, -52, 22),
]


def run_froxel(args: list[str], label: str) -> dict[str, Any]:
    cmd = [str(FROXEL_BIN), "run", *args]
    t0 = time.time()
    proc = subprocess.run(cmd, capture_output=True, text=True)
    dt = time.time() - t0
    if proc.returncode != 0:
        print(f"[ERROR] {label} failed ({dt:.2f}s):\nSTDOUT: {proc.stdout}\nSTDERR: {proc.stderr}", file=sys.stderr)
        raise RuntimeError(f"froxel failed: {label}")
    stdout = proc.stdout.strip()
    data = json.loads(stdout) if stdout else {}
    print(f"[OK] {label} ({dt:.2f}s)")
    return data


def inspect_glb(glb_path: Path) -> dict[str, Any]:
    raw = glb_path.read_bytes()
    if len(raw) < 20:
        raise ValueError(f"{glb_path}: too small ({len(raw)} bytes)")
    magic, version, total_len = struct.unpack_from("<4sII", raw, 0)
    if magic != b"glTF" or version != 2:
        raise ValueError(f"{glb_path}: invalid glTF 2.0 header ({magic!r}, v{version})")
    if total_len != len(raw):
        raise ValueError(f"{glb_path}: declared length {total_len} != actual {len(raw)}")
    json_len, json_type = struct.unpack_from("<II", raw, 12)
    if json_type != 0x4E4F534A:
        raise ValueError(f"{glb_path}: expected JSON chunk")
    doc = json.loads(raw[20 : 20 + json_len].decode("utf-8"))

    accessors = doc.get("accessors", [])
    total_verts = 0
    total_tris = 0
    bmin = [float("inf"), float("inf"), float("inf")]
    bmax = [float("-inf"), float("-inf"), float("-inf")]

    for mesh in doc.get("meshes", []):
        for prim in mesh.get("primitives", []):
            attrs = prim.get("attributes", {})
            if "POSITION" in attrs:
                acc = accessors[attrs["POSITION"]]
                total_verts += acc.get("count", 0)
                if "min" in acc and "max" in acc:
                    for i in range(3):
                        bmin[i] = min(bmin[i], acc["min"][i])
                        bmax[i] = max(bmax[i], acc["max"][i])
            if "indices" in prim:
                total_tris += accessors[prim["indices"]].get("count", 0) // 3
            elif "POSITION" in attrs:
                total_tris += accessors[attrs["POSITION"]].get("count", 0) // 3

    return {
        "valid_gltf2": True,
        "bytes": len(raw),
        "kb": round(len(raw) / 1024.0, 2),
        "vertices": total_verts,
        "triangles": total_tris,
        "bbox_min": [round(v, 2) for v in bmin],
        "bbox_max": [round(v, 2) for v in bmax],
        "center": [round((bmin[i] + bmax[i]) / 2.0, 2) for i in range(3)],
    }


def make_contact_sheet(manifest: list[dict[str, Any]], out_path: Path) -> None:
    tile_w, tile_h = 512, 512
    pad = 24
    cap_h = 56
    header_h = 58
    sheet_w = pad * 3 + tile_w * 2
    sheet_h = header_h + pad * 3 + (tile_h + cap_h) * 2

    sheet = Image.new("RGBA", (sheet_w, sheet_h), (9, 16, 26, 255))
    draw = ImageDraw.Draw(sheet)

    try:
        font_title = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf", 22)
        font_sub = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", 14)
        font_sm = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", 12)
    except Exception:
        font_title = ImageFont.load_default()
        font_sub = font_title
        font_sm = font_title

    draw.rectangle([0, 0, sheet_w, header_h], fill=(19, 33, 45, 255))
    draw.line([(0, header_h), (sheet_w, header_h)], fill=(52, 213, 255, 255), width=2)
    draw.text(
        (pad, 17),
        "STAGE B: 4 BESPOKE 3D VOXEL RELICS (FROXEL v0.10.6 POLISHED PASS)",
        fill=(238, 244, 246, 255),
        font=font_title,
    )

    for idx, item in enumerate(manifest):
        col = idx % 2
        row = idx // 2
        x = pad + col * (tile_w + pad)
        y = header_h + pad + row * (tile_h + cap_h + pad)

        draw.rectangle([x - 2, y - 2, x + tile_w + 2, y + tile_h + cap_h + 2], outline=(77, 94, 102, 255), width=2)
        img = Image.open(item["png"]).convert("RGBA")
        if img.size != (tile_w, tile_h):
            img = img.resize((tile_w, tile_h), Image.Resampling.NEAREST)
        sheet.paste(img, (x, y))

        draw.rectangle([x, y + tile_h, x + tile_w, y + tile_h + cap_h], fill=(23, 36, 43, 255))
        draw.line([(x, y + tile_h), (x + tile_w, y + tile_h)], fill=(230, 184, 58, 255), width=1)
        g = item["glb_info"]
        line1 = f"{item['name']}   |   {item['voxels']:,} voxels"
        line2 = f"GLB: {g['kb']:.1f} KB ({g['triangles']:,} tris / {g['vertices']:,} verts)  |  PNG: {item['png_kb']:.1f} KB"
        draw.text((x + 12, y + tile_h + 10), line1, fill=(52, 213, 255, 255), font=font_sub)
        draw.text((x + 12, y + tile_h + 32), line2, fill=(238, 244, 246, 255), font=font_sm)

    sheet.convert("RGB").save(out_path, "PNG")
    print(f"[OK] Stitched contact sheet -> {out_path} ({sheet.size[0]}x{sheet.size[1]})")


def auto_center_vox(vox_path: Path, name: str) -> None:
    """Read exact occupied world bounds and center X/Y at origin with base at Z=0."""
    doc = run_froxel(["inspect_document", "--input", str(vox_path)], f"inspect_document {name}")
    wb = doc.get("worldBounds") or doc.get("bounds")
    if not wb:
        objs = doc.get("objects", [])
        if objs and "localBounds" in objs[0]:
            wb = objs[0]["localBounds"]
    if wb and "min" in wb and "max" in wb:
        bmin = wb["min"]
        bmax = wb["max"]
        # Froxel stores object cells starting at local [0, 0, 0] after saving .vox,
        # so set_object position places the object's minimum corner directly in world space.
        # In glTF (+Y up, -Z forward): x in [px, px + w], y in [pz, pz + h], z in [-(py + d), -py].
        w = bmax[0] - bmin[0] + 1
        d = bmax[1] - bmin[1] + 1
        pos = [-int(round(w / 2.0)), -int(round(d / 2.0)), 0]
    else:
        pos = [0, 0, 0]
    print(f"  [center] bounds={wb} -> set_object position={pos}")
    run_froxel(
        [
            "set_object",
            "--input", str(vox_path),
            "--out", str(vox_path),
            "--json", json.dumps({"index": 0, "name": name, "position": pos}),
        ],
        f"center {name}",
    )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", nargs="*", help="Only build specified relic names")
    parser.add_argument("--skip-render", action="store_true")
    parser.add_argument("--samples", type=int, default=40)
    parser.add_argument("--noise-threshold", type=float, default=0.015)
    parser.add_argument("--render-mode", choices=["render", "preview"], default="render")
    args = parser.parse_args()

    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    manifest: list[dict[str, Any]] = []
    targets = set(args.only) if args.only else None

    for name, builder, yaw, pitch in RELICS:
        if targets and name not in targets:
            continue
        vox_path = MODELS_DIR / f"{name}.vox"
        glb_path = OUT_DIR / f"{name}.glb"
        png_path = OUT_DIR / f"{name}.png"
        ops_path = Path(f"/tmp/froxel_ops_{name}.json")

        print(f"\n=== Building {name} ===")
        ops = builder()
        ops_path.write_text(json.dumps({"operations": ops}))

        # 1. Batch sculpt into .vox
        batch_res = run_froxel(
            ["batch", "--args", str(ops_path), "--out", str(vox_path)],
            f"batch {name}",
        )
        voxels = batch_res.get("voxels", 0)

        # 2. Exact auto-center using actual occupied voxel bounds
        auto_center_vox(vox_path, name)

        # 3. Check model integrity
        check_res = run_froxel(["check_model", "--input", str(vox_path)], f"check_model {name}")
        findings = check_res.get("findings", [])
        if findings:
            for f in findings:
                print(f"  [check] {f.get('kind')}: {f.get('text')}")
        else:
            print("  [check] clean (0 findings)")

        # 4. Export lightweight .glb with colorAtlas + baked AO
        exp_res = run_froxel(
            [
                "export_mesh",
                "--input", str(vox_path),
                "--json", json.dumps({
                    "path": str(glb_path),
                    "colorAtlas": True,
                    "merge": True,
                    "aoStrength": 0.35,
                    "aoRadius": 3,
                    "aoTarget": "auto",
                }),
            ],
            f"export_mesh {name}",
        )
        glb_info = inspect_glb(glb_path)
        print(
            f"  [glb] {glb_info['kb']:.2f} KB ({glb_info['bytes']} B) | "
            f"{glb_info['vertices']} verts | {glb_info['triangles']} tris | "
            f"bbox={glb_info['bbox_min']}..{glb_info['bbox_max']} | center={glb_info['center']}"
        )

        # 5. Render crisp 512x512 dark Rain World poster (delicate bloom, rich fill)
        if not args.skip_render:
            if args.render_mode == "render":
                render_args = {
                    "path": str(png_path),
                    "width": 512,
                    "height": 512,
                    "orthographic": True,
                    "yaw": yaw,
                    "pitch": pitch,
                    "margin": 0.08,
                    "background": {"top": "#0A0B0D", "bottom": "#14161A"},
                    "sunColor": "#EAE6DF",
                    "sunIntensity": 1.9,
                    "sunElevation": 48,
                    "sunAzimuth": 245,
                    "sunDisc": 6.0,
                    "skyIntensity": 0.72,
                    "atmospheric": False,
                    "stochasticGi": True,
                    "nee": True,
                    "ris": 8,
                    "bounces": 4,
                    "bloom": True,
                    "bloomThreshold": 1.8,
                    "bloomIntensity": 0.10,
                    "bloomRadius": 0.025,
                    "samples": args.samples,
                    "adaptive": True,
                    "minSamples": 16,
                    "noiseThreshold": args.noise_threshold,
                    "denoise": True,
                    "denoiseQuality": "fast",
                    "aces": True,
                    "seed": 42,
                }
                r_res = run_froxel(["render", "--input", str(vox_path), "--json", json.dumps(render_args)], f"render {name}")
                print(
                    f"  [render] {r_res.get('seconds', 0):.2f}s | "
                    f"meanSamples={r_res.get('meanSamples')} | denoiser={r_res.get('denoiser')}"
                )
            else:
                prev_args = {
                    "path": str(png_path),
                    "width": 512,
                    "height": 512,
                    "orthographic": True,
                    "yaw": yaw,
                    "pitch": pitch,
                    "margin": 0.08,
                    "background": "#0E1823",
                }
                run_froxel(["preview", "--input", str(vox_path), "--json", json.dumps(prev_args)], f"preview {name}")

        png_bytes = png_path.stat().st_size if png_path.exists() else 0
        manifest.append({
            "name": name,
            "vox": str(vox_path),
            "vox_bytes": vox_path.stat().st_size,
            "voxels": voxels,
            "glb": str(glb_path),
            "glb_info": glb_info,
            "export_reply": {
                "triangles": exp_res.get("triangles"),
                "quads": exp_res.get("quads"),
            },
            "png": str(png_path),
            "png_bytes": png_bytes,
            "png_kb": round(png_bytes / 1024.0, 2),
        })

    if not targets:
        make_contact_sheet(manifest, SHEET_PATH)
        manifest_path = Path("/tmp/stage_b_manifest.json")
        manifest_path.write_text(json.dumps(manifest, indent=2))
        print(f"\n[DONE] Manifest written to {manifest_path}")


if __name__ == "__main__":
    main()
