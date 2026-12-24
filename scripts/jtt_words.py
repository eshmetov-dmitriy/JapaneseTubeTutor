"""Whole words of a Japanese line: 見つけてくれたならば is one word (見つける) with an explained form.

Janome cuts a line into morphemes (見つけ|て|くれ|た|なら|ば). A learner needs words, so morphemes are
joined: the longest JMdict expression first (気がする, しょうがない), then the inflection tail of a verb or an
adjective. The form is explained by rules, not by a language model. Meanings come from JMdict.
"""
import json
import re
import sqlite3
import threading
from functools import lru_cache
from pathlib import Path

KANJI = re.compile(r"[\u3400-\u9fff々〆ヶ]")
KANA_ONLY = re.compile(r"^[\u3040-\u30ffー]+$")
JAPANESE = re.compile(r"[\u3040-\u30ff\u3400-\u9fff]")
# 汚(きたね)え, DISC(ディスク): the reading is typed into the subtitle in half-width parentheses.
INLINE = re.compile(r"((?:[\u3400-\u9fff々]+|[A-Za-z0-9Ａ-Ｚａ-ｚ０-９]+))\(([\u3040-\u30ffー・]+)\)")
SPEAKER = re.compile(r"（[^（）]{1,24}）|\([^()]{1,24}\)")
# Direction marks of streaming services, as characters or typed out: nothing to read in them.
MARKS = re.compile(r"&[lr]rm;|[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]")
# Everyday kana verbs whose spelling is shared by rarer words (なる: 成る, not 生る "to bear fruit").
USUAL = {"なる": "成る", "いる": "居る", "ある": "有る", "する": "為る", "やる": "遣る", "くる": "来る", "いく": "行く", "いう": "言う", "みる": "見る",
         "できる": "出来る", "わかる": "分かる", "くれる": "呉れる", "もらう": "貰う", "とる": "取る", "つく": "付く", "かける": "掛ける", "かかる": "掛かる",
         "いい": "良い", "もの": "物", "こと": "事", "とき": "時", "ところ": "所", "ひと": "人", "うち": "内", "ため": "為", "ほう": "方", "まま": "儘",
         "やつ": "奴", "ない": "無い", "この": "此の", "その": "其の", "あの": "彼の", "どの": "何の", "うそ": "嘘", "こわい": "怖い", "なん": "何",
         "わけ": "訳", "いつか": "何時か", "くせ": "癖", "さよう": "左様", "うえ": "上", "まえ": "前"}
GODAN = {"え": "う", "け": "く", "げ": "ぐ", "せ": "す", "て": "つ", "ね": "ぬ", "べ": "ぶ", "め": "む", "れ": "る"}

POS = [  # JMdict code prefix, English, Russian
    ("exp", "expression", "выражение"), ("v", "verb", "глагол"), ("adj-i", "adjective", "прилагательное"),
    ("adj-na", "na-adjective", "прилагательное (な)"), ("adj-no", "noun", "существительное"),
    ("adj-pn", "determiner", "определение"), ("adj", "adjective", "прилагательное"),
    ("adv", "adverb", "наречие"), ("pn", "pronoun", "местоимение"), ("conj", "conjunction", "союз"),
    ("int", "interjection", "междометие"), ("prt", "particle", "частица"), ("ctr", "counter", "счётное слово"),
    ("num", "number", "число"), ("suf", "suffix", "суффикс"), ("n-suf", "suffix", "суффикс"),
    ("pref", "prefix", "префикс"), ("n-pref", "prefix", "префикс"), ("aux", "auxiliary", "вспомогательное"),
    ("cop", "copula", "связка"), ("n", "noun", "существительное"),
]

# Endings after the stem: (what the morphemes spell in dictionary form) -> (English, Russian).
FORMS = {
    "past": ("past", "прошедшее время"), "neg": ("not", "отрицание «не»"), "polite": ("polite", "вежливая форма"),
    "passive": ("passive / can", "пассив («быть сделанным») или «мочь»"),
    "causative": ("make / let do", "каузатив: «заставить / позволить»"),
    "want": ("want to", "«хотеть сделать»"), "progress": ("is doing / has done", "длится сейчас или уже результат"),
    "shimau": ("completely / regrettably", "«до конца» или «к сожалению, нечаянно»"),
    "oku": ("in advance / leave as is", "«заранее» или «пусть так и будет»"),
    "kureru": ("does it for me", "кто-то делает это для меня"), "morau": ("have someone do it", "получить это от кого-то, попросить сделать"),
    "ageru": ("does it for someone", "сделать для кого-то"), "yaru": ("do it for / to someone", "сделать кому-то (грубовато)"),
    "miru": ("try doing", "«попробовать сделать»"), "iku": ("go on / away", "действие уходит вдаль или продолжается"),
    "kuru": ("come / start to", "действие приближается к говорящему или началось"),
    "aru": ("has been done", "уже сделано и так осталось"), "kudasai": ("please do", "«пожалуйста, сделайте»"),
    "hoshii": ("want someone to", "«хочу, чтобы кто-то сделал»"), "ba": ("if", "условие «если»"),
    "tara": ("if / when", "«если» или «когда»"), "nara": ("if so", "«если уж»"),
    "tosuru": ("try to / be about to", "«пытаться, вот-вот сделать» (〜うとする)"), "volitional": ("let's / I will", "намерение: «давай», «сделаю-ка»"), "imperative": ("command", "приказ"),
    "mai": ("won't; surely not", "«не стану; вряд ли»"), "darou": ("probably; didn't it?", "«наверное; ведь»"),
    "te": ("and / please", "て-форма: связь действий или просьба"), "naide": ("don't, please; without doing", "«не надо, не делай»; «не сделав»"), "tewa": ("if (not allowed)", "ては: «если так» (часто запрет)"),
    "temo": ("even if", "«даже если»"),
    "tari": ("doing things like", "«то одно, то другое»"), "sou": ("looks like", "«похоже, что вот-вот»"),
    "rashii": ("apparently", "«похоже, говорят»"), "yagaru": ("rude, contemptuous", "грубо, с презрением"),
    "nagara": ("while", "«одновременно, во время»"), "sugiru": ("too much", "«слишком»"), "hajimeru": ("start to", "«начать»"),
    "zu": ("without doing", "«не сделав»"), "nasai": ("do it (firm)", "мягкий приказ"), "potential": ("can", "«мочь, уметь»"),
    "sa": ("-ness", "существительное от прилагательного"), "adverb": ("-ly", "наречная форма"),
    "noru": ("polite", "вежливая форма"), "suru": ("to do …", "«делать»: глагол от существительного"),
    "garu": ("shows signs of", "«вести себя так, будто»"), "may": ("may, it is all right to", "«можно сделать»"), "tekudasaru": ("kindly does for me", "любезно делает для меня"),
    "way": ("way of doing", "«то, как делают»: способ, манера"), "must": ("have to", "«нужно, должен»"), "mustnot": ("must not", "«нельзя»"), "rough": ("rough pronunciation", "грубое произношение"),
    "slang_nai": ("rough form of ない", "грубое «не» (= ない)"),
}
AFTER_TE = {"いる": "progress", "おる": "progress", "る": "progress", "しまう": "shimau", "おく": "oku", "くれる": "kureru",
            "もらう": "morau", "いただく": "morau", "あげる": "ageru", "やる": "yaru", "みる": "miru", "いく": "iku",
            "行く": "iku", "く": "iku", "いける": "iku", "参る": "iku", "くる": "kuru", "来る": "kuru", "ある": "aru", "くださる": "tekudasaru", "下さる": "tekudasaru",
            "もらえる": "morau", "頂く": "morau", "いただける": "morau", "いらっしゃる": "progress",
            "ほしい": "hoshii", "欲しい": "hoshii"}
FUSED = {"てる": "progress", "でる": "progress", "とる": "progress", "どる": "progress", "ちゃう": "shimau",
         "じゃう": "shimau", "ちまう": "shimau", "じまう": "shimau", "とく": "oku", "どく": "oku", "てく": "iku", "でく": "iku", "とける": "oku", "どける": "oku",
         "たげる": "ageru", "やがる": "yagaru"}
AFTER_STEM = {"すぎる": "sugiru", "過ぎる": "sugiru", "始める": "hajimeru", "はじめる": "hajimeru", "なさる": "nasai"}

