import json
from pathlib import Path
import tempfile
import threading
import time
import unittest

from janome.tokenizer import Tokenizer

import jtt_translate
from build_dictionary_db import build
from jtt_context import Story, StoryContext, align, human_line, mend, parse_ass, russian_name, sounds_like, parse_srt
from jtt_lines import Lines
from jtt_words import Dictionary, Words, best_first, form_notes, hiragana, inline_readings, russian_glosses

ROOT = Path(__file__).resolve().parent.parent
DATABASE = ROOT / "runtime/dictionary/jmdict.sqlite"

ASS = """[Script Info]
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:01.50,0:00:03.40,Default,,0,0,0,,Дождь...
Dialogue: 0,0:00:01.50,0:00:03.40,Default,,0,0,0,,Дождь...
Dialogue: 0,0:00:01.50,0:00:09.00,ОП Рус,,0,0,0,,Песня
Dialogue: 0,0:00:02.00,0:00:09.00,КОп Ром,,0,0,0,,pesnya
Dialogue: 0,0:00:02.00,0:00:09.00,Надписи3,,0,0,0,,ТЮРЬМА
Dialogue: 0,0:00:02.00,0:00:09.00,Default,,0,0,0,,{\\p1}m 0 0 l 10 0 10 10{\\p0}
Dialogue: 0,0:00:04.50,0:00:06.40,Default,,0,0,0,,{\\i1}Ромео{\\i0},\\Nподожди!
"""


def cues(*items):
    return [{"start": start, "end": end, "text": text} for start, end, text in items]


class FakeModel:
    name = "fake"

    def __init__(self):
        self.requests = []

    def start(self):
        pass

    def stop(self):
        pass

    def ask(self, messages, max_tokens, urgent=True):
        text = messages[-1]["content"]
        self.requests.append((text, urgent))
        if "Слова:" in text:
            return "\n".join(f"{line.split('.')[0]}. смысл" for line in text.split("Слова:\n")[1].split("\n"))
        return "Перевод: «Реплика модели»"


