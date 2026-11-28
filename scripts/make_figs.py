#!/usr/bin/env python3
"""Generate the site's figures from the real numbers in my notebooks.

Every value here was read out of the notebook outputs, not invented. The
figures are small on purpose: in this layout an image is evidence next to a
claim, not decoration.
"""

import os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "public", "figs")

INK = "#14110F"
MUTED = "#6F6553"
RULE = "#D9CFBA"
ACCENT = "#F2401F"
PAPER = "#FBF7EC"
FONT = "Helvetica Neue, Arial, Helvetica, sans-serif"

# --- measured values -------------------------------------------------------

# chess_analysis, 20% chronological holdout
CHESS_MODELS = [
    ("Always white", 0.5135),
    ("Rating rule", 0.6337),
    ("Ensemble", 0.7486),
    ("CatBoost", 0.7491),
]

# chess learning curve, logistic regression, 5-fold CV
CHESS_CURVE = [
    (3814, 0.6610), (7629, 0.6572), (11443, 0.6637), (15259, 0.6639),
    (19074, 0.6623), (22889, 0.6616), (26703, 0.6652), (30518, 0.6659),
    (34333, 0.6681), (38148, 0.6676),
]

# ames_housing_dataset, 5-fold CV RMSLE
AMES = [
    ("CatBoost", 0.1135), ("Ridge", 0.1182), ("LightGBM", 0.1264),
    ("ExtraTrees", 0.1286), ("XGBoost", 0.1349), ("RandomForest", 0.1362),
    ("Lasso", 0.3993), ("ElasticNet", 0.3993),
]

# titanic_dataset, cumulative feature steps, CatBoost vs XGBoost
TITANIC = [
    ("sex+class", 0.773, 0.773), ("+age/fare", 0.833, 0.823),
    ("+family", 0.834, 0.820), ("+title", 0.836, 0.822),
    ("+group", 0.839, 0.824), ("+deck", 0.835, 0.820),
    ("+embarked", 0.835, 0.812), ("+ticket", 0.841, 0.825),
]


def svg(w, h, body):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" '
        f'viewBox="0 0 {w} {h}" role="img" font-family="{FONT}">'
        f'<rect width="{w}" height="{h}" fill="{PAPER}"/>{body}</svg>'
    )


def label(x, y, text, size=11, fill=INK, anchor="start", weight="400", extra=""):
    return (
        f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{fill}" '
        f'text-anchor="{anchor}" font-weight="{weight}" {extra}>{text}</text>'
    )


def bars(title, rows, vmax, w=520, rowh=22, fmt="{:.4f}", note=""):
    """Horizontal bar list. Value printed at the end of the bar line."""
    pad_l, pad_r, top = 118, 46, 30
    h = top + rowh * len(rows) + (26 if note else 12)
    parts = [label(0, 14, title, 11, MUTED, extra='letter-spacing="0.06em"')]
    span = w - pad_l - pad_r
    for i, (name, val) in enumerate(rows):
        y = top + i * rowh
        bw = max(1.5, span * val / vmax)
        parts.append(label(pad_l - 8, y + 4, name, 11, INK, anchor="end"))
        parts.append(f'<rect x="{pad_l}" y="{y - 6}" width="{bw:.1f}" height="9" fill="{INK}"/>')
        parts.append(label(pad_l + bw + 6, y + 4, fmt.format(val), 11, MUTED))
    if note:
        parts.append(label(0, h - 6, note, 10, MUTED))
    return svg(w, h, "".join(parts))


def curve(title, pts, w=520, h=190):
    """Sparse line chart: one series, four y ticks, no grid."""
    pad_l, pad_r, pad_t, pad_b = 40, 58, 30, 30
    xs = [p[0] for p in pts]
    ys = [p[1] for p in pts]
    x0, x1 = min(xs), max(xs)
    y0, y1 = min(ys) - 0.002, max(ys) + 0.002
    pw, ph = w - pad_l - pad_r, h - pad_t - pad_b
    def X(v): return pad_l + pw * (v - x0) / (x1 - x0)
    def Y(v): return pad_t + ph * (1 - (v - y0) / (y1 - y0))
    parts = [label(0, 14, title, 11, MUTED, extra='letter-spacing="0.06em"')]
    parts.append(f'<line x1="{pad_l}" y1="{pad_t + ph}" x2="{pad_l + pw}" y2="{pad_t + ph}" stroke="{RULE}"/>')
    for tick in (0.66, 0.665, 0.67):
        if y0 <= tick <= y1:
            parts.append(label(pad_l - 6, Y(tick) + 4, f"{tick:.3f}", 10, MUTED, anchor="end"))
    d = " ".join(("M" if i == 0 else "L") + f"{X(x):.1f} {Y(y):.1f}" for i, (x, y) in enumerate(pts))
    parts.append(f'<path d="{d}" fill="none" stroke="{ACCENT}" stroke-width="1.5"/>')
    for x, y in pts:
        parts.append(f'<circle cx="{X(x):.1f}" cy="{Y(y):.1f}" r="2" fill="{ACCENT}"/>')
    parts.append(label(pad_l, h - 8, f"{x0 // 1000}k games", 10, MUTED))
    parts.append(label(pad_l + pw, h - 8, f"{x1 // 1000}k", 10, MUTED, anchor="end"))
    last = pts[-1]
    parts.append(label(X(last[0]) + 6, Y(last[1]) + 4, f"{last[1]:.4f}", 10, MUTED))
    return svg(w, h, "".join(parts))


