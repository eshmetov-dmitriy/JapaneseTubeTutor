"""Prompts and answers for the two things asked of the local model: a line and the words of a line.

A small model translates poorly when left alone and well when it only has to choose. So every request
carries what is already known for sure: dictionary senses, the human translation of the same moment,
names, the lines before. Future lines are never part of a request.
"""
import re

from jtt_context import in_russian
from jtt_words import JAPANESE, MARKS, SPEAKER, best_first, form_notes, inline_readings

LANGUAGE = {"ru": "русский", "en": "английский"}

LINE_RU = (
    "Ты переводишь реплики аниме и фильмов с японского на русский. Переводи так, как говорят живые люди: естественно, коротко, "
    "с тем же тоном (грубость, вежливость, испуг). Переведи только текст после слова «Реплика». Остальное — справка: кто говорит, "
    "о чём речь. Опущенное подлежащее восстанови по предыдущим репликам. Не пересказывай справку, ничего не добавляй и не "
    "пропускай, не объясняй. Незаконченную реплику оставь незаконченной. Ответ — одна строка: только русский перевод, без "
    "японских и английских слов и без имени говорящего.")
LINE_EN = (
    "You translate dialogue of anime and films from Japanese into English. Translate the way living people talk: natural, short, "
    "in the same tone (rude, polite, frightened). Translate only the text after “Line”. The rest is reference: who speaks, what "
    "it is about. Restore an omitted subject from the previous lines. Do not retell the reference, add, skip or explain anything. "
    "Leave an unfinished line unfinished. Answer with one line: only the English translation, no Japanese, no speaker's name.")
WORDS_RU = (
    "Ты составляешь словарик к японской реплике для русского, который учит японский. Тебе дают реплику, её перевод и слова со "
    "словарными значениями на английском. Для каждого номера напиши по-русски, что это слово значит именно в этой реплике: "
    "1–3 слова, глаголы в неопределённой форме (что делать?), существительные в именительном падеже. Выбирай из данных "
    "значений то, что подходит по смыслу. Не переводи всю реплику. Ответ — строки вида «номер. перевод», без пояснений и без "
    "японских слов.")
WORDS_EN = (
    "You write a small glossary for a Japanese line for someone learning Japanese. You get the line, its translation and words "
    "with dictionary senses. For every number write what the word means in this very line: 1–4 words, verbs as “to …”. Choose "
    "the given sense that fits. Do not translate the whole line. Answer with lines “number. meaning”, no explanations, no Japanese.")


def plain(line):
    """Without the readings typed into it: in 汚(きたね)え nobody called きたね is speaking."""
    return inline_readings(MARKS.sub("", line))[0]


def spoken(line):
    """The line without speaker labels, and the speaker when there is exactly one. （銃声） alone is the line itself."""
    line = plain(line)
    labels = SPEAKER.findall(line)
    text = re.sub(r"\s+", " ", SPEAKER.sub(" ", line)).strip()
    return (text or line.replace("\n", " ")), (labels[0][1:-1] if len(labels) == 1 and text else "")


def line_request(line, target, previous=(), names=(), reference="", summary=""):
    """previous: [(japanese, translation or ""), …] in order; reference: a human translation in another language."""
    russian = target == "ru"
    text, speaker = spoken(line)
    if len(SPEAKER.findall(plain(line))) > 1:
        text = plain(line).replace("\n", " ")
    parts = []
    if summary:
        parts.append(("Что было раньше: " if russian else "Story so far: ") + summary)
    if names:
        parts.append(("Имена: " if russian else "Names: ") + ", ".join(ja + (" = " + spelling if spelling else "") for ja, spelling in names))
    if previous:
        parts.append(("Предыдущие реплики:\n" if russian else "Previous lines:\n") +
                     "\n".join(ja + (" → " + translated if translated else "") for ja, translated in previous))
    if reference:
        parts.append(("Перевод этого места на другой язык, сделан человеком: " if russian else
                      "Human translation of this moment in another language: ") + reference)
    parts.append(("Реплика" if russian else "Line") + (f" (говорит {speaker})" if russian and speaker else f" (said by {speaker})" if speaker else "") + ": " + text)
    return [{"role": "system", "content": LINE_RU if russian else LINE_EN}, {"role": "user", "content": "\n\n".join(parts)}]