@unittest.skipUnless(DATABASE.exists(), "run scripts/build_dictionary_db.py first")
class WordTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.words = Words(Tokenizer().tokenize, lambda text: text, Dictionary(DATABASE))

    def split(self, line, names=()):
        return [w["surface"] for w in self.words.line(line, names) if w["kind"] not in ("text", "label")]

    def one(self, line, surface):
        words = self.words.line(line)
        found = next((w for w in words if w["surface"] == surface), None)
        self.assertTrue(found, f'no {surface} in {"|".join(w["surface"] for w in words)}')
        return found

    def test_whole_words_and_forms(self):
        for line, surface, lemma, forms in (
                ("敵を見つけてくれたならば", "見つけてくれたならば", "見つける", ["kureru", "tara"]),
                ("食べさせられたくなかったのに", "食べさせられたくなかった", "食べる", ["causative", "passive", "want", "neg", "past"]),
                ("行かなければならないんだ", "行かなければならない", "行く", ["must"]),
                ("捜さなくてはならないと思う", "捜さなくてはならない", "捜す", ["must"]),
                ("行かなくてはいけません", "行かなくてはいけません", "行く", ["must"]),
                ("では 参ろう", "参ろう", "参る", ["volitional"]),
                ("よせと言うんだ", "よせ", "よす", ["imperative"]),
                ("食べなくちゃ！", "食べなくちゃ", "食べる", ["must"]),
                ("帰らなきゃならねえ", "帰らなきゃならねえ", "帰る", ["must"]),
                ("行かなければよかった", "行かなければ", "行く", ["neg", "ba"]),
                ("お前が死のうとする行為は", "死のうとする", "死ぬ", ["tosuru"]),
                ("忘れちまった", "忘れちまった", "忘れる", ["shimau", "past"]),
                ("早く逃げろ！", "逃げろ", "逃げる", ["imperative"]),
                ("待ってくれ！", "待ってくれ", "待つ", ["kureru"]),
                ("汚(きたね)え！", "汚え", "汚い", ["rough"]),
                ("すげえな", "すげえ", "すごい", ["rough"]),
                ("ぶっ飛んでるけど", "ぶっ飛んでる", "ぶっ飛ぶ", ["progress"])):
            word = self.one(line, surface)
            self.assertEqual((word["lemma"], word["forms"]), (lemma, forms), line)
        self.assertEqual(form_notes(["neg", "past"], True), ["отрицание «не»", "прошедшее время"])

    def test_forms_of_living_speech(self):
        """What Janome, made for written Japanese, cuts wrongly or takes for another word."""
        for line, surface, lemma, forms in (
                ("私の父親は死んだ", "死んだ", "死ぬ", ["past"]),
                ("それを読んだら", "読んだら", "読む", ["tara"]),
                ("センサーにつないだ！", "つないだ", "つなぐ", ["past"]),
                ("怖いに決まってますよ", "決まってます", "決まる", ["progress", "polite"]),
                ("貝類は入ってません", "入ってません", "入る", ["progress", "polite", "neg"]),
                ("何も見てねえのか！", "見てねえ", "見る", ["progress", "slang_nai"]),
                ("心配はいらない", "いらない", "いる", ["neg"]),
                ("それはいりません", "いりません", "いる", ["polite", "neg"]),
                ("両手を出せ", "出せ", "出す", ["imperative"]),
                ("待て まあよい", "待て", "待つ", ["imperative"]),
                ("はっきり言え", "言え", "言う", ["imperative"]),
                ("その位置に立て", "立て", "立つ", ["imperative"]),
                ("話せばわかる", "話せば", "話す", ["ba"]),
                ("今夜は来まい", "来まい", "来る", ["mai"]),
                ("野郎 来やがった", "来やがった", "来る", ["yagaru", "past"]),
                ("待ちやがれ！", "待ちやがれ", "待つ", ["yagaru", "imperative"]),
                ("何を言いやがる", "言いやがる", "言う", ["yagaru"]),
                ("ところが変わってやがんだ", "変わってやが", "変わる", ["progress", "yagaru"]),
                ("今 この前を歩いてった！", "歩いてった", "歩く", ["iku", "past"]),
                ("言いてえのか！", "言いてえ", "言う", ["want"]),
                ("触れてはならない！", "触れてはならない", "触れる", ["mustnot"]),
                ("期待しちゃダメだ", "期待しちゃダメ", "期待", ["suru", "mustnot"]),
                ("吸わなくちゃあならない", "吸わなくちゃあならない", "吸う", ["must"]),
                ("さっき言ったろう", "言ったろう", "言う", ["past", "darou"]),
                ("無数にいたんだ！", "いた", "いる", ["past"]),
                ("ボールに触らないで！", "触らないで", "触る", ["naide"])):
            word = self.one(line, surface)
            self.assertEqual((word["lemma"], word["forms"]), (lemma, forms), line)

    def test_the_word_that_is_meant(self):
        for line, surface, meaning in (
                ("うそだ！", "うそ", "lie"), ("こわいよ", "こわい", "scary"), ("いつか会おう", "いつか", "sometime"), ("すっかりなんだよ", "なん", "what"),
                ("心配はいらない", "いらない", "to be needed"), ("ここにいれば", "いれば", "to be"), ("いやな奴だ", "いや", "disagreeable"), ("いや 違う", "いや", "no"),
                ("いやな奴だ", "奴", "fellow"), ("ほう そうか", "ほう", "oh, I see"), ("ほれ 来たぜ", "ほれ", "look"), ("ムカつくんだよ", "ムカつく", "to feel irritated"),
                ("ヤバいんだよ", "ヤバい", "dangerous"), ("水の中へ潜って！", "潜って", "to dive"), ("泣くな", "泣く", "to cry"), ("それは違う", "違う", "to differ"),
                ("空が青い", "空", "sky"), ("シールを貼る", "貼る", "to stick"), ("まだ早いよ", "早い", "early"), ("連れてってくれ", "連れてってくれ", "to take with one"),
                ("決して忘れない", "決して", "(not) ever"), ("道が込んでいます", "込んでいます", "to be crowded"), ("いいぞ 爺さん", "爺さん", "male senior"), ("旅行のまえに調べる", "まえ", "in front"),
                ("気をつけてください", "気をつけてください", "to be careful"), ("どうやって行きますか", "どうやって", "how")):
            word = self.one(line, surface)
            self.assertTrue((word.get("fixed") or word["en"])[0].startswith(meaning), (line, word.get("fixed") or word["en"][0]))

    def test_cries_are_not_verbs(self):
        for line in ("ぐっ…", "おーーーっ！", "うう… うう…", "（囚人）うがっ"):
            self.assertEqual([w["surface"] for w in self.words.line(line) if w["kind"] not in ("text", "label")], [], line)
        self.assertEqual([self.one(line, line[:2])["fixed"][0] for line in ("うっ…", "ひっ！", "なっ！")], ["ugh", "eek!", "wha…"])
        self.assertEqual(self.one("おおっ！", "おおっ")["pos"][0], "interjection")
        self.assertEqual(self.one("傷を埋めてやっから", "埋めてやっ")["lemma"], "埋める", "やる before a particle is still a verb")

    def test_roles_of_particles(self):
        role = lambda line, surface: next(w["en"][0] for w in self.words.line(line) if w["surface"] == surface and w["kind"] == "grammar")
        self.assertIn("links a description", role("当人は好きなんですよ", "な"))
        self.assertIn("don't", role("泣くな", "な"))
        self.assertIn("adverb", role("ひどく迷惑そうに言う", "に"))
        self.assertIn("to / at", role("学校に行く", "に"))
        self.assertIn("had better", role("帰ったほうがいい", "ほうがいい"))
        self.assertIn("address", role("田宮君だって", "君"))
        self.assertIn("I'm telling you", role("飛びたいよーっ！", "よー"))

    def test_reading_of_the_form(self):
        first = lambda line, surface: self.one(line, surface)["parts"][0][1]
        self.assertEqual([first(*pair) for pair in (("ここへ来た", "来た"), ("誰も来ない", "来ない"), ("早く来い", "来い"), ("ここに来れた", "来れた"), ("明日来る", "来る"))],
                         ["き", "こ", "こい", "これ", "くる"])
        self.assertEqual(self.one("ここへ来た", "来た")["reading"], "くる", "the dictionary form")
        self.assertEqual((first("水の中へ潜って", "潜って"), first("腹 空いたから飯食わせろ", "空いた"), first("（弁護士）君は", "君")), ("もぐっ", "すい", "きみ"))

    def test_expressions_and_grammar(self):
        self.assertEqual(self.split("あれこれ考えてもしょうがない"), ["あれこれ", "考えても", "しょうがない"])
        self.assertEqual(self.split("気がするだけかもしれない"), ["気がする", "だけ", "かもしれない"])
        self.assertEqual(self.split("掃除当番いたよね"), ["掃除当番", "いた", "よ", "ね"])
        self.assertEqual(self.split("それは俺の罪だ"), ["それ", "は", "俺", "の", "罪", "だ"])
        roles = {w["surface"]: w["ru"][0] for w in self.words.line("シールを貼ると物が増える") if w["kind"] == "grammar"}
        self.assertIn("когда", roles["と"])
        self.assertIn("«с", next(w for w in self.words.line("友達と話す") if w["surface"] == "と")["ru"][0])

    def test_right_entry_and_reading(self):
        self.assertEqual(self.one("シールを貼ると", "貼る")["en"][0], "to stick, to paste, to affix")
        self.assertEqual(self.one("乱視になった", "なった")["en"][0], "to become, to get, to grow")
        self.assertIn("to be, to exist", self.one("ここにいた", "いた")["en"][0])
        peel = self.one("剥がすと…", "剥がす")
        self.assertEqual((peel["reading"], peel["parts"][0][1]), ("はがす", "はがす"))
        self.assertEqual(self.one("雨が降りそうだ", "降りそう")["lemma"], "降る")

    def test_subtitle_conventions(self):
        self.assertEqual(inline_readings("DISC(ディスク)を盗(と)った"), ("DISCを盗った", [(0, 4, "ディスク"), (5, 6, "と")]))
        kinds = [(w["surface"], w["kind"]) for w in self.words.line("（エルメェス）ち… 違う！")]
        self.assertEqual(kinds[0], ("（エルメェス）", "label"))
        self.assertIn(("ち", "text"), kinds, "a stutter is not a word")
        self.assertEqual(self.split("ててててめえ…"), ["てめえ"])
        self.assertEqual(self.split("ここだ"), ["ここ", "だ"])
        name = next(w for w in self.words.line("徐倫を待つ", (("徐倫", "Джолин"),)) if w["kind"] == "name")
        self.assertEqual((name["surface"], name["spelling"]), ("徐倫", "Джолин"))
        for line in ("（女囚Ａ）何なんだよ？", "１つの物が２つになる！", "🙂 えっ…", ""):
            self.assertEqual("".join(w["surface"] for w in self.words.line(line)), line, "nothing is lost")

    def test_sound_notes_are_lines(self):
        kinds = lambda text: [[(w["surface"], w["kind"]) for w in row if w["kind"] != "text"] for row in self.words.rows(text)]
        self.assertEqual(kinds("（銃声）"), [[("銃声", "word")]])
        self.assertEqual(self.words.rows("（銃声）")[0][1]["parts"], [["銃声", "じゅうせい"]], "with furigana")
        self.assertEqual(kinds("\u200e（足音）\u200e"), [[("足音", "word")]], "direction marks say nothing")
        self.assertEqual(kinds("（徐倫）\n雨だ"), [[("（徐倫）", "label")], [("雨", "word"), ("だ", "grammar")]], "who speaks, on a row of its own")
        self.assertEqual(kinds("（プッチ）11…"), [[("（プッチ）", "label")]], "a number is said too")
        self.assertEqual(kinds("（徐倫）…"), [[("（徐倫）", "label")]], "somebody is silent")

    def test_russian_glosses(self):
        entry = {"ru": ["1) рука, руки; лапа", "{～にする} брать в руки", "а) трогать, прикасаться", "2) (перен.) почерк", "(см.) て"]}
        self.assertEqual(russian_glosses(entry), ["рука, руки; лапа", "почерк"])
        self.assertEqual(best_first(["вздуваться", "наклеивать"], "наклеить"), (["наклеивать", "вздуваться"], True))
        self.assertEqual(hiragana("シール"), "しーる")


