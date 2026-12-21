"""Build the seek-optimized video and 24fps scroll sprites from original videos.

Requires FFmpeg and Pillow. Run from the repository root after updating the
intro and journey videos.
"""

import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

DESTINATION = Path("public/frames-scroll")
WIDTH, HEIGHT = 1280, 720
FRAMES_PER_SHEET = 4
FPS = 24
DURATION = 48


def prepare_video():
    for mobile in (False, True):
        filters = (
            "unsharp=5:5:0.25:5:5:0" if mobile else
            "scale=1920:1080:flags=lanczos,unsharp=5:5:0.35:5:5:0"
        )
        command = [
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-i", "public/video/intro.mp4", "-i", "public/video/journey.mp4",
            "-filter_complex",
            f"[0:v][1:v]concat=n=2:v=1:a=0,tpad=stop_mode=clone:stop_duration=0.1,"
            f"trim=duration={DURATION},{filters},setsar=1[v]",
            "-map", "[v]", "-an", "-frames:v", str(DURATION * FPS),
            "-c:v", "libx264", "-preset", "medium", "-crf", "20" if mobile else "22",
            "-g", "8", "-keyint_min", "8", "-sc_threshold", "0", "-bf", "0",
            "-pix_fmt", "yuv420p", "-threads", "5" if mobile else "6",
            "-movflags", "+faststart",
            "public/video/journey-scroll-mobile.mp4" if mobile else "public/video/journey-scroll.mp4",
        ]
        subprocess.run(command, check=True)


def save_sheet(index, frames):
    seconds = index * FRAMES_PER_SHEET / FPS
    detail = 15.5 <= seconds < 20.5 or 23.5 <= seconds < 28.5
    sheet = Image.new("RGB", (WIDTH * 2, HEIGHT * 2))
    for offset, frame in enumerate(frames):
        sheet.paste(frame, (offset % 2 * WIDTH, offset // 2 * HEIGHT))
    sheet.save(DESTINATION / f"frame-{index:03}.webp", "WEBP", quality=82 if detail else 75, method=3)


def main():
    DESTINATION.mkdir(parents=True, exist_ok=True)
    command = [
        "ffmpeg", "-hide_banner", "-loglevel", "error",
        "-i", "public/video/intro.mp4", "-i", "public/video/journey.mp4",
        "-filter_complex",
        f"[0:v][1:v]concat=n=2:v=1:a=0,tpad=stop_mode=clone:stop_duration=0.1,"
        f"trim=duration={DURATION},fps={FPS},scale={WIDTH}:{HEIGHT}:flags=lanczos,setsar=1[v]",
        "-map", "[v]", "-an", "-frames:v", str(DURATION * FPS), "-f", "rawvideo", "-pix_fmt", "rgb24",
        "-threads", "2", "pipe:1",
    ]
    frame_size = WIDTH * HEIGHT * 3
    with subprocess.Popen(command, stdout=subprocess.PIPE) as process:
        with ThreadPoolExecutor(max_workers=4) as executor:
            pending = []
            for index in range(DURATION * FPS // FRAMES_PER_SHEET):
                frames = []
                for _ in range(FRAMES_PER_SHEET):
                    data = process.stdout.read(frame_size)
                    if len(data) != frame_size:
                        raise RuntimeError("Unexpected end of video frames")
                    frames.append(Image.frombytes("RGB", (WIDTH, HEIGHT), data))
                pending.append(executor.submit(save_sheet, index, frames))
                if len(pending) == 8:
                    pending.pop(0).result()
            for job in pending:
                job.result()
        if process.wait():
            raise RuntimeError("FFmpeg failed")


if __name__ == "__main__":
    prepare_video()
    main()
