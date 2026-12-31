#!/usr/bin/env python3
"""Generate B&W Comic Halftone Cutout Portrait (+ optional color-pop variant)
from Yazid's real transparent cutout portrait.

Outputs:
  - public/assets/comic/yazid-halftone.png        (800x1040)
  - public/assets/comic/yazid-halftone-color.png  (800x1040)
"""

from __future__ import annotations

import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageOps

ROOT = Path("/workspace/portfolio")
SRC = ROOT / "public" / "assets" / "yazid-portrait.webp"
OUT_DIR = ROOT / "public" / "assets" / "comic"
OUT_BW = OUT_DIR / "yazid-halftone.png"
OUT_COLOR = OUT_DIR / "yazid-halftone-color.png"

W, H = 800, 1040


def make_halftone_dots(
    gray: np.ndarray,
    pitch: float = 7.0,
    angle_deg: float = 45.0,
    min_dot: float = 0.0,
    max_ratio: float = 0.62,
    gamma: float = 1.0,
) -> np.ndarray:
    """Return a binary/anti-aliased dot mask in [0, 1] where 1 = ink dot."""
    h, w = gray.shape
    rad = math.radians(angle_deg)
    ca, sa = math.cos(rad), math.sin(rad)

    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    cx, cy = w * 0.5, h * 0.5
    u = (xx - cx) * ca + (yy - cy) * sa
    v = -(xx - cx) * sa + (yy - cy) * ca

    # Distance from nearest rotated grid cell center
    du = (u / pitch) - np.floor(u / pitch) - 0.5
    dv = (v / pitch) - np.floor(v / pitch) - 0.5
    dist = np.sqrt(du * du + dv * dv) * pitch

    # Darkness in [0, 1]
    darkness = np.clip(1.0 - gray / 255.0, 0.0, 1.0) ** gamma
    radius = np.clip(darkness * max_ratio * pitch, min_dot, max_ratio * pitch)

    # Anti-aliased circle edge (~1.0 px feather)
    dot = np.clip(radius + 0.55 - dist, 0.0, 1.0)
    return dot


def draw_speedlines(
    size: tuple[int, int],
    center: tuple[float, float],
    count: int = 44,
    ink_color: tuple[int, int, int] = (16, 16, 16),
    seed: int = 17,
    alpha: int = 90,
) -> Image.Image:
    w, h = size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    rng = np.random.default_rng(seed)
    max_r = math.hypot(w, h) * 1.15
    cx, cy = center
    for i in range(count):
        base = (i / count) * math.tau + float(rng.uniform(-0.04, 0.04))
        spread = float(rng.uniform(0.014, 0.036))
        inner = float(rng.uniform(180, 290))
        x0 = cx + math.cos(base) * inner
        y0 = cy + math.sin(base) * inner
        x1 = cx + math.cos(base - spread) * max_r
        y1 = cy + math.sin(base - spread) * max_r
        x2 = cx + math.cos(base + spread) * max_r
        y2 = cy + math.sin(base + spread) * max_r
        draw.polygon([(x0, y0), (x1, y1), (x2, y2)], fill=(*ink_color, alpha))
    return layer


