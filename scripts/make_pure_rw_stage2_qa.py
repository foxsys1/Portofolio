#!/usr/bin/env python3
"""PURE RAIN WORLD OVERHAUL — Stage 2 Automated Audit & 2 Composite QA Sheets.

Checks:
  - Exact dimensions & RGBA mode for all 5 banners, 3 micro-sprites, 3 sprite sheets, 4 posters.
  - slug-byte-sheet.png 8 frames non-empty & y_max baseline strictly locked.
  - All 4 .glb files valid glTF 2.0, centered X/Z near 0, Y_min≈0, chmod 644 verified.
  - All 5 .svg files valid XML, viewBox present, verified metrics present, zero forbidden hexes.
  - Strict zero-rainbow HSV pixel audit across EVERY 2D asset, 3D poster, and rasterized D2 SVG.

Outputs:
  - /tmp/pure_rw_stage2_2d.png
  - /tmp/pure_rw_stage2_3d.png
"""

from __future__ import annotations

import colorsys
import io
import json
import os
import stat
import struct
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import numpy as np
import re
import resvg_py
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/workspace/portfolio")
PIX_DIR = ROOT / "public" / "assets" / "pixel-pop"
SPR_DIR = ROOT / "public" / "assets" / "sprites"
MOD_DIR = ROOT / "public" / "assets" / "models"
VOX_DIR = ROOT / "models"
DIAG_DIR = ROOT / "public" / "assets" / "diagrams"

OUT_2D = Path("/tmp/pure_rw_stage2_2d.png")
OUT_3D = Path("/tmp/pure_rw_stage2_3d.png")

FORBIDDEN_HEXES = (
    "#34d5ff",
    "#7ce8ff",
    "#9ceeff",
    "#c86df2",
    "#ff79c6",
    "#f8e71c",
    "#50e3c2",
    "#3eb489",
    "#b3bf26",
    "#e6b83a",
    "#ffdf73",
    "#e6324b",
    "#d16236",
)


def load_font(size: int = 13, bold: bool = False) -> ImageFont.ImageFont:
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    ]
    for p in candidates:
        if Path(p).exists():
            return ImageFont.truetype(p, size=size)
    return ImageFont.load_default()


