#!/usr/bin/env python3
"""
Deterministic PIL plate preparation for all 6 TED-Ed Ancient Greece dioramas.
Harmonizes existing studio cut-paper illustrations in public/assets/ to the
Sunlit Papyrus, Cedar Bark, Limestone Palace, Terracotta, and Bronze palette
and exports exact 4:3 / 16:10 optimized WebP stage plates.
"""

from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageEnhance

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "public" / "assets"
OUT = ASSETS / "dioramas"


def crop_to_ratio(img: Image.Image, target_w: int, target_h: int, anchor_y: float = 0.5) -> Image.Image:
    sw, sh = img.size
    target_ratio = target_w / target_h
    src_ratio = sw / sh
    if src_ratio > target_ratio:
        new_w = int(sh * target_ratio)
        left = (sw - new_w) // 2
        box = (left, 0, left + new_w, sh)
    else:
        new_h = int(sw / target_ratio)
        max_top = max(0, sh - new_h)
        top = int(max_top * anchor_y)
        box = (0, top, sw, top + new_h)
    return img.crop(box).resize((target_w, target_h), Image.Resampling.LANCZOS)


def warm_papyrus_grade(
    img: Image.Image,
    shadow_lift: int = 0,
    brightness: float = 1.0,
    contrast: float = 1.03,
    warm_r: float = 1.02,
    cool_b: float = 0.96,
) -> Image.Image:
    rgb = img.convert("RGB")
    if shadow_lift != 0 or warm_r != 1.0 or cool_b != 1.0:
        r, g, b = rgb.split()
        r = r.point(lambda v: min(255, max(0, int(shadow_lift + v * warm_r))))
        g = g.point(lambda v: min(255, max(0, int(shadow_lift * 0.85 + v))))
        b = b.point(lambda v: min(255, max(0, int(shadow_lift * 0.72 + v * cool_b))))
        rgb = Image.merge("RGB", (r, g, b))
    if brightness != 1.0:
        rgb = ImageEnhance.Brightness(rgb).enhance(brightness)
    if contrast != 1.0:
        rgb = ImageEnhance.Contrast(rgb).enhance(contrast)
    return rgb


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)

    # 1. Hephaestus Forge Backdrop v2 (4:3, warmer sunlit-umber stone lift)
    forge = Image.open(OUT / "forge-backdrop.jpg")
    forge_v2 = warm_papyrus_grade(
        crop_to_ratio(forge, 960, 720, anchor_y=0.5),
        shadow_lift=18,
        brightness=1.10,
        contrast=1.04,
        warm_r=1.04,
        cool_b=0.92,
    )
    forge_v2.save(OUT / "forge-backdrop-v2.webp", format="WEBP", quality=90, method=6)

    # 2. Talos Agent Stack Stage v2 (16:10 crop of full-bleed terracotta arch + gears)
    talos = Image.open(ASSETS / "greek-talos-agents.png")
    talos_v2 = warm_papyrus_grade(
        crop_to_ratio(talos, 960, 600, anchor_y=0.48),
        shadow_lift=4,
        brightness=1.01,
        contrast=1.03,
        warm_r=1.02,
        cool_b=0.96,
    )
    talos_v2.save(OUT / "talos-stage-v2.webp", format="WEBP", quality=90, method=6)

    # 3. Athena Chess Stage v2 (16:10 crop framing Ionic column + chess plinth + gold arcs)
    athena = Image.open(ASSETS / "greek-athena-chess.png")
    athena_v2 = warm_papyrus_grade(
        crop_to_ratio(athena, 960, 600, anchor_y=0.45),
        shadow_lift=0,
        brightness=0.99,
        contrast=1.03,
        warm_r=1.03,
        cool_b=0.95,
    )
    athena_v2.save(OUT / "athena-stage-v2.webp", format="WEBP", quality=90, method=6)

    # 4. Oracle ML Scale Stage v2 (4:3 crop preserving stone arch, moon emblem, bronze scales)
    oracle = Image.open(ASSETS / "greek-oracle-ml.png")
    oracle_v2 = warm_papyrus_grade(
        crop_to_ratio(oracle, 960, 720, anchor_y=0.48),
        shadow_lift=2,
        brightness=0.99,
        contrast=1.03,
        warm_r=1.02,
        cool_b=0.95,
    )
    oracle_v2.save(OUT / "oracle-stage-v2.webp", format="WEBP", quality=90, method=6)

    # 5. Agora Forum Backdrop v2 (16:10 sunlit travertine colonnade)
    agora = Image.open(OUT / "athena-colonnade-backdrop.jpg")
    agora_v2 = warm_papyrus_grade(
        crop_to_ratio(agora, 960, 600, anchor_y=0.45),
        shadow_lift=14,
        brightness=1.12,
        contrast=1.01,
        warm_r=1.04,
        cool_b=0.93,
    )
    agora_v2.save(OUT / "agora-backdrop-v2.webp", format="WEBP", quality=90, method=6)

    # 6. Merchant Workshop Backdrop v2 (16:10 warm Mediterranean dusk bay)
    workshop = Image.open(OUT / "talos-volcano-backdrop.jpg")
    workshop_v2 = warm_papyrus_grade(
        crop_to_ratio(workshop, 960, 600, anchor_y=0.52),
        shadow_lift=12,
        brightness=1.08,
        contrast=1.02,
        warm_r=1.04,
        cool_b=0.93,
    )
    workshop_v2.save(OUT / "workshop-backdrop-v2.webp", format="WEBP", quality=90, method=6)

    print("ALL_6_PLATES_OK")


if __name__ == "__main__":
    main()
