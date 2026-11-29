#!/usr/bin/env python3
"""
Deterministic Python PIL cutout & cut-paper styling utility for Forge of Hephaestus v2.
Supports:
  --mode sprite   : Slices isolated sprites on solid chroma/studio backgrounds into transparent WebPs
                    with clean de-fringed edges and subtle cut-paper ink contour.
  --mode portrait : Tightly crops Yazid's photo, keys out the slate-blue wall cleanly via chromaticity-aware
                    edge flood-fill, applies warm TED-Ed parchment/paper-cut rim styling while keeping
                    100% likeness, and optionally writes a square bust medallion crop.
"""

from __future__ import annotations

import argparse
from collections import deque
from pathlib import Path
from PIL import Image, ImageChops, ImageEnhance, ImageFilter, ImageOps


def _color_dist_sq(c1: tuple[int, int, int], c2: tuple[int, int, int]) -> float:
    dr = c1[0] - c2[0]
    dg = c1[1] - c2[1]
    db = c1[2] - c2[2]
    return dr * dr + dg * dg + db * db


def _border_samples(rgb: Image.Image, step: int = 8) -> list[tuple[int, int, int]]:
    w, h = rgb.size
    px = rgb.load()
    samples: list[tuple[int, int, int]] = []
    for x in range(0, w, max(1, step)):
        samples.append(px[x, 0])
        samples.append(px[x, max(0, h - 1)])
    for y in range(0, h, max(1, step)):
        samples.append(px[0, y])
        samples.append(px[max(0, w - 1), y])
    return samples


def _is_green_chroma(c: tuple[int, int, int], tight: bool = False) -> bool:
    """Detect green/lime studio chroma screen and its green floor shadows without
    ever touching warm terracotta, papyrus cream, limestone, bronze gold, or espresso bark."""
    r, g, b = c
    mx = max(r, g, b)
    mn = min(r, g, b)
    if mx < 22:
        return False
    # Hue calculation in degrees [0, 360)
    diff = mx - mn
    if diff == 0:
        return False
    sat = diff / mx
    if mx == r:
        hue = 60.0 * (((g - b) / diff) % 6.0)
    elif mx == g:
        hue = 60.0 * (((b - r) / diff) + 2.0)
    else:
        hue = 60.0 * (((r - g) / diff) + 4.0)

    # Pure green-to-chartreuse studio backdrop & cast green floor shadows:
    # Hue ~ 62 deg (yellow-lime screen like agora-scroll) to 162 deg (teal-green floor)
    min_sat = 0.24 if tight else 0.17
    if 62.0 <= hue <= 162.0 and sat >= min_sat:
        # Protect warm gold/yellow pigments where Red approaches Green closely
        if hue < 76.0 and (g - r) < 12:
            return False
        # Require green excess over blue (avoid blue-teal pottery/iron shadows)
        if (g - b) >= (14 if tight else 7):
            return True
    return False


def _flood_mask_sprite(rgb: Image.Image, tol: int, bg_mode: str = "green") -> Image.Image:
    w, h = rgb.size
    px = rgb.load()

    visited = bytearray(w * h)
    bg = bytearray(w * h)
    q: deque[tuple[int, int]] = deque()

    def is_bg(c: tuple[int, int, int], tight: bool) -> bool:
        if bg_mode == "white":
            r, g, b = c
            spread = max(r, g, b) - min(r, g, b)
            min_lum = 228 if tight else 206
            return min(r, g, b) >= min_lum and spread <= 22
        return _is_green_chroma(c, tight=tight)

    def try_seed(x: int, y: int) -> None:
        idx = y * w + x
        if visited[idx]:
            return
        if is_bg(px[x, y], False):
            visited[idx] = 1
            bg[idx] = 1
            q.append((x, y))

    for x in range(w):
        try_seed(x, 0)
        try_seed(x, h - 1)
    for y in range(h):
        try_seed(0, y)
        try_seed(w - 1, y)

    while q:
        x, y = q.popleft()
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if visited[idx]:
                    continue
                nc = px[nx, ny]
                if is_bg(nc, False):
                    visited[idx] = 1
                    bg[idx] = 1
                    q.append((nx, ny))

    alpha = Image.new("L", (w, h), 255)
    apx = alpha.load()
    for y in range(h):
        row = y * w
        for x in range(w):
            if bg[row + x] or (bg_mode != "white" and is_bg(px[x, y], True)):
                apx[x, y] = 0
    return alpha


