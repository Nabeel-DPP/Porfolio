"""Extract video frames, remove backgrounds, build alpha WebM for text-behind-face."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "media" / "site-background.mp4"
WORK = ROOT / "public" / "media" / "cutout-work" / "frames"
OUT = ROOT / "public" / "media" / "person-cutout.webm"
POSTER = ROOT / "public" / "media" / "person-cutout.png"


def run(cmd: list[str]) -> None:
    print("+", " ".join(cmd), flush=True)
    subprocess.run(cmd, check=True)


def main() -> None:
    WORK.mkdir(parents=True, exist_ok=True)
    for old in WORK.glob("*.png"):
        old.unlink()

    # Every frame, 24fps source.
    run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(SRC),
            "-vf",
            "fps=24",
            str(WORK / "f_%04d.png"),
        ]
    )

    frames = sorted(WORK.glob("f_*.png"))
    if not frames:
        raise SystemExit("No frames extracted")

    print(f"Removing backgrounds from {len(frames)} frames...", flush=True)
    session = new_session("u2net")
    cut_dir = WORK / "cut"
    cut_dir.mkdir(exist_ok=True)

    for index, frame in enumerate(frames, start=1):
        raw = Image.open(frame).convert("RGBA")
        cut = remove(raw, session=session)
        out = cut_dir / f"c_{index:04d}.png"
        cut.save(out)
        if index == 1:
            cut.save(POSTER)
        if index % 24 == 0 or index == len(frames):
            print(f"  {index}/{len(frames)}", flush=True)

    run(
        [
            "ffmpeg",
            "-y",
            "-framerate",
            "24",
            "-i",
            str(cut_dir / "c_%04d.png"),
            "-c:v",
            "libvpx-vp9",
            "-pix_fmt",
            "yuva420p",
            "-b:v",
            "0",
            "-crf",
            "28",
            "-auto-alt-ref",
            "0",
            "-an",
            str(OUT),
        ]
    )
    print("Wrote", OUT, flush=True)
    print("Wrote poster", POSTER, flush=True)


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:  # noqa: BLE001
        print("FAILED:", exc, file=sys.stderr)
        raise
