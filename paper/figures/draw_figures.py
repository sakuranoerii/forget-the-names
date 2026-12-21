"""Draw the TIDE and H08 figures from a Kepler model and the local paired ratings."""
from pathlib import Path
import csv
from itertools import product
import matplotlib as mpl
mpl.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
import numpy as np

HERE = Path(__file__).resolve().parent
W = 6.8 * 72  # coordinates in typographic points
INK, MUTED, RULE = "#182d38", "#415767", "#c0cdd1"
TEAL, PALE, RUST = "#00655f", "#d2e9e5", "#934211"
mpl.rcParams.update({
    "pdf.fonttype": 42, "font.family": "DejaVu Sans",
    "mathtext.fontset": "dejavusans", "font.size": 9,
    "text.color": INK, "xtick.color": INK, "ytick.color": INK,
    "axes.labelcolor": INK, "axes.edgecolor": MUTED,
    "axes.linewidth": 0.65, "path.simplify": False,
    "savefig.facecolor": "white",
})


def page(height):
    fig = plt.figure(figsize=(W / 72, height / 72))
    sheet = fig.add_axes([0, 0, 1, 1], xlim=(0, W), ylim=(height, 0))
    sheet.set_axis_off()
    return fig, sheet


def label(ax, x, y, s, size=9, color=INK, bold=False, align="left"):
    return ax.text(x, y, s, ha=align, va="center", fontsize=size, color=color,
                   fontweight="bold" if bold else "normal", linespacing=1.29)


def save(fig, name, title):
    fig.savefig(HERE / (name + ".pdf"), metadata={"Title": title, "CreationDate": None})
    fig.savefig(HERE / (name + ".png"), dpi=300, metadata={"Title": title})
    plt.close(fig)


def strength_change(time, e):
    """Compute q/C for t/P = time, with s = 0 at apoapsis."""
    mean = np.pi * (1 + 2 * time)
    E = mean.copy()
    for _ in range(8):
        E -= (E - e * np.sin(E) - mean) / (1 - e * np.cos(E))
    assert np.max(np.abs(E - e * np.sin(E) - mean)) < 1e-13
    scaled_r = 1 - e * np.cos(E)
    k = scaled_r**(-3.0)
    q = k - k[0]
    # Check the curve independently using the middle eigenvalue in a fixed frame.
    direction = np.column_stack((np.cos(E) - e, np.sqrt(1-e**2) * np.sin(E),
                                 np.zeros_like(E))) / scaled_r[:, None]
    field = k[:, None, None] * (3 * direction[:, :, None] * direction[:, None, :] - np.eye(3))
    assert np.max(np.abs(-np.linalg.eigvalsh(field - field[0])[:, 1] - q)) < 1e-13
    return q


def tide():
    H = 194
    fig, s = page(H)
    label(s, 3, 9, "When can tidal strength reveal an orbital period?", 11, bold=True)
    label(s, 3, 26, "Noise-free two-body model with a static background in the tidal tensor at the planet’s center.", 8.7, MUTED)
    x0, x1 = 43, 312
    a = fig.add_axes([x0/W, 31/H, (x1-x0)/W, 122/H])
    a.set(xlim=(0, 2), ylim=(-.09, .733))
    a.set_yticks([0, .2, .4, .6], ["0", "0.2", "0.4", "0.6"])
    a.set_xticks([0, .5, 1, 1.5, 2], ["0", "0.5", "1", "1.5", "2"])
    a.spines[["top", "right"]].set_visible(False)
    a.tick_params(length=2.4, width=.65, pad=3, labelsize=8.5)
    a.set_xlabel(r"Time in orbital periods, $t/P$", fontsize=9, labelpad=4)
    a.set_ylabel(r"Strength change, $q(t)/C$", fontsize=9, labelpad=3)
    a.set_axisbelow(True)
    a.grid(axis="y", color=RULE, lw=.45)
    t = np.linspace(0, 2, 1601)
    signal = strength_change(t, .1)
    null = strength_change(t, 0.)
    assert np.all(null == 0)
    assert abs(max(signal) - (0.9**-3 - 1.1**-3)) < 1e-13
    a.plot(t, signal, color=TEAL, lw=1.9, solid_capstyle="round")
    a.plot(t, null, color=RUST, lw=1.5, dashes=(4.25, 2.5))
    for x in [.5, 1.5]:
        a.plot([x, x], [signal.max() + .023, .71], color=MUTED, lw=.65)
    a.annotate("", (1.5, .689), (.5, .689),
               arrowprops=dict(arrowstyle="<->", color=MUTED, lw=.8, shrinkA=.25, shrinkB=.25))
    a.text(1, .689, "One orbital period", ha="center", va="center", fontsize=8.7,
           bbox=dict(facecolor="white", edgecolor="none", pad=2.5))
    label(a, 1, .447, "Eccentric orbit", 8.9, TEAL, True, "center")
    label(a, 1, .354, r"$e=0.10$", 9, TEAL, False, "center")
    a.annotate("", (.643, np.interp(.643, t, signal)), (.73, .447),
               arrowprops=dict(arrowstyle="-", lw=.7, color=TEAL))
    label(a, 1, -.051, r"Circular orbit, $e=0$", 8.7, RUST, False, "center")
    l = 332
    label(s, l, 48, "T2   Draft", 9.4, RUST, True)
    label(s, l, 68, "For a nearly circular orbit, is one\neigenvalue of $H_t-H_s$ near zero?", 8.9)
    label(s, l, 94, "T4   Review", 9.4, INK, True)
    label(s, l, 114, "Can changes in strength at the\nplanet’s center reveal the period?", 8.9)
    label(s, l, 140, "T5   Revision", 9.4, TEAL, True)
    label(s, l, 160, "Negating the middle eigenvalue\ngives the change in strength.", 8.9)
    label(s, l, 182, r"$q(t)=-\lambda_{\mathrm{mid}}(H_t-H_s)=k_t-k_s$", 10.2, TEAL)
    save(fig, "tide", "TIDE | From a circular-orbit null test to an orbital period")


