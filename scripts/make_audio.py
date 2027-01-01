"""Turns the listening scripts in content/ into MP3 files with free Kokoro voices.

You only need this after changing a script or adding a test. The finished files
are already in public/audio.

    pip install kokoro-onnx soundfile phonemizer espeakng-loader        (and install ffmpeg)
    Put kokoro-v1.0.onnx and voices-v1.0.bin in .audio/, from
    https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
    npm run audio:make
"""

import hashlib
import json
import os
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

from speech import phonemes

WORK = Path(".audio")
CACHE = WORK / "lines"
OUT = Path("public/audio")
TIMINGS = Path("content/audio/timings.json")
MODEL_DIR = Path(os.environ.get("KOKORO_DIR", WORK))

RATE = 24_000
SPEED = 0.95
WORD_SPEED = 0.92
NARRATOR = "bm_george"
GAP_SECONDS = 0.45


def silence(seconds: float) -> np.ndarray:
    return np.zeros(int(seconds * RATE), dtype=np.float32)


def speak(kokoro: Kokoro, voice: str, text: str) -> np.ndarray:
    """One line of speech. Cached, so a small change only remakes that line."""
    key = hashlib.sha256(f"{voice}|{SPEED}|{text}".encode()).hexdigest()[:24]
    path = CACHE / f"{key}.wav"
    if not path.exists():
        language = "en-gb" if voice.startswith("b") else "en-us"
        samples, rate = kokoro.create(text, voice=voice, speed=SPEED, lang=language)
        assert rate == RATE
        sf.write(path, samples, RATE)
    return sf.read(path, dtype="float32")[0]


def speak_word(kokoro: Kokoro, voice: str, word: str) -> np.ndarray:
    """A single word, said from its sounds, so that "live" is not read as in "live music"."""
    # The full stop gives the voice an end to aim for. Without it, single words trail off.
    sounds = phonemes([word])[0] + "."
    key = hashlib.sha256(f"word|{voice}|{WORD_SPEED}|{sounds}".encode()).hexdigest()[:24]
    path = CACHE / f"{key}.wav"
    if not path.exists():
        samples, rate = kokoro.create(sounds, voice=voice, speed=WORD_SPEED, lang="en-gb", is_phonemes=True)
        assert rate == RATE
        sf.write(path, samples, RATE)
    return sf.read(path, dtype="float32")[0]


def build(kokoro: Kokoro, job: dict) -> dict:
    pieces: list[np.ndarray] = []
    starts: list[float | None] = []
    clips: list[list[float]] = []
    length = 0

    def add(samples: np.ndarray) -> None:
        nonlocal length
        pieces.append(samples)
        length += len(samples)

    for item in job["script"]:
        if item["kind"] == "pause":
            starts.append(None)
            add(silence(item["seconds"]))
            continue
        voice = NARRATOR if item["kind"] == "narrator" else job["voices"][item["speaker"]]
        start = round(length / RATE, 2)
        starts.append(start)
        add((speak_word if item["kind"] == "word" else speak)(kokoro, voice, item["en"]))
        clips.append([start, round(length / RATE, 2)])
        add(silence(GAP_SECONDS))

    wav = WORK / "joined.wav"
    sf.write(wav, np.concatenate(pieces), RATE)
    target = OUT / f"{job['audio']}.mp3"
    target.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-af", "loudnorm=I=-18:TP=-2:LRA=11",
         "-ar", str(RATE), "-ac", "1", "-codec:a", "libmp3lame", "-b:a", "48k", "-map_metadata", "-1", str(target)],
        check=True,
    )
    done = {"hash": job["hash"], "seconds": round(length / RATE, 1)}
    # A file of separate words or sentences needs the end of each one as well.
    return {**done, "clips": clips} if job.get("clips") else {**done, "starts": starts}


def main() -> None:
    CACHE.mkdir(parents=True, exist_ok=True)
    jobs = json.loads((WORK / "scripts.json").read_text("utf-8"))
    timings = json.loads(TIMINGS.read_text("utf-8")) if TIMINGS.exists() else {}
    todo = [
        job for job in jobs
        if timings.get(job["audio"], {}).get("hash") != job["hash"] or not (OUT / f"{job['audio']}.mp3").exists()
    ]
    if not todo:
        print("Every recording is up to date.")
        return
    print(f"{len(todo)} to make.", flush=True)

    kokoro = Kokoro(str(MODEL_DIR / "kokoro-v1.0.onnx"), str(MODEL_DIR / "voices-v1.0.bin"))
    for job in todo:
        timings[job["audio"]] = build(kokoro, job)
        print(f"{job['audio']}: {timings[job['audio']]['seconds']} s", flush=True)
        TIMINGS.parent.mkdir(parents=True, exist_ok=True)
        TIMINGS.write_text(json.dumps(dict(sorted(timings.items())), separators=(",", ":")).replace("},", "},\n") + "\n", "utf-8")


if __name__ == "__main__":
    sys.exit(main())