# Grammar that is not an inflected word. Longest match first.
GRAMMAR = {
    "は": ("topic: as for …", "тема: «что касается …»"), "が": ("subject; after a phrase: but", "подлежащее; после фразы: «но»"),
    "を": ("direct object", "прямое дополнение (кого? что?)"), "に": ("to / at / in / by", "куда, где, когда, кому"),
    "へ": ("towards", "направление: «к, в»"), "で": ("at / by means of", "где или чем (место, способ)"),
    "と": ("with / and / quote / if, when", "«с», «и»; цитата «что…»; «когда, если»"), "の": ("of, 's; a question at the end", "принадлежность («чей»); в конце — вопрос или пояснение"),
    "も": ("also, even", "«тоже, даже»"), "や": ("and (among others)", "«и» (среди прочего)"), "か": ("question; or", "вопрос; «или»"),
    "から": ("from; because", "«от, с»; после фразы: «потому что»"), "まで": ("until, as far as", "«до, вплоть до»"),
    "より": ("than; from", "«чем» (сравнение); «от»"), "ね": ("right? isn't it", "«да?», «ведь» — ждёт согласия"),
    "ねえ": ("right? / hey", "«да ведь?»; в начале: «эй, слушай»"), "な": ("musing; after a verb: don't!", "размышление «…да»; после глагола — запрет"),
    "なあ": ("musing / hey", "размышление; в начале: «слушай»"), "よ": ("I'm telling you", "«же, говорю тебе» — сообщает новое"),
    "ぞ": ("strong emphasis (masculine)", "напористое «!» (мужское)"), "ぜ": ("casual emphasis (masculine)", "бойкое «!» (мужское)"),
    "わ": ("soft emphasis", "мягкое восклицание (часто женское)"), "さ": ("casual emphasis", "непринуждённое «ну, ведь»"),
    "かな": ("I wonder", "«интересно, …?»"), "かしら": ("I wonder (feminine)", "«интересно, …?» (женское)"),
    "っけ": ("trying to recall", "«как там было?» — вспоминает"), "って": ("quote / as for", "«говорят, что», «что до»"),
    "けど": ("but, though", "«но, хотя»"), "けれど": ("but, though", "«но, хотя»"), "けれども": ("but, though", "«но, хотя»"),
    "し": ("and besides", "«и к тому же»"), "ので": ("because", "«поскольку»"), "のに": ("although", "«хотя, а ведь»"),
    "だけ": ("only", "«только»"), "しか": ("only (with a negative)", "«только, кроме … не» (с отрицанием)"), "ばかり": ("only; just now", "«только»; «только что»"),
    "ほど": ("to the extent", "«настолько, что»"), "くらい": ("about, as much as", "«примерно, настолько»"), "ぐらい": ("about, as much as", "«примерно, настолько»"),
    "こそ": ("precisely", "«именно»"), "さえ": ("even", "«даже»"), "でも": ("even; or something", "«даже»; «хоть, что-нибудь»"),
    "とか": ("and such", "«типа, вроде»"), "など": ("and so on", "«и так далее»"), "なんて": ("such a thing as", "«такое, как» (удивление, пренебрежение)"),
    "なら": ("if it is", "«если уж, если»"), "ならば": ("if it is", "«если»"), "だ": ("is", "связка «есть, это»"), "だった": ("was", "связка «было»"),
    "です": ("is (polite)", "связка «есть» (вежливо)"), "でした": ("was (polite)", "связка «было» (вежливо)"),
    "だろう": ("probably, right?", "«наверное; так ведь?»"), "だろ": ("right?", "«так ведь?»"), "でしょう": ("probably, right? (polite)", "«наверное; так ведь?» (вежливо)"),
    "でしょ": ("right?", "«так ведь?»"), "である": ("is (formal)", "связка «есть» (книжно)"), "であった": ("was (formal)", "связка «было» (книжно)"),
    "であろう": ("probably is (formal)", "«вероятно, это» (книжно)"), "じゃ": ("then; is (not)", "«тогда»; часть «не является»"),
    "では": ("then; is (not)", "«тогда»; часть «не является»"), "ではない": ("is not", "«не является, это не»"), "じゃない": ("is not / isn't it?", "«это не»; с вопросом: «разве не?»"),
    "じゃあない": ("is not / isn't it?", "«это не»; с вопросом: «разве не?»"), "じゃねえ": ("is not (rough)", "«это не» (грубо)"), "じゃん": ("isn't it", "«ведь!» (разг.)"),
    "じゃないか": ("isn't it!", "«ведь, же!»"), "じゃなかった": ("was not", "«не было»"),
    "んだ": ("explanation", "пояснение: «дело в том, что»"), "のだ": ("explanation", "пояснение: «дело в том, что»"), "んです": ("explanation (polite)", "пояснение: «дело в том, что» (вежливо)"),
    "んだよ": ("explanation, emphatic", "пояснение: «говорю же»"), "のか": ("is it that …?", "вопрос: «неужели, так что же?»"), "んだろう": ("I guess it is that", "«наверное, дело в том, что»"),
    "んだろ": ("I guess it is that", "«наверное, дело в том, что»"), "ん": ("= の: explanation", "= の: пояснение"),
    "んじゃない": ("isn't it that / don't!", "«разве не?»; без вопроса — «не так, что»"), "んじゃあない": ("it is not that / don't!", "«дело не в том, что»; или запрет"),
    "んじゃないか": ("isn't it that", "«разве не?»"), "んじゃあないのか": ("isn't it that", "«а разве не?»"), "んじゃねえ": ("don't! (rough)", "грубый запрет «не смей»; «дело не в том»"),
    "のは": ("the one that; the fact that", "«то, что»"), "のが": ("the fact that", "«то, что»"), "のを": ("the fact that", "«то, что/как»"),
    "という": ("called; that", "«под названием; который»"), "っていう": ("called; that", "«под названием; который»"), "というか": ("or rather", "«точнее; вернее сказать»"), "っていうか": ("or rather", "«точнее; вернее сказать»"),
    "かも": ("maybe", "«может быть»"), "かもしれない": ("might", "«может быть»"), "かもしれません": ("might (polite)", "«может быть» (вежливо)"),
    "ように": ("so that; like", "«чтобы; как, подобно»"), "ような": ("like", "«похожий на»"), "ようだ": ("it seems", "«похоже, что»"), "みたいな": ("like", "«вроде, похожий на»"),
    "みたいに": ("like", "«как, словно»"), "みたい": ("it seems; like", "«похоже; как»"), "みたいだ": ("it seems", "«похоже»"), "らしい": ("apparently", "«похоже, говорят»"),
    "ために": ("for; because of", "«ради; из-за»"), "ための": ("for", "«для»"), "はず": ("should be", "«должно быть, по идее»"), "べき": ("should", "«следует»"),
    "ところ": ("place; just when", "«место; момент, как раз когда»"), "わけ": ("reason; it means", "«причина; то есть»"), "わけではない": ("it does not mean that", "«это не значит, что»"),
    "わけではありません": ("it does not mean that (polite)", "«это не значит, что» (вежливо)"), "わけでもない": ("it is not that … either", "«и не то чтобы»"),
    "わけでもありません": ("it is not that … either (polite)", "«и не то чтобы» (вежливо)"), "ではありません": ("is not (polite)", "«это не» (вежливо)"), "じゃありません": ("is not (polite)", "«это не» (вежливо)"),
    "もんじゃない": ("it is not a thing to…", "«не дело, не стоит; не то чтобы»"), "もんじゃありません": ("it is not a thing to… (polite)", "«не дело, не стоит» (вежливо)"),
    "んじゃありません": ("it is not that; don't! (polite)", "«дело не в том, что»; или запрет (вежливо)"),
    "わけがない": ("there is no way", "«быть не может, чтобы»"), "に違いない": ("must be", "«наверняка»"), "せいで": ("because of (blame)", "«из-за» (вина)"), "おかげで": ("thanks to", "«благодаря»"),
    "ます": ("polite ending of a verb", "вежливое окончание глагола"), "ました": ("polite ending, past", "вежливое окончание, прошедшее время"),
    "ません": ("polite ending, not", "вежливое окончание, отрицание «не»"),
    "ずつ": ("each, at a time", "«по (столько-то)»"), "ながら": ("while", "«одновременно»"), "たって": ("even if", "«даже если»"), "ってこと": ("it means that", "«то есть, значит»"),
    "ということ": ("the fact that", "«то, что; это значит»"), "について": ("about", "«о, насчёт»"), "によって": ("by, depending on", "«посредством; в зависимости от»"),
    "ほう": ("the side, the one (of two)", "«сторона; тот из двух»"), "ほうがいい": ("had better, it is better to", "«лучше (сделать)»"),
    "ほうがよい": ("had better, it is better to", "«лучше (сделать)»"), "ほうがよかった": ("it would have been better to", "«лучше бы»"),
    "とこ": ("= ところ: place; just when", "= ところ: «место; момент, как раз когда»"), "ため": ("for the sake of; because of", "«ради, для; из-за»"),
    "ふう": ("way, manner", "«вид, манера»"), "ふうに": ("in this / that way", "«таким образом, вот так»"),
    "かもしれん": ("might", "«может быть»"), "かもしれねえ": ("might (rough)", "«может быть» (грубо)"), "かもしれぬ": ("might (old)", "«может быть» (старинное)"),
    "かい": ("question (friendly, masculine)", "вопрос (дружеское, мужское)"), "だい": ("question (friendly, masculine)", "вопрос (дружеское, мужское)"),
    "わい": ("emphasis (old man)", "восклицание (стариковское)"),
    "さん": ("Mr, Ms", "вежливое обращение после имени"), "様": ("very polite address", "очень почтительное обращение"), "さま": ("very polite address", "очень почтительное обращение"),
    "ちゃん": ("affectionate address", "ласковое обращение"), "くん": ("address to a boy or a junior", "обращение к парню, младшему"),
    "君": ("address to a boy or a junior", "обращение к парню, младшему"), "殿": ("formal address", "официальное, самурайское обращение"),
    "達": ("plural", "множественное число: «и другие»"), "たち": ("plural", "множественное число: «и другие»"), "共": ("plural, humble or scornful", "множественное число, уничижительно"),
    "のう": ("right?, you see (old, western Japan)", "«да, ведь» (стариковское, запад Японии)"), "じゃのう": ("it is, isn't it (old, western Japan)", "«…, да уж» (стариковское, запад Японии)"),
    "じゃけん": ("because, so (Hiroshima)", "«потому что, так что» (Хиросима)"), "じゃけんのう": ("because, you see (Hiroshima)", "«так что вот» (Хиросима)"),
    "けん": ("because (western Japan)", "«потому что» (запад Японии)"), "けんのう": ("because, you see (western Japan)", "«потому что, видишь ли» (запад Японии)"),
    "けのう": ("because, you see (western Japan)", "«потому что, видишь ли» (запад Японии)"), "けえ": ("because (western Japan)", "«потому что» (запад Японии)"),
    "べ": ("let's; probably (country speech)", "«давай; наверное» (деревенское)"), "べえ": ("let's; probably (country speech)", "«давай; наверное» (деревенское)"),
    "だべ": ("right?, probably (country speech)", "«так ведь, наверное» (деревенское)"), "だべえ": ("right?, probably (country speech)", "«так ведь, наверное» (деревенское)"),
    "だべか": ("I wonder if (country speech)", "«неужто?» (деревенское)"), "だど": ("I tell you (country speech)", "«говорю же» (деревенское)"), "べし": ("must, shall (bookish)", "«следует, должно» (книжное)"),
    "たあ": ("= とは: that, as for", "= とは: «что; что до»"), "たぁ": ("= とは: that, as for", "= とは: «что; что до»"), "ってな": ("quote, you know", "«говорят, мол»"),
    "ってのは": ("as for, what is called", "«то, что называют; что до»"), "ってのはな": ("as for, you see", "«что до…, так это»"), "もんか": ("as if!", "«как же, ещё чего!»"),
    "もんだ": ("that's how it is", "«так уж бывает; полагается»"), "もんです": ("that's how it is (polite)", "«так уж бывает» (вежливо)"), "もんじゃ": ("that's how it is (old)", "«так уж бывает» (стариковское)"),
    "もんじゃのう": ("that's how it is, isn't it (old)", "«вот ведь как» (стариковское)"), "もんですよ": ("that's how it is (polite)", "«так уж бывает» (вежливо)"), "んじゃ": ("explanation (old)", "пояснение: «дело в том, что» (стариковское)"),
    "んじゃよ": ("explanation (old)", "пояснение: «дело в том, что» (стариковское)"), "んじゃのう": ("explanation (old)", "пояснение: «вот ведь» (стариковское)"),
    "とかいう": ("called something like", "«что-то вроде, так называемый»"), "に関する": ("concerning", "«касающийся, относительно»"), "に関して": ("concerning", "«относительно, насчёт»"),
    "として": ("as", "«в качестве»"), "にとって": ("for (someone)", "«для (кого-то)»"), "に対して": ("towards, against", "«по отношению к»"), "だったら": ("if so, then", "«если так, то»"),
    "だったり": ("for instance; what if", "«то одно, то другое»; «а вдруг»"), "だったりして": ("what if it is…", "«а вдруг, например»"), "だって": ("even; they say; because", "«даже; говорят; потому что»"),
}
# The same particle in its different roles, as Janome tells them apart (by the second or the first part of speech).
ROLES = {
    ("と", "接続助詞"): ("if, when", "«когда, если»"), ("と", "格助詞"): ("with; quote: that …", "«с (кем)»; или цитата: «что …»"), ("と", "並立助詞"): ("and", "«и»"),
    ("の", "連体化"): ("of, 's", "«чей, какой»: связывает со следующим словом"), ("の", "終助詞"): ("question / explanation", "вопрос или мягкое пояснение"),
    ("の", "非自立"): ("makes a noun of the phrase", "делает из фразы существительное: «то, что»"), ("の", "格助詞"): ("subject inside a phrase", "подлежащее внутри определения (= が)"),
    ("が", "格助詞"): ("subject", "подлежащее (кто? что?)"), ("が", "接続助詞"): ("but; and", "«но, а»"),
    ("から", "格助詞"): ("from", "«от, из, с»"), ("から", "接続助詞"): ("because", "«потому что»"), ("で", "格助詞"): ("at / by means of", "где или чем (место, способ)"),
    ("に", "格助詞"): ("to / at / in / by", "куда, где, когда, кому; «чем стать»"), ("な", "終助詞"): ("musing; after a verb: don't!", "размышление «…да»; сразу после глагола — запрет «не смей»"),
    ("か", "副助詞／並立助詞／終助詞"): ("question; or", "вопрос; «или»; 何か — «что-то»"),
    ("に", "副詞化"): ("makes an adverb: in what way", "делает наречие: «как?»"),
    ("な", "助動詞"): ("links a description to what follows (= だ)", "связка: соединяет описание со следующим словом (= だ)"),
    ("で", "助動詞"): ("being, is … and (= だ)", "«являясь…, и»: связка в середине фразы (= だ)"), ("で", "接続詞"): ("and so, well then", "«и вот; ну и»"),
    ("で", "終助詞"): ("emphasis (dialect)", "«говорю же» (диалект)"), ("じゃ", "助動詞"): ("= だ: is (old man, western Japan)", "= だ: «есть, это» (стариковское, запад Японии)"),
    ("ねえ", "助動詞"): ("= ない: not, there is no (rough)", "= ない: «нет, не» (грубо)"),
}
# Words so frequent and so plain that nobody has to be asked what they mean.
FIXED = {
    "これ": ("this", "это"), "それ": ("that", "это, то"), "あれ": ("that over there; huh?", "то (вон то); «ой, что такое?»"), "どれ": ("which one", "какой из них"),
    "この": ("this", "этот"), "その": ("that", "этот, тот"), "あの": ("that; um…", "тот; «э-э, послушайте»"), "どの": ("which", "который"),
    "ここ": ("here", "здесь"), "そこ": ("there", "там, тут"), "あそこ": ("over there", "вон там"), "どこ": ("where", "где"),
    "こう": ("like this", "вот так"), "そう": ("so, like that", "так; «да, верно»"), "ああ": ("ah; like that", "«а, да»; так"), "どう": ("how", "как"),
    "こんな": ("such, like this", "такой (как этот)"), "そんな": ("such, like that", "такой; «да ладно!»"), "あんな": ("such, like that", "такой (как тот)"), "どんな": ("what kind of", "какой"),
    "私": ("I", "я"), "わたし": ("I", "я"), "あたし": ("I (feminine)", "я (женское)"), "俺": ("I (masculine)", "я (мужское, простецкое)"), "僕": ("I (boyish)", "я (мужское, мягкое)"),
    "俺たち": ("we (masculine)", "мы (мужское)"), "私たち": ("we", "мы"), "お前": ("you (rough)", "ты (грубовато)"), "おまえ": ("you (rough)", "ты (грубовато)"), "あんた": ("you (casual)", "ты (просторечно)"),
    "あなた": ("you", "ты, вы"), "君": ("you", "ты"), "てめえ": ("you (very rude)", "ты (очень грубо)"), "貴様": ("you (hostile)", "ты (враждебно)"), "きさま": ("you (hostile)", "ты (враждебно)"),
    "彼": ("he", "он"), "彼女": ("she; girlfriend", "она; девушка"), "あいつ": ("that guy, he, she", "тот тип, он(а)"), "こいつ": ("this guy", "этот тип, этот"), "そいつ": ("that guy", "тот тип, тот"),
    "何": ("what", "что"), "誰": ("who", "кто"), "いつ": ("when", "когда"), "なぜ": ("why", "почему"), "何で": ("why", "почему"), "なんで": ("why", "почему"), "どうして": ("why", "почему"),
    "そして": ("and then", "и, затем"), "それで": ("so, and then", "и поэтому, ну и"), "だから": ("so, that's why", "поэтому"), "でも": ("but", "но"), "しかし": ("however", "однако"),
    "だが": ("but", "но"), "それに": ("besides", "к тому же"), "じゃあ": ("well then", "ну тогда"), "それじゃ": ("well then", "ну тогда"), "つまり": ("in other words", "то есть"),
    "え": ("huh?", "«а? что?»"), "えっ": ("huh?!", "«а?! что?!»"), "ええ": ("yes; eh?", "«да»; «что?»"), "うん": ("yeah", "«ага, угу»"), "ううん": ("nope", "«не-а»"),
    "あ": ("ah", "«а, ой»"), "あっ": ("ah!", "«ой!»"), "ん": ("hm?", "«м? хм»"), "んっ": ("ngh", "«м!»"), "おい": ("hey!", "«эй!»"), "ねえ": ("hey, listen", "«эй, слушай»"), "さあ": ("well; come on", "«ну»; «давай»"),
    "はい": ("yes", "«да»"), "いいえ": ("no", "«нет»"), "いや": ("no; well", "«нет»; «да нет»"), "まあ": ("well", "«ну, что ж»"), "おっ": ("oh!", "«о!»"), "はっ": ("gasp", "«ах!» (вздрогнул)"),
    "はあ": ("huh?; sigh", "«чего?»; вздох"), "へえ": ("wow, really", "«ого, вот как»"), "ふん": ("hmph", "«хм!»"), "けっ": ("tch", "«тьфу, пф»"), "ちっ": ("tch", "цоканье языком"), "くっ": ("ngh", "«кх!» (сквозь зубы)"),
    "うわ": ("whoa", "«ого, а-а»"), "うわあ": ("waah", "«а-а-а!»"), "ほら": ("look, see", "«вот, смотри»"), "こら": ("hey! (scolding)", "«эй, а ну!»"), "よし": ("all right!", "«так, хорошо!»"),
    "おぬし": ("you (old, samurai)", "ты (старинное, самурайское)"), "そなた": ("you (old, polite)", "ты, вы (старинное)"), "拙者": ("I (samurai)", "я (самурайское, скромное)"),
    "わし": ("I (old man)", "я (стариковское)"), "おら": ("I (country speech)", "я (деревенское)"), "おれ": ("I (masculine)", "я (мужское, простецкое)"), "あっし": ("I (townsman)", "я (простонародное)"),
    "うむ": ("hm, yes (dignified)", "«хм, да» (с достоинством)"), "ほう": ("oh, I see", "«о, вот как»"), "ふう": ("phew", "«фу-ух» (выдох)"), "フウ": ("phew", "«фу-ух» (выдох)"), "ええい": ("argh, damn it", "«а, к чёрту!»"), "なーに": ("what?; not at all", "«что?»; «да ерунда»"),
    "へい": ("yes, sir (humble)", "«да, господин»"), "さて": ("well now", "«ну что ж»"), "さあて": ("well now", "«ну что ж»"), "はて": ("hm, strange", "«хм, странно»"), "いかん": ("no good, must not", "«нельзя! плохо!»"),
    "うっ": ("ugh", "«ух!» (стон)"), "ううっ": ("ugh", "«у-ух!» (стон)"), "うわっ": ("whoa!", "«ого!, а-а!»"), "わっ": ("whoa!", "«ой!, а-а!»"),
    "ひっ": ("eek!", "«и-и!» (испуг)"), "ひい": ("eek!", "«и-и!» (испуг)"), "なっ": ("wha…", "«что-о…»"), "ねっ": ("right?, okay?", "«да?, ладно?»"),
    "さっ": ("come on", "«ну, давай»"), "しっ": ("shh!; shoo!", "«тс-с!»; «кыш!»"), "ほれ": ("look, here; come on", "«вот, гляди; ну же»"),
    "おう": ("yeah; hey", "«ага, да; эй» (мужское)"), "やい": ("hey you!", "«эй, ты!»"), "ふむ": ("hmm, I see", "«хм, понятно»"), "ふうむ": ("hmm, I see", "«хм, понятно»"),
    "えい": ("hyah!, take that!", "«эй!, раз!» (с усилием)"), "わっしょい": ("heave-ho!", "«раз-два, взяли!»"), "ったく": ("good grief", "«ну что ж такое!»"),
    "くそ": ("damn!, shit", "«чёрт!», дерьмо"), "くそっ": ("damn!", "«чёрт!»"), "くそう": ("damn!", "«чёрт!»"), "ちくしょう": ("damn it!", "«чёрт!, проклятье!»"),
    "いやっ": ("no!", "«нет!, не надо!»"), "いやいや": ("no, no", "«нет-нет; да нет же»"), "ちくしょー": ("damn it!", "«чёрт!, проклятье!»"), "ちっくしょう": ("damn it!", "«чёрт!, проклятье!»"),
    "おめえ": ("you (rough)", "ты (грубовато)"), "おめえら": ("you all (rough)", "вы (грубовато)"), "あんたら": ("you all (casual)", "вы (просторечно)"),
    "どいつ": ("who, which one (rough)", "кто, который (грубо)"),
    "えっと": ("um", "«э-э, ну»"), "えーっと": ("um", "«э-э, ну»"), "えーと": ("um", "«э-э, ну»"), "なあ": ("hey, listen", "«слушай»"),
}
# Verbs and nouns so general that a line-by-line choice only adds noise; the form is explained as usual.
BASIC = {
    "する": ("to do", "делать"), "なる": ("to become", "становиться"), "ある": ("to be, there is", "быть, иметься"), "いる": ("to be (living beings)", "быть, находиться (о живом)"),
    "おる": ("to be (living beings; old, humble)", "быть, находиться (о живом; стариковское или скромное)"), "言う": ("to say", "говорить"), "いう": ("to say, to be called", "говорить; называться"),
    "こと": ("thing, fact; makes a noun of a phrase", "дело, факт; «то, что»"), "もの": ("thing; makes a noun of a phrase", "вещь; «то, что»"), "もん": ("thing; because, you see", "вещь; «ведь, потому что»"),
    "ない": ("there is no; not", "нет, не имеется"),
}
# The same spelling is not always that word: いやな奴 is not "no", いらない (要る) is not "to be".
FIXED_ROLES = {("いや", "形容動詞語幹"): ("disagreeable; I don't want to", "неприятный, противный; «не хочу»")}
SPLIT = {"ここだ": ("ここ", "だ")}
# A verb and the ん of んだ in one token, taken for a verb in -む. What stands before the ん: (surface, dictionary form, part of speech, form, type).
GLUED = {("いたん", "いたむ"): [("い", "いる", "動詞", "連用形", "一段"), ("た", "た", "助動詞", "基本形", "特殊・タ")],
         ("くるん", "くるむ"): [("くる", "くる", "動詞", "基本形", "カ変・クル")], ("すん", "すむ"): [("す", "する", "動詞", "基本形", "サ変・スル")],
         ("あん", "あむ"): [("あ", "ある", "動詞", "基本形", "五段・ラ行")], ("もん", "もむ"): []}
