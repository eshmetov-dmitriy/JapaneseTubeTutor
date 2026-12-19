"""Synchronize an external Japanese subtitle file with a video (used by mpv: Alt+S).

Reference, in order of preference: an embedded English text subtitle track, then Russian,
then any other non-Japanese text track, and finally the video's audio. The original file
is kept once as ``<subtitle>.orig`` and every later sync starts from it, so repeated syncs
never accumulate errors. ``--restore`` puts the original back.
"""
import argparse
import json
import re
import shutil
import statistics
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ALASS = ROOT / "runtime" / "tools" / "alass-linux64"
TEXT_CODECS = {"ass", "ssa", "subrip", "srt", "mov_text", "webvtt", "text"}
TIME = re.compile(r"(\d+):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->")


def reply(**data):
    print(json.dumps(data, ensure_ascii=False))
    return 0 if data.get("ok") else 1


def starts(path):
    """Start times (seconds) of SRT/VTT cues, or of ASS Dialogue lines."""
    text = Path(path).read_text(encoding="utf-8-sig", errors="replace")
    values = [int(h) * 3600 + int(m) * 60 + int(s) + int(ms.ljust(3, "0")) / 1000
              for h, m, s, ms in TIME.findall(text)]
    if not values:
        for line in text.splitlines():
            if line.startswith("Dialogue:"):
                h, m, s = line.split(",")[1].split(":")
                values.append(int(h) * 3600 + int(m) * 60 + float(s))
    return values


def reference_track(video):
    probe = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "s", "-show_entries",
                            "stream=index,codec_name:stream_tags=language,title", "-of", "json", str(video)],
                           capture_output=True, text=True, timeout=60)
    streams = json.loads(probe.stdout or "{}").get("streams", []) if probe.returncode == 0 else []
    candidates = []
    for order, stream in enumerate(streams):
        tags = stream.get("tags", {})
        language = (tags.get("language") or "").lower()
        if stream.get("codec_name") not in TEXT_CODECS or language in {"jpn", "ja", "jp"}:
            continue
        rank = 0 if language in {"eng", "en"} else 1 if language in {"rus", "ru"} else 2
        # Full dialogue tracks beat "signs & songs" tracks.
        if re.search(r"sign|song|надпис", tags.get("title", ""), re.I):
            rank += 3
        candidates.append((rank, order, stream["index"], language or "?", tags.get("title", "")))
    return min(candidates) if candidates else None


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--video", required=True)
    parser.add_argument("--subs", required=True)
    parser.add_argument("--restore", action="store_true")
    parser.add_argument("--audio", action="store_true", help="ignore embedded subtitles, sync to the audio")
    args = parser.parse_args()
    video, subs = Path(args.video), Path(args.subs)
    original = subs.with_name(subs.name + ".orig")

    if args.restore:
        if not original.exists():
            return reply(ok=False, error="Нет сохранённого оригинала субтитров")
        shutil.copy2(original, subs)
        return reply(ok=True, restored=True)
    if not video.is_file():
        return reply(ok=False, error="Синхронизация работает только с локальными видеофайлами")
    if not subs.is_file():
        return reply(ok=False, error="Выберите внешнюю японскую дорожку (.srt/.ass)")
    if not ALASS.exists():
        return reply(ok=False, error="Не найден alass: " + str(ALASS))
    if not original.exists():
        shutil.copy2(subs, original)

    with tempfile.TemporaryDirectory(prefix="jtt-sync-") as temporary:
        track = None if args.audio else reference_track(video)
        if track:
            reference = Path(temporary) / "reference.srt"
            extracted = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-map", f"0:{track[2]}",
                                        "-c:s", "srt", str(reference)], capture_output=True, text=True, timeout=180)
            if extracted.returncode or not reference.exists() or not starts(reference):
                track, reference = None, video
        else:
            reference = video
        # alass picks the format from the extension, which ".orig" hides.
        source = Path(temporary) / ("original" + subs.suffix)
        shutil.copy2(original, source)
        output = Path(temporary) / ("synced" + subs.suffix)
        # A high split penalty keeps one offset unless a real break (recap, eyecatch) exists;
        # the default (7) sometimes glued dialogue onto opening-song lyrics.
        result = subprocess.run([str(ALASS), "--split-penalty", "50", str(reference), str(source), str(output)],
                                capture_output=True, text=True, timeout=900)
        if result.returncode or not output.exists():
            tail = (result.stderr or result.stdout).strip().splitlines()[-1:] or ["alass error"]
            return reply(ok=False, error=tail[0][:300])
        before, after = starts(original), starts(output)
        deltas = [b - a for a, b in zip(before, after)] if len(before) == len(after) else []
        shutil.copy2(output, subs)

    return reply(ok=True, reference=(f"{track[3]} {track[4]}".strip() if track else "audio"),
                 shift=round(statistics.median(deltas), 2) if deltas else None,
                 spread=round(max(deltas) - min(deltas), 2) if deltas else None,
                 original=str(original))


if __name__ == "__main__":
    sys.exit(main())
