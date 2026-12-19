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
from janome.tokenizer import Tokenizer
from pykakasi import kakasi

ROOT = Path(__file__).resolve().parent.parent
TOKEN = "jtt-reading-local-v1"
JAPANESE = re.compile(r"[\u3040-\u30ff\u3400-\u9fff]")
MEDIA_NAME = re.compile(r"^[A-Za-z0-9_.-]{1,120}\.(?:mp3|ogg|opus|m4a|jpg|jpeg|webp|png)$")


class Reader:
    def __init__(self):
        self.tokenizer = Tokenizer()
        self.converter = kakasi()
        self.lock = threading.RLock()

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

    def lookup(self, word, context="", target="en"):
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
        timestamp = payload.get("timestamp", 0)
        record["timestamp"] = max(0, float(timestamp)) if isinstance(timestamp, (int, float)) and math.isfinite(timestamp) else 0
        record["id"] = hashlib.sha256((record["lemma"] + "|" + record["reading"] + "|" + target).encode()).hexdigest()[:20]
        now = datetime.now(timezone.utc).isoformat(timespec="seconds")
        with self.lock:
            records = self.load()
            existing = next((item for item in records if item.get("id") == record["id"]), None)
            observation = {key: record[key] for key in ("context", "contextRomaji", "source", "sourceTitle", "timestamp", "audio", "image")}
            if existing:
                examples = existing.get("examples", [])
                if observation not in examples:
                    examples.append(observation)
                # Preserve manually edited fields and earlier examples when the same word is saved again.
                for key in ("meaning", "explanation"):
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


def make_handler(reader, vocabulary, stories):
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
                return self.reply(200, {"ok": True, "service": "Japanese Tube Tutor readings", "version": "0.11.0"})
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
                    return self.reply(200, {"ok": True, **reader.analyze(string(data, "text", 4000))})
                if self.path == "/lookup":
                    return self.reply(200, {"ok": True, **reader.lookup(string(data, "word", 250), string(data, "context", 4000), "ru" if data.get("targetLanguage") == "ru" else "en")})
                if self.path == "/vocabulary":
                    return self.reply(200, vocabulary.save(data))
                if self.path == "/context/open":
                    # The whole subtitle file of a video, analysed for spoiler-free context (jtt_context.py).
                    path = media_path(data, "path")
                    if not path:
                        raise ValueError("path is required")
                    key = stories.open(path, int(number(data, "track", -1)), media_path(data, "referencePath"),
                                       int(number(data, "referenceTrack", -1)), string(data, "referenceName", 200))
                    return self.reply(200, {"ok": True, "key": key})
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
    ThreadingHTTPServer(("127.0.0.1", args.port),
                        make_handler(reader, Vocabulary(args.vocabulary_dir, reader), stories)).serve_forever()