def build_comic_backdrop(color_mode: bool = False) -> Image.Image:
    """Create dynamic 5-panel manga/comic backdrop with Ben-Day dots & speedlines."""
    base_col = (242, 240, 232) if not color_mode else (255, 247, 200)
    img = Image.new("RGB", (W, H), base_col)

    # Panel polygons (slightly overlapping edges, cropped cleanly by canvas)
    panels = [
        {
            "poly": [(0, 0), (500, 0), (310, 390), (0, 285)],
            "fill": (218, 218, 214) if not color_mode else (184, 216, 255),
            "kind": "halftone",
            "tone": 165,
            "pitch": 13.0,
            "angle": 38.0,
            "dot_col": (128, 128, 122) if not color_mode else (74, 144, 226),
        },
        {
            "poly": [(500, 0), (W, 0), (W, 430), (310, 390)],
            "fill": (236, 236, 232) if not color_mode else (255, 235, 110),
            "kind": "speedlines",
            "dot_col": (16, 16, 16),
        },
        {
            "poly": [(0, 285), (310, 390), (260, 740), (0, 820)],
            "fill": (244, 244, 240) if not color_mode else (255, 198, 230),
            "kind": "speedlines",
            "dot_col": (16, 16, 16),
        },
        {
            "poly": [(310, 390), (W, 430), (W, H), (440, H), (260, 740)],
            "fill": (208, 208, 203) if not color_mode else (130, 232, 208),
            "kind": "halftone",
            "tone": 148,
            "pitch": 11.0,
            "angle": 45.0,
            "dot_col": (98, 98, 94) if not color_mode else (32, 145, 122),
        },
        {
            "poly": [(0, 820), (260, 740), (440, H), (0, H)],
            "fill": (184, 184, 179) if not color_mode else (255, 122, 115),
            "kind": "halftone",
            "tone": 122,
            "pitch": 9.5,
            "angle": 22.0,
            "dot_col": (70, 70, 68) if not color_mode else (196, 48, 42),
        },
    ]

    for idx, p in enumerate(panels):
        mask = Image.new("L", (W, H), 0)
        ImageDraw.Draw(mask).polygon(p["poly"], fill=255)

        panel_img = Image.new("RGB", (W, H), p["fill"])
        if p["kind"] == "halftone":
            # Subtle vertical gradient inside panel so halftone dots vary organically
            yy = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None]
            xx = np.linspace(0.0, 1.0, W, dtype=np.float32)[None, :]
            grad = np.clip(p["tone"] + 58.0 * (yy - 0.5) + 28.0 * (xx - 0.5), 40, 240)
            dots = make_halftone_dots(grad, pitch=p["pitch"], angle_deg=p["angle"], max_ratio=0.52)
            arr = np.array(panel_img, dtype=np.float32)
            dc = np.array(p["dot_col"], dtype=np.float32)
            out = arr * (1.0 - dots[..., None]) + dc * dots[..., None]
            panel_img = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGB")
        else:
            sl = draw_speedlines(
                (W, H),
                center=(W * 0.5, H * 0.42),
                count=38 + idx * 4,
                ink_color=p["dot_col"],
                seed=21 + idx,
                alpha=44 if not color_mode else 50,
            )
            panel_img = Image.alpha_composite(panel_img.convert("RGBA"), sl).convert("RGB")

        img.paste(panel_img, (0, 0), mask)

    # Thick comic gutters: white outer strip + crisp #101010 center ink line
    gutter_lines = [
        ((500, -10), (310, 390)),
        ((310, 390), (-10, 285)),
        ((310, 390), (W + 10, 430)),
        ((310, 390), (260, 740)),
        ((260, 740), (-10, 820)),
        ((260, 740), (440, H + 10)),
    ]
    draw = ImageDraw.Draw(img)
    for a, b in gutter_lines:
        draw.line([a, b], fill=(16, 16, 16), width=14)
    for a, b in gutter_lines:
        draw.line([a, b], fill=(255, 254, 250), width=6)

    # Subtle outer comic panel border inside frame
    draw.rectangle([0, 0, W - 1, H - 1], outline=(16, 16, 16), width=6)
    return img