def paired(title, rows, w=520, rowh=21, lo=0.76, hi=0.85):
    """Two series over an ordered set of steps, as lines with end labels."""
    pad_l, pad_r, top, bot = 40, 78, 56, 34
    h = top + rowh * len(rows) + bot
    pw = w - pad_l - pad_r
    ys = [v for r in rows for v in r[1:]]
    y0, y1 = min(ys) - 0.004, max(ys) + 0.004
    n = len(rows)
    def X(i): return pad_l + pw * i / (n - 1)
    def Y(v): return top + (h - top - bot) * (1 - (v - y0) / (y1 - y0))
    parts = [label(0, 14, title, 11, MUTED, extra='letter-spacing="0.06em"')]
    parts.append(f'<circle cx="{pad_l + pw - 96}" cy="{top - 22}" r="2.5" fill="{INK}"/>')
    parts.append(label(pad_l + pw - 90, top - 18, "CatBoost", 10, MUTED))
    parts.append(f'<circle cx="{pad_l + pw - 26}" cy="{top - 22}" r="2.5" fill="{ACCENT}"/>')
    parts.append(label(pad_l + pw - 20, top - 18, "XGBoost", 10, MUTED))
    for tick in (0.78, 0.80, 0.82, 0.84):
        if y0 <= tick <= y1:
            parts.append(f'<line x1="{pad_l}" y1="{Y(tick):.1f}" x2="{pad_l + pw}" y2="{Y(tick):.1f}" stroke="{RULE}" stroke-width="0.6"/>')
            parts.append(label(pad_l - 6, Y(tick) + 3.5, f"{tick:.2f}", 10, MUTED, anchor="end"))
    for series, color in ((1, INK), (2, ACCENT)):
        d = " ".join(("M" if i == 0 else "L") + f"{X(i):.1f} {Y(r[series]):.1f}" for i, r in enumerate(rows))
        parts.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="1.4"/>')
        for i, r in enumerate(rows):
            parts.append(f'<circle cx="{X(i):.1f}" cy="{Y(r[series]):.1f}" r="2.2" fill="{color}"/>')
        parts.append(label(X(n - 1) + 7, Y(rows[-1][series]) + 3.5, f"{rows[-1][series]:.3f}", 10, color))
    for i in range(n):
        parts.append(f'<line x1="{X(i):.1f}" y1="{h - bot + 6}" x2="{X(i):.1f}" y2="{h - bot + 10}" stroke="{RULE}"/>')
        parts.append(label(X(i), h - bot + 21, str(i), 9, MUTED, anchor="middle"))
    return svg(w, h, "".join(parts))


def pipeline(title, stages, w=520, boxh=30, gap=14):
    """Vertical flow of steps with a hairline spine and mono labels."""
    pad_l = 18
    h = 30 + len(stages) * boxh + (len(stages) - 1) * gap + 10
    parts = [label(0, 14, title, 11, MUTED, extra='letter-spacing="0.06em"')]
    top = 30
    for i, (head, sub) in enumerate(stages):
        y = top + i * (boxh + gap)
        parts.append(f'<rect x="{pad_l}" y="{y}" width="{w - pad_l}" height="{boxh}" fill="none" stroke="{RULE}"/>')
        parts.append(label(pad_l + 10, y + 13, head, 10.5, INK, weight="500"))
        parts.append(label(pad_l + 10, y + 24, sub, 9.5, MUTED, extra='font-family="ui-monospace, SFMono-Regular, Menlo, monospace"'))
        if i < len(stages) - 1:
            cx = pad_l + 14
            parts.append(f'<line x1="{cx}" y1="{y + boxh}" x2="{cx}" y2="{y + boxh + gap}" stroke="{INK}" stroke-width="1"/>')
            parts.append(f'<path d="M{cx - 3} {y + boxh + gap - 4} L{cx} {y + boxh + gap} L{cx + 3} {y + boxh + gap - 4}" fill="none" stroke="{INK}" stroke-width="1"/>')
    return svg(w, h, "".join(parts))


def main():
    os.makedirs(OUT, exist_ok=True)
    files = {
        "chess-baselines.svg": bars("CHESS, HOLD-OUT ACCURACY", CHESS_MODELS, 1.0),
        "chess-curve.svg": curve("ACCURACY VS TRAINING SIZE, LOGISTIC, 5-FOLD", CHESS_CURVE),
        "ames-rmsle.svg": bars("AMES, CROSS-VALIDATED RMSLE", AMES, 0.42),
        "titanic-steps.svg": paired("TITANIC, ACCURACY BY FEATURE STEP", TITANIC),
        "chess-pipeline.svg": pipeline("HOW THE CHESS DATASET WAS BUILT", [
            ("Lichess PGN archive", "20 GB, zstandard compressed"),
            ("Stream and parse", "python-chess, no full disk copy"),
            ("Snapshot at move 20", "one row per game"),
            ("Feature build", "ratings, clocks, material, side"),
            ("Chronological split", "80 / 20 by date, parquet"),
            ("Grade the model", "hold-out plus learning curve"),
        ]),
    }
    for name, content in files.items():
        p = os.path.normpath(os.path.join(OUT, name))
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(content)
        print(f"{name} {len(content)}B")


if __name__ == "__main__":
    main()
