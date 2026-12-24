"""JMdict.gz -> runtime/dictionary/jmdict.sqlite for the local bridge.

The browser extension uses compact JSON shards (build_jmdict.py) that flatten all meanings of a word.
The bridge needs more to pick the right entry: the senses with their notes, which spelling each sense
belongs to, how common every spelling is. Every entry is kept, not only the common ones.
"""
import argparse
import gzip
import json
import os
import re
import sqlite3
import xml.etree.ElementTree as ET
from pathlib import Path

FORMAT = 1
LANG = "{http://www.w3.org/XML/1998/namespace}lang"
RARE = {"rK", "sK", "iK", "oK", "ok", "sk", "ik", "io", "rk"}


def commonness(tags):
    """0 (rare) … 100: news frequency bands and the hand-made 'ichi' list of JMdict."""
    score = 0
    for tag in tags:
        if tag.startswith("nf"):
            score = max(score, 100 - int(tag[2:]))
        elif tag in ("ichi1", "spec1", "gai1"):
            score = max(score, 70)
        elif tag == "news1":
            score = max(score, 60)
        elif tag in ("ichi2", "spec2", "gai2", "news2"):
            score = max(score, 35)
    return score


def entity_names(source):
    """expat expands &v5s; to its description; map the descriptions back to the short codes."""
    names = {}
    with gzip.open(source, "rt", encoding="utf-8") as stream:
        for line in stream:
            match = re.match(r'<!ENTITY (\S+) "([^"]*)">', line)
            if match:
                names[match.group(2)] = match.group(1)
            elif line.startswith("<JMdict>"):
                break
    return names


def convert(entry, code):
    kanji = [[k.findtext("keb"), commonness([p.text for p in k.findall("ke_pri")]),
              int(any(code(i.text) in RARE for i in k.findall("ke_inf")))] for k in entry.findall("k_ele")]
    kana = [[r.findtext("reb"), commonness([p.text for p in r.findall("re_pri")]),
             int(any(code(i.text) in RARE for i in r.findall("re_inf"))),
             [x.text for x in r.findall("re_restr")]] for r in entry.findall("r_ele")]
    senses, russian, pos = [], [], []
    for sense in entry.findall("sense"):
        pos = [code(p.text) for p in sense.findall("pos")] or pos
        english = []
        for gloss in sense.findall("gloss"):
            language = gloss.attrib.get(LANG, "eng")
            if gloss.text and language == "eng":
                english.append(gloss.text.strip())
            elif gloss.text and language == "rus":
                russian.append(gloss.text.strip())
        if english:
            senses.append({"pos": pos, "misc": [code(m.text) for m in sense.findall("misc")], "en": english,
                           "only": [x.text for x in sense.findall("stagk") + sense.findall("stagr")],
                           "info": "; ".join(x.text for x in sense.findall("s_inf") if x.text)})
    return {"kanji": kanji, "kana": kana, "senses": senses, "ru": russian}


def build(source, output):
    names = entity_names(source)
    code = lambda text: names.get(text, text or "")
    output = Path(output)
    output.parent.mkdir(parents=True, exist_ok=True)
    temporary = output.with_suffix(".tmp")
    temporary.unlink(missing_ok=True)
    database = sqlite3.connect(temporary)
    database.executescript("PRAGMA journal_mode=OFF; PRAGMA synchronous=OFF; CREATE TABLE entry(id INTEGER PRIMARY KEY, data TEXT);"
                           "CREATE TABLE form(text TEXT, entry INTEGER); CREATE TABLE meta(key TEXT, value TEXT);")
    count = 0
    with gzip.open(source, "rb") as stream:
        events = ET.iterparse(stream, events=("start", "end"))
        root = next(events)[1]
        for event, entry in events:
            if event != "end" or entry.tag != "entry":
                continue
            data = convert(entry, code)
            if data["senses"]:
                count += 1
                database.execute("INSERT INTO entry VALUES(?,?)", (count, json.dumps(data, ensure_ascii=False, separators=(",", ":"))))
                forms = {k[0] for k in data["kanji"]} | {k[0] for k in data["kana"]}
                database.executemany("INSERT INTO form VALUES(?,?)", [(form, count) for form in forms])
            root.clear()
    database.execute("CREATE INDEX form_text ON form(text)")
    database.executemany("INSERT INTO meta VALUES(?,?)", [("format", str(FORMAT)), ("entries", str(count))])
    database.commit()
    database.close()
    os.replace(temporary, output)
    return count


if __name__ == "__main__":
    root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", default=str(root / "runtime/downloads/JMdict.gz"))
    parser.add_argument("--output", default=str(root / "runtime/dictionary/jmdict.sqlite"))
    arguments = parser.parse_args()
    print(build(arguments.source, arguments.output), "entries ->", arguments.output)