def build_jagged_sticker_polygon(alpha_mask: np.ndarray, pad: int = 30) -> list[tuple[int, int]]:
    """Build a bold, angular comic-book cutout polygon around the subject silhouette."""
    h, w = alpha_mask.shape
    ys, xs = np.where(alpha_mask > 20)
    if len(xs) == 0:
        return [(0, 0), (w, 0), (w, h), (0, h)]

    # Expand alpha mask outward cleanly via MaxFilter iterations
    pil_m = Image.fromarray((alpha_mask > 20).astype(np.uint8) * 255, "L")
    steps = max(1, pad // 6)
    for _ in range(steps):
        pil_m = pil_m.filter(ImageFilter.MaxFilter(13))
    exp = np.array(pil_m) > 127

    # Radial rays from silhouette centroid to trace outer boundary
    cy = float(np.mean(ys))
    cx = float(np.mean(xs))

    # Pre-sample 36 angles with slight alternating comic spike jitter
    n_pts = 34
    rng = np.random.default_rng(42)
    pts: list[tuple[int, int]] = []
    max_dist = math.hypot(w, h)
    for i in range(n_pts):
        ang = (i / n_pts) * math.tau
        dx, dy = math.cos(ang), math.sin(ang)
        # March outward to find furthest silhouette pixel along ray
        rs = np.arange(0, max_dist, 3.0)
        rx = np.clip((cx + dx * rs).astype(np.int32), 0, w - 1)
        ry = np.clip((cy + dy * rs).astype(np.int32), 0, h - 1)
        hits = exp[ry, rx]
        if np.any(hits):
            last_idx = int(np.where(hits)[0][-1])
            r_hit = float(rs[last_idx])
        else:
            r_hit = 120.0
        # Add bold comic-sticker angular variation (zig-zag feel like oqexip)
        spike = float(rng.choice([12.0, 26.0, 40.0, 18.0])) if i % 2 == 0 else float(rng.uniform(-4.0, 10.0))
        r_out = r_hit + spike
        px = int(round(cx + dx * r_out))
        py = int(round(cy + dy * r_out))
        pts.append((max(14, min(w - 14, px)), max(14, min(h - 14, py))))

    # Let bottom edge flare cleanly past canvas bottom so portrait grounds naturally
    grounded: list[tuple[int, int]] = []
    for px, py in pts:
        if py > h - 85:
            grounded.append((px, h + 18))
        else:
            grounded.append((px, py))
    return grounded


def compute_sobel_edges(gray: np.ndarray) -> np.ndarray:
    """Simple Sobel edge magnitude normalized to [0, 1]."""
    g = gray.astype(np.float32) / 255.0
    gx = (
        -g[:-2, :-2] + g[:-2, 2:]
        - 2 * g[1:-1, :-2] + 2 * g[1:-1, 2:]
        - g[2:, :-2] + g[2:, 2:]
    )
    gy = (
        -g[:-2, :-2] - 2 * g[:-2, 1:-1] - g[:-2, 2:]
        + g[2:, :-2] + 2 * g[2:, 1:-1] + g[2:, 2:]
    )
    mag = np.zeros_like(g)
    mag[1:-1, 1:-1] = np.sqrt(gx * gx + gy * gy)
    return np.clip(mag, 0.0, 1.0)


def process_portrait(color_mode: bool = False) -> Image.Image:
    backdrop = build_comic_backdrop(color_mode=color_mode).convert("RGBA")

    src = Image.open(SRC).convert("RGBA")
    # Crop transparent whitespace tightly first
    bbox = src.getbbox()
    if bbox:
        src = src.crop(bbox)

    # Scale Yazid cleanly to fill ~90% of canvas height, anchored at bottom
    target_h = int(H * 0.91)
    scale = target_h / src.height
    target_w = int(round(src.width * scale))
    if target_w > int(W * 0.92):
        scale = (W * 0.92) / src.width
        target_w = int(round(src.width * scale))
        target_h = int(round(src.height * scale))
    src = src.resize((target_w, target_h), Image.Resampling.LANCZOS)

    # Place onto full canvas, slightly below top edge so sticker fits comfortably
    canvas_rgba = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ox = (W - target_w) // 2
    oy = H - target_h + 12
    canvas_rgba.paste(src, (ox, oy), src)

    alpha = np.array(canvas_rgba.getchannel("A"))
    rgb = np.array(canvas_rgba.convert("RGB"), dtype=np.float32)

    # Clean up thin semi-transparent halo fringe around cutout
    alpha_clean = np.clip((alpha.astype(np.float32) - 42.0) / 170.0, 0.0, 1.0)
    alpha_u8 = (alpha_clean * 255.0).astype(np.uint8)

    # Build bold jagged comic sticker edge behind subject
    sticker_poly = build_jagged_sticker_polygon(alpha_u8, pad=26)
    sticker_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(sticker_layer)
    # Crisp white sticker fill first, then dilate alpha mask for uniform thick #101010 outer border!
    fill_mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(fill_mask).polygon(sticker_poly, fill=255)
    outer_mask = fill_mask.filter(ImageFilter.MaxFilter(21))  # ~10px uniform ink border all around
    shadow_mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow_mask).polygon([(x + 7, y + 7) for x, y in sticker_poly], fill=255)
    shadow_mask = shadow_mask.filter(ImageFilter.MaxFilter(19))

    s_shadow = Image.new("RGBA", (W, H), (16, 16, 16, 0))
    s_shadow.putalpha(shadow_mask)
    s_border = Image.new("RGBA", (W, H), (16, 16, 16, 0))
    s_border.putalpha(outer_mask)
    s_white = Image.new("RGBA", (W, H), (255, 255, 255, 0))
    s_white.putalpha(fill_mask)

    sticker_layer = Image.alpha_composite(sticker_layer, s_shadow)
    sticker_layer = Image.alpha_composite(sticker_layer, s_border)
    sticker_layer = Image.alpha_composite(sticker_layer, s_white)
    backdrop = Image.alpha_composite(backdrop, sticker_layer)

    # Prepare high-contrast portrait treatment (keep jacket folds & skin natural)
    gray_pil = ImageOps.grayscale(canvas_rgba.convert("RGB"))
    gray_pil = ImageEnhance.Contrast(gray_pil).enhance(1.18)
    gray_pil = ImageEnhance.Brightness(gray_pil).enhance(0.96)
    gray_pil = ImageEnhance.Sharpness(gray_pil).enhance(1.25)
    gray = np.array(gray_pil, dtype=np.float32)

    # Gentle comic S-curve preserving jacket highlights & midtone folds
    norm = gray / 255.0
    scurve = np.clip(norm + 0.08 * np.sin((norm - 0.5) * math.pi), 0.0, 1.0)
    gray_sc = scurve * 255.0

    # Ben-Day halftone dot screen over midtones/shadows
    dots = make_halftone_dots(gray_sc, pitch=6.2, angle_deg=45.0, max_ratio=0.54, gamma=1.22)

    # Protect face & smile so portrait stays super crisp and flattering; richer halftone on jacket/shadows
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    face_dist = ((xx - W * 0.5) / 150.0) ** 2 + ((yy - H * 0.25) / 165.0) ** 2
    face_protect = np.exp(-face_dist * 1.65)
    dot_strength = np.clip(0.38 * (1.0 - 0.88 * face_protect), 0.03, 0.38)

    # Blend halftone into grayscale portrait
    ink_val = 20.0
    halftoned_bw = gray_sc * (1.0 - dot_strength * dots) + ink_val * (dot_strength * dots)

    # Subtle hand-inked Sobel contour lines (stronger on jacket folds, very light on skin)
    edge = compute_sobel_edges(gray_sc)
    ink_line = np.clip((edge - 0.22) / 0.28, 0.0, 1.0)
    ink_line_strength = 0.42 * (1.0 - 0.82 * face_protect)
    halftoned_bw = halftoned_bw * (1.0 - ink_line * ink_line_strength) + 16.0 * (ink_line * ink_line_strength)

    if not color_mode:
        # Pure B&W comic newsprint warmth
        out_rgb = np.stack([
            halftoned_bw,
            halftoned_bw,
            np.clip(halftoned_bw * 0.99, 0, 255),
        ], axis=-1)
    else:
        # Pop-art subtle color hover variant (muted comic color + halftone ink)
        color_pil = ImageEnhance.Color(canvas_rgba.convert("RGB")).enhance(1.18)
        color_pil = ImageEnhance.Contrast(color_pil).enhance(1.22)
        c_arr = np.array(color_pil, dtype=np.float32)
        out_rgb = c_arr * (1.0 - dot_strength[..., None] * dots[..., None] * 0.72) + 16.0 * (
            dot_strength[..., None] * dots[..., None] * 0.72
        )
        out_rgb = out_rgb * (1.0 - ink_line[..., None] * ink_line_strength[..., None]) + 16.0 * (
            ink_line[..., None] * ink_line_strength[..., None]
        )

    # Crisp 4px dark ink outline directly hugging Yazid's shoulder/hair silhouette
    sil_pil = Image.fromarray(alpha_u8, "L")
    sil_outer = sil_pil.filter(ImageFilter.MaxFilter(7))
    sil_edge = np.clip((np.array(sil_outer, dtype=np.float32) - np.array(sil_pil, dtype=np.float32)) / 255.0, 0.0, 1.0)

    outline_layer = Image.new("RGBA", (W, H), (16, 16, 16, 0))
    outline_layer.putalpha(Image.fromarray((sil_edge * 255).astype(np.uint8), "L"))
    backdrop = Image.alpha_composite(backdrop, outline_layer)

    subject_layer = Image.fromarray(
        np.concatenate([np.clip(out_rgb, 0, 255).astype(np.uint8), alpha_u8[..., None]], axis=-1),
        "RGBA",
    )
    backdrop = Image.alpha_composite(backdrop, subject_layer)

    # Re-stroke final crisp comic inner frame so speedlines/sticker bottom stay boxed
    final_rgb = backdrop.convert("RGB")
    ImageDraw.Draw(final_rgb).rectangle([0, 0, W - 1, H - 1], outline=(16, 16, 16), width=8)
    return final_rgb


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    bw = process_portrait(color_mode=False)
    bw.save(OUT_BW, format="PNG", optimize=True)
    cp = process_portrait(color_mode=True)
    cp.save(OUT_COLOR, format="PNG", optimize=True)
    print(f"Saved {OUT_BW} ({bw.size}, {OUT_BW.stat().st_size} bytes)")
    print(f"Saved {OUT_COLOR} ({cp.size}, {OUT_COLOR.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
