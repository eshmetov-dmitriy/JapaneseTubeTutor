"""Everything the player shows about one line: its words, their meanings here, its translation.

Translations come from the best source available:
  1. a subtitle track made by people in the learner's language (cleaned and aligned by jtt_context.py);
  2. the local model, helped by a human track in another language, the names and the previous lines.
Word meanings are chosen by the local model among dictionary senses, with the translation at hand.

The lines just ahead of the playback position are prepared in the background, so the card and the
translation open at once. Every line is translated only with what was said before it: no spoilers.
"""
import json
import subprocess
import threading
import time
import urllib.error
import urllib.request
from concurrent.futures import Future
from pathlib import Path

import jtt_translate as prompts
from jtt_context import russian_name

KEY = "jtt-local-only-7d1a26"
AHEAD_LINES, AHEAD_SECONDS = 12, 75
CACHE_FORMAT = 4          # bump when the prompts change
NOT_RUNNING = "the local model is not running"


def places(words):
    """A key for every word of a line, 俺|2 for the second 俺. Unlike its number it stays when a name is found out later
    and the words are cut differently."""
    seen = {}
    for word in words:
        seen[word["surface"]] = seen.get(word["surface"], 0) + 1
        yield f'{word["surface"]}|{seen[word["surface"]]}'


class Model:
    """A llama-server. `unit`: the systemd user service that runs it, started when it is needed and not before."""

    def __init__(self, port=18139, unit="", name="gemma-4-e4b"):
        self.url, self.unit, self.name = f"http://127.0.0.1:{port}", unit, name
        self.starting = threading.Lock()
        self.failed = 0.0
        self.wanted = lambda: True      # may it be started now? Only the study mode of the player allows it (Lines)
        self.mine = False       # started by us, not from the menu for the browser: ours to stop

    def ask(self, messages, max_tokens, urgent=True):
        # Slot 1 reads the whole episode (jtt_context.py), many seconds at a time. The short requests, asked by the
        # viewer or made ahead, share slot 0 and are never stuck behind it.
        body = {"model": "local", "temperature": 0, "max_tokens": max_tokens, "stream": False, "messages": messages, "id_slot": 0}
        data, loading = json.dumps(body).encode(), False
        try:
            return self.post(data)
        except urllib.error.HTTPError as error:
            loading = error.code == 503
            if not loading:
                raise
        except OSError:
            pass
        if not loading and not self.wanted():
            raise OSError(NOT_RUNNING)      # the study mode is off; for the browser the model is started from the application menu
        self.start()
        return self.post(data)

    def post(self, data):
        request = urllib.request.Request(self.url + "/v1/chat/completions", data, {"Authorization": "Bearer " + KEY, "Content-Type": "application/json"})
        with urllib.request.urlopen(request, timeout=40) as response:
            return json.load(response)["choices"][0]["message"]["content"]

    def start(self, patience=35):
        """Start the service, if that is wanted, and wait until the model is loaded."""
        with self.starting:
            if time.time() - self.failed < 20:
                raise OSError(NOT_RUNNING)
            launch = self.wanted()
            if self.unit:
                try:
                    if launch and subprocess.run(["systemctl", "--user", "is-active", "--quiet", self.unit], timeout=10).returncode:
                        self.mine = True
                        subprocess.run(["systemctl", "--user", "start", self.unit], capture_output=True, timeout=20)
                except (OSError, subprocess.SubprocessError):
                    pass
            deadline = time.time() + (patience if self.unit else 0)
            while True:
                try:
                    request = urllib.request.Request(self.url + "/health", headers={"Authorization": "Bearer " + KEY})
                    with urllib.request.urlopen(request, timeout=3):
                        return
                except OSError:
                    if launch and not self.wanted():
                        raise OSError(NOT_RUNNING)      # turned off while it was loading
                    if time.time() > deadline:
                        self.failed = time.time()
                        raise OSError(NOT_RUNNING)
                    time.sleep(0.4)

    def stop(self):
        """Free the video memory, unless the model was started by someone else."""
        self.failed = 0.0
        with self.starting:
            if self.mine and self.unit:
                self.mine = False
                try:
                    subprocess.run(["systemctl", "--user", "stop", self.unit], capture_output=True, timeout=30)
                except (OSError, subprocess.SubprocessError):
                    pass