VARIANTS = {"ばか野郎": "馬鹿野郎", "バカ野郎": "馬鹿野郎", "バーカ": "馬鹿", "ばーか": "馬鹿", "うーむ": "うむ", "ふーむ": "うむ", "ふーん": "ふん", "本当は": "本当"}
# Verb forms that Janome takes for something else: よせ is a command (stop it!), not a move in the game of go.
COMMANDS = {"よせ": ("よす", "imperative"), "やめろ": ("やめる", "imperative"), "出ろ": ("出る", "imperative"), "参ろう": ("参る", "volitional"),
            "聞け": ("聞く", "imperative"), "取れ": ("取る", "imperative"), "知れ": ("知る", "imperative"), "行け": ("行く", "imperative")}
# Commands too, but after を they are the unfinished "doing it, …" of another verb: 計画を立て、….
COMMANDS_ALONE = {"立て": ("立つ", "imperative"), "進め": ("進む", "imperative"), "休め": ("休む", "imperative"), "どけ": ("どく", "imperative"), "落ち着け": ("落ち着く", "imperative")}
# Kana runs that spell a dictionary expression by accident: 戦もないし is not "or", いいかも is not "easy prey".
NOT_EXPRESSIONS = {"これは", "それは", "あれは", "やろう", "ないし", "いいかも", "もんじゃ", "連れて", "ならない", "ならん"}
SLANG = {"すげえ": "すごい", "すっげえ": "すごい", "すげー": "すごい", "やべえ": "やばい", "やべー": "やばい", "うめえ": "うまい", "うるせえ": "うるさい",
         "うるせー": "うるさい", "でけえ": "でかい", "でっけえ": "でかい", "ひでえ": "ひどい", "いてえ": "いたい", "いってえ": "いたい", "いてっ": "いたい", "こええ": "こわい", "つええ": "つよい",
         "はええ": "はやい", "ねえ": "ない", "ねー": "ない", "てめえ": "てめえ", "きたねえ": "きたない", "あぶねえ": "あぶない", "しょうがねえ": "しょうがない",
         "くだらねえ": "くだらない", "とんでもねえ": "とんでもない", "わりい": "わるい", "すまねえ": "すまない", "つまんねえ": "つまらない", "めんどくせえ": "めんどくさい",
         "くせえ": "くさい", "いい": "いい", "いー": "いい", "汚え": "汚い", "痛え": "痛い", "怖え": "怖い", "凄え": "凄い", "強え": "強い", "早え": "早い",
         "速え": "速い", "高え": "高い", "臭え": "臭い", "酷え": "酷い", "危ねえ": "危ない", "熱い": "熱い", "熱ちい": "熱い", "あちい": "あつい"}


