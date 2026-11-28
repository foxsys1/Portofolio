"""Generates the printed plates used as artwork on the portfolio.

Every plate is drawn from real values: the Titanic passenger table shipped in the
repository, the Ames submission the model produced, and the learning-curve numbers
from the chess notebook. No stock imagery, no generated photography, no icons.

Output: public/figs/plate-*.svg and public/figs/mark.svg
"""

import csv
import os
from statistics import median

PAPER = "#F5EFE2"
INK = "#14110F"
VERM = "#F2401F"
BLUE = "#1D3FD4"
YELL = "#FFC400"
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "figs")

MONO = "DM Mono, ui-monospace, monospace"
SERIF = "Instrument Serif, Georgia, serif"


def head(w, h, extra=""):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
        f'width="{w}" height="{h}" role="img">{extra}'
    )


def txt(x, y, s, size=13, fill=INK, family=MONO, weight="400", spacing="0.08em", anchor="start"):
    s = str(s).replace("&", "&amp;").replace("<", "&lt;")
    return (
        f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" fill="{fill}" '
        f'font-weight="{weight}" letter-spacing="{spacing}" text-anchor="{anchor}">{s}</text>'
    )


def halftone(cx, cy, r, ink, step=7.0, dot=1.9, opacity=None):
    """A disc of dots, the way a risograph screens a flat colour."""
    out = []
    y = -r
    row = 0
    while y <= r:
        x = -r + (step / 2 if row % 2 else 0)
        while x <= r:
            d = (x * x + y * y) ** 0.5
            if d <= r:
                k = 1.0 - (d / r) ** 2 * 0.55
                rr = dot * k
                out.append(
                    f'<circle cx="{cx + x:.1f}" cy="{cy + y:.1f}" r="{rr:.2f}"/>'
                )
            x += step
        y += step * 0.87
        row += 1
    op = f' opacity="{opacity}"' if opacity else ""
    return f'<g fill="{ink}"{op}>' + "".join(out) + "</g>"


_SCREEN_N = 0


def screen(cx, cy, r, ink, dot_max=2.7, step=8.0, rings=7, opacity=None):
    """A screened disc built from repeating dot tiles clipped to concentric rings.

    Same look as halftone(), but a few hundred bytes instead of twelve thousand
    circles, so the browser paints it in one pass.
    """
    global _SCREEN_N
    _SCREEN_N += 1
    defs, body = [], []
    for i in range(rings):
        # outer ring has the smallest dots, the centre the largest
        t = i / max(1, rings - 1)
        rr = dot_max * (0.34 + 0.66 * t)
        pid = f"s{_SCREEN_N}_{i}"
        defs.append(
            f'<pattern id="{pid}" width="{step}" height="{step}" patternUnits="userSpaceOnUse">'
            f'<circle cx="{step/2:.2f}" cy="{step/2:.2f}" r="{rr:.2f}" fill="{ink}"/></pattern>'
        )
    op = f' opacity="{opacity}"' if opacity else ""
    for i in range(rings):
        r_out = r * (1 - i / rings)
        r_in = r * (1 - (i + 1) / rings)
        if r_in <= 0.5:
            d = (f"M {cx-r_out:.1f},{cy:.1f} "
                 f"a {r_out:.1f},{r_out:.1f} 0 1,0 {2*r_out:.1f},0 "
                 f"a {r_out:.1f},{r_out:.1f} 0 1,0 {-2*r_out:.1f},0 Z")
        else:
            d = (f"M {cx-r_out:.1f},{cy:.1f} "
                 f"a {r_out:.1f},{r_out:.1f} 0 1,0 {2*r_out:.1f},0 "
                 f"a {r_out:.1f},{r_out:.1f} 0 1,0 {-2*r_out:.1f},0 Z "
                 f"M {cx-r_in:.1f},{cy:.1f} "
                 f"a {r_in:.1f},{r_in:.1f} 0 1,0 {2*r_in:.1f},0 "
                 f"a {r_in:.1f},{r_in:.1f} 0 1,0 {-2*r_in:.1f},0 Z")
        body.append(f'<path d="{d}" fill="url(#{pid})" fill-rule="evenodd"{op}/>')
    return "<defs>" + "".join(defs) + "</defs>" + "".join(body)