TYPES = {"focal": "Focal draft claim", "secondary": "Secondary idea",
         "review": "Review addition"}
WORKFLOWS = {"2.3.0": "2.3.0", "2.3.1": "2.3.1", "2.3.2": "2.3.2",
             "profile-free": "Profile-free"}
QUESTIONS = range(1, 9)


def ratings():
    pairs = {}
    with (HERE.parent / "data" / "h08_tracking.csv").open(encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            key = row["category"].replace("review_added", "review"), row["arm"].replace("_", "-"), int(row["question"])
            assert key not in pairs
            pair = (row["final_1"], row["final_2"])
            assert all(code in ("F", "P", "L", "R") for code in pair)
            pairs[key] = "".join(pair)
    assert set(pairs) == set(product(TYPES, WORKFLOWS, QUESTIONS))
    return pairs


def partial(pair):
    return set(pair) <= {"F", "P"}


def cell_colors(pair):
    if pair == "FF":
        return TEAL, "white"
    if partial(pair):
        return PALE, INK
    if "R" in pair:
        return "#f8e1d3", RUST
    return "#e7ebee", MUTED


def retention():
    pairs = ratings()
    fig, s = page(166)
    left, right, gap = 74, W-2, 10
    panel = (right-left-2*gap)/3
    col, row = panel/8, 16.5
    first = 39
    totals = []
    label(s, 3, 25, "Workflow", 8.8, MUTED, True)
    for i, wf in enumerate(WORKFLOWS.values()):
        label(s, 3, first+i*row, wf, 9.0)
    label(s, 3, 110, "Both full", 9.2, TEAL, True)
    label(s, 3, 126, "Both ≥ partial", 8.8)
    for j, (kind, name) in enumerate(TYPES.items()):
        x = left + (panel+gap)*j
        mid = x+panel/2
        label(s, mid, 8, name, 10, INK, True, "center")
        full, inclusive = 0, 0
        for q in QUESTIONS:
            cx = x + (q-.5)*col
            label(s, cx, 24, f"Q{q}", 8, MUTED, False, "center")
            for i, wf in enumerate(WORKFLOWS):
                p = pairs[kind, wf, q]
                full += p=="FF"
                inclusive += partial(p)
                cy = first+i*row
                fill, ink = cell_colors(p)
                s.add_patch(Rectangle((cx-col/2+.5, cy-row/2+.5), col-1, row-1,
                                      linewidth=0, facecolor=fill))
                label(s, cx, cy+.1, p, 8.0, ink, False, "center")
        totals.append((full, inclusive))
        label(s, mid, 110, f"{full}/32", 10.6, TEAL, True, "center")
        label(s, mid, 126, f"{inclusive}/32", 9.8, INK, False, "center")
    assert totals==[(15,28),(11,26),(28,32)]
    s.plot([3, right], [139,139], lw=.65, color=RULE)
    for x, code, explanation, color in [(3,"F","Full",TEAL),(65,"P","Partial",INK),
                                        (146,"L","Absent",MUTED),(229,"R","Excluded with reason",RUST)]:
        label(s, x, 153, code, 9.2, color, True)
        label(s, x+12, 153, explanation, 8.8)
    label(s, right, 153, "Pairs in round order", 8.5, MUTED, False, "right")
    save(fig, "retention", "H08 | Paired assessments of claims in the final responses")


if __name__ == "__main__":
    tide()
    retention()