# These also end other words: 言いてえ is "want to say", 歩いてった "walked off". They are words of their own only after a pause,
# a particle (頭がいてえ) or a part of the body (頭いてえ).
OWN = ("いってえ", "いてえ", "いてっ(?![ぁ-んー])", "はええ", "わりい", "こええ", "つええ")
SLANG_WORD = re.compile("|".join(sorted((re.escape(k) for k, v in SLANG.items() if k != v and len(k) >= 3 and KANA_ONLY.match(k) and not re.fullmatch("|".join(OWN), k)),
                                        key=len, reverse=True)) +
                        r"|(?:(?<![\u3400-\u9fff々ぁ-んー])|(?<=[がはものと超頭腹足腰]))(?:" + "|".join(OWN) + ")")


OBLIGATION = re.compile(r"(?:なければ|なくては|ないと|ねば)(?:(?:なら|いけ)(?:ない|ねえ|ません|ん|ず)|ダメ|だめ|駄目)|"
                        r"(?:なくっ?ちゃ|なきゃ|なけりゃ)あ?(?:(?:なら|いけ)(?:ない|ねえ|ません|ん)|ダメ|だめ|駄目)?")
# After ては / ちゃ: 触れてはならない, 会っちゃダメ.
PROHIBITION = re.compile(r"(?:なら|いけ)(?:ない|ねえ|ません|ん|ぬ)|いかん|ダメ|だめ|駄目")


# A consonant kana three times or more: all but the last are stammering. Laughter (ははは) and cries are left alone.
SPECIAL = re.compile(SLANG_WORD.pattern + r"|([か-ぢつ-のば-もやゆよりるれろ])\1+(?=\1)")


class Rough:
    """Looks like a Janome token."""
    part_of_speech, infl_form, infl_type = "形容詞,自立,*,*", "基本形", "*"

    def __init__(self, surface, lemma):
        self.surface, self.base_form, self.reading = surface, lemma, surface


class Part:
    """A piece of a token that Janome has glued together."""
    def __init__(self, surface, base="", pos="名詞,非自立,一般,*", form="*", kind="*"):
        self.surface = self.reading = surface
        self.base_form, self.part_of_speech, self.infl_form, self.infl_type = base or surface, pos, form, kind


class Stammer:
    part_of_speech, infl_form, infl_type = "記号,一般,*,*", "*", "*"

    def __init__(self, surface):
        self.surface = self.base_form = self.reading = surface


def hiragana(text):
    return "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in text)


def sound_note(text):
    """（銃声）, （エルメェスの荒い息）: there is nothing besides the brackets, so this is the line itself and not who speaks."""
    clean = inline_readings(MARKS.sub("", text))[0].strip()
    return bool(clean) and not SPEAKER.sub("", clean).strip()


def inline_readings(text):
    """'汚(きたね)え' -> ('汚え', [(0, 1, 'きたね')])."""
    result, marks, cursor = "", [], 0
    for match in INLINE.finditer(text):
        result += text[cursor:match.start()]
        marks.append((len(result), len(result) + len(match.group(1)), hiragana(match.group(2)) if KANJI.search(match.group(1)) else match.group(2)))
        result += match.group(1)
        cursor = match.end()
    return result + text[cursor:], marks


class Dictionary:
    def __init__(self, path):
        self.path = Path(path)
        self.local = threading.local()
        self.available = self.path.exists()

    def query(self, sql, *values):
        if not getattr(self.local, "database", None):
            self.local.database = sqlite3.connect(f"file:{self.path}?mode=ro", uri=True)
        return self.local.database.execute(sql, values).fetchall()

    @lru_cache(maxsize=8192)
    def entries(self, form):
        if not self.available or not form:
            return ()
        return tuple(json.loads(row[0]) for row in self.query("SELECT data FROM entry WHERE id IN (SELECT entry FROM form WHERE text=?)", form))

    def find(self, form, reading="", pos="", ichidan=None):
        """Entries for a spelling, the most plausible first. pos: verb, adj, noun, '' = any."""
        ranked = []
        for index, entry in enumerate(self.entries(form)):
            spelled = next((k for k in entry["kanji"] if k[0] == form), None)
            sound = next((k for k in entry["kana"] if k[0] == form), None)
            kinds = {code for sense in entry["senses"] for code in sense["pos"]}
            first = entry["senses"][0]
            misc = set(first["misc"])
            score = max([k[1] for k in entry["kanji"] + entry["kana"]] or [0]) * 0.5
            if spelled:
                score += 60 + spelled[1] * 0.5 - spelled[2] * 40
                # The spelling the entry starts with is its main one.
                score += 15 if entry["kanji"][0][0] == form else 0
            elif sound:
                score += sound[1] * 0.3 - sound[2] * 40
                if not entry["kanji"] or "uk" in misc:
                    score += 70
                elif all(k[2] for k in entry["kanji"]):
                    score += 60
            if form in USUAL and any(k[0] == USUAL[form] for k in entry["kanji"]) and not (form == "いる" and ichidan is False):
                score += 120        # いらない is 要る
            if reading:
                known = [k[0] for k in entry["kana"]]
                if any(hiragana(k) == hiragana(reading) for k in known):
                    score += 80
            if pos == "verb":
                score += 60 if any(k.startswith("v") for k in kinds) else -80
                if ichidan is not None and any(k.startswith(("v1", "v5")) for k in kinds):
                    score += 40 if any(k.startswith("v1" if ichidan else "v5") for k in kinds) else -80
            elif pos == "adj":
                score += 60 if any(k.startswith("adj-i") for k in kinds) else -40
            elif pos == "noun":
                score += 30 if any(k in ("n", "pn", "adj-na", "adj-no", "n-suf", "exp") or k.startswith("n") for k in kinds) else -20
                score -= 60 if first["pos"] and first["pos"][0] in ("prt", "int") else 0
            elif pos == "adv":
                score += 40 if any(k.startswith("adv") for k in kinds) else 0
            elif pos == "int":
                score += 200 if "int" in kinds else -200
            if misc & {"arch", "obs", "rare", "dated"}:
                score -= 60
            ranked.append((score, -index, entry))
        ranked.sort(key=lambda item: (item[0], item[1]), reverse=True)
        return [entry for _, _, entry in ranked]


def typical_spellings(info):
    """'esp. 旨い, 美味い' -> ['旨い', '美味い']. Notes about phrases ('usu. as 〜に泣く') say nothing about the spelling."""
    found = re.findall(r"(?:^|; )(?:esp|usu|oft|often|mainly)\.?(?: written(?: as)?)? ([^a-z.…〜～;]+?)(?: when written with kanji)?(?=;|$)", info.replace(" or ", ", "))
    return [word for words in found for word in re.split(r"[,\s]+", words)]


def english_senses(entry, form, limit=4):
    """Senses that apply to this spelling. One marked "usu. 貼る" goes first for 貼る, a rarer spelling of its entry; one marked
    "esp. 速い" goes last for the others (早い)."""
    chosen = [s for s in entry["senses"] if not s["only"] or form in s["only"] or KANA_ONLY.match(form)]
    main = not KANJI.search(form) or bool(entry["kanji"]) and entry["kanji"][0][0] == form
    own = any(form in typical_spellings(sense["info"]) for sense in chosen)

    def rank(sense):
        spellings = typical_spellings(sense["info"]) if KANJI.search(form) else []
        if form in spellings:
            return 1 if main else 0
        return 2 if spellings and (own or "esp." in sense["info"]) else 1
    ordered = sorted(chosen, key=rank)
    ordered = [s for s in ordered if not set(s["misc"]) & {"arch", "obs"}] or ordered
    # (not) at all: without that word it would be the opposite.
    return [", ".join(re.sub(r"\s*\((?!not\b|no\b|nothing\b)[^)]*\)\s*", " ", gloss).strip() or gloss for gloss in s["en"][:3]) for s in ordered[:limit]]


def russian_glosses(entry, limit=6):
    """Warodai glosses without references, examples and editor's marks."""
    result, example = [], False
    for gloss in entry["ru"]:
        # "{～にする}" opens an example; its own meanings а), б) … are not meanings of the word.
        if re.match(r"^(?:\d+\)\s*)?[{\[…～]", gloss):
            example = True
            continue
        if example and re.match(r"^[а-я]\)", gloss):
            continue
        example = False
        if re.search(r"[{\[…～【]|^\(?(?:см|ср|ант)\b", gloss) and not re.match(r"^\d+\)\s*[а-яё]", gloss):
            continue
        text = re.sub(r"^(?:\d+|[а-я])\)\s*:?", "", gloss)
        previous = None
        while previous != text:
            previous = text
            text = re.sub(r"\([^()]*\)", "", text)
        text = re.sub(r"\[[^\]]*\]|[{}\[\]()～…【】].*$", "", text)
        text = re.sub(r"\s+([;,.])", r"\1", re.sub(r"\s+", " ", re.sub(r"^\d+\.\s*", "", text))).strip(" ;:,.")
        text = re.sub(r"[;,]\s*[а-я]$", "", text)
        if re.search(r"[а-яё]{2}", text) and not JAPANESE.search(text) and text not in result and not re.match(r"(?:неперех|перех|см|ср)\b|как \d-й", text):
            result.append(text)
    return result[:limit]