# ---------------------------------------------------------------- hero mark
def mark():
    w = h = 900
    parts = [head(w, h)]
    parts.append(f'<rect width="{w}" height="{h}" fill="{PAPER}"/>')
    # three screened discs, deliberately out of register, no type: the caption
    # lives in the page so it stays real text
    for gx in range(0, w + 1, 75):
        parts.append(f'<line x1="{gx}" y1="0" x2="{gx}" y2="{h}" stroke="{INK}" stroke-width="0.6" opacity="0.14"/>')
    for gy in range(0, h + 1, 75):
        parts.append(f'<line x1="0" y1="{gy}" x2="{w}" y2="{gy}" stroke="{INK}" stroke-width="0.6" opacity="0.14"/>')
    parts.append(screen(348, 372, 258, VERM, dot_max=2.9, step=8))
    parts.append(screen(520, 486, 214, BLUE, dot_max=2.7, step=8))
    parts.append(screen(438, 586, 168, YELL, dot_max=2.5, step=7))
    parts.append(f'<rect x="1" y="1" width="{w-2}" height="{h-2}" fill="none" stroke="{INK}" stroke-width="3"/>')
    parts.append("</svg>")
    return "".join(parts)


# ------------------------------------------------------------- chess plate
CHESS_CURVE = [(3814, 0.6610), (9523, 0.6639), (19028, 0.6661), (28571, 0.6670), (38148, 0.6676)]


def chess():
    w, h = 1200, 860
    pad_l, pad_r, top, bot = 96, 84, 210, 150
    pw, ph = w - pad_l - pad_r, h - top - bot
    xs = [p[0] for p in CHESS_CURVE]
    ys = [p[1] for p in CHESS_CURVE]
    lo, hi = 0.6575, 0.6715

    def px(g):
        return pad_l + (g - xs[0]) / (xs[-1] - xs[0]) * pw

    def py(a):
        return top + ph - (a - lo) / (hi - lo) * ph

    parts = [head(w, h)]
    parts.append(f'<rect width="{w}" height="{h}" fill="{PAPER}"/>')

    # one dot per thousand games in the training set
    total = 38148
    dots = total // 1000
    for i in range(dots):
        games = (i + 1) * 1000
        t = (games - xs[0]) / (xs[-1] - xs[0])
        t = max(0.0, min(1.0, t))
        # linear interpolation of the measured curve
        acc = ys[0]
        for j in range(len(xs) - 1):
            if xs[j] <= games <= xs[j + 1]:
                f = (games - xs[j]) / (xs[j + 1] - xs[j])
                acc = ys[j] + f * (ys[j + 1] - ys[j])
                break
        cx, cy = px(max(games, xs[0])), py(acc)
        r = 34 - t * 10
        parts.append(screen(cx, cy + 7, r, VERM, dot_max=2.6, step=9, opacity=0.5))
        parts.append(halftone(cx, cy, r, BLUE, step=9, dot=2.2))
        parts.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="2.4" fill="{INK}"/>')

    # floor rule and the honest axis
    parts.append(f'<rect x="{pad_l}" y="{top + ph}" width="{pw}" height="2" fill="{INK}"/>')
    for g, a in CHESS_CURVE:
        parts.append(f'<rect x="{px(g):.1f}" y="{top + ph}" width="1.5" height="9" fill="{INK}"/>')
        parts.append(txt(px(g), top + ph + 36, f"{g:,}", 17, INK, anchor="middle"))
    parts.append(txt(pad_l, top + ph + 68, "GAMES IN THE TRAINING SET", 17, "#6F6553"))

    # value labels at the ends
    parts.append(txt(px(xs[0]) - 18, py(ys[0]) - 46, "0.6610", 24, INK, weight="500"))
    parts.append(txt(px(xs[-1]), py(ys[-1]) - 52, "0.6676", 24, INK, weight="500", anchor="end"))

    # masthead of the plate
    parts.append(txt(pad_l, 104, "One dot per thousand games", 46, INK, family=SERIF, weight="400", spacing="0"))
    parts.append(txt(pad_l, 142, "LEARNING CURVE, LOGISTIC REGRESSION, FIVE FOLDS, ACCURACY 0.6575 TO 0.6715", 16, "#6F6553"))
    parts.append(txt(w - pad_r, 146, "0.6676 AT 38,148 GAMES, FROM 0.6610", 16, INK, anchor="end"))
    parts.append("</svg>")
    return "".join(parts)


