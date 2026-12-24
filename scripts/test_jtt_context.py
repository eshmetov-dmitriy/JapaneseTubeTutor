import json
from pathlib import Path
import subprocess
import tempfile
import threading
import time
import unittest
from urllib.request import Request, urlopen
from http.server import ThreadingHTTPServer

import jtt_context
from jtt_context import Story, StoryContext, load_cues, make_chunks, overlapping, parse_answer, parse_ass, parse_srt

JA = """1
00:00:01,000 --> 00:00:03,000
（徐倫(じょりーん)）雨だ…

2
00:00:04,000 --> 00:00:06,000
{\\an8}<i>ロメオ</i>　待って！

3
00:00:06,000 --> 00:00:06,900
{\\p1}m 0 0 l 10 0 10 10{\\p0}

4
00:05:10,000 --> 00:05:12,000
徐倫！ ロメオはどこ？

5
00:05:20,000 --> 00:05:22,000
ロメオが犯人だ

6
00:10:30,000 --> 00:10:32,000
徐倫は15年の刑だ
"""
EN = """1
00:00:01,100 --> 00:00:02,900
It's raining.

2
00:00:04,100 --> 00:00:05,000
Wait, Romeo!

3
00:05:10,000 --> 00:05:12,000
Jolyne! Where is Romeo?

4
00:05:20,000 --> 00:05:22,000
Romeo did it.

5
00:10:30,000 --> 00:10:32,000
Jolyne got fifteen years.
"""


class FakeModel:
    def __init__(self):
        self.requests = []

    def __call__(self, messages, max_tokens, slot):
        request = json.loads(messages[1]["content"])
        self.requests.append(request)
        part = int(request["part"].split()[0])
        entries = [{"ja": "徐倫", "kind": "character"}, {"ja": "ロメオ", "kind": "character"},
                   {"ja": "雨だ…", "kind": "term"}, {"ja": "ロメオ", "kind": "character"}] if part == 1 else []
        return json.dumps({"summary": f"summary after part {part}", "entries": entries})


class ContextTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        root = Path(self.directory.name)
        (root / "ep.ja.srt").write_text(JA, encoding="utf-8")
        (root / "ep.en.srt").write_text(EN, encoding="utf-8")
        self.ja, self.en = str(root / "ep.ja.srt"), str(root / "ep.en.srt")

    def tearDown(self):
        self.directory.cleanup()

    def story(self):
        story = Story("k", self.ja, load_cues(self.ja, -1), Path(self.directory.name) / "k.json",
                      load_cues(self.en, -1, japanese=False), "ENG")
        story.ask = FakeModel()
        return story

    def test_parsing_cleans_tags_and_drawings(self):
        cues = parse_srt(JA)
        self.assertEqual([cue["text"] for cue in cues[:2]], ["（徐倫(じょりーん)）雨だ…", "ロメオ　待って！"])
        self.assertEqual(len(cues), 5)
        self.assertEqual(len(make_chunks(cues)), 3, "a part is at most five minutes")
        self.assertEqual(overlapping(load_cues(self.en, -1, japanese=False), 4.0, 6.0), "Wait, Romeo!")

    def test_no_spoilers_and_reference_line(self):
        story = self.story()
        for index in range(len(story.chunks)):
            story.analyse(index)
        # The analysis of part 2 sees the summary of part 1 and the English lines next to the Japanese ones.
        request = story.ask.requests[1]
        self.assertEqual(request["previous_summary"], "summary after part 1")
        self.assertIn("徐倫！ ロメオはどこ？  ⟶ Jolyne! Where is Romeo?", request["dialogue"])
        self.assertEqual(request["known"], ["徐倫", "ロメオ"], "sentences and duplicates are not entries")
        early = story.at(4.0, "ロメオ　待って！")
        self.assertEqual(early["summary"], "", "nothing is summarised before the first part ends")
        self.assertEqual(early["previous"], ["（徐倫(じょりーん)）雨だ…"])
        self.assertEqual(early["reference"], "Wait, Romeo!")
        self.assertEqual({name["ja"] for name in early["names"]}, {"徐倫", "ロメオ"})
        later = story.at(310.0, "徐倫！ ロメオはどこ？")
        self.assertEqual(later["summary"], "summary after part 1")
        everything = json.dumps(later, ensure_ascii=False)
        for future in ("犯人", "15年", "fifteen", "did it", "part 2", "part 3"):
            self.assertNotIn(future, everything, "a line is never translated with what comes later")
        # Spelling from the reference: 徐倫 is said with "Jolyne" twice by 10:31 (the label in line 1 does not count).
        names = {name["ja"]: name for name in story.at(630.0, "徐倫は15年の刑だ")["names"]}
        self.assertEqual(names["ロメオ"]["en"], "Romeo")
        self.assertEqual(names["徐倫"]["en"], "", "one mention before 10:30 is not enough")
        self.assertEqual({name["ja"]: name["en"] for name in story.at(700.0)["names"]}["徐倫"], "Jolyne")
        self.assertEqual(story.at(700.0, delay=0.0)["analysed"], 632)

    def test_names_found_later_get_their_spelling(self):
        story = self.story()
        self.assertEqual(dict(story.names_at(700.0, "en")), {"徐倫": "Jolyne"}, "before the analysis only those whose lines are labelled")
        for index in range(len(story.chunks)):
            story.analyse(index)
        self.assertEqual(dict(story.names_at(700.0, "en")), {"徐倫": "Jolyne", "ロメオ": "Romeo"})

    def test_styles_of_dialogue(self):
        script = lambda style: "[Events]\nFormat: Layer, Start, End, Style, Text\n" + "".join(
            f"Dialogue: 0,0:00:{n:02}.00,0:00:{n:02}.90,{'Italics' if n % 4 == 0 else style},Реплика {n}\n" for n in range(1, 21))
        for style, kept in (("Subtitle", 20), ("Субтитры", 20), ("Title", 5), ("Титры", 5), ("Надписи", 5)):
            self.assertEqual(len(parse_ass(script(style), False)), kept, style)

    def test_a_video_that_cannot_be_read(self):
        """The Japanese lines and the translation next to the video stay; the tracks inside are read again next time."""
        working, original = [False], jtt_context.subprocess.run

        def ffmpeg(args, **_):
            if not working[0]:
                raise subprocess.TimeoutExpired("ffmpeg", 900)
            Path(args[-1]).write_text("[Events]\nFormat: Layer, Start, End, Style, Text\n" + "".join(
                f"Dialogue: 0,0:00:{cue['start']:05.2f},0:00:{cue['end']:05.2f},Default,Реплика\n" for cue in load_cues(self.ja, -1)[:2]), encoding="utf-8")
            return subprocess.CompletedProcess(args, 0, b"", b"")

        def opened():
            key = stories.open(self.ja, -1, [{"path": self.en, "track": -1, "lang": "en", "name": "ENG"}, {"path": self.en, "track": 2, "lang": "#2", "name": "?"}])
            deadline = time.time() + 5
            while key in stories.loading and time.time() < deadline:
                time.sleep(0.01)
            return stories.stories[key]
        stories = StoryContext(self.directory.name + "/broken")
        stories.hold = lambda: True
        jtt_context.subprocess.run = ffmpeg
        try:
            story = opened()
            self.assertEqual((len(story.cues), [track["lang"] for track in story.tracks], story.partial), (5, ["en"], False))
            self.assertIn("could not be read", story.at(4.0)["error"])
            self.assertEqual(list(Path(self.directory.name, "broken").iterdir()), [], "half a story is not remembered")
            working[0] = True
            story = opened()
            self.assertEqual([track["lang"] for track in story.tracks], ["en", "ru"], "a track without a language, in Russian letters")
            self.assertEqual(story.at(4.0)["error"], "")
        finally:
            jtt_context.subprocess.run = original

    def test_horizon_and_cache(self):
        story = self.story()
        story.chunks[2]["start"] = 5000  # far ahead of the playback position
        thread = threading.Thread(target=story.run, args=(None,), daemon=True)
        thread.start()
        deadline = time.time() + 5
        while len(story.results) < 2 and time.time() < deadline:
            time.sleep(0.01)
        time.sleep(0.1)
        self.assertEqual(len(story.results), 2, "only 30 minutes ahead of playback are analysed")
        story.at(4000.0)
        thread.join(5)
        self.assertEqual(len(story.results), 3, "playback moved on: the rest is analysed")
        again = self.story()
        again.load()
        self.assertEqual(len(again.results), 3, "a second viewing starts from the cache")

    def test_switching_the_mode_off_is_not_an_error(self):
        story, studying = self.story(), [True]
        story.hold = lambda: not studying[0]

        def killed(messages, max_tokens, slot):
            studying[0] = False         # Ctrl+J: the model goes away in the middle of an answer
            raise ConnectionError("Remote end closed connection without response")

        def broken(messages, max_tokens, slot):
            raise ConnectionError("no model")

        story.ask = killed
        thread = threading.Thread(target=story.run, args=(None,), daemon=True)
        thread.start()
        time.sleep(0.2)
        self.assertFalse(studying[0])
        self.assertEqual(story.at(4.0)["error"], "")
        self.assertEqual([track["lang"] for track in story.at(4.0)["tracks"]], [track["lang"] for track in story.tracks])
        story.stopped = True
        story.wake.set()
        thread.join(5)
        story.stopped, story.ask, studying[0] = False, broken, True
        threading.Thread(target=story.run, args=(None,), daemon=True).start()
        time.sleep(0.2)
        self.assertEqual(story.at(4.0)["error"], "no model", "a real failure is still shown")
        story.stopped = True
        story.wake.set()

    def test_cut_off_answer_keeps_complete_parts(self):
        data = parse_answer('{"summary": "Jolyne is \\"sad\\".", "entries": [{"ja": "徐倫", "kind": "character"}, {"ja": "ロ')
        self.assertEqual(data, {"summary": 'Jolyne is "sad".', "entries": [{"ja": "徐倫", "kind": "character"}]})
        with self.assertRaises(ValueError):
            parse_answer("not json at all")

    def test_bridge_endpoints(self):
        from jtt_bridge import Reader, Vocabulary, TOKEN, make_handler
        from jtt_lines import Lines
        original = jtt_context.ask_model
        jtt_context.ask_model = FakeModel()
        try:
            reader = Reader()
            stories = StoryContext(self.directory.name + "/context", reading=lambda text: reader.kana(text)[0])
            stories.grace = 0
            server = ThreadingHTTPServer(("127.0.0.1", 0), make_handler(reader, Vocabulary(self.directory.name, reader), stories, Lines(stories, reader.words)))
            threading.Thread(target=server.serve_forever, daemon=True).start()

            def post(path, payload):
                request = Request(f"http://127.0.0.1:{server.server_port}{path}", json.dumps(payload).encode(),
                                  {"Authorization": "Bearer " + TOKEN, "Content-Type": "application/json"})
                return json.load(urlopen(request))
            key = post("/context/open", {"path": self.ja, "track": -1, "references": [
                {"path": self.en, "track": -1, "lang": "en", "name": "ENG"}]})["key"]
            stories.hold = None     # as if the study mode were on
            stories.stories.get(key) and setattr(stories.stories[key], "hold", None)
            deadline = time.time() + 5
            while not post("/context/at", {"key": key, "time": 700}).get("complete") and time.time() < deadline:
                time.sleep(0.05)
            result = post("/context/at", {"key": key, "time": 700, "line": "", "delay": 0})
            self.assertTrue(result["complete"])
            self.assertEqual(result["referenceName"], "ENG")
            self.assertEqual({name["ja"]: name["reading"] for name in result["names"]}["徐倫"], "じょりん")
            line = post("/line", {"key": key, "time": 1.0, "line": "（徐倫(じょりーん)）雨だ…", "targetLanguage": "en"})
            self.assertEqual(line["human"]["en"], {"text": "It's raining.", "name": "ENG"})
            with self.assertRaises(Exception):
                post("/context/open", {"path": "relative/file.srt"})
            server.shutdown()
        finally:
            jtt_context.ask_model = original


if __name__ == "__main__":
    unittest.main()