def russian_stem(word):
    word = re.sub(r"[^а-яё]", "", word.lower().replace("ё", "е"))
    return word[:max(4, min(6, len(word) - 2))] if len(word) >= 4 else word


def best_first(glosses, meaning):
    """Dictionary glosses that agree with the meaning in this line come first."""
    stems = {russian_stem(w) for w in re.findall(r"[а-яёА-ЯЁ]{3,}", meaning)}
    if not stems:
        return list(glosses), False
    hit = [g for g in glosses if any(russian_stem(w) in stems for w in re.findall(r"[а-яёА-ЯЁ]{3,}", g))]
    return hit + [g for g in glosses if g not in hit], bool(hit)


class Words:
    """tokenize(line) must return Janome tokens; kana(text) hiragana of any text."""

    def __init__(self, tokenize, kana, dictionary):
        self.tokenize, self.kana, self.dictionary = tokenize, kana, dictionary

    # --- morphemes ----------------------------------------------------------------------
    def morphemes(self, line, marks):
        result, cursor = [], 0
        for token in self.pieces(line):
            start = line.find(token.surface, cursor)
            if start < 0:
                continue
            if start > cursor:
                result.append(self.gap(line[cursor:start], cursor))
            cursor = start + len(token.surface)
            pos = token.part_of_speech.split(",")
            reading = hiragana(token.reading) if token.reading != "*" else hiragana(self.kana(token.surface))
            result.append({"surface": token.surface, "start": start, "end": cursor, "pos": pos, "form": token.infl_form,
                           "ichidan": None if pos[0] != "動詞" else True if token.infl_type.startswith("一段") else False if token.infl_type.startswith("五段") else None,
                           "lemma": token.base_form if token.base_form != "*" else token.surface, "reading": reading, "type": token.infl_type, "glued": isinstance(token, Part),
                           "word": pos[0] != "記号" and bool(re.search(r"\w", token.surface)), "typed": False})
        if cursor < len(line):
            result.append(self.gap(line[cursor:], cursor))
        result = self.repair(result)
        for index, token in enumerate(result):
            following = result[index + 1]["surface"] if index + 1 < len(result) else ""
            if token["surface"] == "金" and token["pos"][0] == "名詞" and (index == 0 or not result[index - 1]["word"] or result[index - 1]["pos"][0] != "名詞"):
                token["reading"] = "かね"   # on its own it is money, not gold
            elif token["surface"] == "何" and re.match(r"[だでとのなじ]", following):
                token["reading"] = "なん"
            elif token["surface"] == "奴" and token["reading"] == "やっこ":
                token["reading"] = "やつ"   # a guy, not a samurai's servant
            elif token["surface"] == "君" and (index == 0 or not result[index - 1]["word"]):
                token.update(reading="きみ", pos=["名詞", "代名詞", "一般", "*"])     # （弁護士）君は: not a suffix of the label
            elif token["lemma"] == "空く" and token["reading"][:1] == "あ" and any("腹" in t["surface"] or "なか" in t["surface"] for t in result[max(0, index - 3):index]):
                token["reading"] = "す" + token["reading"][1:]     # 腹が空いた
            elif token["surface"] in ("来る", "来ら"):
                token["reading"] = {"来る": "くる", "来ら": "こら"}[token["surface"]]    # not きたる
        for start, end, reading in marks:
            inside = [t for t in result if t["start"] >= start and t["end"] <= end]
            if inside and inside[0]["start"] == start and inside[-1]["end"] == end:
                if len(inside) == 1:
                    inside[0].update(reading=reading, typed=True)
                else:
                    merged = {**inside[0], "surface": line[start:end], "end": end, "reading": reading, "lemma": line[start:end], "typed": True,
                              "pos": ["名詞", "一般", "*", "*"], "word": True}
                    at = result.index(inside[0])
                    result[at:at + len(inside)] = [merged]
            else:
                for token in result:  # 盗(と)った: the kanji is only the beginning of the morpheme
                    if token["start"] == start and token["end"] > end:
                        token.update(reading=reading + hiragana(token["surface"][end - start:]), typed=True)
        return result

    @staticmethod
    def gap(text, start):
        return {"surface": text, "start": start, "end": start + len(text), "pos": ["記号", "空白"], "form": "*", "ichidan": None, "lemma": text,
                "reading": "", "type": "*", "word": False, "typed": False}

    def repair(self, tokens):
        """Janome was made for written Japanese. In speech it takes cries for verbs (うっ: 打つ), cuts やがる in two and
        does not know adjectives in katakana (ヤバい)."""
        result = []
        for index, token in enumerate(tokens):
            before, after = result[-1] if result else None, tokens[index + 1] if index + 1 < len(tokens) else None
            surface, following = token["surface"], after["surface"] if after else ""
            if before and before["word"] and token["word"]:
                if surface == "じゃ" and token["pos"][0] == "接続詞" and not re.match("[なねあ]", following):
                    token["pos"] = ["助動詞", "*", "*", "*"]     # わしじゃ
                elif surface == "と" and token["pos"][0] == "フィラー":
                    token["pos"] = ["助詞", "接続助詞", "*", "*"]
                elif re.match("はい[らり]", surface) and token["lemma"] == "はいる" and before["pos"][0] == "名詞":     # それはいりません
                    result.append({**token, "surface": "は", "end": token["start"] + 1, "reading": "は", "lemma": "は", "pos": ["助詞", "係助詞", "*", "*"], "form": "*", "ichidan": None})
                    token = {**token, "surface": surface[1:], "start": token["start"] + 1, "reading": surface[1:], "lemma": "いる"}
                    surface = token["surface"]
                if token["type"] == "特殊・タ" and surface[0] == "だ" and before["form"] == "連用タ接続" and re.match("五段・[ナマバガ]行", before["type"]):
                    token["lemma"] = "た"        # 死んだ, 泳いだ: the same ending as in 食べた, not the copula
                elif token["lemma"] == "いやがる" and before["pos"][1] == "接続助詞":
                    bound = {**token, "pos": ["動詞", "非自立", "*", "*"]}      # なっていやがった
                    result.append({**bound, "surface": "い", "end": token["start"] + 1, "reading": "い", "lemma": "いる", "form": "連用形", "ichidan": True})
                    token = {**bound, "surface": surface[1:], "start": token["start"] + 1, "reading": surface[1:], "lemma": "やがる"}
                elif before["surface"] == "や" and len(result) > 1 and result[-2]["word"] and re.fullmatch("が(?:[らりるれろっん]|りゃ)", surface):
                    ending = surface[1:]
                    form = {"ら": "未然形", "り": "連用形", "れ": "仮定形" if following == "ば" else "命令ｅ", "ろ": "未然ウ接続", "っ": "連用タ接続"}.get(ending, "基本形")
                    self.as_verb(result[-2])
                    before.update(surface="や" + surface.rstrip("ん"), end=token["end"] - surface.count("ん"), reading="や" + surface.rstrip("ん"), lemma="やがる",
                                  pos=["動詞", "非自立", "*", "*"], form=form, ichidan=False, type="五段・ラ行")
                    if ending != "ん":
                        continue
                    token = {**token, "surface": "ん", "start": token["end"] - 1, "reading": "ん", "lemma": "ん", "pos": ["名詞", "非自立", "一般", "*"]}  # やってやがんだ
                elif surface in ("い", "いん", "いが", "いと") and re.fullmatch("[ァ-ヶー]{2,}", before["surface"]) and self.dictionary.entries(before["surface"] + "い"):
                    before.update(surface=before["surface"] + "い", end=before["end"] + 1, reading=before["reading"] + "い", lemma=before["surface"] + "い",
                                  pos=["形容詞", "自立", "*", "*"], form="基本形", type="形容詞・アウオ段")
                    if surface == "い":
                        continue
                    particle = {"ん": ["名詞", "非自立", "一般", "*"], "が": ["助詞", "接続助詞", "*", "*"], "と": ["助詞", "格助詞", "引用", "*"]}[surface[1]]
                    token = {**token, "surface": surface[1], "start": token["start"] + 1, "reading": surface[1], "lemma": surface[1], "pos": particle, "form": "*", "type": "*"}
            if surface == "まえ" and token["pos"][0] == "動詞":
                token.update(pos=["名詞", "副詞可能", "*", "*"], lemma="まえ", form="*", ichidan=None)       # 旅行のまえに: 前
            if token["lemma"] == "いる" and token["ichidan"] is False and (surface[:2] not in ("いら", "いり") or surface == "いりゃ"):
                token["ichidan"] = True     # いれば is "if there is" far more often than "if needed"
            # A verb in this form is always followed by た or て: うっ… is not one. But する and やる shrink before a particle
            # (やっから), and すっ転ぶ is one verb.
            cut_off = token["form"] == "連用タ接続" and surface[-1] != "ん" and not re.match("[ただてでちじとどつ]", following)
            if cut_off and after and after["word"]:
                cut_off = after["pos"][0] not in ("助詞", "名詞") and not (len(after["surface"]) > 1 and self.dictionary.entries(surface + after["lemma"]))
            groan = token["form"] == "連用ゴザイ接続" and not re.match("[ご御存]", following) or re.fullmatch(r"([あいうえお])\1{2,}", surface)     # うう, おおお
            if (cut_off or groan) and token["pos"][0] in ("動詞", "形容詞") and KANA_ONLY.match(surface) and surface != "っ":
                token.update(pos=["感動詞", "*", "*", "*"], lemma=surface, form="*", ichidan=None, cry=True)
            result.append(token)
        return result

    def as_verb(self, token):
        """待ちやがれ, 作りやがった: before やがる there is always a verb, even if its stem is also a noun."""
        surface = token["surface"]
        stem = "うくぐすつぬぶむる"["いきぎしちにびみり".find(surface[-1])] if surface[-1] in "いきぎしちにびみり" else ""
        for lemma, code in ((surface[:-1] + stem, "v5"), (surface + "る", "v1")) if token["pos"][0] == "名詞" else ():
            if any(kind.startswith(code) for entry in self.dictionary.entries(lemma) for sense in entry["senses"] for kind in sense["pos"]):
                token.update(pos=["動詞", "自立", "*", "*"], lemma=lemma, form="連用形", ichidan=code == "v1")
                return

    def cut(self, text):
        # 何を言い|やがる: together Janome sees いやがる, to dislike. In うるせえ|んだ it sees a verb えむ, in 離れねえ|と the filler えと.
        for part in re.split(r"(?<=[\u3400-\u9fff]い)(?=やが[らりるれろっん])|(?<=[ねえせてめ]え)(?=ん(?:だ|です|とこ|ち))|(?<=[ねめ]え)(?=と)", text):
            tokens = list(self.tokenize(part))
            for index, token in enumerate(tokens):
                before, following = tokens[index - 1].surface if index else "", tokens[index + 1].surface if index + 1 < len(tokens) else ""
                if token.surface in SPLIT:      # Janome's dictionary has the extinct adverb ここだ
                    for piece in SPLIT[token.surface]:
                        yield from self.tokenize(piece)
                elif (token.surface, token.base_form) in GLUED and re.match("[だでじ]", following) and \
                        not (token.surface == "すん" and before in ("", "は", "が", "も", "もう")):       # 話はすんだ: 済む
                    for surface, lemma, kind, form, inflection in GLUED[token.surface, token.base_form]:
                        yield Part(surface, lemma, kind + (",非自立,*,*" if before in ("て", "で") else ",自立,*,*"), form, inflection)
                    yield Part("もん" if token.surface == "もん" else "ん")
                else:
                    yield token

    def pieces(self, line):
        """Rough adjectives (すげえ, うるせえ) and stammering (ててててめえ) confuse Janome: cut them out before it sees the line."""
        cursor = 0
        for match in SPECIAL.finditer(line):
            yield from self.cut(line[cursor:match.start()]) if match.start() > cursor else ()
            yield Rough(match.group(), SLANG[match.group()]) if match.group() in SLANG else Stammer(match.group())
            cursor = match.end()
        yield from self.cut(line[cursor:]) if cursor < len(line) else ()

    # --- joining -------------------------------------------------------------------------
    def expression(self, tokens, i):
        """Longest JMdict expression or compound that starts at token i: (end, dictionary form)."""
        head = tokens[i]
        if head["pos"][0] in ("助詞", "助動詞") or head["pos"][1] == "接尾":
            return None
        limit = i
        while limit + 1 < len(tokens) and limit - i < 7 and tokens[limit + 1]["word"]:
            limit += 1
        for j in range(limit, i, -1):
            last, middle = tokens[j], tokens[i + 1:j + 1]
            surface = "".join(t["surface"] for t in tokens[i:j + 1])
            forms, following = [surface], tokens[j + 1] if j + 1 < len(tokens) else None
            if last["pos"][0] in ("動詞", "形容詞", "助動詞") and last["lemma"] != last["surface"]:
                forms.append("".join(t["surface"] for t in tokens[i:j]) + last["lemma"])
                if last["pos"][0] == "動詞" and following and (following["pos"][0] == "助動詞" or following["surface"] in ("て", "で")):
                    forms.pop(0)    # 気をつけて is 気をつける, not the order 気をつけ "attention!"
            if surface.endswith("ねえ") or surface.endswith("ねぇ"):
                forms.append(surface[:-2] + "ない")
            for form in forms:
                if last["pos"][0] == "助詞" and last["pos"][1] in ("格助詞", "係助詞", "終助詞", "連体化") and len(middle) == 1 and not KANA_ONLY.match(form):
                    continue  # 体の, 目が: a noun with a particle, not an expression
                entries = self.dictionary.find(form)
                if not entries or form in NOT_EXPRESSIONS or re.search(r"(?:なくては|なくちゃ|なきゃ|なければ|ないと)$", form):
                    continue
                if last["surface"] in ("て", "で") and tokens[j - 1]["pos"][0] == "動詞" and following and form != "おいで" and \
                        (following["pos"][0] == "助動詞" or following["pos"][:2] == ["動詞", "非自立"]) and \
                        (head["pos"][0] in ("動詞", "名詞") or re.fullmatch("[こそあど]うして|ああして", form) and following["lemma"] == "いる"):
                    continue  # 決まってます, どうしていた: a form of the verb, not the adverb "always" or "why"
                entry = entries[0]
                if all(set(s["misc"]) & {"arch", "obs", "rare"} for s in entry["senses"]):
                    continue  # ここだ "how much" died out; this is ここ + だ
                if any(k[0] == form and k[2] for k in entry["kanji"]):
                    continue  # 行けない is "cannot go", not a rare spelling of いけない
                if len(middle) == 1 and last["surface"] in ("は", "が", "を", "に", "も", "の") and head["pos"][1] == "代名詞" and \
                        not any(code in ("conj", "adv", "pn") for sense in entry["senses"] for code in sense["pos"]):
                    continue  # これは, 俺の
                kinds = {code for sense in entry["senses"] for code in sense["pos"]}
                common = max(k[1] for k in entry["kanji"] + entry["kana"]) > 0
                grammar = any(t["pos"][0] in ("助詞", "助動詞") for t in middle)
                if KANA_ONLY.match(form) and form not in FIXED:
                    usual = not entry["kanji"] or any("uk" in s["misc"] for s in entry["senses"])
                    # Kana runs coincide by accident: only usual kana words of some length. ムカつく is no accident.
                    slang = re.match("[ァ-ヶー]{2,}[ぁ-ん]", form)
                    if len(form) < 3 or not usual or not (common or "exp" in kinds or slang) or (grammar and not kinds & {"exp", "conj", "adv", "int"}):
                        continue
                elif grammar and not (kinds & {"exp", "adv", "conj", "int"} or common):
                    continue
                # A plain verb form (行った, 出てきた) is not an expression: leave it to the inflection rules.
                if form == surface and i + 1 <= j and head["pos"][0] == "動詞" and grammar and "exp" not in kinds and not common:
                    continue
                return j, form
        return None

    def tail(self, tokens, j, forms, verbal):
        """Inflection after token j: extends the word and explains each step."""
        def is_(index, *surfaces):
            return index < len(tokens) and tokens[index]["surface"] in surfaces

        def spells(pattern, index):
            """How many morphemes from `index` make the pattern: なければならない, なくちゃいけない, なきゃ…"""
            for count in range(min(7, len(tokens) - index), 0, -1):
                if pattern.fullmatch("".join(t["surface"] for t in tokens[index:index + count])):
                    return count
            return 0

        while j + 1 < len(tokens) and verbal:
            nxt = tokens[j + 1]
            kind, sub, lemma, surface = nxt["pos"][0], nxt["pos"][1], nxt["lemma"], nxt["surface"]
            if not nxt["word"]:
                break
            if kind == "動詞" and (surface in FUSED or lemma in FUSED) and sub == "非自立":
                forms.append(FUSED.get(lemma) or FUSED[surface])
            elif kind == "動詞" and lemma in ("とく", "どく", "とける", "どける") and tokens[j]["form"] == "連用タ接続":
                forms.append("oku")
            elif kind == "動詞" and sub == "接尾" and lemma in ("れる", "られる"):
                forms.append("passive")
            elif kind == "動詞" and sub == "接尾" and lemma in ("せる", "させる", "す"):
                forms.append("causative")
            elif kind == "動詞" and sub == "接尾" and lemma == "がる":
                forms.append("garu")
            elif kind == "動詞" and lemma in AFTER_STEM and tokens[j]["form"].startswith("連用"):
                forms.append(AFTER_STEM[lemma])
            elif nxt["form"] == "ガル接続" and surface == "た":
                break  # 帰るたあ言った: = とは
            elif kind == "助詞" and surface in ("て", "で") and is_(j + 2, "っ") and tokens[j + 2]["lemma"] == "く":
                forms.append("iku")  # 持ってって = 持って行って
                j += 1
            elif kind == "助動詞" and lemma == "た":
                forms += ["tara"] if nxt["form"] == "仮定形" else ["past", "darou"] if nxt["form"] == "未然形" else ["past"]  # 言ったろ
            elif kind == "助動詞" and lemma in ("ない", "ぬ", "ん") and spells(OBLIGATION, j + 1):
                forms.append("must")  # 行かなければならない, 捜さなくてはいけません, 帰らなきゃ
                j += spells(OBLIGATION, j + 1)
                break
            elif kind == "助動詞" and lemma in ("ない", "ぬ", "ん"):
                forms.append("zu" if surface in ("ず", "ずに") else "slang_nai" if surface in ("ねえ", "ねぇ") else "neg")
            elif kind == "助動詞" and lemma == "ます":
                forms.append("polite")
            elif kind == "助動詞" and lemma == "たい":
                forms.append("want")
            elif kind == "助動詞" and lemma == "まい":
                forms.append("mai")
            elif kind == "助動詞" and lemma == "う" and (forms[-1:] == ["darou"] or tokens[j]["pos"][0] == "形容詞"):
                forms += [] if forms[-1:] == ["darou"] else ["darou"]    # 言ったろう, つらかろう: a guess, not an intention
            elif kind == "助動詞" and lemma in ("う", "よう"):
                if is_(j + 2, "と") and j + 3 < len(tokens) and tokens[j + 3]["lemma"] == "する":
                    forms.append("tosuru")  # 死のうとする
                    j += 2
                else:
                    forms.append("volitional")
            elif kind == "助動詞" and lemma == "らしい":
                break  # shown as its own piece of grammar
            elif kind == "助詞" and surface == "で" and forms[-1:] == ["neg"] and not is_(j + 2, "は", "も", "くれ", "ほしい", "ください", "下さい", "いる", "い", "おく", "おい"):
                forms[-1] = "naide"     # しゃべらないで！
            elif kind == "助詞" and surface in ("て", "で") and sub == "接続助詞":
                if j + 2 < len(tokens) and tokens[j + 2]["lemma"] in AFTER_TE and tokens[j + 2]["pos"][0] in ("動詞", "形容詞") and \
                        (tokens[j + 2]["pos"][1] == "非自立" or tokens[j + 2]["lemma"] in ("ほしい", "欲しい", "くれる", "もらう")):
                    j += 1
                    forms.append("kudasai" if tokens[j + 1]["surface"] in ("ください", "下さい") else AFTER_TE[tokens[j + 1]["lemma"]])
                elif is_(j + 2, "も") and is_(j + 3, "いい", "よい", "ええ", "かまわん", "構わん"):
                    forms.append("may")  # 残ってもいい
                    j += 3
                    break
                elif is_(j + 2, "も"):
                    forms.append("temo")
                    j += 1
                elif is_(j + 2, "は") and spells(PROHIBITION, j + 3):
                    forms.append("mustnot")
                    j += 2 + spells(PROHIBITION, j + 3)
                    break
                elif is_(j + 2, "は"):
                    forms.append("tewa")
                    j += 1
                elif j + 2 < len(tokens) and (tokens[j + 2]["pos"][0] == "助動詞" and tokens[j + 2]["lemma"] in ("ます", "ない", "た") or
                                              tokens[j + 2]["pos"][0] == "動詞" and tokens[j + 2]["lemma"] in ("やがる", "られる")):
                    forms.append("progress")    # 知ってます, 見てねえ, 住んでた, 言ってやがる: い is dropped
                else:
                    # 寝てんの? = 寝ているの?
                    forms.append("progress" if j + 2 < len(tokens) and tokens[j + 2]["surface"].startswith("ん") else "te")
                    j += 1
                    break
            elif kind == "助詞" and surface in ("ちゃ", "じゃ", "ちゃあ", "じゃあ") and sub == "接続助詞" and spells(PROHIBITION, j + 2):
                forms.append("mustnot")
                j += 1 + spells(PROHIBITION, j + 2)
                break
            elif kind == "助詞" and surface in ("ちゃ", "じゃ", "ちゃあ", "じゃあ") and sub == "接続助詞":
                forms.append("tewa")
            elif kind == "助詞" and surface == "ば":
                forms.append("ba")
            elif kind == "助詞" and surface in ("たり", "だり"):
                forms.append("tari")
            elif kind == "助詞" and surface == "ながら":
                forms.append("nagara")
            elif kind == "名詞" and sub == "接尾" and surface == "そう":
                forms.append("sou")
            elif kind == "名詞" and sub == "接尾" and surface in ("方", "かた") and tokens[j]["form"] == "連用形":
                forms.append("way")  # 光り方
                nxt["reading"] = "かた"
                j += 1
                break
            elif kind == "名詞" and sub == "接尾" and surface == "さ" and tokens[j]["pos"][0] == "形容詞":
                forms.append("sa")
                j += 1
                break
            elif kind == "助動詞" and lemma == "だ" and surface == "なら" and forms and forms[-1] == "past" and is_(j + 2, "ば"):
                forms[-1:] = ["tara"]  # …たならば
                j += 1
            else:
                break
            j += 1
            forms_last = tokens[j]
            if forms_last["form"].startswith("命令") and forms and forms[-1] not in ("kudasai", "nasai"):
                forms.append("imperative")
        # A drawn-out vowel belongs to the word (待てー).
        while j + 1 < len(tokens) and re.fullmatch(r"[ーぁぃぅぇぉっッ]+", tokens[j + 1]["surface"]):
            j += 1
        return j

    @staticmethod
    def fixed_run(tokens, i):
        """おぬし, なーに, えーっと: known words that Janome cuts into pieces. Returns the last token."""
        for j in range(min(len(tokens) - 1, i + 4), i, -1):
            surface = "".join(t["surface"] for t in tokens[i:j + 1])
            if len(surface) >= 3 and surface in FIXED and KANA_ONLY.match(surface):
                return j
        return None

    def grammar(self, tokens, i):
        if tokens[i]["surface"] in FIXED and (i == 0 or not tokens[i - 1]["word"]) and tokens[i]["pos"][0] not in ("助詞", "助動詞"):
            return None
        inside = i > 0 and tokens[i - 1]["word"]
        if tokens[i]["pos"][0] == "動詞" and tokens[i]["surface"] == "なら":
            return None         # 自由にならない: なる, not "if"
        if inside and re.fullmatch("よおー*", tokens[i]["surface"]):
            return i, "よ"       # 情けねえよお
        if tokens[i]["pos"][0] not in ("助詞", "助動詞") and tokens[i]["pos"][1] not in ("非自立", "接尾", "副詞可能") and \
                tokens[i]["surface"] not in ("じゃん", "だって", "でしょ", "だろ", "んじゃ", "かも", "けん", "べ", "だべ", "もん") and \
                not (inside and tokens[i]["surface"] in ("とこ", "だい")):
            return None
        if tokens[i]["pos"][1] == "接尾" and (i == 0 or not tokens[i - 1]["word"]):
            return None
        for j in range(min(len(tokens) - 1, i + 6), i - 1, -1):
            if not all(t["word"] for t in tokens[i:j + 1]):
                continue
            surface = "".join(t["surface"] for t in tokens[i:j + 1])
            if surface in GRAMMAR:
                return j, surface
        drawn = re.sub(r"[ーぁぃぅぇぉっ～]+$", "", tokens[i]["surface"])      # よー, ねー
        return (i, drawn) if tokens[i]["pos"][0] == "助詞" and drawn in GRAMMAR else None

    @staticmethod
    def particle(tokens, key):
        """A piece of grammar as a word of the line; key: how GRAMMAR spells it."""
        kind = tokens[0]["pos"]
        english, russian = ROLES.get((key, kind[1])) or ROLES.get((key, kind[0])) or GRAMMAR[key]
        surface = "".join(t["surface"] for t in tokens)
        return {"surface": surface, "kind": "grammar", "lemma": key, "reading": surface, "forms": [], "kanji": "",
                "parts": [[t["surface"], t["reading"]] for t in tokens], "en": [english], "ru": [russian], "pos": ["grammar", "грамматика"]}

    def cry(self, token, inside):
        """うっ, ひっ, おおっ (see repair): a word only when it is known as a cry, otherwise just a sound."""
        bare = re.sub(r"[ーっッ～ぁぃぅぇぉ]+$", "", token["surface"])
        if inside and bare and bare in "かなねよさぞぜわの":
            return self.particle([token], bare)     # 来るのかっ, いいなっ
        word = self.describe([token], [], token["surface"], "int")
        return word if word.get("fixed") or word["pos"][0] == "interjection" else {"surface": token["surface"], "kind": "text", "parts": [[token["surface"], ""]]}

    # --- lookup --------------------------------------------------------------------------
    def resolve(self, lemma, reading, pos, surface="", ichidan=None):
        """(entry, form that matched, extra form label) for a dictionary form, with colloquial fallbacks."""
        tried = [(lemma, "")]
        for key in (surface, lemma):
            if key in VARIANTS:
                tried.insert(0, (VARIANTS[key], ""))
            if key in SLANG:
                tried.insert(0, (SLANG[key], ""))
        if lemma[-2:-1] in GODAN and lemma.endswith("る"):
            tried.append((lemma[:-2] + GODAN[lemma[-2]], "potential"))
        if re.search(r"[ァ-ヶ]", lemma):
            tried.append((hiragana(lemma), ""))
        plain = re.sub(r"[ーぁぃぅぇぉっッ～]+$", "", lemma)
        if plain and plain != lemma:
            tried += [(plain, ""), (hiragana(plain), "")]
        if lemma.endswith(("ねえ", "ねぇ")):
            tried.append((lemma[:-2] + "ない", ""))
        if surface and surface != lemma:
            tried.append((surface, ""))
        if len(lemma) > 1 and lemma[0] in "おご御" and (KANJI.search(lemma[1:]) or len(lemma) > 3):
            tried.append((lemma[1:], ""))
        for form, label in tried:
            found = self.dictionary.find(form, reading if form == lemma else "", pos, ichidan if form == lemma else None)
            if found:
                return found[0], form, label
        return None, lemma, ""

    def describe(self, tokens, forms, lemma, pos):
        """Everything known about one word: its entry, reading, form."""
        surface = "".join(t["surface"] for t in tokens)
        word = self.explain(tokens, forms, lemma, pos, surface)
        role = FIXED_ROLES.get((surface, tokens[0]["pos"][1]))
        if role:
            word["fixed"] = list(role)
            return word
        needed = word["lemma"] == "いる" and tokens[0]["ichidan"] is False       # いらない: 要る
        fixed = (FIXED.get(surface) if not tokens[0].get("glued") else None) or (FIXED.get(word["lemma"]) if not forms else None) or (BASIC.get(word["lemma"]) if not needed else None)
        if fixed:
            word["fixed"] = list(fixed)
            if word["lemma"] in BASIC:
                word["kanji"] = ""
            if surface in FIXED:
                word.update(lemma=surface, kanji="", forms=[])
            word["reading"] = "".join(t["reading"] for t in tokens) if surface in FIXED else word["reading"]
        return word

    def explain(self, tokens, forms, lemma, pos, surface):
        head = tokens[0]
        dictionary_reading = head["reading"] if len(tokens) == 1 and head["lemma"] == head["surface"] else ""
        hint = dictionary_reading or (self.dictionary_form(head) if pos in ("verb", "adj") and lemma == head["lemma"] else "")
        entry, matched, label = self.resolve(lemma, hint, pos, surface, head["ichidan"])
        if pos == "verb" and not forms and re.sub(r"[ーっッ～ぁぃぅぇぉ]+$", "", surface) == lemma[:-1]:
            # 離せ！ Janome sees 離せる "can let go", but that never ends in 離せ: it is a command.
            if label == "potential":
                label = "imperative"
            elif entry and any(gloss.startswith(("to be able to", "to be possible to")) for sense in entry["senses"][:2] for gloss in sense["en"]):
                plain, form, _ = self.resolve(lemma[:-2] + GODAN.get(lemma[-2:-1], ""), "", pos, "", False)
                if plain and any(code.startswith("v5") for sense in plain["senses"] for code in sense["pos"]):
                    entry, matched, label = plain, form, "imperative"
        if label:
            forms.insert(0, label)
        word = {"surface": surface, "lemma": matched if entry else lemma, "forms": forms, "kind": "word",
                "parts": [[t["surface"], t["reading"]] for t in tokens]}
        if not entry:
            unknown = ["name?", "имя или название"] if head["pos"][1] == "固有名詞" or re.fullmatch(r"[ァ-ヶー・･]+", surface) else ["", ""]
            word.update(reading=hiragana("".join(p[1] for p in word["parts"])), en=[], ru=[], pos=unknown, kanji="")
            return word
        readings = [k for k in entry["kana"] if not k[3] or matched in k[3]] or entry["kana"]
        exact = next((k[0] for k in readings if hiragana(k[0]) == hiragana(dictionary_reading)), "") if dictionary_reading else ""
        main = readings[0][0]
        # Janome reads 剥がす as へがす: for verbs and adjectives the usual reading of the same entry wins.
        if pos in ("verb", "adj") and exact and exact != main and not head["typed"] and readings[0][1] > 0:
            stem = lambda text: hiragana(text)
            if stem(exact)[-1:] == stem(main)[-1:]:
                self.reread(word, head, matched, main)
                exact = main
        word["reading"] = matched if KANA_ONLY.match(matched) else hiragana(exact or main)
        if pos in ("verb", "adj") and not exact and not KANA_ONLY.match(matched) and not head["typed"] and matched != "来る":     # 来た is きた, 来ない こない
            self.check_stem(word, head, matched, readings)
        # A word written in kana: show the usual kanji too, it helps to recognise it later.
        kanji = next((k[0] for k in entry["kanji"] if not k[2]), "")
        word["kanji"] = kanji if KANA_ONLY.match(matched) and kanji and len(matched) > 1 else ""
        first = next((s for s in entry["senses"] if s["pos"]), entry["senses"][0])
        codes = first["pos"]
        if pos == "verb":
            codes = [c for c in codes if c.startswith("v") and c not in ("vt", "vi")] or codes
        names = next(((en, ru) for code, en, ru in POS if codes and codes[0].startswith(code)), ("", ""))
        word["pos"] = list(names)
        word["en"] = english_senses(entry, matched)
        word["ru"] = russian_glosses(entry)
        return word

    @staticmethod
    def dictionary_reading(word):
        """Reading of the dictionary form, whatever form the line has."""
        return hiragana(word["lemma"]) if KANA_ONLY.match(word["lemma"]) else word["reading"]

    @staticmethod
    def dictionary_form(head):
        """How the dictionary form is read, judging by the form in the line: 潜っ/もぐっ -> もぐる. "" when it cannot be told."""
        lemma = head["lemma"]
        okurigana = re.search(r"[\u3040-\u309f]*$", lemma).group()
        stem, rest = lemma[:len(lemma) - len(okurigana)], hiragana(head["surface"][len(lemma) - len(okurigana):])
        if not stem or not okurigana or not head["surface"].startswith(stem) or not head["reading"].endswith(rest):
            return ""
        return head["reading"][:len(head["reading"]) - len(rest)] + okurigana

    @staticmethod
    def reread(word, head, lemma, reading):
        """Give the first morpheme the stem of `reading` instead of the one Janome chose."""
        okurigana = re.search(r"[\u3040-\u309f]*$", lemma).group()
        stem = lemma[:len(lemma) - len(okurigana)]
        if stem and head["surface"].startswith(stem) and hiragana(reading).endswith(okurigana):
            word["parts"][0][1] = hiragana(reading)[:len(reading) - len(okurigana)] + hiragana(head["surface"][len(stem):])

    def check_stem(self, word, head, lemma, readings):
        """Inflected verb: keep Janome's reading if the entry knows it, otherwise use the usual one."""
        okurigana = re.search(r"[\u3040-\u309f]*$", lemma).group()
        stem = lemma[:len(lemma) - len(okurigana)]
        if not stem or not head["surface"].startswith(stem):
            return
        rest = hiragana(head["surface"][len(stem):])
        spoken = head["reading"][:len(head["reading"]) - len(rest)] if rest and head["reading"].endswith(rest) else head["reading"]
        for reading, common, rare, _ in readings:
            base = hiragana(reading)
            if base.endswith(okurigana) and base[:len(base) - len(okurigana)] == spoken:
                if reading == readings[0][0] or not readings[0][1]:
                    word["reading"] = base
                    return
        self.reread(word, head, lemma, readings[0][0])

    # --- the line ------------------------------------------------------------------------
    def rows(self, text, names=()):
        """The rows of a whole subtitle, each a list of words."""
        note = sound_note(text)
        return [self.line(row, names, note) for row in text.split("\n")]

    @lru_cache(maxsize=2048)
    def line(self, text, names=(), note=False):
        """Words and the text between them, in order. names: ((japanese, spelling), …) of characters and places.
        note: what is in the brackets is the line itself (sound_note), not who speaks."""
        clean, marks = inline_readings(text)
        tokens = self.morphemes(clean, marks)
        known = {ja: spelling for ja, spelling in names}
        speakers = [(m.start(), m.end()) for m in SPEAKER.finditer(clean)] if not note else []
        result, i = [], 0
        while i < len(tokens):
            token = tokens[i]
            inside = next((s for s in speakers if s[0] <= token["start"] < s[1]), None)
            if inside:
                j = i
                while j + 1 < len(tokens) and tokens[j + 1]["start"] < inside[1]:
                    j += 1
                surface = clean[token["start"]:tokens[j]["end"]]
                result.append({"surface": surface, "kind": "label", "parts": [[surface, ""]]})
                i = j + 1
                continue
            if not token["word"]:
                result.append({"surface": token["surface"], "kind": "text", "parts": [[token["surface"], ""]]})
                i += 1
                continue
            name = max((ja for ja in known if clean.startswith(ja, token["start"])), key=len, default="")
            if name:
                j = i
                while tokens[j]["end"] < token["start"] + len(name) and j + 1 < len(tokens):
                    j += 1
                if tokens[j]["end"] == token["start"] + len(name):
                    parts = [[t["surface"], t["reading"]] for t in tokens[i:j + 1]]
                    result.append({"surface": name, "kind": "name", "lemma": name, "reading": "".join(p[1] for p in parts), "parts": parts,
                                   "forms": [], "en": [], "ru": [], "pos": ["name", "имя"], "spelling": known[name], "kanji": ""})
                    i = j + 1
                    continue
            if token["pos"][1] == "数" and re.fullmatch(r"[0-9０-９,.，．]+", token["surface"]):
                result.append({"surface": token["surface"], "kind": "text", "parts": [[token["surface"], ""]]})
                i += 1
                continue
            if token["pos"][1] == "固有名詞" and token["pos"][2] == "人名" and re.fullmatch(r"[\u3400-\u9fff々]{2,}", token["surface"]):
                # 島田 before a given name is a surname, not the hairdo of the dictionary.
                result.append({"surface": token["surface"], "kind": "name", "lemma": token["surface"], "reading": token["reading"], "forms": [], "en": [], "ru": [],
                               "parts": [[token["surface"], token["reading"]]], "pos": ["name", "имя"], "spelling": "", "kanji": ""})
                i += 1
                continue
            # ち… 違う: a stutter, not the verb 散る.
            following = next((t for t in tokens[i + 1:i + 5] if t["word"]), None)
            if (i + 1 < len(tokens) and (re.match(r"[…‥、っッ]", tokens[i + 1]["surface"]) or
                    token["surface"][-1] in "っッ" and not tokens[i + 1]["word"]) and len(token["surface"]) <= 2 and following and
                    KANA_ONLY.match(token["surface"]) and token["pos"][0] not in ("感動詞",) and
                    hiragana(following["reading"]).startswith(hiragana(token["surface"])[:1]) and following["surface"] != token["surface"]):
                result.append({"surface": token["surface"], "kind": "text", "parts": [[token["surface"], ""]]})
                i += 1
                continue
            run = self.fixed_run(tokens, i) if i == 0 or not tokens[i - 1]["word"] or token["pos"][0] in ("名詞", "接頭詞") else None
            if run is not None:
                merged = {**token, "surface": clean[token["start"]:tokens[run]["end"]], "end": tokens[run]["end"], "form": "*", "ichidan": None, "pos": ["感動詞", "*", "*", "*"]}
                merged.update(lemma=merged["surface"], reading=hiragana(merged["surface"]))
                result.append(self.describe([merged], [], merged["surface"], ""))
                i = run + 1
                continue
            if token.get("cry"):
                result.append(self.cry(token, i > 0 and tokens[i - 1]["word"]))
                i += 1
                continue
            command = COMMANDS.get(token["surface"])
            if token["surface"] in COMMANDS_ALONE and (i == 0 or not tokens[i - 1]["word"] or tokens[i - 1]["pos"][0] == "助詞" and tokens[i - 1]["surface"] != "を"):
                command = COMMANDS_ALONE[token["surface"]]
            if command and (i + 1 >= len(tokens) or not tokens[i + 1]["word"] or re.fullmatch("よ.*|や|と|って", tokens[i + 1]["surface"]) and tokens[i + 1]["pos"][0] == "助詞"):
                lemma, form = command
                spoken = {"立て": "たて"}.get(token["surface"], token["reading"])     # not だて, as in 二階立て
                result.append(self.describe([{**token, "lemma": lemma, "reading": spoken}], [form], lemma, "verb"))
                i += 1
                continue
            piece = self.grammar(tokens, i)
            if piece:
                j, key = piece
                result.append(self.particle(tokens[i:j + 1], key))
                i = j + 1
                continue
            j, forms = i, []
            found = self.expression(tokens, i)
            if found:
                j, lemma = found
                last = tokens[j]
                verbal = last["pos"][0] in ("動詞", "形容詞") or (last["pos"][0] == "助動詞" and last["lemma"] == "ない")
                pos = ""
            else:
                lemma = token["lemma"]
                if lemma == "降りる" and result and any(w["surface"] in ("雨", "雪") for w in result[-3:]):
                    lemma = "降る"
                pos = {"動詞": "verb", "形容詞": "adj", "名詞": "noun", "副詞": "adv"}.get(token["pos"][0], "")
                verbal = token["pos"][0] in ("動詞", "形容詞")
                if token["pos"][0] == "助動詞" and lemma in ("ある", "ござる"):
                    pos, verbal = "verb", True      # もんじゃありません
                if token["pos"][0] == "接頭詞" and i + 1 < len(tokens) and tokens[i + 1]["word"]:
                    j, lemma = i + 1, token["surface"] + tokens[i + 1]["lemma"]  # ぶっ+飛ぶ, お+金
                    verbal = tokens[j]["pos"][0] in ("動詞", "形容詞")
                    pos = "verb" if tokens[j]["pos"][0] == "動詞" else pos
                elif token["pos"][0] == "名詞" and token["pos"][1] in ("サ変接続", "一般") and i + 1 < len(tokens) and tokens[i + 1]["lemma"] in ("する", "できる") \
                        and tokens[i + 1]["pos"][0] == "動詞":
                    j, verbal = i + 1, True
                    forms.append("suru" if tokens[j]["lemma"] == "する" else "potential")
            # 汚え = 汚い, すげえ = すごい: a rough pronunciation of the adjective.
            if not found and token["pos"][0] == "形容詞" and i + 1 < len(tokens) and re.fullmatch(r"[えぇ]+[ーっッ]*", tokens[i + 1]["surface"]):
                j, verbal = i + 1, False
                forms.append("rough")
            elif not found and SLANG.get(token["surface"], token["surface"]) != token["surface"] and \
                    (token["surface"] not in FIXED or i > 0 and tokens[i - 1]["word"]):
                lemma, pos, verbal = SLANG[token["surface"]], "adj", False
                forms.append("rough")
            if verbal and tokens[j]["form"].startswith("命令") and not (found and lemma == clean[token["start"]:tokens[j]["end"]]):
                forms.append("imperative")
            end = self.tail(tokens, j, forms, verbal)
            if end == j and verbal and tokens[j]["pos"][0] == "形容詞" and tokens[j]["form"] == "連用テ接続" and not forms:
                forms.append("adverb")
            word = self.describe(tokens[i:end + 1], forms, lemma, pos)
            if not word.get("fixed") and (re.fullmatch(r"[ーっッ～ぁぃぅぇぉァィゥェォ]+", word["surface"]) or
                                          KANA_ONLY.match(word["surface"]) and min(len(word["surface"]), len(word["lemma"])) == 1):
                word = {"surface": word["surface"], "kind": "text", "parts": [[word["surface"], ""]]}  # う… うが…: a moan
            result.append(word)
            i = end + 1
        return result


def form_notes(forms, russian):
    return [FORMS[f][1 if russian else 0] for f in forms if f in FORMS]


if __name__ == "__main__":
    import sys
    from janome.tokenizer import Tokenizer
    from pykakasi import kakasi
    converter = kakasi()
    words = Words(Tokenizer().tokenize, lambda text: "".join(p["hira"] for p in converter.convert(text)),
                  Dictionary(Path(__file__).resolve().parent.parent / "runtime/dictionary/jmdict.sqlite"))
    for argument in sys.argv[1:] or sys.stdin.read().splitlines():
        print(argument)
        for w in words.line(argument):
            if w["kind"] in ("text",):
                continue
            if w["kind"] == "label":
                print("    [label]", w["surface"])
                continue
            print("   ", w["surface"], "".join(p[1] or p[0] for p in w["parts"]), "→", w["lemma"], f'【{w["reading"]}】', w.get("kanji", ""), w["pos"][1], "|",
                  "; ".join(form_notes(w["forms"], True)), "|", " / ".join(w["ru"][:3]), "|", " / ".join(w["en"][:2]))