# --------------------------------------------------------------- ames plate
def ames():
    rows = list(csv.DictReader(open("/workspace/ml-readmes/ames_housing_dataset/projects/ames_house_prices/submission.csv")))
    vals = sorted(float(r["SalePrice"]) for r in rows)
    w, h = 1200, 860
    pad_l, pad_r, top, bot = 96, 84, 250, 140
    pw, ph = w - pad_l - pad_r, h - top - bot
    n = len(vals)
    bins = 220
    step = n / bins
    series = []
    for b in range(bins):
        chunk = vals[int(b * step): max(int(b * step) + 1, int((b + 1) * step))]
        series.append(sum(chunk) / len(chunk))
    vmax = max(series)

    parts = [head(w, h)]
    parts.append(f'<rect width="{w}" height="{h}" fill="{PAPER}"/>')

    bar_w = pw / bins
    tail = int(bins * 0.97)
    for i, v in enumerate(series):
        bh = v / vmax * ph
        x = pad_l + i * bar_w
        ink = YELL if i >= tail else VERM
        parts.append(f'<rect x="{x:.2f}" y="{top + ph - bh:.1f}" width="{bar_w - 1.2:.2f}" height="{bh:.1f}" fill="{ink}"/>')
        # misregistered ghost bar in blue
        if i < tail:
            parts.append(f'<rect x="{x + 3:.2f}" y="{top + ph - bh + 7:.1f}" width="{bar_w - 1.2:.2f}" height="{bh * 0.55:.1f}" fill="{BLUE}" opacity="0.18"/>')

    med = median(vals)
    my = top + ph - med / vmax * ph
    parts.append(f'<rect x="{pad_l}" y="{my:.1f}" width="{pw}" height="2" fill="{INK}"/>')
    parts.append(txt(pad_l + 8, my - 12, f"MEDIAN PREDICTION ${med:,.0f}", 17, INK))

    parts.append(f'<rect x="{pad_l}" y="{top + ph}" width="{pw}" height="2" fill="{INK}"/>')
    parts.append(txt(pad_l, top + ph + 36, "$43,175", 17, INK))
    parts.append(txt(pad_l + pw / 2, top + ph + 36, "PREDICTIONS, SORTED BY PRICE", 17, "#6F6553", anchor="middle"))
    parts.append(txt(pad_l + pw, top + ph + 36, "$652,918", 17, INK, anchor="end"))
    parts.append(txt(pad_l, top + ph + 70, "1,459 PREDICTIONS, CATBOOST RMSLE 0.1135, TOP 3% IN YELLOW", 17, "#6F6553"))

    parts.append(txt(pad_l, 104, "What the model thinks houses cost", 46, INK, family=SERIF, weight="400", spacing="0"))
    parts.append(txt(pad_l, 142, "EVERY PREDICTION THE KAGGLE SUBMISSION CONTAINS, SORTED BY VALUE", 16, "#6F6553"))
    parts.append(txt(w - pad_r, 146, "1,459 ROWS, RMSLE 0.1135", 16, INK, anchor="end"))
    parts.append("</svg>")
    return "".join(parts)