def _despill_and_rim(rgba: Image.Image, rim_px: int, rim_color: tuple[int, int, int], paper_rim: bool = False) -> Image.Image:
    w, h = rgba.size
    alpha = rgba.getchannel("A")
    # Slight smooth alpha feather after 1px erosion to drop edge halos
    eroded = alpha.filter(ImageFilter.MinFilter(3))
    soft_alpha = eroded.filter(ImageFilter.GaussianBlur(0.8))
    # Clamp semi-transparent fuzz cleanly so sprites feel scissor-cut, not blurry
    crisp_alpha = soft_alpha.point(lambda a: 0 if a < 28 else (255 if a > 225 else a))

    base = rgba.convert("RGBA")
    base.putalpha(crisp_alpha)

    # Trim tight with padding for stroke
    bbox = base.getbbox()
    if bbox:
        pad = max(8, rim_px * 3)
        l = max(0, bbox[0] - pad)
        t = max(0, bbox[1] - pad)
        r = min(w, bbox[2] + pad)
        b = min(h, bbox[3] + pad)
        base = base.crop((l, t, r, b))

    if rim_px <= 0:
        return base

    cw, ch = base.size
    a = base.getchannel("A")
    dilate_size = rim_px * 2 + 1
    outer = a.filter(ImageFilter.MaxFilter(dilate_size)).filter(ImageFilter.GaussianBlur(0.45))

    result = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    if paper_rim:
        outer2 = outer.filter(ImageFilter.MaxFilter(3))
        paper_layer = Image.new("RGBA", (cw, ch), (250, 244, 232, 255))
        paper_layer.putalpha(outer2)
        result = Image.alpha_composite(result, paper_layer)

    ink_layer = Image.new("RGBA", (cw, ch), (*rim_color, 255))
    ink_layer.putalpha(outer)
    result = Image.alpha_composite(result, ink_layer)
    result = Image.alpha_composite(result, base)
    return result


def process_sprite(src: Path, dst: Path, tol: int, rim_px: int, bg_mode: str = "green") -> None:
    img = Image.open(src).convert("RGB")
    alpha = _flood_mask_sprite(img, tol=tol, bg_mode=bg_mode)
    rgba = img.convert("RGBA")
    rgba.putalpha(alpha)

    if bg_mode != "white":
        # Spill cleanup on boundary green/lime pixels
        px = rgba.load()
        w, h = rgba.size
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                if a > 0 and g > max(r, b) + 6:
                    new_g = min(g, max(r, b) + 3)
                    px[x, y] = (r, new_g, b, a)

    out = _despill_and_rim(rgba, rim_px=rim_px, rim_color=(36, 26, 19), paper_rim=False)
    dst.parent.mkdir(parents=True, exist_ok=True)
    out.save(dst, format="WEBP", quality=92, method=6)
    print(f"SPRITE_OK {src.name} -> {dst} ({out.size[0]}x{out.size[1]})")


