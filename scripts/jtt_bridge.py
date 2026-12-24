"""Local readings and shared, editable vocabulary for Chromium and mpv."""
import argparse
import csv
import hashlib
import html
import io
import json
import math
import os
from pathlib import Path
import re
import tempfile
import threading
from datetime import datetime, timezone
from functools import lru_cache
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from jtt_context import StoryContext
from jtt_lines import Lines, Model
from jtt_words import KANJI, Dictionary, Words, english_senses, hiragana, russian_glosses
from janome.tokenizer import Tokenizer
from pykakasi import kakasi

ROOT = Path(__file__).resolve().parent.parent
TOKEN = "jtt-reading-local-v1"
JAPANESE = re.compile(r"[\u3040-\u30ff\u3400-\u9fff]")
MEDIA_NAME = re.compile(r"^[A-Za-z0-9_.-]{1,120}\.(?:mp3|ogg|opus|m4a|jpg|jpeg|webp|png)$")


class Reader:
    def __init__(self, dictionary=ROOT / "runtime" / "dictionary" / "jmdict.sqlite"):
        self.tokenizer = Tokenizer()
        self.converter = kakasi()
        self.lock = threading.RLock()
        self.words = Words(self.tokenize, lambda text: self.kana(text)[0], Dictionary(dictionary))

    def tokenize(self, text):
        with self.lock:
            return list(self.tokenizer.tokenize(text))

    def kana(self, text):
        with self.lock:
            converted = self.converter.convert(text)
        return "".join(p["hira"] for p in converted), "".join(p["hepburn"] for p in converted)

    @lru_cache(maxsize=512)
    def analyze(self, text):
        with self.lock:
            lines = []
            for line in text.replace("\r", "").split("\n"):
                tokens = []
                cursor = 0
                for token in self.tokenizer.tokenize(line):
                    start = line.find(token.surface, cursor)
                    if start > cursor:
                        tokens.append({"surface": line[cursor:start], "reading": "", "romaji": "", "lemma": "", "word": False})
                    cursor = max(cursor, start) + len(token.surface)
                    pos = token.part_of_speech.split(",")
                    reading = token.reading if token.reading != "*" else token.surface
                    if pos[0] == "助詞":
                        reading = {"は": "ワ", "へ": "エ", "を": "オ"}.get(token.surface, reading)
                    hira, romaji = self.kana(reading)
                    if hira.endswith("っ") and len(hira) > 1:
                        # A trailing small tsu doubles the next consonant (知っ+てる → shitteru), it is not "tsu".
                        romaji = self.kana(hira[:-1])[1] + "\u0000"
                    is_word = pos[0] != "記号" and bool(re.search(r"\w", token.surface))
                    tokens.append({"surface": token.surface, "reading": hira, "romaji": romaji,
                                   "lemma": token.base_form if token.base_form != "*" else token.surface,
                                   "word": is_word, "pos": pos[0],
                                   "attach": pos[0] == "助動詞" or "接尾" in pos})
                if cursor < len(line):
                    tokens.append({"surface": line[cursor:], "reading": "", "romaji": "", "lemma": "", "word": False})
                for index, token in enumerate(tokens):
                    if token["romaji"].endswith("\u0000"):
                        following = next((t["romaji"] for t in tokens[index + 1:index + 2] if t["romaji"]), "")
                        consonant = "t" if following.startswith("ch") else following[:1] if following[:1] not in "aeiou" else ""
                        token["romaji"] = token["romaji"][:-1] + consonant
                        token["geminate"] = True
                roman = ""
                glued = False
                for token in tokens:
                    piece = token["romaji"] if token["word"] else token["surface"]
                    piece = piece.translate(str.maketrans({"。": ".", "、": ",", "！": "!", "？": "?", "「": '"', "」": '"'}))
                    if not piece:
                        continue
                    separator = " " if token["word"] and roman and not roman[-1].isspace() and not token.get("attach") and not glued else ""
                    roman += separator + piece
                    glued = bool(token.get("geminate"))
                lines.append({"text": line, "tokens": tokens, "romaji": roman.strip(),
                              "reading": "".join(t["reading"] or t["surface"] for t in tokens)})
            return {"text": text, "romaji": "\n".join(line["romaji"] for line in lines),
                    "reading": "\n".join(line["reading"] for line in lines), "lines": lines}

    @lru_cache(maxsize=64)
    def shard(self, index):
        file = ROOT / "extension" / "dictionary" / f"dict-{index:02d}.json"
        return json.loads(file.read_text(encoding="utf-8")) if file.exists() else {}

    def find_word(self, word, context=""):
        """The word of the line that is `word` or contains it (知っ in 知ってる): its dictionary entry, None for grammar."""
        if not self.words.dictionary.available:
            return None
        rows = [w for row in self.words.rows(context or word) for w in row if w["kind"] in ("word", "grammar")]
        # は is the particle of the line, not a piece of 行かなくてはいけない: only the stem stands for the whole word.
        match = next((w for w in rows if w["surface"] == word), None) or \
            next((w for w in rows if w["kind"] == "word" and (w["parts"][0][0] == word or KANJI.search(word) and any(p[0] == word for p in w["parts"]))), None)
        if match is None:
            rows = [w for w in self.words.line(word) if w["kind"] in ("word", "grammar")]
            match = rows[0] if len(rows) == 1 else None
        if match is None or not match["en"]:
            return None
        if match["kind"] == "grammar":
            spoken = {"は": "わ", "へ": "え", "を": "お"}.get(match["lemma"], match["reading"])
            return {"entry": None, "lemma": match["lemma"], "reading": spoken, "en": match["en"], "ru": match["ru"]}
        lemma = match["lemma"]
        entry = next((e for e in self.words.dictionary.find(lemma) if english_senses(e, lemma) == match["en"]), None)
        if not entry:
            return None
        found = {"entry": entry, "lemma": lemma, "reading": self.words.dictionary_reading(match), "en": english_senses(entry, lemma, 6), "ru": russian_glosses(entry)}
        if match["kanji"] and self.entry(lemma, lemma) != entry:
            found["lemma"] = match["kanji"]     # いらない: 要る, or it would be the same card as いる "to be"
        return found

    def entry(self, lemma, reading):
        """The dictionary entry that a saved word stands for."""
        return next(iter(self.words.dictionary.find(lemma, reading)), None)

    def same_word(self, saved, record, entry):
        """Is it the word of the collection? Versions before 0.13 saved わかった as 分かる and ゲーム with another reading."""
        if not entry or saved.get("targetLanguage") != record["targetLanguage"]:
            return False
        readings = {hiragana(k[0]) for k in entry["kana"]}
        return hiragana(str(saved.get("reading", ""))) in readings and hiragana(record["reading"]) in readings and \
            self.entry(str(saved.get("lemma", "")), str(saved.get("reading", ""))) == entry

    def lookup(self, word, context="", target="en"):
        found = self.find_word(word, context)
        if found:
            meanings = (found["ru"] if target == "ru" else found["en"]) or found["en"]
            return {"word": word, "lemma": found["lemma"], "reading": found["reading"], "romaji": self.kana(found["reading"])[1],
                    "meaning": "; ".join(meanings), "meanings": meanings, "context": context,
                    "contextRomaji": self.analyze(context or word)["romaji"], "targetLanguage": target}
        analyzed = self.analyze(context or word)
        tokens = [token for line in analyzed["lines"] for token in line["tokens"]]
        token = next((t for t in tokens if t["surface"] == word), None)
        if token is None:
            word_tokens = [t for line in self.analyze(word)["lines"] for t in line["tokens"] if t["word"]]
            token = word_tokens[0] if len(word_tokens) == 1 else {"lemma": word, "reading": "", "romaji": ""}
        candidates = list(dict.fromkeys([word, token["lemma"]]))
        entries = []
        lemma = token["lemma"] or word
        for candidate in candidates:
            value = 2166136261
            for character in candidate:
                value = ((value ^ ord(character)) * 16777619) & 0xFFFFFFFF
            entries = self.shard(value & 63).get(candidate, [])
            if entries:
                lemma = entries[0][0]
                break
        reading = token.get("reading") or self.kana(word)[0]
        if entries and entries[0][1]:
            reading = entries[0][1][0]
        meanings = []
        for entry in entries[:3]:
            meanings.extend(entry[4] if target == "en" else entry[3])
        meanings = list(dict.fromkeys(meanings))[:6]
        return {"word": word, "lemma": lemma, "reading": reading, "romaji": self.kana(reading)[1],
                "meaning": "; ".join(meanings), "meanings": meanings, "context": context,
                "contextRomaji": analyzed["romaji"], "targetLanguage": target}