# ------------------------------------------------------------ titanic plate
def titanic():
    path = "/workspace/ml-readmes/titanic_dataset/data/train.csv"
    rows = list(csv.DictReader(open(path)))
    groups = [("1ST", "FEMALE", 1, "female"), ("1ST", "MALE", 1, "male"),
              ("2ND", "FEMALE", 2, "female"), ("2ND", "MALE", 2, "male"),
              ("3RD", "FEMALE", 3, "female"), ("3RD", "MALE", 3, "male")]
    data = []
    for cls, sex, pc, sx in groups:
        g = [r for r in rows if r["Pclass"] == str(pc) and r["Sex"] == sx]
        surv = sum(1 for r in g if r["Survived"] == "1")
        data.append((cls, sex, len(g), surv))

    w, h = 1200, 860
    pad_l, pad_r, top, bot = 96, 84, 300, 130
    ph = h - top - bot
    n = len(data)
    colw = (w - pad_l - pad_r) / n
    dots_total = sum(d[2] for d in data)
    pitch = 9.6
    part_d = 6.6

    parts = [head(w, h)]
    parts.append(f'<rect width="{w}" height="{h}" fill="{PAPER}"/>')

    worst = max(d[2] for d in data)
    for i, (cls, sex, total, surv) in enumerate(data):
        cx = pad_l + colw * (i + 0.5)
        # dots stack from the baseline up, survivors at the bottom
        for k in range(total):
            row = k // int(colw // pitch)
            col = k % int(colw // pitch)
            x = pad_l + colw * i + 8 + col * pitch
            y = top + ph - 8 - row * pitch
            fill = YELL if k < surv else INK
            parts.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{part_d/2:.2f}" fill="{fill}"/>')
        share = surv / total * 100
        parts.append(txt(cx, top + ph + 40, f"{share:.0f}%", 34, INK, family=SERIF, weight="400", spacing="0", anchor="middle"))
        parts.append(txt(cx, top + ph + 68, f"{surv} OF {total}", 15, "#6F6553", anchor="middle"))
        parts.append(txt(cx, 246, cls, 17, INK, anchor="middle"))
        parts.append(txt(cx, 270, sex, 17, "#6F6553", anchor="middle"))

    # legend
    parts.append(f'<circle cx="{pad_l + 5}" cy="196" r="4.5" fill="{YELL}"/>')
    parts.append(txt(pad_l + 20, 201, "SURVIVED", 16, INK))
    parts.append(f'<circle cx="{pad_l + 118}" cy="196" r="4.5" fill="{INK}"/>')
    parts.append(txt(pad_l + 133, 201, "DIED", 16, INK))

    parts.append(txt(pad_l, 104, "Eight hundred and ninety one people", 46, INK, family=SERIF, weight="400", spacing="0"))
    parts.append(txt(pad_l, 142, "EVERY ROW OF THE TRAINING TABLE, GROUPED BY CLASS AND SEX", 16, "#6F6553"))
    parts.append(txt(w - pad_r, 146, f"{dots_total} ROWS, 342 SURVIVED", 16, INK, anchor="end"))
    parts.append("</svg>")
    return "".join(parts)


# ------------------------------------------------------------------- grain
def grain():
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">'
        '<filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/>'
        '<feColorMatrix type="saturate" values="0"/></filter>'
        '<rect width="160" height="160" filter="url(#g)" opacity="0.55"/></svg>'
    )


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, svg in (("mark.svg", mark()), ("plate-chess.svg", chess()),
                      ("plate-ames.svg", ames()), ("plate-titanic.svg", titanic()),
                      ("grain.svg", grain())):
        with open(os.path.join(OUT, name), "w") as f:
            f.write(svg)
        print(name, len(svg), "B")


if __name__ == "__main__":
    main()