def _flood_mask_portrait(rgb: Image.Image, tol: int) -> Image.Image:
    """Strict HSV/luminance-bounded flood fill for the slate-blue studio wall.
    Preserves dark navy collar/hair/patches (lum < 92) and cool-lit white jacket highlights."""
    w, h = rgb.size
    px = rgb.load()
    # Sample upper wall corners and left/right upper flanks (pure backdrop)
    refs = [
        px[4, 4],
        px[w - 5, 4],
        px[w // 2, 4],
        px[4, int(h * 0.25)],
        px[w - 5, int(h * 0.25)],
        px[4, int(h * 0.65)],
        px[w - 5, int(h * 0.65)],
        px[4, h - 5],
        px[w - 5, h - 5],
    ]
    tol_sq = float(tol * tol)

    visited = bytearray(w * h)
    bg = bytearray(w * h)
    q: deque[tuple[int, int, tuple[int, int, int]]] = deque()

    def is_wall_pixel(x: int, y: int, c: tuple[int, int, int], prev_c: tuple[int, int, int] | None) -> bool:
        r, g, b = c
        lum = 0.299 * r + 0.587 * g + 0.114 * b
        # Guard dark navy collar/undershirt/hair and black sleeve patch inside upper body zone
        if lum < 85 and (0.06 * w <= x <= 0.94 * w) and y < int(h * 0.70):
            return False
        # Outer flanks / lower shadow corners can be darker slate-blue down to lum 36
        if lum < 36 or lum > 188:
            return False
        # Bottom outer flanks below sleeve patch have slightly muted blue wall shadow (B - R >= 7)
        in_lower_flank = y > int(h * 0.68) and (x < int(w * 0.24) or x > int(w * 0.76))
        min_blue_dom = 7 if in_lower_flank else 14
        if not (b >= g - 3 and b - r >= min_blue_dom and r < 142):
            return False
        near_ref = min(_color_dist_sq(c, ref) for ref in refs) <= tol_sq * (2.2 if in_lower_flank else 1.65)
        if near_ref:
            return True
        if prev_c is not None and _color_dist_sq(c, prev_c) <= tol_sq * 0.55 and (b - r) >= min_blue_dom:
            return True
        return False

    for x in range(w):
        for y in (0, h - 1):
            idx = y * w + x
            if not visited[idx] and is_wall_pixel(x, y, px[x, y], None):
                visited[idx] = 1
                bg[idx] = 1
                q.append((x, y, px[x, y]))
    for y in range(h):
        for x in (0, w - 1):
            idx = y * w + x
            if not visited[idx] and is_wall_pixel(x, y, px[x, y], None):
                visited[idx] = 1
                bg[idx] = 1
                q.append((x, y, px[x, y]))

    while q:
        x, y, prev_c = q.popleft()
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if visited[idx]:
                    continue
                nc = px[nx, ny]
                if is_wall_pixel(nx, ny, nc, prev_c):
                    visited[idx] = 1
                    bg[idx] = 1
                    q.append((nx, ny, nc))

    # Morphological closing on foreground alpha (fill small edge bites like sleeve patch highlights)
    alpha = Image.new("L", (w, h), 255)
    apx = alpha.load()
    for y in range(h):
        row = y * w
        for x in range(w):
            if bg[row + x]:
                apx[x, y] = 0
    # Close tiny speckles without blunting silhouette
    alpha = alpha.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    return alpha


def _warm_papyrus_grade(rgb: Image.Image) -> Image.Image:
    """Gentle warm parchment & ink contrast grade keeping skin and whites natural."""
    r, g, b = rgb.split()
    r = r.point(lambda v: min(255, int(v * 1.04 + 4)))
    g = g.point(lambda v: min(255, int(v * 1.01 + 1)))
    b = b.point(lambda v: max(0, int(v * 0.94)))
    warmed = Image.merge("RGB", (r, g, b))
    warmed = ImageEnhance.Contrast(warmed).enhance(1.05)
    warmed = ImageEnhance.Color(warmed).enhance(0.96)
    return warmed


def process_portrait(src: Path, dst: Path, medallion_dst: Path | None, tol: int) -> None:
    raw = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    rw, rh = raw.size
    crop_box = (
        int(rw * 0.14),
        int(rh * 0.36),
        int(rw * 0.84),
        int(rh * 0.98),
    )
    cropped = raw.crop(crop_box)
    alpha = _flood_mask_portrait(cropped, tol=tol)
    graded = _warm_papyrus_grade(cropped)

    rgba = graded.convert("RGBA")
    rgba.putalpha(alpha)

    # Neutralize residual blue spill along outer boundary pixels
    px = rgba.load()
    w, h = rgba.size
    apx = alpha.load()
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            if apx[x, y] > 0:
                has_bg = (
                    apx[x - 1, y] == 0
                    or apx[x + 1, y] == 0
                    or apx[x, y - 1] == 0
                    or apx[x, y + 1] == 0
                )
                if has_bg:
                    r, g, b, a = px[x, y]
                    if b > r + 8:
                        px[x, y] = (r, min(g, r + 3), max(0, min(b, r + 2)), a)

    # Soft 1.2px feathered edge with NO heavy black marker stroke (drop shadow handles paper lift in CSS)
    out = _despill_and_rim(rgba, rim_px=0, rim_color=(36, 26, 19), paper_rim=False)
    out.thumbnail((720, 860), Image.Resampling.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    out.save(dst, format="WEBP", quality=92, method=6)
    print(f"PORTRAIT_OK {src.name} -> {dst} ({out.size[0]}x{out.size[1]})")

    if medallion_dst is not None:
        ow, oh = out.size
        side = min(ow, int(oh * 0.62))
        mx0 = max(0, (ow - side) // 2)
        bust = out.crop((mx0, 0, mx0 + side, min(oh, side))).resize((256, 256), Image.Resampling.LANCZOS)
        medallion_dst.parent.mkdir(parents=True, exist_ok=True)
        bust.save(medallion_dst, format="WEBP", quality=92, method=6)
        print(f"MEDALLION_OK -> {medallion_dst} (256x256)")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--mode", choices=["sprite", "portrait"], required=True)
    parser.add_argument("--in", dest="src", required=True)
    parser.add_argument("--out", dest="dst", required=True)
    parser.add_argument("--medallion", dest="medallion", default=None)
    parser.add_argument("--tol", type=int, default=44)
    parser.add_argument("--rim", type=int, default=2)
    parser.add_argument("--bg", choices=["green", "white"], default="green")
    args = parser.parse_args()

    src = Path(args.src)
    dst = Path(args.dst)
    if args.mode == "sprite":
        process_sprite(src, dst, tol=args.tol, rim_px=args.rim, bg_mode=args.bg)
    else:
        med = Path(args.medallion) if args.medallion else None
        process_portrait(src, dst, med, tol=args.tol)


if __name__ == "__main__":
    main()