class TrackTests(unittest.TestCase):
    def test_names_by_label_time_and_sound(self):
        japanese = cues((10, 12, "（勘兵衛）わしは島田だ"), (20, 22, "勘兵衛殿"), (30, 32, "おい 勘兵衛"), (40, 42, "（銃声）"), (50, 52, "（村人達）勘兵衛"), (60, 62, "久蔵"), (70, 72, "（久蔵）斬る"))
        russian = cues((10, 12, "Моё имя Шимада."), (20, 22, "Это Шимада Камбея ищут."), (30, 32, "Слушай, Камбей, а Шимада?"), (50, 52, "Вот и Камбей!"), (60, 62, "Эй!"))
        story = Story("k", "x", japanese, Path("/dev/null"), tracks=[{"lang": "ru", "name": "", "cues": russian, "aligned": True}])
        story.reading = {"勘兵衛": "かんべえ", "久蔵": "きゅうぞう"}.get
        self.assertEqual(sorted(story.speakers), ["久蔵", "勘兵衛", "銃声"][:2] if "銃声" not in story.speakers else None)
        self.assertEqual(dict(story.names_at(100, "ru")), {"勘兵衛": "Камбей", "久蔵": ""}, "not the surname said with it")
        self.assertEqual(dict(story.names_at(15, "ru")), {"勘兵衛": ""}, "nobody is known before he is heard of")
        self.assertGreater(sounds_like("きくちよ", "Кикутё"), 0.8)
        self.assertLess(sounds_like("かんべえ", "Шимада"), 0.4)
        self.assertEqual([russian_name(name) for name in ("きゅうぞう", "かんべえ", "へいはち", "しんぺい")], ["Кюдзо", "Камбэй", "Хэйхати", "Симпэй"])

    def test_translation_rows(self):
        japanese = cues((10, 14, "わしは勘兵衛だ ただの浪人でな"))
        self.assertEqual(human_line(cues((10, 14, "Моё имя Камбей\nЯ ронин")), japanese, 0), "Моё имя Камбей\nЯ ронин")
        self.assertEqual(human_line(cues((10, 14, "Моё имя,\nесли угодно, Камбей")), japanese, 0), "Моё имя, если угодно, Камбей")

    def test_scanned_letters_are_mended(self):
        self.assertEqual(mend("Пoдoжди, Oгуни"), "Подожди, Огуни")
        self.assertEqual(mend("Диск CD, no discipIes"), "Диск CD, no discipIes")
        self.assertEqual(mend("And I have no discipIes"), "And I have no disciples")
        self.assertEqual(mend("SuÃ©"), "Sué")

    def test_only_dialogue_is_kept(self):
        self.assertEqual([c["text"] for c in parse_ass(ASS, False)], ["Дождь...", "Ромео,\nподожди!"])

    def test_alignment_follows_steps(self):
        starts = [index * 4 + (index * 7 % 5) * 0.3 for index in range(150)]
        japanese = cues(*[(s, s + 2, "行") for s in starts])
        # Half a second later from the middle on, one second later at the end.
        moved = cues(*[(s + (0 if s < 200 else 0.5 if s < 400 else 1.0), s + 3, str(i)) for i, s in enumerate(starts)])
        result = align(japanese, moved)
        off = sum(abs(a["start"] - b["start"]) > 0.11 for a, b in zip(japanese, sorted(result, key=lambda c: int(c["text"]))))
        self.assertLess(off, 20, "only lines around the steps may stay off")
        self.assertIsNone(align(japanese, cues((5000, 5001, "x"))))

    def test_far_shift(self):
        starts = [index * 4 + (index * index * 7919 % 97) / 30 for index in range(60)]
        result = align(cues(*[(s, s + 2, "行") for s in starts]), cues(*[(s + 23.4, s + 25, "x") for s in starts]))
        self.assertAlmostEqual(result[0]["start"], 0, delta=0.11)

    def test_human_line(self):
        japanese = cues((10, 12, "お前が死のうとする行為は"), (12, 14, "俺にも同じ傷を負わせる"), (14, 14.8, "うっ！"))
        russian = cues((10, 14.7, "Твои попытки умереть ранят и меня!"))
        self.assertEqual(human_line(russian, japanese, 0), "Твои попытки умереть ранят и меня!")
        self.assertEqual(human_line(russian, japanese, 1), "Твои попытки умереть ранят и меня!", "one sentence over two lines")
        self.assertEqual(human_line(russian, japanese, 2), "", "a gasp does not get somebody's sentence")