class Vocabulary:
    def __init__(self, directory, reader):
        self.directory = Path(directory)
        self.reader = reader
        self.lock = threading.RLock()

    def load(self):
        path = self.directory / "vocabulary.json"
        if not path.exists():
            return []
        records = json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(records, list):
            raise ValueError("vocabulary.json must contain an array")
        return records

    def atomic_write(self, name, text):
        self.directory.mkdir(parents=True, exist_ok=True)
        handle, temporary = tempfile.mkstemp(dir=self.directory, prefix=".jtt-")
        try:
            with os.fdopen(handle, "w", encoding="utf-8", newline="") as output:
                output.write(text)
                output.flush()
                os.fsync(output.fileno())
            os.replace(temporary, self.directory / name)
        finally:
            if os.path.exists(temporary):
                os.unlink(temporary)

    def save(self, payload):
        word = string(payload, "word", 250).strip()
        if not word or not JAPANESE.search(word):
            raise ValueError("Select one Japanese word first")
        context = string(payload, "context", 4000)
        target = "ru" if payload.get("targetLanguage") == "ru" else "en"
        record = self.reader.lookup(word, context, target)
        record.update({key: string(payload, key, limit) for key, limit in
                       (("source", 2000), ("sourceTitle", 500), ("explanation", 6000))})
        if payload.get("meaning"):
            record["meaning"] = string(payload, "meaning", 4000)
        if payload.get("reading"):
            record["reading"] = string(payload, "reading", 500)
            record["romaji"] = self.reader.kana(record["reading"])[1]
        for key in ("audio", "image"):
            name = string(payload, key, 200)
            if name and not MEDIA_NAME.match(name):
                raise ValueError(key + " must be a plain media file name")
            record[key] = name
        found = self.reader.find_word(word, context)
        timestamp = payload.get("timestamp", 0)
        record["timestamp"] = max(0, float(timestamp)) if isinstance(timestamp, (int, float)) and math.isfinite(timestamp) else 0
        record["id"] = hashlib.sha256((record["lemma"] + "|" + record["reading"] + "|" + target).encode()).hexdigest()[:20]
        now = datetime.now(timezone.utc).isoformat(timespec="seconds")
        with self.lock:
            records = self.load()
            existing = next((item for item in records if item.get("id") == record["id"]), None) or \
                next((item for item in records if self.reader.same_word(item, record, found and found["entry"])), None)
            observation = {key: record[key] for key in ("context", "contextRomaji", "source", "sourceTitle", "timestamp", "audio", "image")}
            if existing:
                examples = existing.get("examples", [])
                if observation not in examples:
                    examples.append(observation)
                # Preserve manually edited fields and earlier examples when the same word is saved again. Anki tells the
                # cards apart by the word, so it stays as it was saved first.
                for key in ("meaning", "explanation", "id", "lemma", "reading", "romaji"):
                    if existing.get(key):
                        record[key] = existing[key]
                # A new save without media keeps the clip/picture of an earlier example.
                for key in ("audio", "image"):
                    if not record[key] and existing.get(key):
                        record[key] = existing[key]
                record.update(createdAt=existing.get("createdAt", now), updatedAt=now, examples=examples)
                existing.update(record)
            else:
                record.update(createdAt=now, updatedAt=now, examples=[observation])
                records.append(record)
            self.atomic_write("vocabulary.json", json.dumps(records, ensure_ascii=False, indent=2) + "\n")
            columns = [("Word", "lemma"), ("Surface", "word"), ("Reading", "reading"), ("Romaji", "romaji"), ("Meaning", "meaning"),
                       ("Sentence", "context"), ("SentenceRomaji", "contextRomaji"), ("Source", "source"),
                       ("Time", "timestamp"), ("Language", "targetLanguage"), ("Explanation", "explanation"),
                       ("Audio", "audio"), ("Picture", "image")]
            text = io.StringIO(newline="")
            text.write("#separator:Tab\n#html:true\n#tags:JapaneseTubeTutor\n#columns:" + "\t".join(c[0] for c in columns) + "\n")
            writer = csv.writer(text, delimiter="\t", lineterminator="\n")
            def cell(row, key):
                value = row.get(key, "")
                if key == "audio" and value:
                    return "[sound:" + value + "]"
                if key == "image" and value:
                    return "<img src='" + value + "'>"
                # The file is imported as HTML (for the picture), so plain text is escaped.
                return html.escape(str(value), quote=False).replace("\n", "<br>")
            writer.writerows([[cell(row, key) for _, key in columns] for row in records])
            self.atomic_write("vocabulary.tsv", text.getvalue())
            return {"ok": True, "record": record, "count": len(records), "duplicate": existing is not None,
                    "jsonPath": str(self.directory / "vocabulary.json"), "tsvPath": str(self.directory / "vocabulary.tsv")}