class Loose:
    """Stands in for a Story when there is no subtitle file (a stream): knows only the lines already shown."""

    key, tracks, cues = "", [], []

    def __init__(self):
        self.shown, self.translations = [], {}

    def index(self, moment, line=""):
        return None

    def human(self, moment, line, language, delay=0.0):
        """The browser extension sends the translation it shows: a hint for the meanings."""
        return self.translations.get((line, language), ""), ""

    def names_at(self, moment, language):
        return ()

    def before(self, line, count):
        lines = [text for text in self.shown if text != line]
        return lines[-count:]


class Lines:
    def __init__(self, stories, words, model=None, directory=None):
        self.stories, self.words = stories, words
        self.model = model or Model()
        self.model.wanted = lambda: self.studying
        self.directory = Path(directory).expanduser() if directory else None
        self.lock = threading.Lock()
        self.jobs, self.cache, self.dirty = {}, {}, set()
        self.loose = Loose()
        self.playing = None         # (story, index of the line, target language, delay, needs a model line)
        self.wake = threading.Event()
        self.ahead = threading.Thread(target=self.prepare_ahead, daemon=True)
        self.busy_ahead = False
        self.studying = False       # the study mode of the player: only then is anything done ahead
        if stories is not None:
            stories.hold = lambda: self.busy_ahead or not self.studying
        self.ahead.start()

    # --- storage -------------------------------------------------------------------------
    def store(self, story, target):
        """{"line start|text": {"line": str, "words": {place: meaning}}} for one file and one language.
        An empty "line" or no meaning at a place: the model was asked and could not tell."""
        ident = (story.key, target)
        with self.lock:
            if ident not in self.cache:
                self.cache[ident] = {}
                if self.directory and story.key:
                    try:
                        data = json.loads(self.file(ident).read_text(encoding="utf-8"))
                        if data.get("format") == CACHE_FORMAT and data.get("model") == self.model.name:
                            self.cache[ident] = data["lines"]
                    except (OSError, ValueError, KeyError):
                        pass
            return self.cache[ident]

    def file(self, ident):
        return self.directory / f"{ident[0]}.lines-{ident[1]}.json"

    def save(self):
        with self.lock:
            ready = [(ident, json.dumps({"format": CACHE_FORMAT, "model": self.model.name, "lines": self.cache[ident]}, ensure_ascii=False))
                     for ident in self.dirty if ident[0] and self.directory]
            self.dirty.clear()
        for ident, text in ready:
            temporary = self.file(ident).with_suffix(".tmp")
            temporary.write_text(text, encoding="utf-8")
            temporary.replace(self.file(ident))

    # --- one line ------------------------------------------------------------------------
    def rows(self, story, line, moment, target):
        names = [(ja, spelling) for ja, spelling in story.names_at(moment, target)
                 if spelling or not (self.words.dictionary.find(ja) or ja[0] in "副元新老若大各" and self.words.dictionary.find(ja[1:]))]
        return self.words.rows(line, tuple(names))

    @staticmethod
    def ident(moment, line):
        return f"{moment:.2f}|{line}"

    def reference(self, story, moment, line, target, delay):
        """The human translation into another language, English first."""
        for language in ("en", "ru"):
            if language != target:
                text, _ = story.human(moment, line, language, delay)
                if text:
                    return text
        for track in story.tracks:
            if track["lang"] not in ("en", "ru", target):
                text, _ = story.human(moment, line, track["lang"], delay)
                if text:
                    return text
        return ""

    def previous(self, story, moment, line, target, delay, count=5):
        """The lines before this one with their translations, as far as they are known."""
        index = story.index(moment, line)
        known = self.store(story, target)
        if index is None:
            if story is self.loose:
                return [(text.replace("\n", " "), known.get(self.ident(0, text), {}).get("line", "")) for text in story.before(line, count)]
            return []
        result = []
        for cue in story.cues[max(0, index - count):index]:
            if moment - cue["start"] > 60:
                continue
            human, _ = story.human(cue["start"], cue["text"], target, delay)
            result.append((prompts.spoken(cue["text"])[0], human or known.get(self.ident(cue["start"], cue["text"]), {}).get("line", "")))
        return result

    def once(self, ident, work):
        """The same request from the viewer and from the background is done once."""
        with self.lock:
            job = self.jobs.get(ident)
            mine = job is None
            if mine:
                job = self.jobs[ident] = Future()
        if not mine:
            return job.result(timeout=45)
        try:
            job.set_result(work())
        except BaseException as error:
            job.set_exception(error)
        finally:
            with self.lock:
                self.jobs.pop(ident, None)
        return job.result()

    def translate(self, story, moment, line, target, delay=0.0, urgent=True):
        known, ident = self.store(story, target), self.ident(moment, line)
        if "line" in known.get(ident, {}):
            return known[ident]["line"]

        def work():
            previous = self.previous(story, moment, line, target, delay)
            names = [(ja, spelling) for ja, spelling in story.names_at(moment, target) if ja in line or any(ja in text for text, _ in previous)]
            reference = self.reference(story, moment, line, target, delay)
            text = prompts.clean_line(self.model.ask(prompts.line_request(line, target, previous, names, reference), 120, urgent), target)
            if not text and previous:
                # The context confused the model: the line alone.
                text = prompts.clean_line(self.model.ask(prompts.line_request(line, target, (), names, reference), 120, urgent), target)
            known.setdefault(ident, {})["line"] = text
            self.dirty.add((story.key, target))
            return text
        return self.once(("line", story.key, target, ident), work)

    def meanings(self, story, moment, line, target, delay=0.0, urgent=True):
        known, ident = self.store(story, target), self.ident(moment, line)
        if "words" in known.get(ident, {}):
            return known[ident]["words"]

        def work():
            flat = [word for row in self.rows(story, line, moment, target) for word in row]
            translation = story.human(moment, line, target, delay)[0]
            if not translation and prompts.glossed(flat):
                translation = self.translate(story, moment, line, target, delay, urgent)
            result = {}
            messages = prompts.words_request(line, target, flat, translation)
            if messages:
                answer, keys = self.model.ask(messages, 220, urgent), list(places(flat))
                result = {keys[index]: text for index, text in prompts.parse_words(answer, flat, target).items()}
            known.setdefault(ident, {})["words"] = result
            self.dirty.add((story.key, target))
            return result
        return self.once(("words", story.key, target, ident), work)

    # --- what the player asks ------------------------------------------------------------
    def at(self, key, moment, line, target="ru", delay=0.0, wait="", source="auto", translation="",
           prepare=None):
        """wait: "" answers at once with what is ready, "line" / "words" until that part is ready.
        prepare: is the study mode of the player on; None from the browser, which has no such mode."""
        if prepare is not None:
            # Said with every line: a player that crashed never turned its mode off.
            self.studying = prepare
            if not prepare:
                self.playing = None
        story = self.stories.stories.get(key) if key and self.stories else None
        if story is None or not story.cues:
            story = self.loose
            moment = 0.0
            if not story.shown or story.shown[-1] != line:
                story.shown = (story.shown + [line])[-12:]
            known = self.store(story, target)
            if len(known) > 2000:
                known.clear()
            if translation and story.translations.get((line, target)) != translation:
                if len(story.translations) > 500:
                    story.translations.clear()
                story.translations[(line, target)] = translation
                known.pop(self.ident(moment, line), None)       # the same words in another video, with another meaning
        else:
            with self.stories.lock:
                self.stories.activate(key)
            story.position = moment
            story.wake.set()
            index = story.index(moment, line)
            if index is not None:
                # The exact start of the cue: the player rounds it.
                moment = story.cues[index]["start"]
                if self.studying:
                    self.playing = (story, index, target, delay, source == "model")
                    self.wake.set()
        error = ""
        try:
            if wait == "words":
                self.meanings(story, moment, line, target, delay)
            elif wait == "line":
                self.translate(story, moment, line, target, delay)
        except Exception as problem:
            error = str(problem)[:200] or type(problem).__name__
        known = self.store(story, target).get(self.ident(moment, line), {})
        rows = self.rows(story, line, moment, target)
        keys = places([word for row in rows for word in row])
        rows = [[self.show(word, known.get("words", {}).get(next(keys), ""), target) for word in row] for row in rows]
        human = {}
        for track in story.tracks:
            if track["lang"] not in human:
                text, name = story.human(moment, line, track["lang"], delay)
                if text:
                    human[track["lang"]] = {"text": text, "name": name}
        return {"ok": True, "line": line, "rows": rows, "human": human, "model": known.get("line", ""),
                "tracks": [{"lang": track["lang"], "name": track["name"]} for track in story.tracks],
                "ready": {"line": "line" in known, "words": "words" in known}, "error": error,
                "loading": bool(key and self.stories and key in self.stories.loading)}

    def mode(self, on):
        """The study mode of the player is switched: the model comes and goes with it."""
        self.studying = on
        if on:
            threading.Thread(target=self.warm, daemon=True).start()
            return
        self.playing = None
        threading.Thread(target=self.model.stop, daemon=True).start()

    def warm(self):
        try:
            self.model.start()
        except OSError:
            pass            # the first request reports it

    @staticmethod
    def show(word, meaning, target):
        """A word as the player draws it."""
        russian = target == "ru"
        shown = {"surface": word["surface"], "kind": word["kind"], "parts": word["parts"]}
        if word["kind"] in ("text", "label"):
            return shown
        shown.update(reading=word["reading"], lemma=word["lemma"], kanji=word.get("kanji", ""), pos=word["pos"][1 if russian else 0],
                     notes=prompts.notes(word, target))
        if word["kind"] == "name":
            # No spelling in the translations: by the sound.
            sound = russian_name(word["reading"]) if russian and word["reading"] else ""
            shown.update(meaning=word["spelling"] or sound or ("имя, название" if russian else "a name"), dictionary="")
        elif word["kind"] == "grammar":
            shown.update(meaning=(word["ru"] if russian else word["en"])[0], dictionary="")
        elif word.get("fixed"):
            shown.update(meaning=word["fixed"][1 if russian else 0], dictionary="")
        else:
            text, confirmed = prompts.dictionary_line(word, meaning, target)
            shown.update(meaning=meaning, dictionary=text, confirmed=confirmed)
        return shown

    # --- work ahead of the playback --------------------------------------------------------
    def next_task(self):
        if not self.playing:
            return None
        story, index, target, delay, model_line = self.playing
        if story.partial:
            return None         # people's translations are about to come
        known, start = self.store(story, target), story.cues[index]["start"]
        for cue in story.cues[index:index + AHEAD_LINES]:
            if cue["start"] > start + AHEAD_SECONDS:
                break
            ready = known.get(self.ident(cue["start"], cue["text"]), {})
            if "words" not in ready:
                return self.meanings, (story, cue["start"], cue["text"], target, delay, False)
            if "line" not in ready and (model_line or not story.human(cue["start"], cue["text"], target, delay)[0]):
                return self.translate, (story, cue["start"], cue["text"], target, delay, False)
        return None

    def prepare_ahead(self):
        pause = 2
        while True:
            try:
                task = self.next_task()
                if task:
                    self.busy_ahead = True
                    task[0](*task[1])
                    pause = 2
                    continue
            except Exception:  # the model is not running yet or is loading
                self.busy_ahead = False
                time.sleep(pause)
                pause = min(30, pause * 2)
                continue
            self.busy_ahead = False
            if self.dirty:
                try:
                    self.save()
                except OSError:
                    pass
            self.wake.wait(20)
            self.wake.clear()
