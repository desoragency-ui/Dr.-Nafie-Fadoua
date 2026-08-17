#!/usr/bin/env python3
"""
Generate clinic imagery with Alibaba DashScope (Model Studio) and drop the
optimised JPEGs straight into assets/img/.

The API key is read from the environment — never pass it on the command line
(shell history) and never commit it.

    setx DASHSCOPE_API_KEY "sk-..."      # Windows, once; reopen the shell
    export DASHSCOPE_API_KEY="sk-..."    # bash/git-bash, current shell

Usage
    python tools/dashscope_gen.py --probe                 # which models does this key allow?
    python tools/dashscope_gen.py                         # generate every missing image
    python tools/dashscope_gen.py --only reception smile   # just these
    python tools/dashscope_gen.py --model wan2.2-t2i-plus  # pick a model
    python tools/dashscope_gen.py --force                 # regenerate even if the file exists
"""
import argparse, json, os, sys, time, urllib.request, urllib.error
from io import BytesIO
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMGDIR = ROOT / "assets" / "img"
HOST = "https://dashscope-intl.aliyuncs.com"          # Singapore / international
SUBMIT = f"{HOST}/api/v1/services/aigc/text2image/image-synthesis"
VIDEO = f"{HOST}/api/v1/services/aigc/video-generation/video-synthesis"
TASK = f"{HOST}/api/v1/tasks/"

# Models to try, best-first. --probe reports which the key actually accepts.
CANDIDATES = [
    "wan2.7-image-pro", "wan2.7-image", "z-image-turbo", "qwen-image-2.0-pro",
    "qwen-image-plus", "qwen-image", "wan2.2-t2i-plus", "wan2.2-t2i-flash",
]
VIDEO_MODEL = "wan3.0-video"

# Short ambient clip for a video hero background (muted, looping).
VIDEO_PROMPT = (
    "Slow smooth cinematic dolly through a bright modern dental clinic, white walls with deep navy "
    "and turquoise teal accents, sleek dental chair, sunlight through a large window, a few green "
    "plants, spotless and calm, no people, no text"
)

STYLE = (
    "immaculate modern premium dental clinic, deep navy blue and turquoise teal "
    "brand accents on white, bright soft natural daylight, calm reassuring, "
    "photorealistic editorial photography, sharp focus, no text, no watermark, no logo"
)
NEG = "text, watermark, logo, letters, distorted anatomy, extra fingers, blurry, lowres, cartoon"

# name: (prompt, dashscope size, final width on disk)
IMAGES = {
    "reception": (
        "Elegant dental clinic reception and waiting area, curved white reception desk with "
        "navy blue and teal accents, comfortable modern armchairs, green plant, warm indirect "
        f"lighting, welcoming, no people. {STYLE}", "1280*960", 1400),
    "instruments": (
        "Macro close-up of sterile stainless steel dental instruments arranged precisely on a "
        f"clean white tray, subtle teal reflection, shallow depth of field, clinical studio light. {STYLE}",
        "1024*1024", 900),
    "scanner": (
        "Digital dentistry workstation, monitor displaying a detailed 3D dental scan of teeth in a "
        "glowing teal and navy interface, intraoral scanner wand on the desk, high tech, no people. "
        f"{STYLE}", "1280*960", 1400),
    "smile": (
        "Close-up of a beautiful natural confident smile with healthy white teeth, soft flattering "
        f"studio light, clean neutral background, warm friendly beauty editorial. {STYLE}",
        "1280*960", 1400),
    "laser": (
        "Macro shot of a modern dental laser handpiece emitting a soft glowing teal beam, dark clean "
        f"clinical background, sleek medical technology, studio product photography. {STYLE}",
        "1024*1024", 900),
    # Optional upgrades of what's already shipped — only with --force/--only
    "hero": (
        "Wide architectural interior of a luxurious modern dental clinic treatment room, sleek dental "
        "chair, large window with soft daylight, navy blue feature wall with teal accent, polished "
        f"floor, potted plant, no people. {STYLE}", "1280*720", 1920),
    "clinic-room": (
        "Modern dental treatment room, ergonomic dental chair in white and teal, overhead LED "
        f"operatory light, navy cabinetry, sterile instruments, spotless, no people. {STYLE}",
        "1280*960", 1400),
}


def key() -> str:
    k = os.environ.get("DASHSCOPE_API_KEY", "").strip()
    if not k:
        sys.exit("DASHSCOPE_API_KEY is not set in the environment. See the docstring at the top of this file.")
    return k


