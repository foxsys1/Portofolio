#!/usr/bin/env python3
"""Automated integrity checks & 2 composite QA contact sheets for Stage A.

Outputs:
  - /tmp/stage_a_rw_ui_sprites.png
  - /tmp/stage_a_rw_banners.png
"""

from __future__ import annotations

import xml.etree.ElementTree as ET
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/workspace/portfolio")
UI_DIR = ROOT / "public" / "assets" / "rpg-ui"
SPR_DIR = ROOT / "public" / "assets" / "sprites"
PIX_DIR = ROOT / "public" / "assets" / "pixel-pop"
DIAG_DIR = ROOT / "public" / "assets" / "diagrams"

OUT_UI = Path("/tmp/stage_a_rw_ui_sprites.png")
OUT_BANNERS = Path("/tmp/stage_a_rw_banners.png")


def load_font(size: int = 13) -> ImageFont.ImageFont:
    for p in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    ):
        if Path(p).exists():
            return ImageFont.truetype(p, size=size)
    return ImageFont.load_default()


def draw_checkerboard(canvas: Image.Image, box: tuple[int, int, int, int], tile: int = 8, c1=(24, 34, 42, 255), c2=(38, 52, 62, 255)) -> None:
    x0, y0, x1, y1 = box
    d = ImageDraw.Draw(canvas)
    for y in range(y0, y1, tile):
        for x in range(x0, x1, tile):
            col = c1 if (((x - x0) // tile) + ((y - y0) // tile)) % 2 == 0 else c2
            d.rectangle((x, y, min(x1 - 1, x + tile - 1), min(y1 - 1, y + tile - 1)), fill=col)


def nine_slice_render(src: Image.Image, w: int, h: int, c: int = 16, fill_bg=None) -> Image.Image:
    """Stretch a 48x48 9-slice frame with 16px corners to (w, h) using NEAREST."""
    out = Image.new("RGBA", (w, h), fill_bg if fill_bg else (0, 0, 0, 0))
    sw, sh = src.size
    # Corners
    out.alpha_composite(src.crop((0, 0, c, c)), (0, 0))
    out.alpha_composite(src.crop((sw - c, 0, sw, c)), (w - c, 0))
    out.alpha_composite(src.crop((0, sh - c, c, sh)), (0, h - c))
    out.alpha_composite(src.crop((sw - c, sh - c, sw, sh)), (w - c, h - c))
    # Repeat middle edges
    mid_top = src.crop((c, 0, sw - c, c))
    mid_bot = src.crop((c, sh - c, sw - c, sh))
    mid_left = src.crop((0, c, c, sh - c))
    mid_right = src.crop((sw - c, c, sw, sh - c))
    for x in range(c, w - c, mid_top.width):
        cw = min(mid_top.width, w - c - x)
        out.alpha_composite(mid_top.crop((0, 0, cw, c)), (x, 0))
        out.alpha_composite(mid_bot.crop((0, 0, cw, c)), (x, h - c))
    for y in range(c, h - c, mid_left.height):
        ch = min(mid_left.height, h - c - y)
        out.alpha_composite(mid_left.crop((0, 0, c, ch)), (0, y))
        out.alpha_composite(mid_right.crop((0, 0, c, ch)), (w - c, y))
    return out


def verify_all_assets() -> None:
    print("=== AUTOMATED ASSET VERIFICATION ===")
    # 1. Exact dimensions, RGBA mode, non-zero alpha
    expected_ui = {
        "frame-shelter-dark.png": ((48, 48), "RGBA"),
        "frame-shelter-light.png": ((48, 48), "RGBA"),
        "frame-karma-gold.png": ((48, 48), "RGBA"),
        "frame-inset-slate.png": ((48, 48), "RGBA"),
        "divider-karma-chain.png": ((128, 16), "RGBA"),
        "cursor-default.png": ((24, 24), "RGBA"),
        "cursor-pointer.png": ((24, 24), "RGBA"),
        "parallax-ruins-dark.png": ((640, 240), "RGBA"),
        "parallax-ruins-light.png": ((640, 240), "RGBA"),
        "yazid-rainworld-portrait.png": ((800, 1040), "RGB"),
        "yazid-rainworld-color.png": ((800, 1040), "RGB"),
    }
    for name, (sz, mode) in expected_ui.items():
        p = UI_DIR / name
        assert p.exists(), f"Missing {p}"
        im = Image.open(p)
        assert im.size == sz, f"{name}: got {im.size}, expected {sz}"
        assert im.mode == mode, f"{name}: got {im.mode}, expected {mode}"
        arr = np.array(im)
        if mode == "RGBA":
            cov = float(np.mean(arr[..., 3] > 0)) * 100.0
            assert cov > 5.0, f"{name}: too little alpha coverage {cov:.1f}%"
            if name.startswith("frame-"):
                center_a = arr[16:32, 16:32, 3]
                assert np.all(center_a == 0), f"{name}: non-transparent pixel inside [16:32,16:32]!"
                print(f"  OK {name}: {sz} {mode}, alpha={cov:.1f}%, center[16:32]=0")
            else:
                print(f"  OK {name}: {sz} {mode}, alpha={cov:.1f}%")
        else:
            print(f"  OK {name}: {sz} {mode}, {p.stat().st_size}B")

    # 2. Check seamless X edge continuity on divider & parallax strips
    for p in (UI_DIR / "divider-karma-chain.png", UI_DIR / "parallax-ruins-dark.png", UI_DIR / "parallax-ruins-light.png"):
        im = Image.open(p)
        arr = np.array(im, dtype=np.float32)
        left_col = arr[:, 0, :]
        right_col = arr[:, -1, :]
        diff = float(np.mean(np.abs(left_col - right_col)))
        print(f"  SEAM {p.name}: mean_edge_abs_diff={diff:.2f}")

    # 3. Check sprite sheets & frame bounds
    expected_spr = {
        "slug-byte-sheet.png": ((768, 96), 8, 96),
        "lantern-mote-sheet.png": ((256, 64), 4, 64),
        "alfred-sentinel-sheet.png": ((256, 64), 4, 64),
    }
    for name, (sz, n_frames, fw) in expected_spr.items():
        p = SPR_DIR / name
        assert p.exists(), f"Missing {p}"
        im = Image.open(p)
        assert im.size == sz and im.mode == "RGBA", f"{name}: {im.size} {im.mode}"
        arr = np.array(im)
        bounds = []
        for i in range(n_frames):
            tile = arr[:, i * fw:(i + 1) * fw, 3]
            ys, xs = np.where(tile > 0)
            assert len(xs) > 50, f"{name} frame {i} is empty!"
            bounds.append((int(ys.min()), int(ys.max())))
        print(f"  OK {name}: {sz} RGBA, {n_frames} frames, y-bounds={bounds}")

    # 4. Check pixel-pop banners & micro-sprites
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
        assert im.size == sz and im.mode == "RGBA", f"{name}: {im.size} {im.mode}"
        print(f"  OK {name}: {sz} RGBA ({p.stat().st_size}B)")

    # 5. Check D2 SVGs
    expected_svg = {
        "alfred-homelab-mesh.svg": ["$0", "3.2 GiB", "pgvector"],
        "chess-move-prediction.svg": ["0.7491", "3,799", "0.6337"],
        "dune-api.svg": ["GORM", "JWT", "Swagger"],
        "ml-benchmarks.svg": ["0.1135", "0.3993", "0.841"],
        "ugm-systems.svg": ["FindIT!", "KPU", "GORM"],
    }
    for name, tokens in expected_svg.items():
        p = DIAG_DIR / name
        assert p.exists(), f"Missing {p}"
        txt = p.read_text(encoding="utf-8")
        assert len(txt) > 1000, f"{name} unexpectedly small ({len(txt)}B)"
        ET.fromstring(txt)  # Validate XML
        assert "viewBox" in txt, f"{name} missing viewBox!"
        for color in ("#09101A", "#34D5FF", "#E6B83A"):
            assert color.lower() in txt.lower(), f"{name} missing {color}!"
        for tok in tokens:
            assert tok in txt, f"{name} missing metric/token '{tok}'!"
        print(f"  OK {name}: valid XML, viewBox present, {len(txt)}B, tokens OK")


def build_ui_sprites_sheet() -> None:
    W, H = 1360, 1220
    canvas = Image.new("RGBA", (W, H), (9, 16, 26, 255))
    d = ImageDraw.Draw(canvas)
    font = load_font(14)
    font_sm = load_font(12)

    d.text((20, 14), "STAGE A QA 1/2 — RAIN WORLD 9-SLICE FRAMES, CURSORS, PARALLAX, PORTRAITS & ANIMATED SPRITE SHEETS", fill=(238, 244, 246, 255), font=font)
    d.line((20, 38, W - 20, 38), fill=(52, 213, 255, 255), width=2)

    # --- ROW 1: 4 9-slice frames (raw 2x + stretched 200x96), divider tiled 3x, cursors 4x ---
    frames = [
        ("frame-shelter-dark.png", (23, 36, 43, 255), (238, 244, 246, 255)),
        ("frame-shelter-light.png", (239, 236, 225, 255), (29, 25, 23, 255)),
        ("frame-karma-gold.png", (15, 24, 32, 255), (230, 184, 58, 255)),
        ("frame-inset-slate.png", (15, 24, 32, 255), (52, 213, 255, 255)),
    ]
    x = 20
    for fname, bg, fg in frames:
        im = Image.open(UI_DIR / fname)
        # Raw 2x (96x96) over checkerboard
        draw_checkerboard(canvas, (x, 54, x + 96, 150), tile=8)
        canvas.alpha_composite(im.resize((96, 96), Image.Resampling.NEAREST), (x, 54))
        # Stretched 9-slice (200x96)
        st = nine_slice_render(im, 200, 96, c=16, fill_bg=bg)
        canvas.alpha_composite(st, (x + 104, 54))
        short = fname.replace("frame-", "").replace(".png", "")
        d.text((x + 122, 94), short.upper(), fill=fg, font=font_sm)
        d.text((x, 154), fname, fill=(154, 176, 184, 255), font=font_sm)
        x += 330

    # Row 1b: divider-karma-chain tiled 3x + cursors 4x on dark & light swatches
    div = Image.open(UI_DIR / "divider-karma-chain.png")
    d.text((20, 184), "divider-karma-chain.png (tiled 3x over dark & light):", fill=(230, 184, 58, 255), font=font_sm)
    d.rectangle((20, 204, 20 + 128 * 3 + 16, 232), fill=(19, 33, 45, 255), outline=(77, 94, 102, 255))
    for k in range(3):
        canvas.alpha_composite(div, (28 + k * 128, 210))
    d.rectangle((436, 204, 436 + 128 * 3 + 16, 232), fill=(239, 236, 225, 255), outline=(46, 56, 51, 255))
    for k in range(3):
        canvas.alpha_composite(div, (444 + k * 128, 210))

    d.text((870, 184), "Cursors (4x nearest, dark & light):", fill=(52, 213, 255, 255), font=font_sm)
    cx = 870
    for cname in ("cursor-default.png", "cursor-pointer.png"):
        cur = Image.open(UI_DIR / cname).resize((96, 96), Image.Resampling.NEAREST)
        d.rectangle((cx, 204, cx + 100, 304), fill=(15, 24, 32, 255), outline=(52, 213, 255, 255))
        canvas.alpha_composite(cur, (cx + 2, 206))
        d.rectangle((cx + 108, 204, cx + 208, 304), fill=(239, 236, 225, 255), outline=(46, 56, 51, 255))
        canvas.alpha_composite(cur, (cx + 110, 206))
        d.text((cx, 308), cname, fill=(154, 176, 184, 255), font=font_sm)
        cx += 235

    # --- ROW 2: Parallax ruins dark & light tiled 2x horizontally ---
    d.text((20, 252), "parallax-ruins-dark.png (tiled 2x horizontally, red tick = wrap seam):", fill=(52, 213, 255, 255), font=font_sm)
    pd = Image.open(UI_DIR / "parallax-ruins-dark.png")
    pd_tiled = Image.new("RGBA", (1280, 240), (9, 16, 26, 255))
    pd_tiled.alpha_composite(pd, (0, 0))
    pd_tiled.alpha_composite(pd, (640, 0))
    pd_fit = pd_tiled.resize((820, 154), Image.Resampling.NEAREST)
    canvas.alpha_composite(pd_fit, (20, 272))
    d.rectangle((20, 272, 840, 426), outline=(77, 94, 102, 255))
    d.line((430, 266, 430, 274), fill=(230, 50, 75, 255), width=2)
    d.line((430, 424, 430, 432), fill=(230, 50, 75, 255), width=2)

    d.text((20, 442), "parallax-ruins-light.png (tiled 2x horizontally, red tick = wrap seam):", fill=(230, 184, 58, 255), font=font_sm)
    pl = Image.open(UI_DIR / "parallax-ruins-light.png")
    pl_tiled = Image.new("RGBA", (1280, 240), (220, 231, 228, 255))
    pl_tiled.alpha_composite(pl, (0, 0))
    pl_tiled.alpha_composite(pl, (640, 0))
    pl_fit = pl_tiled.resize((820, 154), Image.Resampling.NEAREST)
    canvas.alpha_composite(pl_fit, (20, 462))
    d.rectangle((20, 462, 840, 616), outline=(77, 94, 102, 255))
    d.line((430, 456, 430, 464), fill=(230, 50, 75, 255), width=2)
    d.line((430, 614, 430, 622), fill=(230, 50, 75, 255), width=2)

    # --- ROW 3: Portraits side by side + micro sprites ---
    p_dark = Image.open(UI_DIR / "yazid-rainworld-portrait.png").convert("RGBA").resize((240, 312), Image.Resampling.LANCZOS)
    p_col = Image.open(UI_DIR / "yazid-rainworld-color.png").convert("RGBA").resize((240, 312), Image.Resampling.LANCZOS)
    canvas.alpha_composite(p_dark, (860, 332))
    d.text((860, 648), "yazid-rainworld-portrait.png", fill=(154, 176, 184, 255), font=font_sm)
    canvas.alpha_composite(p_col, (1110, 332))
    d.text((1110, 648), "yazid-rainworld-color.png", fill=(154, 176, 184, 255), font=font_sm)

    # Micro sprites over checkerboard in Row 3 left
    d.text((20, 636), "pixel-pop micro-sprites (128x128 @ 1:1 over checkerboard):", fill=(179, 191, 38, 255), font=font_sm)
    sx = 20
    for sname in ("mascot-alfred.png", "sprite-skull.png", "sprite-star.png"):
        draw_checkerboard(canvas, (sx, 658, sx + 128, 786), tile=8)
        sim = Image.open(PIX_DIR / sname)
        canvas.alpha_composite(sim, (sx, 658))
        d.text((sx, 790), sname, fill=(154, 176, 184, 255), font=font_sm)
        sx += 156

    # Palette strip next to micro sprites
    d.text((510, 636), "Rain World Primary Palette:", fill=(238, 244, 246, 255), font=font_sm)
    swatches = [
        ("#09101A", "VOID"), ("#17242B", "CONC"), ("#4D5E66", "STEEL"), ("#5C493C", "BRNZ"),
        ("#34D5FF", "CYAN"), ("#E6B83A", "GOLD"), ("#3EB489", "EMER"), ("#B3BF26", "MOSS"),
        ("#D16236", "RUST"), ("#E6324B", "CRIM"), ("#C86DF2", "VIOL"), ("#EEF4F6", "BONE"),
    ]
    for i, (hx, lbl) in enumerate(swatches):
        col = tuple(int(hx[j:j+2], 16) for j in (1, 3, 5)) + (255,)
        bx = 510 + (i % 6) * 56
        by = 660 + (i // 6) * 58
        d.rectangle((bx, by, bx + 48, by + 34), fill=col, outline=(238, 244, 246, 255))
        d.text((bx, by + 38), lbl, fill=(154, 176, 184, 255), font=font_sm)

    # --- ROW 4: ALL animation frames of slug-byte (8), lantern-mote (4), alfred-sentinel (4) ---
    d.line((20, 822, W - 20, 822), fill=(52, 213, 255, 255), width=2)
    d.text((20, 830), "slug-byte-sheet.png (8 frames x 96x96 = 768x96, cyan line = baseline y=86):", fill=(238, 244, 246, 255), font=font_sm)
    sb = Image.open(SPR_DIR / "slug-byte-sheet.png")
    sb_labels = ["0:IDLE", "1:BLINK", "2:WALK1", "3:WALK2", "4:WALK3", "5:WALK4", "6:WAVE", "7:HUDDLE"]
    for i in range(8):
        fx = 20 + i * 164
        fy = 854
        draw_checkerboard(canvas, (fx, fy, fx + 144, fy + 144), tile=8)
        fr = sb.crop((i * 96, 0, (i + 1) * 96, 96)).resize((144, 144), Image.Resampling.NEAREST)
        canvas.alpha_composite(fr, (fx, fy))
        # Baseline y=86/96*144 = 129
        d.line((fx, fy + 129, fx + 144, fy + 129), fill=(52, 213, 255, 160), width=1)
        d.text((fx + 4, fy + 148), sb_labels[i], fill=(230, 184, 58, 255), font=font_sm)

    d.text((20, 1030), "lantern-mote-sheet.png (4 frames x 64x64):", fill=(52, 213, 255, 255), font=font_sm)
    lm = Image.open(SPR_DIR / "lantern-mote-sheet.png")
    for i in range(4):
        fx = 20 + i * 140
        fy = 1054
        draw_checkerboard(canvas, (fx, fy, fx + 128, fy + 128), tile=8)
        fr = lm.crop((i * 64, 0, (i + 1) * 64, 64)).resize((128, 128), Image.Resampling.NEAREST)
        canvas.alpha_composite(fr, (fx, fy))
        d.text((fx + 4, fy + 132), f"F{i}", fill=(52, 213, 255, 255), font=font_sm)

    d.text((680, 1030), "alfred-sentinel-sheet.png (4 frames x 64x64):", fill=(230, 184, 58, 255), font=font_sm)
    af = Image.open(SPR_DIR / "alfred-sentinel-sheet.png")
    for i in range(4):
        fx = 680 + i * 140
        fy = 1054
        draw_checkerboard(canvas, (fx, fy, fx + 128, fy + 128), tile=8)
        fr = af.crop((i * 64, 0, (i + 1) * 64, 64)).resize((128, 128), Image.Resampling.NEAREST)
        canvas.alpha_composite(fr, (fx, fy))
        d.text((fx + 4, fy + 132), f"F{i}", fill=(230, 184, 58, 255), font=font_sm)

    canvas.convert("RGB").save(OUT_UI, format="PNG", optimize=True)
    print(f"SAVED {OUT_UI} ({canvas.size}, {OUT_UI.stat().st_size}B)")


def build_banners_sheet() -> None:
    W, H = 1980, 860
    canvas = Image.new("RGBA", (W, H), (9, 16, 26, 255))
    d = ImageDraw.Draw(canvas)
    font = load_font(16)
    font_sm = load_font(13)

    d.text((20, 14), "STAGE A QA 2/2 — ALL 5 RETUNED 640x360 RAIN WORLD PIXEL BANNERS (1:1 NATIVE) + MICRO-SPRITES", fill=(238, 244, 246, 255), font=font)
    d.line((20, 42, W - 20, 42), fill=(52, 213, 255, 255), width=2)

    banners = [
        ("banner-alfred-mesh.png", "MESH // $0 BGP (9 providers, 3.2G + 3.3G, 90+)"),
        ("banner-chess-ml.png", "CHESS.ML // 0.749 (+11.5% vs Elo .634, M-20)"),
        ("banner-dune-api.png", "DUNE.GO (Go Gopher + JWT + Gin Rack + 200!)"),
        ("banner-ml-benchmarks.png", "ML.BENCH // 5-CV (Ames, Titanic, .113/.118/.399)"),
        ("banner-ugm-systems.png", "UGM.SYS // LIVE (FindIT!, KPU, HRIS, GO API)"),
    ]
    for i, (fname, caption) in enumerate(banners):
        col = i % 3
        row = i // 3
        x = 20 + col * 655
        y = 58 + row * 398
        im = Image.open(PIX_DIR / fname)
        canvas.alpha_composite(im, (x, y))
        d.rectangle((x - 1, y - 1, x + 640, y + 360), outline=(77, 94, 102, 255))
        d.text((x, y + 366), f"{fname} — {caption}", fill=(230, 184, 58, 255), font=font_sm)

    # Slot 6: Magnified detail check of mascot-alfred, sprite-skull, sprite-star + palette
    x6, y6 = 20 + 2 * 655, 58 + 398
    d.rectangle((x6, y6, x6 + 640, y6 + 360), fill=(15, 24, 32, 255), outline=(52, 213, 255, 255), width=2)
    d.text((x6 + 18, y6 + 14), "MICRO-SPRITE DETAIL (192x192) & RAIN WORLD PALETTE", fill=(52, 213, 255, 255), font=font_sm)
    for j, sname in enumerate(("mascot-alfred.png", "sprite-skull.png", "sprite-star.png")):
        sx = x6 + 18 + j * 204
        sy = y6 + 44
        draw_checkerboard(canvas, (sx, sy, sx + 192, sy + 192), tile=12)
        sim = Image.open(PIX_DIR / sname).resize((192, 192), Image.Resampling.NEAREST)
        canvas.alpha_composite(sim, (sx, sy))
        d.text((sx, sy + 198), sname, fill=(238, 244, 246, 255), font=font_sm)

    swatches = [
        ("#09101A", "VOID"), ("#17242B", "CONC"), ("#4D5E66", "STEEL"), ("#5C493C", "BRNZ"),
        ("#34D5FF", "CYAN"), ("#E6B83A", "GOLD"), ("#3EB489", "EMER"), ("#B3BF26", "MOSS"),
        ("#D16236", "RUST"), ("#E6324B", "CRIM"), ("#C86DF2", "VIOL"), ("#EEF4F6", "BONE"),
    ]
    for i, (hx, lbl) in enumerate(swatches):
        c = tuple(int(hx[j:j+2], 16) for j in (1, 3, 5)) + (255,)
        bx = x6 + 18 + (i % 6) * 101
        by = y6 + 266 + (i // 6) * 42
        d.rectangle((bx, by, bx + 90, by + 22), fill=c, outline=(238, 244, 246, 255))
        d.text((bx, by + 24), f"{lbl} {hx}", fill=(154, 176, 184, 255), font=load_font(10))

    canvas.convert("RGB").save(OUT_BANNERS, format="PNG", optimize=True)
    print(f"SAVED {OUT_BANNERS} ({canvas.size}, {OUT_BANNERS.stat().st_size}B)")


if __name__ == "__main__":
    verify_all_assets()
    build_ui_sprites_sheet()
    build_banners_sheet()