@unittest.skipUnless(DATABASE.exists(), "run scripts/build_dictionary_db.py first")
class LineTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        japanese = cues((10, 12, "雨が降る"), (13, 15, "剥がすと…"), (16, 18, "犯人はお前だ"))
        tracks = [{"lang": "ru", "name": "Люди", "aligned": True, "cues": cues((10, 12, "Идёт дождь."))},
                  {"lang": "en", "name": "People", "aligned": True, "cues": cues((13, 15, "If I peel it…"), (16, 18, "You are the culprit."))}]
        self.stories = StoryContext(self.directory.name)
        self.story = Story("k", "x", japanese, Path(self.directory.name) / "k.json", tracks[1]["cues"], "People", tracks)
        self.story.chunks = []
        self.stories.stories["k"] = self.story
        self.lines = self.make()

    def tearDown(self):
        self.lines.playing = None
        self.directory.cleanup()

    def make(self, stories=None):
        words = Words(Tokenizer().tokenize, lambda text: text, Dictionary(DATABASE))
        self.model = FakeModel()
        lines = Lines(self.stories, words, self.model, self.directory.name)
        lines.next_task = lambda: None      # the background is tested separately
        return lines

    def test_a_big_file_is_read_in_the_background(self):
        import jtt_context
        original, release = jtt_context.load_tracks, threading.Event()

        def slow(sources):
            if sources and sources[0]["track"] >= 0:
                release.wait(5)
                return [cues((1.0, 3.0, "Дождь."), (4.0, 6.0, "Стой!"), (7.0, 9.0, "Ромео!"), (10.0, 12.0, "Кто?"), (13.0, 15.0, "Я."))]
            return original(sources)
        jtt_context.load_tracks = slow
        try:
            path = Path(self.directory.name) / "film.ja.srt"
            path.write_text("\n".join(f"{i}\n00:00:{start:02},000 --> 00:00:{start + 2:02},000\n{text}\n" for i, (start, text) in
                                      enumerate(((1, "雨だ"), (4, "待て"), (7, "ロメオ"), (10, "誰だ"), (13, "俺だ")), 1)), encoding="utf-8")
            stories = StoryContext(self.directory.name + "/c")
            lines = Lines(stories, self.lines.words, self.model, None)
            key = stories.open(str(path), -1, [{"path": str(path), "track": 2, "lang": "ru", "name": "Люди"}])
            deadline = time.time() + 5
            while key not in stories.stories and time.time() < deadline:
                time.sleep(0.01)
            early = lines.at(key, 1.0, "雨だ", "ru", prepare=True)
            self.assertTrue(early["loading"] and early["rows"][0][0]["surface"] == "雨")
            self.assertEqual((early["human"], lines.next_task()), ({}, None), "the model does not translate what people have translated")
            release.set()
            while lines.at(key, 1.0, "雨だ", "ru")["loading"] and time.time() < deadline:
                time.sleep(0.01)
            self.assertEqual(lines.at(key, 1.0, "雨だ", "ru")["human"]["ru"]["text"], "Дождь.")
            lines.mode(False)
        finally:
            jtt_context.load_tracks = original

    def test_human_translation_at_once(self):
        result = self.lines.at("k", 10.0, "雨が降る", "ru")
        self.assertEqual(result["human"]["ru"], {"text": "Идёт дождь.", "name": "Люди"})
        self.assertEqual(self.model.requests, [], "nothing is asked of the model")
        self.assertFalse(result["ready"]["words"])

    def test_a_line_the_model_cannot_translate_is_asked_once(self):
        self.model.ask = lambda messages, *_: self.model.requests.append(messages) or "銃声"
        for _ in range(3):
            result = self.lines.at("k", 13.0, "剥がすと…", "ru", wait="line", prepare=True)
        self.assertEqual((result["model"], result["ready"]["line"]), ("", True), "the player is told that it is done")
        self.assertEqual(len(self.model.requests), 2, "with the previous lines and without them")

    def test_meanings_stay_with_their_words(self):
        """A name found later is one word instead of two: the meanings must not move to the neighbours."""
        self.story.cues[2]["text"] = "黒川先生が笑う"
        self.lines.at("k", 16.0, "黒川先生が笑う", "ru", wait="words")
        self.lines.store(self.story, "ru")["16.00|黒川先生が笑う"]["words"] = {place: place for place in
                                                                  ("黒川|1", "先生|1", "笑う|1")}
        self.story.entries = [{"ja": "黒川先生", "kind": "character", "since": 1.0}]
        words = self.lines.at("k", 16.0, "黒川先生が笑う", "ru")["rows"][0]
        self.assertEqual([(w["surface"], w["kind"]) for w in words], [("黒川先生", "name"), ("が", "grammar"), ("笑う", "word")])
        self.assertEqual(words[2]["meaning"], "笑う|1")

    def test_meanings_use_the_human_translation(self):
        result = self.lines.at("k", 10.0, "雨が降る", "ru", wait="words")
        self.assertIn("Перевод: Идёт дождь.", self.model.requests[0][0])
        self.assertIn("rain", self.model.requests[0][0])
        self.assertEqual([w["meaning"] for w in result["rows"][0] if w["kind"] == "word"], ["смысл"], "雨が降る is one expression")

    def test_model_translation_never_sees_the_future(self):
        result = self.lines.at("k", 13.0, "剥がすと…", "ru", wait="line")
        self.assertEqual(result["model"], "Реплика модели")
        request = self.model.requests[0][0]
        self.assertIn("雨が降る → Идёт дождь.", request, "previous lines come with their human translation")
        self.assertIn("If I peel it…", request)
        self.assertNotIn("犯人", request)
        self.assertNotIn("culprit", request)
        self.lines.at("k", 13.0, "剥がすと…", "ru", wait="line")
        self.assertEqual(len(self.model.requests), 1, "the same line is translated once")

    def test_answers_survive_a_restart(self):
        self.lines.at("k", 13.0, "剥がすと…", "ru", wait="words")
        self.lines.save()
        again = self.make()
        result = again.at("k", 13.0, "剥がすと…", "ru")
        self.assertTrue(result["ready"]["words"] and result["model"])
        self.assertEqual(self.model.requests, [])

    def test_background_prepares_what_comes_next(self):
        words = self.lines.words
        lines = Lines(self.stories, words, self.model, self.directory.name)
        lines.at("k", 10.0, "雨が降る", "ru", prepare=True)
        deadline = time.time() + 5
        ready = lambda: lines.at("k", 10.0, "雨が降る", "ru") and lines.store(self.story, "ru").get("16.00|犯人はお前だ", {})
        while "words" not in ready() and time.time() < deadline:
            time.sleep(0.02)
        self.assertEqual(ready()["line"], "Реплика модели")
        self.assertTrue(all(not urgent for _, urgent in self.model.requests), "work ahead does not take the viewer's slot")
        lines.playing = None

    def test_models_come_and_go_with_the_mode(self):
        class Unit(FakeModel):
            events = []

            def start(self):
                self.events.append("start")

            def stop(self):
                self.events.append("stop")
        model = Unit()
        lines = Lines(self.stories, self.lines.words, model, None)
        lines.at("k", 10.0, "雨が降る", "ru")
        time.sleep(0.1)
        self.assertEqual((model.requests, lines.playing), ([], None), "nothing is prepared before the mode is on")
        self.assertTrue(self.stories.hold(), "the episode is not analysed either")
        lines.mode(True)
        lines.at("k", 10.0, "雨が降る", "ru", prepare=True)
        deadline = time.time() + 5
        while (len(model.requests) < 3 or lines.busy_ahead) and time.time() < deadline:
            time.sleep(0.02)
        self.assertGreaterEqual(len(model.requests), 3)
        self.assertFalse(self.stories.hold())
        lines.mode(False)
        time.sleep(0.1)
        self.assertEqual(model.events, ["start", "stop"])
        self.assertTrue(self.stories.hold() and lines.playing is None)

    def test_a_crashed_player_does_not_leave_the_mode_on(self):
        self.lines.at("k", 10.0, "雨が降る", "ru", prepare=True)
        self.assertTrue(self.lines.studying and self.lines.playing)
        self.lines.at("k", 10.0, "雨が降る", "ru")
        self.assertTrue(self.lines.studying, "the browser says nothing about the mode")
        self.lines.at("k", 10.0, "雨が降る", "ru", prepare=False)
        self.assertFalse(self.lines.studying or self.lines.playing, "another player, without the mode")

    def test_only_the_study_mode_starts_the_model(self):
        import jtt_lines
        commands, running = [], []

        class Systemctl:
            returncode = 1

        def run(args, **_):
            commands.append(args[2])
            if args[2] == "start":
                running.append(True)
            return Systemctl()

        def post(data):
            if not running:
                raise ConnectionRefusedError("connection refused")
            return "1. смысл"
        model = jtt_lines.Model(1, "test.service")
        lines = Lines(self.stories, self.lines.words, model, None)
        lines.next_task = lambda: None
        original, open_url = jtt_lines.subprocess.run, jtt_lines.urllib.request.urlopen
        jtt_lines.subprocess.run, model.post = run, post
        jtt_lines.urllib.request.urlopen = lambda *_, **__: open("/dev/null")
        try:
            result = lines.at("", 0, "寒いね", "ru", wait="words")
            self.assertEqual((commands, result["error"]), ([], "the local model is not running"), "a word under the mouse on YouTube")
            self.assertTrue(result["rows"][0][0]["dictionary"], "the dictionary is there without it")
            result = lines.at("", 0, "寒いね", "ru", wait="words", prepare=True)
            self.assertEqual((commands, result["error"]), (["is-active", "start"], ""))
            running.clear()
            lines.mode(False)
            time.sleep(0.05)
            commands.clear()
            with self.assertRaises(OSError):
                model.ask([], 1)
            self.assertNotIn("start", commands, "an answer that is late does not bring the model back")
        finally:
            jtt_lines.subprocess.run, jtt_lines.urllib.request.urlopen = original, open_url

    def test_model_failure_is_reported(self):
        def broken(*_):
            raise OSError("connection refused")
        self.model.ask = broken
        result = self.lines.at("k", 13.0, "剥がすと…", "ru", wait="line")
        self.assertTrue(result["ok"] and "refused" in result["error"])
        self.assertTrue(result["rows"][0], "the words are there without the model")

    def test_without_a_file(self):
        self.lines.at("", 0, "雨だ", "ru")
        result = self.lines.at("", 0, "寒いね", "ru", wait="words", translation="Холодно.")
        self.assertIn("Перевод: Холодно.", self.model.requests[-1][0])
        self.lines.at("", 0, "帰ろう", "ru", wait="line")
        self.assertIn("雨だ", self.model.requests[-1][0])
        self.assertEqual(result["human"], {})

    def test_the_same_words_in_another_video(self):
        ask = lambda translation: self.lines.at("", 0, "かけて", "ru", wait="words", translation=translation)
        ask("Позвони.")
        ask("Позвони.")
        self.assertEqual(len(self.model.requests), 1)
        ask("Надень!")
        self.assertIn("Перевод: Надень!", self.model.requests[-1][0])
        self.assertEqual(len(self.model.requests), 2)

    def test_answers_are_cleaned(self):
        self.assertEqual(jtt_translate.clean_line("Перевод: «Привет!»\nпояснение", "ru"), "Привет!")
        self.assertEqual(jtt_translate.clean_line("(Эрмес) Стой!", "ru"), "Стой!")
        self.assertEqual(jtt_translate.clean_line("(Выстрел)", "ru"), "(Выстрел)", "the translation of （銃声）")
        self.assertEqual(jtt_translate.clean_line("(Крик Эルメса)", "ru"), "(Крик Эрумэса)", "a name whose spelling is not known")
        self.assertEqual(jtt_translate.clean_line('"Привет!"', "ru"), "Привет!")
        self.assertEqual(jtt_translate.clean_line('"Да", — сказал он "нет"', "ru"), '"Да", — сказал он "нет"')
        self.assertEqual(jtt_translate.clean_line("これは", "ru"), "")
        self.assertEqual(jtt_translate.clean_line("Hello", "ru"), "")
        words = self.lines.words.line("雨が降る")
        self.assertEqual(jtt_translate.parse_words("1. 雨 — дождь\n2. to fall\n9. лишнее", words, "ru"), {0: "дождь"})
        self.assertEqual(jtt_translate.parse_words("1.\n2. падать", words, "ru"), {}, "an empty answer does not get the next one")

    def test_who_speaks(self):
        self.assertEqual(jtt_translate.spoken("（徐倫）雨だ"), ("雨だ", "徐倫"))
        self.assertEqual(jtt_translate.spoken("汚(きたね)え！"), ("汚え！", ""), "a reading is not a speaker")
        self.assertEqual(jtt_translate.spoken("\u200e（銃声）"), ("（銃声）", ""))
        self.assertNotIn("говорит", jtt_translate.line_request("DISC(ディスク)だ", "ru")[1]["content"])


if __name__ == "__main__":
    unittest.main()
