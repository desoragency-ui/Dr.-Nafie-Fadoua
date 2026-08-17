#!/usr/bin/env python3
"""
Split a side-by-side before/after composite into the two aligned halves the
slider needs, and stamp each one as a SIMULATION.

    python tools/split_ba.py "C:/Users/Gebruiker/Desktop/1.jpeg"

Writes assets/img/sim-before.jpg and assets/img/sim-after.jpg.

Why the stamp: the supplied source carries a Google C2PA content credential with
digitalSourceType = trainedAlgorithmicMedia, i.e. it is AI-generated and is not a
patient of the practice. The site labels it as an illustration, and the label is
burned into the pixels so it survives screenshots and re-sharing.

Real consented case photos saved as assets/img/before.jpg + after.jpg take
precedence over these at build time, and the label disappears by itself.

Pillow only — numpy is not installed in this environment.
"""
import sys, os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "img"
TARGET_W = 1000
STAMP = "SIMULATION"


def content_mask(im, step=4):
    """Per-column / per-row 'is this flesh-and-tooth content' ratios.

    Rejects the near-white print border and the dark surround by requiring
    some saturation and a mid luminance. Returns (cols, rows) ratio lists.
    """
    px = im.load()
    w, h = im.size
    cols = [0] * w
    rows = [0] * h
    for y in range(0, h, step):
        for x in range(0, w, step):
            r, g, b = px[x, y][:3]
            mx, mn = max(r, g, b), min(r, g, b)
            if (mx - mn) > 26 and 45 < ((r + g + b) / 3) < 245:
                cols[x] += 1
                rows[y] += 1
    ny = len(range(0, h, step)) or 1
    nx = len(range(0, w, step)) or 1
    return [c / ny for c in cols], [r / nx for r in rows]


def span(vals, th):
    idx = [i for i, v in enumerate(vals) if v > th]
    return (idx[0], idx[-1]) if idx else None


def trim_white(im, thresh=232, ratio=0.86):
    """Shave residual near-white print border from all four edges."""
    px = im.load()
    w, h = im.size
    def row_white(y):
        n = sum(1 for x in range(0, w, 4) if sum(px[x, y][:3]) / 3 > thresh)
        return n / len(range(0, w, 4)) > ratio
    def col_white(x):
        n = sum(1 for y in range(0, h, 4) if sum(px[x, y][:3]) / 3 > thresh)
        return n / len(range(0, h, 4)) > ratio
    t, b, l, r = 0, h - 1, 0, w - 1
    while t < b and row_white(t): t += 1
    while b > t and row_white(b): b -= 1
    while l < r and col_white(l): l += 1
    while r > l and col_white(r): r -= 1
    return im.crop((l, t, r + 1, b + 1))


def centre_crop(im, w, h):
    x = (im.width - w) // 2
    y = (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))


def main():
    src = sys.argv[1] if len(sys.argv) > 1 else "C:/Users/Gebruiker/Desktop/1.jpeg"
    if not os.path.exists(src):
        sys.exit(f"source not found: {src}")

    im = Image.open(src).convert("RGB")
    W, H = im.size
    print(f"source: {W}x{H}  {os.path.getsize(src)//1024} KB")

    cols, rows = content_mask(im)
    bx = span(cols, 0.08)
    by = span(rows, 0.08)
    if not bx or not by:
        sys.exit("could not locate the photo panel — inspect the source manually")
    x0, x1 = bx
    y0, y1 = by
    print(f"content bbox: ({x0},{y0})-({x1},{y1})")

    # The gutter between the two photos is the *bright* (white paper) column
    # nearest the centre of the content box — searching for "least content"
    # also matches dark intraoral shadow, which put it in the wrong place.
    cx = (x0 + x1) // 2
    band = range(max(x0 + 40, cx - int((x1 - x0) * 0.10)),
                 min(x1 - 40, cx + int((x1 - x0) * 0.10)))
    px = im.load()
    def col_lum(x):
        return sum(sum(px[x, y][:3]) / 3 for y in range(y0, y1, 8)) / len(range(y0, y1, 8))
    gutter = max(band, key=col_lum)
    print(f"gutter x: {gutter}  (mean luminance {col_lum(gutter):.1f}, bbox centre {cx})")

    # trim the strip holding the baked BEFORE / AFTER text; the UI adds its own tags
    top = y0 + int((y1 - y0) * 0.055)

    pad = 8
    left = im.crop((x0 + pad, top, gutter - pad, y1 - pad))
    right = im.crop((gutter + pad, top, x1 - pad, y1 - pad))
    left, right = trim_white(left), trim_white(right)

    # identical dimensions, each centre-cropped so the arch stays centred in both
    w = min(left.width, right.width)
    h = min(left.height, right.height)
    left = centre_crop(left, w, h)
    right = centre_crop(right, w, h)
    print(f"halves: {w}x{h} each")

    # These are buccal views lying on their side — the arch runs vertically.
    # Rotate 90° CCW so the upper arch sits on top, as clinicians present them.
    left = left.rotate(90, expand=True)
    right = right.rotate(90, expand=True)
    print(f"rotated to: {left.width}x{left.height}  (ratio {left.width/left.height:.2f})")

    if left.width > TARGET_W:
        h2 = round(left.height * TARGET_W / left.width)
        left = left.resize((TARGET_W, h2), Image.LANCZOS)
        right = right.resize((TARGET_W, h2), Image.LANCZOS)

    OUT.mkdir(parents=True, exist_ok=True)
    for img, name in ((left, "sim-before"), (right, "sim-after")):
        stamp(img)
        p = OUT / f"{name}.jpg"
        img.save(p, "JPEG", quality=85, optimize=True, progressive=True)
        print(f"  wrote {p.relative_to(ROOT)}  {p.stat().st_size//1024} KB  {img.width}x{img.height}")


def stamp(img):
    """Burn a small SIMULATION mark into the bottom-left corner."""
    d = ImageDraw.Draw(img, "RGBA")
    size = max(13, img.width // 42)
    font = None
    for cand in ("arialbd.ttf", "Arial_Bold.ttf", "DejaVuSans-Bold.ttf", "arial.ttf"):
        try:
            font = ImageFont.truetype(cand, size)
            break
        except Exception:
            continue
    if font is None:
        font = ImageFont.load_default()
    pad = max(6, img.width // 90)
    try:
        bb = d.textbbox((0, 0), STAMP, font=font)
        tw, th = bb[2] - bb[0], bb[3] - bb[1]
    except Exception:
        tw, th = size * len(STAMP) // 2, size
    x, y = pad, img.height - th - pad * 2 - 2
    d.rounded_rectangle((x, y, x + tw + pad * 2, y + th + pad * 2),
                        radius=6, fill=(14, 43, 69, 205))
    d.text((x + pad, y + pad - 1), STAMP, font=font, fill=(255, 255, 255, 245))


if __name__ == "__main__":
    main()