def post(url, payload, extra=None, timeout=60):
    body = json.dumps(payload).encode()
    hdrs = {"Content-Type": "application/json", "Authorization": f"Bearer {key()}"}
    hdrs.update(extra or {})
    req = urllib.request.Request(url, data=body, headers=hdrs, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        raw = e.read().decode(errors="replace")
        try:
            return e.code, json.loads(raw)
        except Exception:
            return e.code, {"raw": raw[:400]}


def get(url, timeout=60):
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {key()}"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        return e.code, {"raw": e.read().decode(errors="replace")[:400]}


def payload_for(model, prompt, size):
    return {
        "model": model,
        "input": {"prompt": prompt, "negative_prompt": NEG},
        "parameters": {"size": size, "n": 1},
    }


def probe():
    print("Probing models with this key…\n")
    ok = []
    for m in CANDIDATES:
        code, body = post(SUBMIT, payload_for(m, "a plain white ceramic cup on a white table", "1024*1024"),
                          {"X-DashScope-Async": "enable"})
        tid = (body.get("output") or {}).get("task_id")
        msg = body.get("message") or body.get("code") or ""
        if code == 200 and tid:
            ok.append(m)
            print(f"  OK    {m}   (task {tid})")
        else:
            print(f"  FAIL  {m}   HTTP {code} {msg}")
    print()
    if ok:
        print("Usable:", ", ".join(ok))
        print(f"\nRun:  python tools/dashscope_gen.py --model {ok[0]}")
    else:
        print("No candidate model was accepted. Check the key, its region, and that "
              "image generation is enabled for the account in Model Studio.")
    return 0 if ok else 1


def wait(task_id, tries=60, delay=3):
    for _ in range(tries):
        code, body = get(TASK + task_id)
        out = body.get("output") or {}
        st = out.get("task_status")
        if st == "SUCCEEDED":
            res = out.get("results") or []
            urls = [r["url"] for r in res if r.get("url")]
            if urls:
                return urls
            return []
        if st in ("FAILED", "CANCELED", "UNKNOWN"):
            raise RuntimeError(f"task {st}: {out.get('message') or body}")
        time.sleep(delay)
    raise TimeoutError(f"task {task_id} did not finish in {tries * delay}s")


def save(url, name, width):
    from PIL import Image
    with urllib.request.urlopen(url, timeout=180) as r:
        im = Image.open(BytesIO(r.read())).convert("RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    dest = IMGDIR / f"{name}.jpg"
    im.save(dest, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"    saved {dest.relative_to(ROOT)}  {dest.stat().st_size // 1024} KB  {im.width}x{im.height}")


def make_video(resolution="720P", duration=5):
    """Ambient hero clip → assets/video/clinic.mp4"""
    dest = ROOT / "assets" / "video"
    dest.mkdir(parents=True, exist_ok=True)
    print(f"[video] {VIDEO_MODEL} {resolution} {duration}s — submitting …")
    code, body = post(VIDEO, {
        "model": VIDEO_MODEL,
        "input": {"prompt": VIDEO_PROMPT},
        "parameters": {"resolution": resolution, "ratio": "adaptive", "duration": duration},
    }, {"X-DashScope-Async": "enable"})
    tid = (body.get("output") or {}).get("task_id")
    if code != 200 or not tid:
        print(f"    submit failed: HTTP {code} {body.get('message') or body}")
        return 1
    for _ in range(120):
        c, b = get(TASK + tid)
        out = b.get("output") or {}
        st = out.get("task_status")
        if st == "SUCCEEDED":
            url = out.get("video_url") or ((out.get("results") or [{}])[0].get("url"))
            if not url:
                print(f"    finished but no video_url: {out}")
                return 1
            f = dest / "clinic.mp4"
            with urllib.request.urlopen(url, timeout=300) as r, open(f, "wb") as w:
                w.write(r.read())
            print(f"    saved {f.relative_to(ROOT)}  {f.stat().st_size // 1024} KB")
            print("    → wire it into the hero as a muted autoplay loop with hero.jpg as poster")
            return 0
        if st in ("FAILED", "CANCELED", "UNKNOWN"):
            print(f"    task {st}: {out.get('message')}")
            return 1
        time.sleep(5)
    print("    timed out")
    return 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default=None, help="model id; default = first that works")
    ap.add_argument("--only", nargs="*", default=None, help="subset of image names")
    ap.add_argument("--probe", action="store_true")
    ap.add_argument("--force", action="store_true", help="overwrite existing files")
    ap.add_argument("--video", action="store_true", help="also generate the ambient hero clip")
    ap.add_argument("--video-only", action="store_true")
    a = ap.parse_args()

    IMGDIR.mkdir(parents=True, exist_ok=True)
    if a.probe:
        return probe()
    if a.video_only:
        return make_video()

    names = a.only if a.only else [n for n in IMAGES if n not in ("hero", "clinic-room")]
    unknown = [n for n in names if n not in IMAGES]
    if unknown:
        sys.exit(f"unknown image name(s): {', '.join(unknown)}\nknown: {', '.join(IMAGES)}")

    model = a.model
    if not model:
        # find one that accepts a submission
        for m in CANDIDATES:
            code, body = post(SUBMIT, payload_for(m, "a plain white ceramic cup", "1024*1024"),
                              {"X-DashScope-Async": "enable"})
            if code == 200 and (body.get("output") or {}).get("task_id"):
                model = m
                break
        if not model:
            sys.exit("No usable model found. Run with --probe for details.")
    print(f"model: {model}\n")

    done = failed = 0
    for n in names:
        prompt, size, width = IMAGES[n]
        dest = IMGDIR / f"{n}.jpg"
        if dest.exists() and not a.force:
            print(f"[skip] {n} — already exists (use --force to replace)")
            continue
        print(f"[{n}] submitting {size} …")
        code, body = post(SUBMIT, payload_for(model, prompt, size), {"X-DashScope-Async": "enable"})
        tid = (body.get("output") or {}).get("task_id")
        if code != 200 or not tid:
            print(f"    submit failed: HTTP {code} {body.get('message') or body}")
            failed += 1
            continue
        try:
            urls = wait(tid)
        except Exception as e:
            print(f"    {e}")
            failed += 1
            continue
        if not urls:
            print("    no image returned (prompt may have been filtered)")
            failed += 1
            continue
        save(urls[0], n, width)
        done += 1

    print(f"\n{done} generated, {failed} failed.")
    if a.video:
        make_video()
    if done:
        print("Wire new files into src/template.js where needed, then: node build.js")
    return 1 if failed and not done else 0


if __name__ == "__main__":
    sys.exit(main())