def draw_checkerboard(
    canvas: Image.Image,
    box: tuple[int, int, int, int],
    tile: int = 8,
    c1: tuple[int, int, int, int] = (20, 22, 26, 255),
    c2: tuple[int, int, int, int] = (38, 42, 50, 255),
) -> None:
    x0, y0, x1, y1 = box
    d = ImageDraw.Draw(canvas)
    for y in range(y0, y1, tile):
        for x in range(x0, x1, tile):
            col = c1 if (((x - x0) // tile) + ((y - y0) // tile)) % 2 == 0 else c2
            d.rectangle((x, y, min(x1 - 1, x + tile - 1), min(y1 - 1, y + tile - 1)), fill=col)


def inspect_glb(glb_path: Path) -> dict:
    raw = glb_path.read_bytes()
    magic, version, total_len = struct.unpack_from("<4sII", raw, 0)
    assert magic == b"glTF" and version == 2 and total_len == len(raw), f"Bad GLB {glb_path}"
    json_len, json_type = struct.unpack_from("<II", raw, 12)
    assert json_type == 0x4E4F534A, f"Bad GLB JSON chunk {glb_path}"
    doc = json.loads(raw[20 : 20 + json_len].decode("utf-8"))
    accessors = doc.get("accessors", [])
    total_verts = 0
    total_tris = 0
    bmin = [float("inf")] * 3
    bmax = [float("-inf")] * 3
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
    center = [(bmin[i] + bmax[i]) / 2.0 for i in range(3)]
    return {
        "kb": round(len(raw) / 1024.0, 2),
        "bytes": len(raw),
        "verts": total_verts,
        "tris": total_tris,
        "bbox_min": [round(v, 2) for v in bmin],
        "bbox_max": [round(v, 2) for v in bmax],
        "center": [round(v, 2) for v in center],
    }


def hsv_rainbow_audit(img: Image.Image, label: str) -> list[str]:
    arr = np.array(img.convert("RGBA"))
    vis = arr[arr[:, :, 3] > 32, :3]
    if len(vis) == 0:
        return [f"EMPTY IMAGE: {label}"]
    uniq = np.unique(vis.reshape(-1, 3), axis=0)
    violations: list[str] = []
    for r, g, b in uniq:
        h_deg, sat, val = colorsys.rgb_to_hsv(int(r) / 255.0, int(g) / 255.0, int(b) / 255.0)
        h_deg *= 360.0
        is_neon_cyan = 170 <= h_deg <= 205 and sat > 0.55 and val > 0.60
        is_hot_pink_purple = 260 <= h_deg <= 345 and sat > 0.45 and val > 0.50
        is_banana_yellow = 48 <= h_deg <= 70 and sat > 0.62 and val > 0.72
        is_bright_mint = 135 <= h_deg <= 170 and sat > 0.48 and val > 0.65
        is_neon_lime = 70 <= h_deg <= 135 and sat > 0.58 and val > 0.60
        is_hot_crimson = (h_deg >= 345 or h_deg <= 10) and sat > 0.68 and val > 0.72
        if is_neon_cyan or is_hot_pink_purple or is_banana_yellow or is_bright_mint or is_neon_lime or is_hot_crimson:
            tag = (
                "neon_cyan" if is_neon_cyan else
                "hot_pink_purple" if is_hot_pink_purple else
                "banana_yellow" if is_banana_yellow else
                "bright_mint" if is_bright_mint else
                "neon_lime" if is_neon_lime else
                "hot_crimson"
            )
            violations.append(
                f"RAINBOW[{tag}] {label}: rgb=({r},{g},{b}) hsv=({h_deg:.1f},{sat:.2f},{val:.2f})"
            )
    return violations


def run_audit() -> tuple[list[str], dict[str, dict], dict[str, Image.Image], list[int]]:
    errors: list[str] = []
    glb_stats: dict[str, dict] = {}
    svg_rasters: dict[str, Image.Image] = {}
    slug_ymaxs: list[int] = []

    print("=== STAGE 2 AUTOMATED ZERO-RAINBOW AUDIT ===")

    # 1. Banners & micro-sprites
    expected_pix = {
        "banner-alfred-mesh.png": (640, 360),
        "banner-chess-ml.png": (640, 360),
        "banner-dune-api.png": (640, 360),
        "banner-ml-benchmarks.png": (640, 360),
        "banner-ugm-systems.png": (640, 360),
        "mascot-alfred.png": (128, 128),
        "sprite-skull.png": (128, 128),
        "sprite-star.png": (128, 128),
    }
    for name, sz in expected_pix.items():
        p = PIX_DIR / name
        assert p.exists(), f"Missing {p}"
        im = Image.open(p)
        if im.size != sz or im.mode != "RGBA":
            errors.append(f"DIM/MODE {name}: {im.size} {im.mode} != {sz} RGBA")
        v = hsv_rainbow_audit(im, name)
        errors.extend(v)
        print(f"  [{'OK' if not v else 'FAIL'}] {name:28s} {im.size[0]}x{im.size[1]} {im.mode} {p.stat().st_size:6d}B neon={len(v)}")

    # 2. Sprite sheets
    expected_spr = {
        "slug-byte-sheet.png": ((768, 96), 8, 96),
        "lantern-mote-sheet.png": ((256, 64), 4, 64),
        "alfred-sentinel-sheet.png": ((256, 64), 4, 64),
    }
    for name, (sz, n_frames, fw) in expected_spr.items():
        p = SPR_DIR / name
        assert p.exists(), f"Missing {p}"
        im = Image.open(p)
        if im.size != sz or im.mode != "RGBA":
            errors.append(f"DIM/MODE {name}: {im.size} {im.mode} != {sz} RGBA")
        arr = np.array(im)
        bounds = []
        for i in range(n_frames):
            tile = arr[:, i * fw : (i + 1) * fw, 3]
            ys, xs = np.where(tile > 0)
            if len(xs) < 40:
                errors.append(f"EMPTY FRAME {name} frame {i}")
            else:
                bounds.append((int(ys.min()), int(ys.max())))
        if name == "slug-byte-sheet.png":
            slug_ymaxs = [b[1] for b in bounds]
            # Check opaque foot-baseline across solid sprite (alpha > 200) too!
            solid_ymaxs = []
            for i in range(n_frames):
                tile = arr[:, i * fw : (i + 1) * fw, 3]
                ys, _ = np.where(tile > 200)
                solid_ymaxs.append(int(ys.max()))
            if len(set(slug_ymaxs)) != 1 or len(set(solid_ymaxs)) != 1:
                errors.append(f"BASELINE DRIFT slug-byte: alpha>0 ymax={slug_ymaxs}, solid ymax={solid_ymaxs}")
            print(f"  BASELINE slug-byte solid_ymax={solid_ymaxs} full_ymax={slug_ymaxs}")
        v = hsv_rainbow_audit(im, name)
        errors.extend(v)
        print(f"  [{'OK' if not v else 'FAIL'}] {name:28s} {im.size[0]}x{im.size[1]} {im.mode} {p.stat().st_size:6d}B neon={len(v)}")

    # 3. Froxel 3D relics (.vox, .glb, .png) & chmod 644
    relic_names = ("shelter-homelab", "chess-knight-relic", "dune-spice-rack", "alfred-sentinel-3d")
    for rname in relic_names:
        vox_p = VOX_DIR / f"{rname}.vox"
        glb_p = MOD_DIR / f"{rname}.glb"
        png_p = MOD_DIR / f"{rname}.png"
        for fp in (vox_p, glb_p, png_p):
            assert fp.exists(), f"Missing {fp}"
            mode = stat.S_IMODE(os.stat(fp).st_mode)
            if mode != 0o644:
                errors.append(f"CHMOD {fp.name}: {oct(mode)} != 0o644")
        g = inspect_glb(glb_p)
        glb_stats[rname] = g
        if abs(g["center"][0]) > 2.5 or abs(g["center"][2]) > 2.5 or abs(g["bbox_min"][1]) > 0.5:
            errors.append(f"GLB CENTER {rname}: center={g['center']} ymin={g['bbox_min'][1]}")
        im = Image.open(png_p)
        if im.size != (512, 512):
            errors.append(f"POSTER DIM {png_p.name}: {im.size} != (512, 512)")
        v = hsv_rainbow_audit(im, png_p.name)
        errors.extend(v)
        print(
            f"  [{'OK' if not v else 'FAIL'}] {rname:22s} GLB={g['kb']:6.1f}KB tris={g['tris']:5d} "
            f"center={g['center']} ymin={g['bbox_min'][1]} PNG={png_p.stat().st_size:6d}B neon={len(v)}"
        )

    # 4. D2 SVGs (XML, viewBox, metrics, forbidden hexes, resvg HSV audit)
    expected_svgs = {
        "alfred-homelab-mesh.svg": ["$0", "3.2 GiB", "pgvector"],
        "chess-move-prediction.svg": ["0.7491", "3,799", "0.6337"],
        "dune-api.svg": ["GORM", "JWT", "Swagger"],
        "ml-benchmarks.svg": ["0.1135", "0.3993", "0.841"],
        "ugm-systems.svg": ["FindIT!", "KPU", "GORM"],
    }
    for sname, tokens in expected_svgs.items():
        p = DIAG_DIR / sname
        assert p.exists(), f"Missing {p}"
        txt = p.read_text(encoding="utf-8")
        ET.fromstring(txt)
        if "viewBox" not in txt:
            errors.append(f"SVG missing viewBox: {sname}")
        lower = txt.lower()
        for fh in FORBIDDEN_HEXES:
            if fh in lower:
                errors.append(f"SVG FORBIDDEN HEX {fh} in {sname}")
        for tok in tokens:
            if tok not in txt:
                errors.append(f"SVG MISSING TOKEN '{tok}' in {sname}")
        # resvg_py skips @font-face data URIs; swap D2's embedded font names to DejaVu Sans Mono
        # in memory ONLY for visual QA rendering (saved SVGs stay untouched with embedded WOFF2).
        qa_svg = re.sub(r"d2-\d+-font-mono(-bold)?", "DejaVu Sans Mono", txt)
        png_bytes = resvg_py.svg_to_bytes(
            svg_string=qa_svg,
            width=960,
            monospace_family="DejaVu Sans Mono",
            font_family="DejaVu Sans Mono",
        )
        rim = Image.open(io.BytesIO(png_bytes)).convert("RGBA")
        svg_rasters[sname] = rim
        v = hsv_rainbow_audit(rim, sname)
        errors.extend(v)
        print(f"  [{'OK' if not v else 'FAIL'}] {sname:28s} {len(txt):6d}B raster={rim.size} neon={len(v)}")

    return errors, glb_stats, svg_rasters, slug_ymaxs


def build_2d_sheet(slug_ymaxs: list[int]) -> None:
    W, H = 1980, 1260
    canvas = Image.new("RGBA", (W, H), (10, 11, 13, 255))
    d = ImageDraw.Draw(canvas)
    f_hdr = load_font(16, bold=True)
    f_sm = load_font(12, bold=False)

    d.rectangle((0, 0, W, 44), fill=(20, 22, 26, 255))
    d.line((0, 44, W, 44), fill=(75, 70, 83, 255), width=2)
    d.text(
        (20, 13),
        "PURE RAIN WORLD STAGE 2 — QA 1/2: ALL 5 DIORAMA BANNERS (640x360), MICRO-SPRITES & 3 ANIMATED SHEETS",
        fill=(234, 230, 223, 255),
        font=f_hdr,
    )

    banners = [
        ("banner-alfred-mesh.png", "MESH // $0.00 BGP (Shelter Arch, Rain, Cables, 3.2G/90+/3.3G)"),
        ("banner-chess-ml.png", "CHESS.ML // 0.749 (Obsidian+Bone Shrine, Karma Bars)"),
        ("banner-dune-api.png", "DUNE.GO // API (Monolith, Brass JWT Key, Go Tower, NO 200!)"),
        ("banner-ml-benchmarks.png", "ML.BENCH // 5-CV (Cottage, Fog Ship, Karma Ledger)"),
        ("banner-ugm-systems.png", "UGM.SYS // LIVE (CRT Control Room, HRIS, GO API)"),
    ]
    for i, (fname, caption) in enumerate(banners):
        col = i % 3
        row = i // 3
        x = 20 + col * 655
        y = 58 + row * 396
        im = Image.open(PIX_DIR / fname)
        canvas.alpha_composite(im, (x, y))
        d.rectangle((x - 1, y - 1, x + 640, y + 360), outline=(75, 70, 83, 255))
        d.text((x, y + 366), f"{fname} — {caption}", fill=(184, 150, 90, 255), font=f_sm)

    # Slot 6: Micro-sprites + palette strip
    x6, y6 = 20 + 2 * 655, 58 + 396
    d.rectangle((x6, y6, x6 + 640, y6 + 360), fill=(20, 22, 26, 255), outline=(110, 106, 120, 255), width=2)
    d.text((x6 + 18, y6 + 14), "MICRO-SPRITES (192x192 NEAREST) & STRICT PALETTE", fill=(234, 230, 223, 255), font=f_sm)
    for j, sname in enumerate(("mascot-alfred.png", "sprite-skull.png", "sprite-star.png")):
        sx = x6 + 18 + j * 204
        sy = y6 + 44
        draw_checkerboard(canvas, (sx, sy, sx + 192, sy + 192), tile=12)
        sim = Image.open(PIX_DIR / sname).resize((192, 192), Image.Resampling.NEAREST)
        canvas.alpha_composite(sim, (sx, sy))
        d.text((sx, sy + 198), sname, fill=(169, 164, 178, 255), font=f_sm)

    swatches = [
        ("#0A0B0D", "VOID"), ("#14161A", "SURF"), ("#1B1E24", "CARD"), ("#262A32", "STEL"),
        ("#373C46", "STON"), ("#4B4653", "MUTE"), ("#6E6A78", "SLAT"), ("#A9A4B2", "GREY"),
        ("#EAE6DF", "BONE"), ("#A65D4B", "RUST"), ("#6F8776", "MOSS"), ("#6A8496", "RAIN"),
        ("#B8965A", "OCHR"), ("#D1B179", "OCH+"),
    ]
    for i, (hx, lbl) in enumerate(swatches):
        c = tuple(int(hx[j : j + 2], 16) for j in (1, 3, 5)) + (255,)
        bx = x6 + 18 + (i % 7) * 86
        by = y6 + 266 + (i // 7) * 42
        d.rectangle((bx, by, bx + 78, by + 22), fill=c, outline=(75, 70, 83, 255))
        d.text((bx, by + 24), f"{lbl} {hx}", fill=(169, 164, 178, 255), font=load_font(10))

    # Bottom section: ALL 3 animated sprite sheets
    d.line((20, 858, W - 20, 858), fill=(110, 106, 120, 255), width=2)
    ymax_txt = f"y_max={slug_ymaxs}" if slug_ymaxs else ""
    d.text((20, 868), f"slug-byte-sheet.png (8 frames x 96x96 = 768x96 RGBA, ochre line = locked baseline {ymax_txt}):", fill=(234, 230, 223, 255), font=f_sm)
    sb = Image.open(SPR_DIR / "slug-byte-sheet.png")
    sb_labels = ["0:IDLE", "1:BLINK", "2:WALK1", "3:WALK2", "4:WALK3", "5:WALK4", "6:WAVE", "7:HUDDLE"]
    for i in range(8):
        fx = 20 + i * 164
        fy = 890
        draw_checkerboard(canvas, (fx, fy, fx + 144, fy + 144), tile=8)
        fr = sb.crop((i * 96, 0, (i + 1) * 96, 96)).resize((144, 144), Image.Resampling.NEAREST)
        canvas.alpha_composite(fr, (fx, fy))
        d.line((fx, fy + 130, fx + 144, fy + 130), fill=(184, 150, 90, 200), width=1)
        d.text((fx + 4, fy + 148), sb_labels[i], fill=(184, 150, 90, 255), font=f_sm)

    # Lantern-mote (4 frames) & Alfred-sentinel (4 frames)
    d.text((20, 1068), "lantern-mote-sheet.png (4 frames x 64x64):", fill=(106, 132, 150, 255), font=f_sm)
    lm = Image.open(SPR_DIR / "lantern-mote-sheet.png")
    for i in range(4):
        fx = 20 + i * 140
        fy = 1090
        draw_checkerboard(canvas, (fx, fy, fx + 128, fy + 128), tile=8)
        fr = lm.crop((i * 64, 0, (i + 1) * 64, 64)).resize((128, 128), Image.Resampling.NEAREST)
        canvas.alpha_composite(fr, (fx, fy))
        d.text((fx + 4, fy + 132), f"F{i}", fill=(169, 164, 178, 255), font=f_sm)

    d.text((680, 1068), "alfred-sentinel-sheet.png (4 frames x 64x64):", fill=(184, 150, 90, 255), font=f_sm)
    af = Image.open(SPR_DIR / "alfred-sentinel-sheet.png")
    for i in range(4):
        fx = 680 + i * 140
        fy = 1090
        draw_checkerboard(canvas, (fx, fy, fx + 128, fy + 128), tile=8)
        fr = af.crop((i * 64, 0, (i + 1) * 64, 64)).resize((128, 128), Image.Resampling.NEAREST)
        canvas.alpha_composite(fr, (fx, fy))
        d.text((fx + 4, fy + 132), f"F{i}", fill=(169, 164, 178, 255), font=f_sm)

    canvas.convert("RGB").save(OUT_2D, format="PNG", optimize=True)
    print(f"SAVED {OUT_2D} ({canvas.size}, {OUT_2D.stat().st_size}B)")


def build_3d_sheet(glb_stats: dict[str, dict], svg_rasters: dict[str, Image.Image]) -> None:
    W, H = 1980, 1340
    canvas = Image.new("RGBA", (W, H), (10, 11, 13, 255))
    d = ImageDraw.Draw(canvas)
    f_hdr = load_font(16, bold=True)
    f_sm = load_font(12, bold=False)

    d.rectangle((0, 0, W, 44), fill=(20, 22, 26, 255))
    d.line((0, 44, W, 44), fill=(75, 70, 83, 255), width=2)
    d.text(
        (20, 13),
        "PURE RAIN WORLD STAGE 2 — QA 2/2: 4 FROXEL 3D VOXEL RELIC POSTERS (512x512) & 5 D2 ARCHITECTURE DIAGRAMS",
        fill=(234, 230, 223, 255),
        font=f_hdr,
    )

    # Top row: 4 Froxel 512x512 posters scaled cleanly to 468x468
    relic_names = ("shelter-homelab", "chess-knight-relic", "dune-spice-rack", "alfred-sentinel-3d")
    tile = 468
    for idx, rname in enumerate(relic_names):
        x = 20 + idx * (tile + 22)
        y = 60
        im = Image.open(MOD_DIR / f"{rname}.png").convert("RGBA").resize((tile, tile), Image.Resampling.LANCZOS)
        canvas.alpha_composite(im, (x, y))
        d.rectangle((x - 1, y - 1, x + tile, y + tile), outline=(75, 70, 83, 255), width=2)
        g = glb_stats[rname]
        d.text((x, y + tile + 6), f"{rname}.glb ({g['kb']:.1f} KB, {g['tris']:,} tris)", fill=(234, 230, 223, 255), font=f_sm)
        d.text((x, y + tile + 22), f"center={g['center']}  ymin={g['bbox_min'][1]}", fill=(184, 150, 90, 255), font=f_sm)

    # Bottom section: 5 D2 SVGs rasterized cleanly (3 top, 2 bottom)
    d.line((20, 580, W - 20, 580), fill=(110, 106, 120, 255), width=2)
    d.text((20, 590), "ALL 5 D2 ARCHITECTURE DIAGRAMS (d2 --layout=tala --pad=24 + svgo --multipass, rasterized via resvg_py):", fill=(169, 164, 178, 255), font=f_sm)

    svg_names = [
        "alfred-homelab-mesh.svg",
        "chess-move-prediction.svg",
        "dune-api.svg",
        "ml-benchmarks.svg",
        "ugm-systems.svg",
    ]
    cell_w, cell_h = 630, 320
    for i, sname in enumerate(svg_names):
        col = i % 3
        row = i // 3
        cx = 20 + col * (cell_w + 25)
        cy = 620 + row * (cell_h + 36)
        d.rectangle((cx, cy, cx + cell_w, cy + cell_h), fill=(10, 11, 13, 255), outline=(75, 70, 83, 255), width=2)
        rim = svg_rasters[sname]
        scale = min((cell_w - 16) / rim.width, (cell_h - 16) / rim.height)
        rw, rh = max(1, int(rim.width * scale)), max(1, int(rim.height * scale))
        fit = rim.resize((rw, rh), Image.Resampling.LANCZOS)
        canvas.alpha_composite(fit, (cx + (cell_w - rw) // 2, cy + (cell_h - rh) // 2))
        d.text((cx, cy + cell_h + 6), sname, fill=(184, 150, 90, 255), font=f_sm)

    canvas.convert("RGB").save(OUT_3D, format="PNG", optimize=True)
    print(f"SAVED {OUT_3D} ({canvas.size}, {OUT_3D.stat().st_size}B)")


def main() -> None:
    errors, glb_stats, svg_rasters, slug_ymaxs = run_audit()
    build_2d_sheet(slug_ymaxs)
    build_3d_sheet(glb_stats, svg_rasters)
    if errors:
        print(f"\n[FAIL] {len(errors)} violation(s):")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("\n[PASS] ZERO RAINBOW VIOLATIONS, ALL CHECKS GREEN!")


if __name__ == "__main__":
    main()