def clean_line(answer, target):
    """First line of the answer without quotes and labels; "" when it is not a translation."""
    text = next((part.strip() for part in answer.split("\n") if part.strip()), "")
    text = re.sub(r"^(?:Перевод|Реплика|Translation|Line)\s*:\s*", "", text)
    # The speaker is repeated before the line; （銃声） is answered with nothing but (Выстрел).
    text = re.sub(r"^[（(][^）)]{1,30}[）)]\s*[—:-]?\s*", "", text) or text
    if len(text) > 1 and text[0] in "«\"“" and text[-1] in "»\"”" and not re.search("[«»\"“”]", text[1:-1]):
        text = text[1:-1]
    if target == "ru":
        # A name nobody has told the spelling of comes out as Эルメс: the rest of it by the sound.
        text = re.sub(r"(?<=[а-яёА-ЯЁ])[\u30a1-\u30fa]+|[\u30a1-\u30fa]+(?=[а-яё])", lambda kana: in_russian(kana[0]), text)
    if JAPANESE.search(text) or (target == "ru" and not re.search(r"[а-яёА-ЯЁ]", text)):
        return ""
    return text


def glossed(words):
    """Indexes of the words worth asking about: content words with a dictionary entry."""
    return [i for i, w in enumerate(words) if w["kind"] == "word" and w["en"] and not w.get("fixed")]


def words_request(line, target, words, translation="", limit=14):
    russian = target == "ru"
    rows = []
    for number, index in enumerate(glossed(words)[:limit], 1):
        w = words[index]
        surface = w["surface"] + (f" ({w['lemma']})" if w["lemma"] != w["surface"] else "")
        rows.append(f"{number}. {surface} — " + "; ".join(w["en"][:4]))
    if not rows:
        return None
    text, _ = spoken(line)
    parts = [("Реплика: " if russian else "Line: ") + text]
    if translation:
        parts.append(("Перевод: " if russian else "Translation: ") + translation)
    parts.append(("Слова:\n" if russian else "Words:\n") + "\n".join(rows))
    question, answer = WORDS_EXAMPLE["ru" if russian else "en"]
    return [{"role": "system", "content": WORDS_RU if russian else WORDS_EN}, {"role": "user", "content": question},
            {"role": "assistant", "content": answer}, {"role": "user", "content": "\n\n".join(parts)}]


# One worked example teaches a small model the format better than any wording: dictionary forms, no repeats of the line.
WORDS_EXAMPLE = {
    "ru": ("Реплика: 早く金を返してもらおうか\n\nПеревод: Гони деньги назад, живо!\n\nСлова:\n1. 早く (早い) — early, soon; fast, quick, rapid\n"
           "2. 金 — money; metal\n3. 返してもらおう (返す) — to return, to restore, to put back; to turn over",
           "1. быстро, скорее\n2. деньги\n3. вернуть"),
    "en": ("Line: 早く金を返してもらおうか\n\nTranslation: Hand over the money, now!\n\nWords:\n1. 早く (早い) — early, soon; fast, quick, rapid\n"
           "2. 金 — money; metal\n3. 返してもらおう (返す) — to return, to restore, to put back; to turn over",
           "1. quickly\n2. money\n3. to give back"),
}


def parse_words(answer, words, target, limit=14):
    """{index of the word: meaning}. Answers in a wrong alphabet or that echo the word are dropped."""
    order, result = glossed(words)[:limit], {}
    for number, text in re.findall(r"^[ \t]*(\d+)[.)][ \t]*(\S.*?)[ \t]*$", answer, re.M):
        number = int(number) - 1
        if not 0 <= number < len(order):
            continue
        # The model sometimes repeats "word — " before the meaning.
        text = re.sub(r"^[^—]*[\u3040-\u9fff][^—]*—\s*", "", text).strip(" .;«»\"")
        text = re.sub(r"\s*\([^)]*\)?", "", text) if len(text) > 30 or text.startswith("(") else text
        if not text or len(text) > 60 or JAPANESE.search(text) or (target == "ru") != bool(re.search(r"[а-яё]", text.lower())):
            continue
        result[order[number]] = text
    return result


def dictionary_line(word, meaning, target):
    """(text, confirmed): short dictionary meanings, those that agree with the meaning in this line first."""
    if target != "ru" or not word["ru"]:
        return "; ".join(word["en"][:3]), False
    ordered, confirmed = best_first(word["ru"], meaning)
    if meaning and not confirmed and word["en"]:
        # Warodai entries of borrowed and slang words are dated: シール is "sealskin for skis" there.
        return "; ".join(word["en"][:2]), False
    return "; ".join(ordered[:3]), confirmed


def notes(word, target):
    return form_notes(word["forms"], target == "ru")
