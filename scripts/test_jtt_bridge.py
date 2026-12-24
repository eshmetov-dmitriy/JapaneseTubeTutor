import csv
import io
import json
from pathlib import Path
import tempfile
import threading
import unittest
from urllib.error import HTTPError
from urllib.request import Request, urlopen
from http.server import ThreadingHTTPServer

from jtt_bridge import Reader, Vocabulary, TOKEN, make_handler
from jtt_context import StoryContext
from jtt_lines import Lines


class BridgeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.reader = Reader()

    def test_readings_and_conjugated_word(self):
        result = self.reader.analyze("私は日本語を勉強しています。\n寿司を食べました。")
        self.assertIn("watashi wa nihongo o", result["romaji"])
        self.assertIn("tabemashita", result["romaji"])
        self.assertEqual(len(result["lines"]), 2)
        self.assertEqual("".join(t["surface"] for t in result["lines"][0]["tokens"]), "私は日本語を勉強しています。")
        word = self.reader.lookup("食べ", "寿司を食べました。")
        self.assertEqual((word["lemma"], word["reading"], word["romaji"]), ("食べる", "たべる", "taberu"))
        self.assertIn("to eat", word["meaning"])
        self.assertTrue(self.reader.lookup("食べ", "寿司を食べました。", "ru")["meaning"])

    def test_anki_export_preserves_edits_and_deduplicates_lemmas(self):
        with tempfile.TemporaryDirectory() as directory:
            vocabulary = Vocabulary(directory, self.reader)
            result = vocabulary.save({"word": "食べ", "context": "寿司を食べました。", "source": "/tmp/lesson.mkv", "timestamp": 12})
            records = vocabulary.load()
            records[0]["meaning"] = 'my meaning\twith a tab\nand "quotes"'
            records[0]["explanation"] = "Manually enriched with my prompt."
            (Path(directory) / "vocabulary.json").write_text(json.dumps(records), encoding="utf-8")
            updated = vocabulary.save({"word": "食べる", "context": "何を食べる？", "meaning": "do not overwrite edits"})
            self.assertTrue(updated["duplicate"])
            self.assertEqual(updated["count"], 1)
            self.assertEqual(updated["record"]["meaning"], records[0]["meaning"])
            self.assertEqual(len(updated["record"]["examples"]), 2)
            exported = Path(result["tsvPath"]).read_text()
            self.assertTrue(exported.startswith("#separator:Tab\n#html:true"))
            rows = list(csv.reader(io.StringIO(exported[exported.index("\n", exported.index("#columns:")) + 1:]), delimiter="\t"))
            self.assertEqual(rows[0][0], "食べる")
            self.assertEqual(rows[0][4], records[0]["meaning"].replace("\n", "<br>"))
            before = Path(result["jsonPath"]).read_bytes()
            with self.assertRaises(ValueError):
                vocabulary.save({"word": ""})
            self.assertEqual(Path(result["jsonPath"]).read_bytes(), before)

    def test_words_of_older_versions_are_found_again(self):
        """Before 0.13 a word was saved with the spelling and the reading its dictionary entry starts with."""
        with tempfile.TemporaryDirectory() as directory:
            vocabulary = Vocabulary(directory, self.reader)
            old = [{"id": f"old{number}", "lemma": lemma, "reading": reading, "targetLanguage": "ru", "meaning": "моё", "examples": []}
                   for number, (lemma, reading) in enumerate((("分かる", "わかる"), ("綺麗", "きれい"), ("ゲーム", "ゲーム"), ("掛ける", "かける")))]
            (Path(directory) / "vocabulary.json").write_text(json.dumps(old), encoding="utf-8")
            for word, context, lemma in (("わかった", "もうわかったよ", "分かる"), ("分かった", "もう分かったよ", "分かる"), ("きれい", "きれいな花だ", "綺麗"), ("ゲーム", "ゲームをする", "ゲーム")):
                saved = vocabulary.save({"word": word, "context": context, "targetLanguage": "ru"})
                self.assertTrue(saved["duplicate"], word)
                self.assertEqual((saved["record"]["lemma"], saved["record"]["meaning"], saved["count"]), (lemma, "моё", 4), "Anki knows the card by this word")
            self.assertFalse(vocabulary.save({"word": "賭けた", "context": "命を賭けた", "targetLanguage": "ru"})["duplicate"], "the same sound, another word")
            self.assertFalse(vocabulary.save({"word": "わかった", "context": "わかった", "targetLanguage": "en"})["duplicate"], "another language, another card")

    def test_the_word_that_was_chosen(self):
        line = "私は行かなくてはいけない"
        particle = self.reader.lookup("は", line, "ru")
        self.assertEqual((particle["lemma"], particle["reading"], particle["romaji"]), ("は", "わ", "wa"), "not the verb that has は inside")
        self.assertIn("тема", particle["meaning"])
        self.assertEqual([self.reader.lookup(word, line)["lemma"] for word in ("行か", "行かなくてはいけない", "私")], ["行く", "行く", "私"])
        self.assertEqual([self.reader.lookup(word, context)["lemma"] for word, context in (("いらない", "心配はいらない"), ("いる", "人がいる"))], ["要る", "いる"], "two cards")

    def test_media_fields_are_exported_and_validated(self):
        with tempfile.TemporaryDirectory() as directory:
            vocabulary = Vocabulary(directory, self.reader)
            saved = vocabulary.save({"word": "寿司", "context": "寿司<b>だ</b>", "audio": "jtt-1.mp3", "image": "jtt-1.jpg"})
            self.assertEqual(saved["record"]["examples"][0]["audio"], "jtt-1.mp3")
            self.assertIn("寿司&lt;b&gt;だ&lt;/b&gt;", Path(saved["tsvPath"]).read_text())
            again = vocabulary.save({"word": "寿司", "context": "寿司が好き"})
            self.assertEqual(again["record"]["audio"], "jtt-1.mp3")
            exported = Path(saved["tsvPath"]).read_text()
            self.assertIn("[sound:jtt-1.mp3]", exported)
            self.assertIn("<img src='jtt-1.jpg'>", exported)
            for bad in ("../x.mp3", "a b.mp3", "x.sh"):
                with self.assertRaises(ValueError):
                    vocabulary.save({"word": "寿司", "audio": bad})

    def test_http_auth_origin_and_shared_collection(self):
        with tempfile.TemporaryDirectory() as directory:
            server = ThreadingHTTPServer(("127.0.0.1", 0), make_handler(self.reader, Vocabulary(directory, self.reader), StoryContext(directory + "/context"), Lines(None, self.reader.words)))
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            endpoint = "http://127.0.0.1:" + str(server.server_port)
            def post(path, data, headers=None):
                request = Request(endpoint + path, json.dumps(data).encode(), headers=headers or {"Authorization": "Bearer " + TOKEN})
                with urlopen(request, timeout=5) as response:
                    return json.load(response)
            try:
                with self.assertRaises(HTTPError) as denied:
                    post("/vocabulary", {"word": "日本語"}, {"Origin": "https://www.youtube.com"})
                self.assertEqual(denied.exception.code, 403)
                denied.exception.close()
                with self.assertRaises(HTTPError) as denied:
                    post("/vocabulary", {"word": "日本語"}, {"Authorization": "Bearer " + TOKEN, "Origin": "https://evil.example"})
                self.assertEqual(denied.exception.code, 403)
                denied.exception.close()
                self.assertIn("nihongo", post("/romanize", {"text": "日本語"})["romaji"])
                self.assertEqual([word["surface"] for word in post("/romanize", {"text": "（銃声）"})["rows"][0]], ["（", "銃声", "）"])
                self.assertEqual(post("/line", {"time": 0, "line": "雨だ", "wait": "words"})["error"], "the local model is not running")
                first = post("/vocabulary", {"word": "日本語", "context": "日本語を話します。", "source": "lesson.mkv"})
                second = post("/vocabulary", {"word": "日本語", "context": "日本語が好きです。", "source": "https://www.youtube.com/watch?v=example"},
                              {"Authorization": "Bearer " + TOKEN, "Origin": "chrome-extension://test"})
                self.assertEqual(first["count"], second["count"])
                self.assertEqual(len(second["record"]["examples"]), 2)
            finally:
                server.shutdown()
                server.server_close()
                thread.join()


if __name__ == "__main__":
    unittest.main()