def string(payload, key, limit):
    value = payload.get(key, "")
    if not isinstance(value, str):
        raise ValueError(key + " must be text")
    return value[:limit].replace("\x00", "")


def media_path(payload, key):
    path = string(payload, key, 4096)
    if not path:
        return ""
    if not os.path.isabs(path) or not os.path.isfile(path):
        raise ValueError(key + " must be an existing local file")
    return path


def number(payload, key, default=0.0):
    value = payload.get(key, default)
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
        raise ValueError(key + " must be a number")
    return float(value)


def references(payload):
    """Subtitle tracks of the same video in other languages: [{"path", "track", "lang", "name"}]."""
    items = payload.get("references", [])
    if not isinstance(items, list) or not all(isinstance(item, dict) for item in items):
        raise ValueError("references must be a list")
    result = []
    for item in items[:6]:
        path = media_path(item, "path")
        if path:
            result.append({"path": path, "track": int(number(item, "track", -1)), "lang": string(item, "lang", 8), "name": string(item, "name", 200)})
    return result


def make_handler(reader, vocabulary, stories, lines):
    class Handler(BaseHTTPRequestHandler):
        def reply(self, status, data):
            raw = json.dumps(data, ensure_ascii=False, allow_nan=False).encode()
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(raw)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(raw)

        def authorized(self):
            origin = self.headers.get("Origin", "")
            return self.headers.get("Authorization") == "Bearer " + TOKEN and (not origin or origin.startswith("chrome-extension://"))

        def do_GET(self):
            if not self.authorized():
                return self.reply(403, {"ok": False, "error": "Forbidden"})
            if self.path == "/health":
                return self.reply(200, {"ok": True, "service": "Japanese Tube Tutor readings", "version": "0.13.0"})
            self.reply(404, {"ok": False, "error": "Not found"})

        def do_POST(self):
            if not self.authorized():
                return self.reply(403, {"ok": False, "error": "Forbidden"})
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if not 0 < length <= 65536:
                    raise ValueError("Invalid request size")
                data = json.loads(self.rfile.read(length))
                if not isinstance(data, dict):
                    raise ValueError("Expected an object")
                if self.path == "/romanize":
                    text = string(data, "text", 4000)
                    # rows: whole words for the browser extension; lines: morphemes with romaji.
                    rows = [[lines.show(word, "", "ru" if data.get("targetLanguage") == "ru" else "en") for word in row]
                            for row in reader.words.rows(text.replace("\r", ""))] if reader.words.dictionary.available else []
                    return self.reply(200, {"ok": True, **reader.analyze(text), "rows": rows})
                if self.path == "/lookup":
                    return self.reply(200, {"ok": True, **reader.lookup(string(data, "word", 250), string(data, "context", 4000), "ru" if data.get("targetLanguage") == "ru" else "en")})
                if self.path == "/vocabulary":
                    return self.reply(200, vocabulary.save(data))
                if self.path == "/context/open":
                    # The whole subtitle file of a video, analysed for spoiler-free context (jtt_context.py).
                    path = media_path(data, "path")
                    if not path:
                        raise ValueError("path is required")
                    key = stories.open(path, int(number(data, "track", -1)), references(data))
                    return self.reply(200, {"ok": True, "key": key})
                if self.path == "/line":
                    # Words, meanings and translations of the line on the screen (jtt_lines.py).
                    return self.reply(200, lines.at(string(data, "key", 64), number(data, "time"), string(data, "line", 4000),
                                                    "ru" if data.get("targetLanguage") == "ru" else "en", number(data, "delay", 0.0),
                                                    string(data, "wait", 8), string(data, "source", 8), string(data, "translation", 2000),
                                                    data["prepare"] is True if "prepare" in data else None))
                if self.path == "/mode":
                    lines.mode(data.get("on") is True)
                    return self.reply(200, {"ok": True})
                if self.path == "/context/at":
                    return self.reply(200, stories.at(string(data, "key", 64), number(data, "time"),
                                                      string(data, "line", 4000), number(data, "delay", 0.0)))
                return self.reply(404, {"ok": False, "error": "Not found"})
            except (ValueError, TypeError, json.JSONDecodeError) as error:
                self.reply(400, {"ok": False, "error": str(error)})
            except Exception as error:
                self.log_error("%s", error)
                self.reply(500, {"ok": False, "error": "Could not process the request; existing vocabulary was preserved"})

    return Handler


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=18138)
    parser.add_argument("--vocabulary-dir", default=str(Path.home() / "Documents" / "JapaneseTubeTutor-Anki"))
    parser.add_argument("--context-dir", default=str(Path.home() / ".cache" / "japanese-tube-tutor" / "context"))
    args = parser.parse_args()
    reader = Reader()
    # Slot 1 of llama-server is for the background analysis; interactive requests use slot 0.
    stories = StoryContext(args.context_dir, slot=1, reading=lambda text: reader.kana(text)[0])
    lines = Lines(stories, reader.words, Model(18139, "japanese-tube-tutor-model.service"), args.context_dir)
    ThreadingHTTPServer(("127.0.0.1", args.port),
                        make_handler(reader, Vocabulary(args.vocabulary_dir, reader), stories, lines)).serve_forever()
