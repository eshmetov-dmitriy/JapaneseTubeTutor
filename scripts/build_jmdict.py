import argparse
import gzip
import json
import os
import shutil
import xml.etree.ElementTree as ET
from collections import defaultdict
from datetime import datetime, timezone

SHARD_COUNT = 64
XML_LANG = "{http://www.w3.org/XML/1998/namespace}lang"


def shard_for(text):
    value = 2166136261
    for character in text:
        value ^= ord(character)
        value = (value * 16777619) & 0xFFFFFFFF
    return value & (SHARD_COUNT - 1)


def unique(values):
    result = []
    seen = set()
    for value in values:
        if value and value not in seen:
            seen.add(value)
            result.append(value)
    return result


def compact_part(value):
    checks = (
        ("Ichidan verb", "глагол (ичидан)"),
        ("Godan verb", "глагол (годан)"),
        ("irregular verb", "неправильный глагол"),
        ("noun (common)", "существительное"),
        ("proper noun", "имя собственное"),
        ("pronoun", "местоимение"),
        ("adverb", "наречие"),
        ("adjective (keiyoushi)", "прилагательное на い"),
        ("adjectival nouns", "прилагательное на な"),
        ("particle", "частица"),
        ("conjunction", "союз"),
        ("interjection", "междометие"),
        ("prefix", "префикс"),
        ("suffix", "суффикс"),
        ("auxiliary verb", "вспомогательный глагол"),
        ("auxiliary adjective", "вспомогательное прилагательное"),
        ("counter", "счётный суффикс"),
        ("expression", "выражение"),
    )
    for needle, replacement in checks:
        if needle.lower() in value.lower():
            return replacement
    return value


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", required=True)
    parser.add_argument("--output", required=True)
    args = parser.parse_args()

    if os.path.isdir(args.output):
        shutil.rmtree(args.output)
    os.makedirs(args.output, exist_ok=True)
    shards = [defaultdict(list) for _ in range(SHARD_COUNT)]
    entry_count = 0
    russian_count = 0
    form_count = 0

    with gzip.open(args.source, "rb") as stream:
        for _event, entry in ET.iterparse(stream, events=("end",)):
            if entry.tag != "entry":
                continue
            headwords = unique(node.text for node in entry.findall("./k_ele/keb") if node.text)
            readings = unique(node.text for node in entry.findall("./r_ele/reb") if node.text)
            priority = bool(entry.findall("./k_ele/ke_pri") or entry.findall("./r_ele/re_pri"))
            russian = []
            english = []
            parts = []

            for sense in entry.findall("./sense"):
                parts.extend(compact_part(node.text) for node in sense.findall("./pos") if node.text)
                for gloss in sense.findall("./gloss"):
                    language = gloss.attrib.get(XML_LANG, "eng")
                    if language == "rus" and gloss.text:
                        russian.append(gloss.text.strip())
                    elif language == "eng" and gloss.text:
                        english.append(gloss.text.strip())

            russian = unique(russian)[:10]
            english = unique(english)[:10]
            if not russian and not priority:
                entry.clear()
                continue

            primary = headwords[0] if headwords else readings[0]
            compact = [primary, readings[:8], unique(parts)[:4], russian, english, 1 if priority else 0]
            for form in unique(headwords + readings):
                shards[shard_for(form)][form].append(compact)
                form_count += 1
            entry_count += 1
            if russian:
                russian_count += 1
            entry.clear()

    for index, shard in enumerate(shards):
        destination = os.path.join(args.output, f"dict-{index:02d}.json")
        with open(destination, "w", encoding="utf-8", newline="\n") as handle:
            json.dump(shard, handle, ensure_ascii=False, separators=(",", ":"))

    meta = {
        "source": "JMdict",
        "sourceUrl": "https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project",
        "licenceUrl": "https://www.edrdg.org/edrdg/licence.html",
        "builtAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "entries": entry_count,
        "russianEntries": russian_count,
        "indexedForms": form_count,
        "shards": SHARD_COUNT,
    }
    with open(os.path.join(args.output, "meta.json"), "w", encoding="utf-8", newline="\n") as handle:
        json.dump(meta, handle, ensure_ascii=False, indent=2)
    print(json.dumps(meta, ensure_ascii=False))


if __name__ == "__main__":
    main()
