"""Subtitle sync (mpv Alt+S): a Japanese file shifted by 7 s is put back onto the video's
embedded English track; the original is kept as .orig and can be restored."""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import jtt_sync_subs  # noqa: E402


def srt(cues):
    def stamp(value):
        ms = int(round(value * 1000))
        return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
    return "\n".join(f"{i + 1}\n{stamp(a)} --> {stamp(b)}\n{text}\n" for i, (a, b, text) in enumerate(cues))


class SyncTests(unittest.TestCase):
    @unittest.skipUnless(jtt_sync_subs.ALASS.exists(), "alass is not installed (run install-linux.sh)")
    def test_shifted_subtitles_are_synchronized_and_restorable(self):
        # Irregular gaps give the aligner a unique answer.
        cues, time = [], 5.0
        for index in range(40):
            length = 1.2 + (index * 7 % 5) * 0.4
            cues.append((time, time + length, f"line {index}"))
            time += length + 0.3 + (index * 3 % 4) * 0.5
        with tempfile.TemporaryDirectory() as directory:
            folder = Path(directory)
            (folder / "english.srt").write_text(srt(cues), encoding="utf-8")
            video = folder / "episode.mkv"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"color=s=64x64:d={int(time) + 10}",
                            "-i", str(folder / "english.srt"), "-map", "0", "-map", "1", "-c:v", "libx264", "-preset", "ultrafast",
                            "-c:s", "srt", "-metadata:s:s:0", "language=eng", str(video)], check=True)
            japanese = folder / "episode.ja.srt"
            original_text = srt([(a + 7, b + 7, f"日本語 {i}") for i, (a, b, _) in enumerate(cues)])
            japanese.write_text(original_text, encoding="utf-8")
            run = lambda *extra: json.loads(subprocess.run([sys.executable, str(HERE / "jtt_sync_subs.py"), "--video", str(video),
                                                            "--subs", str(japanese), *extra], capture_output=True, text=True).stdout)
            result = run()
            self.assertTrue(result["ok"], result)
            self.assertEqual(result["reference"], "eng")
            self.assertAlmostEqual(result["shift"], -7.0, delta=0.15)
            starts = jtt_sync_subs.starts(japanese)
            self.assertAlmostEqual(starts[10], cues[10][0], delta=0.15)
            self.assertEqual((folder / "episode.ja.srt.orig").read_text(encoding="utf-8"), original_text)
            self.assertAlmostEqual(run()["shift"], -7.0, delta=0.15)  # repeated sync starts from the original
            self.assertTrue(run("--restore")["restored"])
            self.assertEqual(japanese.read_text(encoding="utf-8"), original_text)


if __name__ == "__main__":
    unittest.main()
