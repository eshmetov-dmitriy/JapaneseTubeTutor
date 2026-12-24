// Japanese Tube Tutor 0.13.0 for mpv: own Japanese subtitle renderer (furigana, word card, line breakdown,
// translation), study controls, subtitle sync and Anki mining. Words, meanings and translations come from
// the local bridge (scripts/jtt_lines.py), which prepares the next lines while the video plays.
(function () {
    var options = { enabled: true, "target-lang": "en", "romaji-size": 22, "romaji-gap": 10,
        "hover-pause": true, "auto-pause": false, "project-dir": "~/Projects/JapaneseTubeTutor",
        "anki-dir": "~/Documents/JapaneseTubeTutor-Anki", bridge: "http://127.0.0.1:18138", "ui-lang": "ru",
        font: "Noto Sans CJK JP Medium", "line-box": false, context: true, mode: false };
    mp.options.read_options(options, "japanese-tube-tutor");
    var utils = mp.utils;
    var api = options.bridge;
    var auth = "Authorization: Bearer jtt-reading-local-v1";
    var helpOverlay = mp.create_osd_overlay("ass-events"), helpTimer = null;
    // info: the bridge's answer for the line on the screen (words, meanings, translations).
    var current = "", info = null, selected = null, serial = 0, waiting = {};
    var cache = {}, cacheKeys = [];
    var hoverPaused = false, hoverLeaveTimer = null;
    var autoPauseTimer = null, pausedFor = "";
    // "" = the best there is (people's subtitles in my language, else the model), "model", "off",
    // otherwise the language of a subtitle track.
    var translationLanguage = "";
    // The line translation is hidden until asked for (訳 button / Ctrl+↑), only for that line;
    // translationAlways (Alt+Shift+V) shows it under every line. The breakdown (語 / Alt+W) lists the words.
    // The study mode (Ctrl+J) is off when mpv starts: only then do the local models run. Without it Japanese lines
    // still have furigana and people's translations, and videos in other languages never touch a model.
    var studying = false;
    // wantedFor: the line whose translation was asked for by hand; for it the model may be started.
    var translationAlways = false, revealedFor = null, wantedFor = null, breakdownFor = null, breakdownPaused = false;
    var statePath = expand("~~state/japanese-tube-tutor.json");

    function expand(path) {
        try { return mp.command_native(["expand-path", path]) || path; } catch (_) { return path; }
    }
    function japanese(text) {
        text = text || "";
        for (var i = 0; i < text.length; i++) {
            var code = text.charCodeAt(i);
            if ((code >= 0x3040 && code <= 0x30ff) || (code >= 0x3400 && code <= 0x9fff)) return true;
        }
        return false;
    }
    // Interface language (messages, help) is separate from the translation language.
    function ru() { return options["ui-lang"] !== "en"; }
    function say(english, russian, seconds) { mp.osd_message(ru() ? russian : english, seconds || 3); }
    function onOff(value) { return value ? (ru() ? "вкл" : "on") : (ru() ? "выкл" : "off"); }

    // eng, en-US, eng-Honorifics -> en: the bridge and the settings use two letters.
    function shortLanguage(code) {
        code = String(code || "").toLowerCase();
        if (code === "off" || code === "model" || code.charAt(0) === "#") return code;
        code = code.split(/[-_]/)[0];
        return { eng: "en", rus: "ru", jpn: "ja", jp: "ja", ger: "de", deu: "de", fre: "fr", fra: "fr", spa: "es", ita: "it", por: "pt",
            pol: "pl", ukr: "uk", chi: "zh", zho: "zh", kor: "ko", vie: "vi" }[code] || code;
    }

    // Settings survive restarts of mpv.
    function loadState() {
        try {
            var saved = JSON.parse(utils.read_file(statePath));
            ["enabled", "hover-pause", "auto-pause"].forEach(function (key) {
                if (typeof saved[key] === "boolean") options[key] = saved[key];
            });
            if (saved["target-lang"] === "en" || saved["target-lang"] === "ru") options["target-lang"] = saved["target-lang"];
            if (typeof saved.translationLanguage === "string") translationLanguage = shortLanguage(saved.translationLanguage);
            if (typeof saved.translationAlways === "boolean") translationAlways = saved.translationAlways;
        } catch (_) {}
    }
    function saveState() {
        try {
            // "#3" is the third track of this very file, not a language.
            utils.write_file("file://" + statePath, JSON.stringify({ enabled: options.enabled, "target-lang": options["target-lang"],
                "hover-pause": options["hover-pause"], "auto-pause": options["auto-pause"],
                translationLanguage: translationLanguage.charAt(0) === "#" ? "" : translationLanguage, translationAlways: translationAlways }));
        } catch (_) {}
    }
    function shareState() {
        mp.set_property_bool("user-data/jtt-romaji-enabled", options.enabled);
        mp.set_property_native("user-data/jtt-target-language", options["target-lang"]);
    }

    function request(endpoint, payload, callback, seconds) {
        mp.command_native_async({ name: "subprocess", args: ["curl", "--silent", "--show-error", "--fail", "--max-time", String(seconds || 5),
            "-H", auth, "-H", "Content-Type: application/json", "--data-binary", "@-", api + endpoint],
            stdin_data: JSON.stringify(payload), capture_stdout: true, capture_stderr: true }, function (success, result) {
            if (!success || !result || result.status !== 0) return callback(null);
            try { callback(JSON.parse(result.stdout)); } catch (_) { callback(null); }
        });
    }
    function run(args, callback) {
        mp.command_native_async({ name: "subprocess", args: args, playback_only: false,
            capture_stdout: true, capture_stderr: true }, function (success, result) {
            callback(success && result && result.status === 0, result || {});
        });
    }
    function escapeAss(text) {
        return String(text).replace(/\\/g, "\\\uFEFF").replace(/\{/g, "\\{").replace(/\}/g, "\\}").replace(/\n/g, "\\N");
    }
    function render() { scheduleRender(); }
    function lineKey() { return options["target-lang"] + "|" + (mp.get_property_number("sub-start") || 0) + "|" + current; }
    function show(result) {
        info = result;
        mp.commandv("script-message", "jtt-sync-subtitles");
        if (wantedFor === lineKey() && onlyModelCan()) setStudying(true, true);
        render();
    }
    function subtitleChanged(_, text) {
        current = text || "";
        revealedFor = null;
        wantedFor = null;
        if (breakdownFor !== null) closeBreakdown();
        selected = null;
        card = null;
        serial += 1;
        waiting = {};
        if (hovered >= 0) { hovered = -1; hoverLeave(); }
        if (!japanese(current)) { show(null); return; }
        // A track without a language that turns out to be Japanese.
        if (!story.opened) openStory();
        rememberLine();
        show(cache[lineKey()] || null);
        askLine("");
    }
    // wait: "" = what is ready now; "line" / "words" = answer when the model has done that part.
    function askLine(wait) {
        if (waiting[wait]) return;
        waiting[wait] = true;
        var asked = serial, key = lineKey(), line = current;
        request("/line", { key: story.key, time: mp.get_property_number("sub-start") || 0, line: line, targetLanguage: options["target-lang"],
            delay: mp.get_property_number("sub-delay", 0) || 0, wait: wait, prepare: studying, source: translationLanguage === "model" ? "model" : "auto" }, function (result) {
            if (asked === serial) waiting[wait] = false;
            if (!result || !result.ok || result.line !== line) {
                if (asked !== serial) return;
                failed[wait] = key;
                render();
                // The service is starting or busy: the line must not stay without furigana.
                if (!wait && retries < 8) { retries += 1; setTimeout(function () { if (asked === serial) askLine(""); }, 1000); }
                return;
            }
            retries = 0;
            if (result.tracks) story.tracks = result.tracks;
            if (result.error) failed[wait] = key;
            if (!cache[key]) { cacheKeys.push(key); if (cacheKeys.length > 200) delete cache[cacheKeys.shift()]; }
            cache[key] = result;
            if (asked !== serial) return;
            show(result);
            if (hovered >= 0) fillCard(hovered);
            // The subtitle file is still being read: its translations appear in a second or two.
            if (result.loading) setTimeout(function () { if (asked === serial) askLine(""); }, 700);
        }, wait ? 45 : 5);
    }
    var failed = {}, retries = 0;

    // =====================================================================================
    // Japanese subtitle renderer (0.10). The whole line is drawn as ONE text run, so kana and
    // kanji keep their natural spacing; furigana, hover zones and highlights are placed from
    // libass measurements of line prefixes (compute_bounds), not from per-word boxes.
    // =====================================================================================
    var view = mp.create_osd_overlay("ass-events");
    var meter = mp.create_osd_overlay("ass-events");
    meter.compute_bounds = true;
    meter.hidden = true;
    var measured = {}, measuredCount = 0;
    var layout = null, hovered = -1, card = null, cardSerial = 0, cardTimer = null;
    var renderQueued = false, weHidNative = false;

    function color(rgb) { return "&H" + rgb.slice(4, 6) + rgb.slice(2, 4) + rgb.slice(0, 2) + "&"; }
    var C = { text: color("FFFFFF"), ruby: color("FFE89E"), hover: color("FFE07F"), phrase: color("80D4FF"),
        head: color("FFE67F"), body: color("F2F2F5"), muted: color("A8A8B4"), warm: color("FFF0CF"), outline: color("000000"), box: color("111218"),
        button: color("2A2C38"), buttonHot: color("3B4A66") };

    function screen() {
        var d = mp.get_property_native("osd-dimensions", {}) || {};
        return { w: d.w > 0 ? d.w : 1280, h: d.h > 0 ? d.h : 720 };
    }
    function subSize(s) {
        return Math.max(14, Math.round((mp.get_property_number("sub-font-size", 38) || 38) *
            (mp.get_property_number("sub-scale", 1) || 1) * s.h / 720));
    }
    // Ink bounds of a text run drawn with \an7 at (0,0); cached per size/text.
    function measure(text, size, s) {
        if (!text) return { x0: 0, x1: 0, y0: 0, y1: 0 };
        var key = s.w + "x" + s.h + "|" + size + "|" + text;
        if (measured[key]) return measured[key];
        meter.res_x = s.w;
        meter.res_y = s.h;
        meter.data = "{\\an7\\pos(0,0)\\fn" + options.font + "\\fs" + size + "\\bord0\\shad0}" + escapeAss(text);
        var bounds = meter.update();
        var result = bounds && bounds.x1 !== undefined ? { x0: bounds.x0, x1: bounds.x1, y0: bounds.y0, y1: bounds.y1 } : { x0: 0, x1: 0, y0: 0, y1: 0 };
        if (++measuredCount > 4000) { measured = {}; measuredCount = 0; }
        measured[key] = result;
        return result;
    }
    function kanji(text) {
        for (var i = 0; i < text.length; i++) { var code = text.charCodeAt(i); if (code >= 0x3400 && code <= 0x9fff) return true; }
        return false;
    }
    function isKanjiChar(character) { var code = character.charCodeAt(0); return code >= 0x3400 && code <= 0x9fff; }
    // Furigana only over the kanji part: 知っ/しっ → し over 知; お茶/おちゃ → ちゃ over 茶.
    function rubyParts(surface, reading) {
        var prefix = 0, suffix = 0;
        while (prefix < surface.length && prefix < reading.length && surface[prefix] === reading[prefix] && !isKanjiChar(surface[prefix])) prefix++;
        while (suffix < surface.length - prefix && suffix < reading.length - prefix &&
            surface[surface.length - 1 - suffix] === reading[reading.length - 1 - suffix] && !isKanjiChar(surface[surface.length - 1 - suffix])) suffix++;
        return { prefix: prefix, base: surface.slice(prefix, surface.length - suffix), ruby: reading.slice(prefix, reading.length - suffix) };
    }
    function roundedBox(x, y, w, h, radius, fill, alpha) {
        x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
        var r = Math.max(0, Math.min(Math.round(radius), Math.floor(Math.min(w, h) / 2)));
        return "{\\an7\\pos(" + x + "," + y + ")\\bord0\\shad0\\1c" + fill + "\\1a&H" + alpha + "&\\p1}" +
            "m " + r + " 0 l " + (w - r) + " 0 b " + w + " 0 " + w + " 0 " + w + " " + r + " l " + w + " " + (h - r) +
            " b " + w + " " + h + " " + w + " " + h + " " + (w - r) + " " + h + " l " + r + " " + h +
            " b 0 " + h + " 0 " + h + " 0 " + (h - r) + " l 0 " + r + " b 0 0 0 0 " + r + " 0{\\p0}";
    }
    // Greedy wrap for Latin/Cyrillic (by words) and Japanese (by characters).
    function wrap(text, size, maxWidth, s) {
        var lines = [];
        String(text || "").split("\n").forEach(function (paragraph) {
            var parts = /\s/.test(paragraph) ? paragraph.split(/(\s+)/) : paragraph.split("");
            var line = "";
            parts.forEach(function (part) {
                var candidate = line + part;
                if (line.trim() && measure(candidate.trim(), size, s).x1 > maxWidth) {
                    lines.push(line.trim());
                    line = part.trim() ? part : "";
                } else line = candidate;
            });
            if (line.trim()) lines.push(line.trim());
        });
        return lines;
    }

    // --- Story context: the whole subtitle file analysed in the background (scripts/jtt_context.py) --
    // Subtitle tracks made by people in other languages go to the bridge too: the one in my language is the
    // translation of the line, the others help the model. Nothing said later is ever used.
    var story = { key: "", status: null };
    function absolute(path) {
        return !path || path.charAt(0) === "/" || /^[a-z][a-z0-9+.-]*:\/\//i.test(path) ? path : utils.join_path(mp.get_property("working-directory", ""), path);
    }
    function trackSource(track) {
        if (!track) return null;
        if (track.external) {
            var file = absolute(track["external-filename"] || "");
            return file && file.charAt(0) === "/" ? { path: file, track: -1 } : null;
        }
        var video = localPath();
        return video && track["ff-index"] !== undefined ? { path: video, track: track["ff-index"] } : null;
    }
    function referenceTracks() {
        var rank = function (track) {
            var language = shortLanguage(track.lang);
            return language === options["target-lang"] ? 0 : language === "en" ? 1 : language === "ru" ? 2 : 3;
        };
        // Picture subtitles (PGS, DVD) have no text. Forced tracks hold only the signs, and so do "Signs & Songs",
        // but not "Full subtitles + signs".
        var tracks = translationTracks().filter(function (track) {
            var title = (track.title || "").toLowerCase();
            return !/pgs|dvd|dvb|xsub/i.test(track.codec || "") && !track.forced &&
                (!/sign|song|надпис|форс|forced/.test(title) || /full|dialog|полн|диалог/.test(title));
        });
        // A file next to the video was put there on purpose, and it is read at once: the track of the same language
        // inside the video (often the reason for that file) is not needed.
        tracks = tracks.filter(function (track) {
            return track.external || !tracks.some(function (other) { return other.external && trackLanguage(other) === trackLanguage(track); });
        });
        return tracks.map(function (track, index) { return [rank(track), index, track]; })
            .sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (item) { return item[2]; }).slice(0, 4);
    }
    function japaneseTrack(track) {
        return shortLanguage(track.lang) === "ja" || (!track.lang && /\.ja(\.|$)|japanese/i.test(track["external-filename"] || track.title || ""));
    }
    function openStory() {
        story = { key: "", status: null };
        if (!options.context) return;
        var sid = mp.get_property_number("sid", -1), main = null;
        (mp.get_property_native("track-list", []) || []).forEach(function (track) { if (track.type === "sub" && track.id === sid) main = track; });
        if (!main || !(japaneseTrack(main) || japanese(current))) return;
        var source = trackSource(main);
        if (!source) return;
        var payload = { path: source.path, track: source.track, references: [] };
        referenceTracks().forEach(function (track) {
            var from = trackSource(track);
            if (from) payload.references.push({ path: from.path, track: from.track, lang: trackLanguage(track), name: niceName(track) });
        });
        var mine = story, attempts = 0;
        mine.opened = true;
        var send = function () {
            request("/context/open", payload, function (result) {
                if (story !== mine) return;
                if (!result || !result.ok) {
                    // The service is still starting. Without another try the whole film would go without people's translations.
                    if (++attempts < 15) setTimeout(function () { if (story === mine) send(); }, 2000);
                    return;
                }
                story.key = result.key;
                cache = {}; cacheKeys = [];
                applyTranslationSource(false);
                if (japanese(current)) { waiting = {}; askLine(""); }
            });
        };
        send();
    }
    function storyStatus() {
        var r = ru(), status = story.status;
        if (!options.context) return r ? "выкл (context=no)" : "off (context=no)";
        if (!story.key && !status) return r ? "нет японских субтитров локального файла" : "no Japanese subtitles of a local file";
        if (!status || status.loading) return r ? "читаю субтитры…" : "reading the subtitles…";
        if (status.error && !status.analysed) return (r ? "ошибка: " : "error: ") + status.error;
        if (!studying && !status.analysed && !status.complete) return r ? "разбор начнётся в режиме изучения (Ctrl+J)" : "analysed in the study mode (Ctrl+J)";
        var minutes = function (seconds) { return Math.round(seconds / 60); };
        var text = status.complete ? (r ? "разобран целиком" : "fully analysed") :
            (r ? "разобрано " + minutes(status.analysed) + " из " + minutes(status.duration) + " мин" : minutes(status.analysed) + " of " + minutes(status.duration) + " min analysed");
        return text + (status.referenceName ? (r ? " · сверка: " : " · checked against: ") + status.referenceName : "");
    }

    // --- Layout ----------------------------------------------------------------------------
    function buildLayout() {
        var s = screen(), size = subSize(s);
        // Until the bridge answers the line is one piece of plain text.
        var lines = info ? info.rows : current.split("\n").map(function (text) { return [{ surface: text, kind: "text", parts: [[text, ""]] }]; });
        var flat = [], rows = [], maxWidth = s.w * 0.9, rubySize = Math.max(10, Math.round(size * 0.5));
        lines.forEach(function (line) {
            var rowTokens = [];
            var flush = function () { if (rowTokens.length) rows.push({ tokens: rowTokens }); rowTokens = []; };
            line.forEach(function (token) {
                var text = rowTokens.map(function (index) { return flat[index].surface; }).join("") + token.surface;
                // Wrap before a word that does not fit; punctuation stays with the previous word.
                if (rowTokens.length && token.kind !== "text" && measure(text, size, s).x1 > maxWidth) flush();
                flat.push(token);
                rowTokens.push(flat.length - 1);
            });
            flush();
        });
        rows.forEach(function (row) {
            var prefix = "";
            row.text = row.tokens.map(function (index) { return flat[index].surface; }).join("");
            row.width = measure(row.text, size, s).x1;
            row.left = Math.round((s.w - row.width) / 2);
            row.ruby = [];
            row.spans = row.tokens.map(function (index) {
                var token = flat[index];
                var start = measure(prefix, size, s).x1;
                var end = measure(prefix + token.surface, size, s).x1;
                var inner = prefix;
                token.parts.forEach(function (piece) {
                    // Furigana over kanji, and over anything whose reading the subtitle itself gives (DISC(ディスク)).
                    if (options.enabled && piece[1] && piece[1] !== piece[0] && (kanji(piece[0]) || /[A-Za-z]/.test(piece[0]))) {
                        var part = rubyParts(piece[0], piece[1]);
                        if (part.base && part.ruby) {
                            var before = inner + piece[0].slice(0, part.prefix);
                            var baseEnd = measure(before + part.base, size, s).x1;
                            var first = measure(part.base[0], size, s);
                            var baseStart = measure(before + part.base[0], size, s).x1 - (first.x1 - first.x0);
                            var rubyInk = measure(part.ruby, rubySize, s);
                            row.ruby.push({ x: Math.round(row.left + (baseStart + baseEnd) / 2 - (rubyInk.x0 + rubyInk.x1) / 2), text: part.ruby, width: rubyInk.x1 });
                        }
                    }
                    inner += piece[0];
                });
                prefix += token.surface;
                return { index: index, x0: row.left + start, x1: row.left + Math.max(end, start + 1) };
            });
        });
        // Long readings of neighbouring kanji (日中: にち ちゅう) step aside instead of overlapping.
        rows.forEach(function (row) {
            for (var i = 1; i < row.ruby.length; i++) {
                var before = row.ruby[i - 1], overlap = before.x + before.width + rubySize * 0.15 - row.ruby[i].x;
                if (overlap > 0) { before.x -= Math.floor(overlap / 2); row.ruby[i].x += Math.ceil(overlap / 2); }
            }
        });
        // Vertical ink extents of Japanese glyphs for this size (relative to an \\an7 origin).
        var ink = measure("漢あ", size, s), rubyInk = measure("あか", rubySize, s);
        return { s: s, size: size, rubySize: rubySize, flat: flat, rows: rows, ink: ink, rubyInk: rubyInk };
    }

    // --- Translation of the line -----------------------------------------------------------
    function translationSource() { return translationLanguage === "off" ? "off" : secondaryTrack ? "track" : "bridge"; }
    function translationShown() {
        return translationSource() !== "off" && (translationAlways || revealedFor === current);
    }
    // What people have made of this line, null when they have not.
    function humanTranslation() {
        if (secondaryTrack) {
            var shown = (mp.get_property("secondary-sub-text", "") || "").replace(/\s*\n\s*/g, " ").trim();
            return shown ? { text: shown, by: trackName(secondaryTrack) } : null;
        }
        var human = translationLanguage !== "model" && info && (info.human || {})[translationLanguage || options["target-lang"]];
        return human ? { text: human.text, by: human.name } : null;
    }
    // A track chosen by hand (Alt+V) is shown as it is: where it is silent, so are we.
    function trackOnly() { return !!secondaryTrack && translationLanguage !== ""; }
    // Nobody has translated this line, the model has not either, and it is not running.
    function onlyModelCan() {
        return !studying && !!info && !info.loading && !trackOnly() && !humanTranslation() && !info.model && !info.ready.line;
    }
    // { text, by }: by = whose translation it is; pending = somebody is still working on it.
    function translation() {
        if (!translationShown()) return null;
        var r = ru(), human = humanTranslation();
        if (human || trackOnly()) return human;
        if (info && info.model) return { text: info.model, by: r ? "машинный перевод" : "machine translation" };
        if (info && info.ready.line) return { text: r ? "Модель не справилась с этой репликой" : "The model could not translate this line", by: "" };
        // People's translations are about to come: no need to wake the model.
        if (info && info.loading && translationLanguage !== "model") return { text: r ? "Читаю субтитры…" : "Reading the subtitles…", by: "", pending: true };
        if (failed.line === lineKey()) return { text: r ? "Локальная модель недоступна" : "The local model is unavailable", by: "" };
        if (!info && failed[""] === lineKey()) return { text: r ? "Служба Japanese Tube Tutor не отвечает" : "The Japanese Tube Tutor service does not answer", by: "" };
        if (!studying) return null;
        if (info) askLine("line");
        return { text: r ? "Перевожу…" : "Translating…", by: "", pending: true };
    }
    function toggleLineTranslation() {
        if (!japanese(current)) return;
        if (translationSource() === "off") {
            say("Line translation is off (Alt+V)", "Перевод реплик выключен (Alt+V)", 2);
            return;
        }
        delete failed.line;
        var nothing = onlyModelCan();       // of which "translation of every line" has nothing to show either
        if (translationAlways ? !nothing : revealedFor === current) revealedFor = wantedFor = null;
        else {
            wantedFor = lineKey();
            if (!translationAlways) revealedFor = current;
            // Only the model can help, and it runs in the study mode.
            if (nothing) setStudying(true, true);
        }
        if (translationAlways && wantedFor === null) {
            // In "always" mode the key hides the translation again for good.
            translationAlways = false;
            saveState();
            say("Translation of every line: off", "Перевод каждой реплики: выкл", 2);
        }
        scheduleRender();
    }

    // --- Breakdown: every word of the line in a list (語 / Alt+W) ----------------------------
    function toggleBreakdown() {
        if (breakdownFor !== null) { closeBreakdown(); render(); return; }
        if (!japanese(current)) return;
        breakdownFor = current;
        delete failed.words;
        if (!studying) setStudying(true, true);
        if (translationSource() !== "off") revealedFor = current;
        card = null;
        // Paused by the mouse over the button: the pause now belongs to the breakdown.
        if (hoverPaused) { hoverPaused = false; breakdownPaused = true; }
        if (!mp.get_property_bool("pause", false)) { breakdownPaused = true; mp.set_property_bool("pause", true); }
        render();
    }
    function closeBreakdown() {
        breakdownFor = null;
        if (breakdownPaused && mp.get_property_bool("pause", false)) mp.set_property_bool("pause", false);
        breakdownPaused = false;
    }
    // Content words with what belongs to them: the form of a verb, the particle after a noun.
    function breakdownRows() {
        var rows = [], last = null;
        (info ? info.rows : []).forEach(function (line) {
            last = null;
            line.forEach(function (word) {
                if (word.kind === "text" || word.kind === "label") { if (!/^\s*$/.test(word.surface)) last = null; return; }
                if (word.kind === "grammar" && last) { last.notes.push(word.surface + " — " + word.meaning); return; }
                last = { word: word.surface, reading: spokenAs(word), lemma: word.lemma !== word.surface && word.kind !== "grammar" ? word.lemma : "",
                    meaning: word.meaning || word.dictionary, sure: !!word.meaning, notes: word.notes.slice(0) };
                rows.push(last);
            });
        });
        return rows;
    }
    // How the word on the screen is read, only when it has something to read.
    function spokenAs(word) {
        if (!kanji(word.surface) && !/[A-Za-z]/.test(word.surface)) return "";
        var text = word.parts.map(function (part) { return part[1] || part[0]; }).join("");
        return text === word.surface ? "" : text;
    }

    function scheduleRender() {
        if (renderQueued) return;
        renderQueued = true;
        setTimeout(function () { renderQueued = false; renderView(); }, 0);
    }

    function hideNative(show) {
        // Without the mpv-easy-translate adapter we hide mpv's own rendering of Japanese lines here.
        if (mp.get_property_bool("user-data/jtt-adapter", false)) return;
        if (show && mp.get_property_bool("sub-visibility", true)) { weHidNative = true; mp.set_property_bool("sub-visibility", false); }
        if (!show && weHidNative) { weHidNative = false; mp.set_property_bool("sub-visibility", true); }
    }

    function renderView() {
        if (!japanese(current)) {
            layout = null;
            setButtonHover("");
            view.remove();
            hideNative(false);
            return;
        }
        hideNative(true);
        layout = buildLayout();
        var L = layout, s = L.s, size = L.size, events = [];
        var marginBottom = (mp.get_property_number("sub-margin-y", 22) || 22) * s.h / 720;
        var bottom = s.h * (mp.get_property_number("sub-pos", 100) || 100) / 100 - marginBottom;
        var border = Math.max(1.5, size * 0.06).toFixed(1), shadow = Math.max(1, size * 0.03).toFixed(1);

        // Japanese rows, bottom-up.
        for (var r = L.rows.length - 1; r >= 0; r--) {
            var row = L.rows[r];
            row.top = bottom - L.ink.y1;
            row.inkTop = row.top + L.ink.y0;
            row.bottom = bottom + size * 0.08;
            var text = "";
            row.spans.forEach(function (span) {
                var token = L.flat[span.index];
                var tint = span.index === hovered ? C.hover : token.kind === "label" ? C.muted : "";
                text += tint ? "{\\1c" + tint + "}" + escapeAss(token.surface) + "{\\1c" + C.text + "}" : escapeAss(token.surface);
                if (span.index === hovered) {
                    var padY = size * 0.1;
                    events.push(roundedBox(span.x0 - size * 0.08, row.inkTop - padY, span.x1 - span.x0 + size * 0.16,
                        L.ink.y1 - L.ink.y0 + padY * 2, size * 0.14, C.box, "60"));
                }
            });
            var rubyBand = row.ruby.length ? (L.rubyInk.y1 - L.rubyInk.y0) + size * 0.1 : 0;
            row.rubyTop = row.inkTop - rubyBand;
            if (options["line-box"]) {
                events.unshift(roundedBox(row.left - size * 0.3, row.rubyTop - size * 0.15, row.width + size * 0.6,
                    row.bottom - row.rubyTop + size * 0.25, size * 0.2, C.box, "70"));
            }
            events.push("{\\an7\\pos(" + row.left + "," + Math.round(row.top) + ")\\fn" + options.font + "\\fs" + size +
                "\\bord" + border + "\\shad" + shadow + "\\1c" + C.text + "\\3c" + C.outline + "\\4c" + C.outline + "\\4a&H80&}" + text);
            row.ruby.forEach(function (ruby) {
                // Bottom of the furigana ink sits just above the top of the kanji ink.
                var rubyY = Math.round(row.inkTop - size * 0.06 - L.rubyInk.y1);
                events.push("{\\an7\\pos(" + ruby.x + "," + rubyY + ")\\fn" + options.font +
                    "\\fs" + L.rubySize + "\\bord" + Math.max(1, size * 0.04).toFixed(1) + "\\shad0\\1c" + C.ruby + "\\3c" + C.outline + "}" + escapeAss(ruby.text));
            });
            bottom = row.rubyTop - size * 0.18;
        }

        // Translation box above the Japanese line, with whose translation it is: the line itself never moves,
        // so the word or the button under the mouse stays there.
        var shownTranslation = translation();
        if (shownTranslation) {
            var tSize = Math.max(14, Math.round(size * 0.64)), tPad = Math.round(tSize * 0.5), bySize = Math.max(10, Math.round(size * 0.3));
            var tLines = wrap(shownTranslation.text, tSize, s.w * 0.74, s), tInk = measure("Аgр漢", tSize, s);
            var tWidth = shownTranslation.by ? measure(shownTranslation.by, bySize, s).x1 : 0;
            tLines.forEach(function (line) { tWidth = Math.max(tWidth, measure(line, tSize, s).x1); });
            tWidth += tPad * 2;
            var step = Math.round(tSize * 1.12), byHeight = shownTranslation.by ? Math.round(bySize * 1.25) : 0;
            var tHeight = (tLines.length - 1) * step + (tInk.y1 - tInk.y0) + tPad * 1.3 + byHeight;
            var tTop = Math.max(4, Math.round(bottom - size * 0.1 - tHeight));
            events.push(roundedBox((s.w - tWidth) / 2, tTop, tWidth, tHeight, tSize * 0.35, C.box, "38"));
            tLines.forEach(function (line, index) {
                events.push(textAt((s.w - measure(line, tSize, s).x1) / 2, tTop + tPad * 0.65 - tInk.y0 + index * step, tSize,
                    shownTranslation.pending ? C.muted : C.warm, line));
            });
            if (byHeight) events.push(textAt((s.w - measure(shownTranslation.by, bySize, s).x1) / 2, tTop + tHeight - byHeight - tPad * 0.35, bySize, C.muted, shownTranslation.by));
            bottom = tTop - size * 0.05;
        }

        // Buttons at the end of the last Japanese row: 訳 shows the translation of this line, 語 its words.
        L.buttons = [];
        if (L.rows.length) {
            var lastRow = L.rows[L.rows.length - 1], bSize = Math.max(12, Math.round(size * 0.5));
            var bw = Math.round(bSize * 1.6), bh = Math.round(bSize * 1.45);
            var bx = Math.round(lastRow.left + lastRow.width + size * 0.35), by = Math.round(lastRow.inkTop + (L.ink.y1 - L.ink.y0 - bh) / 2);
            var button = function (name, label, on) {
                var ink = measure(label, bSize, s), hot = buttonHovered === name;
                events.push(roundedBox(bx, by, bw, bh, bh * 0.3, hot ? C.buttonHot : C.button, on || hot ? "28" : "50"));
                events.push("{\\an7\\pos(" + Math.round(bx + bw / 2 - (ink.x0 + ink.x1) / 2) + "," + Math.round(by + bh / 2 - (ink.y0 + ink.y1) / 2) + ")\\fn" + options.font +
                    "\\fs" + bSize + "\\bord0\\shad0\\1c" + (on ? C.head : hot ? C.text : C.muted) + "\\1a&H" + (on || hot ? "00" : "20") + "&}" + label);
                L.buttons.push({ name: name, x0: bx - 3, y0: by - 4, x1: bx + bw + 3, y1: by + bh + 4 });
                bx += bw + 6;
            };
            if (translationSource() !== "off") button("line", "訳", translationShown());
            button("words", "語", breakdownFor === current);
        }

        if (breakdownFor === current) drawBreakdown(events, s, size, bottom - size * 0.15);
        else if (card && card.context === current) drawCard(events, s, size, bottom - size * 0.1);
        view.res_x = s.w;
        view.res_y = s.h;
        view.z = 400;
        view.data = events.join("\n");
        view.update();
    }

    function textAt(x, y, size, tint, text) {
        return "{\\an7\\pos(" + Math.round(x) + "," + Math.round(y) + ")\\fn" + options.font + "\\fs" + size + "\\bord0\\shad0\\1c" + tint + "}" + escapeAss(text);
    }
    // Word card: small, right above the word it explains.
    function drawCard(events, s, size, bottom) {
        var big = Math.max(16, Math.round(size * 0.6)), body = Math.max(15, Math.round(size * 0.56)), small = Math.max(12, Math.round(size * 0.38));
        var r = options["target-lang"] === "ru", pad = Math.round(size * 0.32), limit = s.w * 0.4;
        var items = [];     // [text, size, colour, gap before]
        items.push([card.head, big, C.head, 0]);
        if (card.lemma) items.push(["← " + card.lemma, small, C.phrase, 0.1]);
        if (card.meaning) items.push([card.meaning, body, C.text, 0.12]);
        else if (card.pending) items.push([r ? "ищу значение…" : "looking for the meaning…", small, C.muted, 0.12]);
        if (card.dictionary) items.push([card.dictionary, card.meaning ? small : body, card.meaning ? C.muted : C.text, 0.12]);
        card.notes.forEach(function (note, index) { items.push(["• " + note, small, C.phrase, index ? 0 : 0.14]); });
        var lines = [], width = 0, height = 0;
        items.forEach(function (item) {
            wrap(item[0], item[1], limit, s).slice(0, 3).forEach(function (line, index) {
                height += index ? 0 : item[3] * size;
                lines.push([line, item[1], item[2], height]);
                width = Math.max(width, measure(line, item[1], s).x1);
                height += item[1] * 1.16;
            });
        });
        width += pad * 2;
        height += pad * 1.5;
        var left = Math.max(12, Math.min(s.w - width - 12, card.x - width / 2)), top = Math.max(8, bottom - height);
        events.push(roundedBox(left, top, width, height, size * 0.18, C.box, "14"));
        lines.forEach(function (line) { events.push(textAt(left + pad, top + pad * 0.55 + line[3], line[1], line[2], line[0])); });
    }
    // The whole line as a list: word and reading, meaning here, form and particles.
    function drawBreakdown(events, s, size, bottom) {
        var rows = breakdownRows(), r = options["target-lang"] === "ru";
        if (info && !info.ready.words && failed.words !== lineKey()) askLine("words");
        if (!rows.length) return;
        // Smaller type when a long line does not fit above the subtitle.
        var fit = Math.min(1, (bottom - 24) / (rows.length * size * 0.74 + size * 0.5));
        var body = Math.max(13, Math.round(size * 0.5 * fit)), small = Math.max(11, Math.round(size * 0.34 * fit)), pad = Math.round(size * 0.35);
        var gap = Math.round(size * 0.45), first = 0, second = 0, third = 0, ink = measure("漢Аg", body, s), smallInk = measure("漢Аg", small, s);
        var cells = rows.map(function (row) {
            var word = measure(row.word, body, s).x1, tail = row.reading ? "【" + row.reading + "】" : "";
            if (row.lemma) tail += (tail ? " " : "  ") + "← " + row.lemma;
            var meaning = row.meaning || (info.ready.words ? "—" : "…"), meaningLines = wrap(meaning, body, s.w * 0.3, s).slice(0, 2);
            var noteLines = wrap(row.notes.join(" · "), small, s.w * 0.26, s).slice(0, 3);
            first = Math.max(first, word + (tail ? measure(tail, small, s).x1 : 0));
            meaningLines.forEach(function (line) { second = Math.max(second, measure(line, body, s).x1); });
            noteLines.forEach(function (line) { third = Math.max(third, measure(line, small, s).x1); });
            return { row: row, word: word, tail: tail, meaning: meaningLines, notes: noteLines,
                height: Math.max(meaningLines.length * body * 1.15, noteLines.length * small * 1.18, body * 1.15) + size * 0.16 * fit };
        });
        var width = first + gap + second + (third ? gap + third : 0) + pad * 2, height = pad * 1.3;
        cells.forEach(function (cell) { height += cell.height; });
        var left = Math.max(12, (s.w - width) / 2), top = Math.max(8, bottom - height), y = top + pad * 0.7;
        events.push(roundedBox(left, top, width, height, size * 0.2, C.box, "14"));
        cells.forEach(function (cell, index) {
            if (index) events.push(roundedBox(left + pad, y - size * 0.05 * fit, width - pad * 2, 1, 0, C.muted, "B0"));
            var middle = body * 0.5 + (ink.y0 + ink.y1) / 2 - body * 0.5 - (smallInk.y0 + smallInk.y1) / 2; // small text centred on the big one
            events.push(textAt(left + pad, y, body, C.head, cell.row.word));
            if (cell.tail) events.push(textAt(left + pad + cell.word, y + middle, small, C.muted, cell.tail));
            cell.meaning.forEach(function (line, n) { events.push(textAt(left + pad + first + gap, y + n * body * 1.15, body, cell.row.sure ? C.text : C.muted, line)); });
            cell.notes.forEach(function (line, n) { events.push(textAt(left + pad + first + gap + second + gap, y + (cell.notes.length > 1 ? 0 : middle) + n * small * 1.18, small, C.phrase, line)); });
            y += cell.height;
        });
    }

    // --- Mouse: hover lookup --------------------------------------------------------------
    function hitTest(x, y) {
        if (!layout) return -1;
        for (var r = 0; r < layout.rows.length; r++) {
            var row = layout.rows[r];
            if (y < row.rubyTop || y > row.bottom) continue;
            for (var i = 0; i < row.spans.length; i++) {
                var span = row.spans[i];
                if (x >= span.x0 && x <= span.x1 && layout.flat[span.index].kind !== "text" && layout.flat[span.index].kind !== "label") return span.index;
            }
        }
        return -1;
    }
    var dwellTimer = null, dwellFor = -1;
    function setHover(index) {
        if (dwellTimer && index !== dwellFor) { clearTimeout(dwellTimer); dwellTimer = null; dwellFor = -1; }
        if (index === hovered) return;
        if (index < 0) { hovered = -1; hoverLeave(); scheduleRender(); return; }
        if (hovered < 0 && !card) {
            // The mouse on its way across the line does not stop the video.
            if (dwellTimer) return;
            dwellFor = index;
            var line = current;
            dwellTimer = setTimeout(function () { dwellTimer = null; dwellFor = -1; if (line === current) enterWord(index); }, 120);
            return;
        }
        enterWord(index);
    }
    function enterWord(index) {
        hovered = index;
        hoverEnter();
        fillCard(index);
        scheduleRender();
    }
    function fillCard(index) {
        // From the answer itself: the layout is rebuilt a moment later.
        var word = layout && info && [].concat.apply([], info.rows)[index];
        if (!word || word.kind === "text" || word.kind === "label") return;
        var middle = layout.s.w / 2;
        layout.rows.forEach(function (row) { row.spans.forEach(function (span) { if (span.index === index) middle = (span.x0 + span.x1) / 2; }); });
        var spoken = spokenAs(word), other = word.lemma !== word.surface && word.kind === "word" ? word.lemma : "";
        if (other && kanji(other) && word.reading && word.reading !== other) other += "【" + word.reading + "】";
        if (word.kanji && word.kanji !== word.lemma) other += (other ? " " : "") + "(" + word.kanji + ")";
        var pending = word.kind === "word" && !word.meaning && !info.ready.words && failed.words !== lineKey();
        card = { context: current, x: middle, head: word.surface + (spoken ? "【" + spoken + "】" : ""), lemma: other, meaning: word.meaning || "",
            dictionary: word.dictionary || "", notes: word.notes || [], pending: pending };
        selected = { word: word.surface, context: current, meaning: [word.meaning, word.dictionary].filter(function (text) { return text; }).join("\n") };
        if (pending) askLine("words");
        render();
    }
    // Clicks on the 訳 and 語 buttons: a forced binding exists only while the cursor is over it,
    // so mpv's own mouse bindings (pause on click, fullscreen on double click) stay intact.
    var buttonHovered = "";
    function setButtonHover(name) {
        if (name === buttonHovered) return;
        var was = buttonHovered;
        buttonHovered = name;
        if (name) {
            mp.add_forced_key_binding("MBTN_LEFT", "jtt-translation-click", name === "words" ? toggleBreakdown : toggleLineTranslation);
            mp.add_forced_key_binding("MBTN_LEFT_DBL", "jtt-translation-dbl", function () {});
            hoverEnter();
        } else if (was) {
            mp.remove_key_binding("jtt-translation-click");
            mp.remove_key_binding("jtt-translation-dbl");
            hoverLeave();
        }
        scheduleRender();
    }
    mp.observe_property("mouse-pos", "native", function (_, position) {
        var over = "";
        if (layout && layout.buttons && position && position.hover !== false) layout.buttons.forEach(function (button) {
            if (position.x >= button.x0 && position.x <= button.x1 && position.y >= button.y0 && position.y <= button.y1) over = button.name;
        });
        setButtonHover(over);
        if (over || !studying || breakdownFor !== null || !layout || !position || position.hover === false) { setHover(-1); return; }
        setHover(hitTest(position.x, position.y));
    });

    // --- Study controls -------------------------------------------------------------------
    function subtitleTimes() {
        var start = mp.get_property_number("sub-start"), end = mp.get_property_number("sub-end");
        if (start === undefined || end === undefined || start === null || end === null) return null;
        // sub-start/sub-end are file times; the line is on screen shifted by sub-delay (z / x).
        var delay = mp.get_property_number("sub-delay", 0) || 0;
        return { start: start + delay, end: end + delay };
    }
    function checkAutoPause() {
        if (!options["auto-pause"] || mp.get_property_bool("pause", false) || !japanese(current)) return;
        var times = subtitleTimes(), position = mp.get_property_number("time-pos");
        if (!times || position === undefined) return;
        var key = times.start + "|" + current;
        if (position >= times.end - 0.08 && position < times.end + 0.5 && pausedFor !== key) {
            pausedFor = key;
            mp.set_property_bool("pause", true);
        }
    }
    function applyAutoPause() {
        if (options["auto-pause"] && !autoPauseTimer) autoPauseTimer = setInterval(checkAutoPause, 50);
        if (!options["auto-pause"] && autoPauseTimer) { clearInterval(autoPauseTimer); autoPauseTimer = null; }
    }
    // Lines shown recently (screen time), so Ctrl+↓ pressed just after a line ends replays that line.
    var shownLines = [];
    function rememberLine() {
        var times = subtitleTimes();
        if (!times) return;
        var last = shownLines[shownLines.length - 1];
        if (last && last.start === times.start) { last.end = times.end; return; }
        shownLines.push({ start: times.start, end: times.end });
        if (shownLines.length > 4) shownLines.shift();
    }
    function replayLine() {
        var times = subtitleTimes(), now = mp.get_property_number("time-pos", 0);
        rememberLine();
        // Up to a second after a line ended it is the one meant, even if the next has just appeared.
        for (var i = shownLines.length - 1; i >= 0; i--) {
            var line = shownLines[i];
            if (line.end <= now && now - line.end <= 1.0 && (!times || times.start !== line.start)) { times = line; break; }
        }
        // Between lines: the last line heard.
        if (!times && shownLines.length) times = shownLines[shownLines.length - 1];
        pausedFor = "";
        if (times) mp.commandv("seek", String(times.start), "absolute+exact");
        else mp.commandv("sub-seek", "-1");
        mp.set_property_bool("pause", false);
    }
    function hoverEnter() {
        if (hoverLeaveTimer) { clearTimeout(hoverLeaveTimer); hoverLeaveTimer = null; }
        if (options["hover-pause"] && !mp.get_property_bool("pause", false)) {
            hoverPaused = true;
            mp.set_property_bool("pause", true);
        }
    }
    function hoverLeave() {
        if (hoverLeaveTimer) clearTimeout(hoverLeaveTimer);
        // Moving between neighbouring words must not resume playback.
        hoverLeaveTimer = setTimeout(function () {
            hoverLeaveTimer = null;
            if (hoverPaused && mp.get_property_bool("pause", false)) mp.set_property_bool("pause", false);
            hoverPaused = false;
            if (hovered < 0 && card) { card = null; scheduleRender(); }
        }, 450);
    }

    // --- Where the line translation comes from ------------------------------------------------
    function translationTracks() {
        var sid = mp.get_property_number("sid", -1);
        return (mp.get_property_native("track-list", []) || []).filter(function (track) {
            var language = (track.lang || "").toLowerCase();
            return track.type === "sub" && track.id !== sid && ["ja", "jpn", "jp"].indexOf(language) < 0 &&
                !/\.ja(\.|$)|japanese/i.test(track["external-filename"] || track.title || "");
        });
    }
    // Whose translation it is, for the line under it.
    function niceName(track) {
        var title = track.title || "", language = shortLanguage(track.lang), r = ru();
        if (title && !/\.(srt|ass|ssa|vtt|sub)$/i.test(title) && title.toLowerCase() !== language) return title;
        var names = r ? { ru: "русские субтитры", en: "английские субтитры" } : { ru: "Russian subtitles", en: "English subtitles" };
        return names[language] || (r ? "субтитры " : "subtitles ") + (language ? language.toUpperCase() : "#" + track.id);
    }
    // Two letters, or the number of a track that does not say its language.
    function trackLanguage(track) { return shortLanguage(track.lang) || "#" + track.id; }
    function trackName(track) {
        return (track.lang ? track.lang.toUpperCase() + " " : "") + (track.title || track["external-filename"] || "#" + track.id);
    }
    // Without a subtitle file (a stream) the bridge has no tracks: mpv's secondary subtitle is shown instead.
    var secondaryTrack = null;
    function sourceName() {
        var r = ru(), human = story.tracks || []; // of the whole file: known between lines too
        if (translationLanguage === "off") return r ? "выкл (слова при наведении остаются)" : "off (word lookup stays)";
        if (translationLanguage === "model") return r ? "машинный перевод" : "machine translation";
        if (secondaryTrack) return trackName(secondaryTrack);
        var language = translationLanguage || options["target-lang"];
        for (var i = 0; i < human.length; i++) {
            if (human[i].lang === language) return language.toUpperCase() + " " + human[i].name + (r ? ", иначе машинный" : ", else machine translation");
        }
        return r ? "машинный перевод (своей дорожки в файле нет)" : "machine translation (no track in your language)";
    }
    function applyTranslationSource(announce) {
        secondaryTrack = null;
        // "The best there is" of a stream is its own track in my language; of a file the bridge knows it.
        var wanted = translationLanguage || (localPath() ? "" : options["target-lang"]);
        if (wanted && wanted !== "off" && wanted !== "model" && !story.key) {
            translationTracks().forEach(function (track) {
                if (!secondaryTrack && trackLanguage(track) === wanted) secondaryTrack = track;
            });
        }
        if (secondaryTrack) {
            mp.set_property_native("secondary-sid", secondaryTrack.id);
            // The text is drawn in the translation box under the Japanese line, not at the top.
            mp.set_property_bool("secondary-sub-visibility", false);
        } else mp.set_property("secondary-sid", "no");
        render();
        if (announce) say("Line translation (訳 / Ctrl+↑): " + sourceName(), "Перевод реплики (訳 / Ctrl+↑): " + sourceName(), 3);
    }
    function cycleTranslationSource() {
        var keys = [""], add = function (key) { if (key && key !== options["target-lang"] && keys.indexOf(key) < 0) keys.push(key); };
        if (story.key && story.tracks) story.tracks.forEach(function (track) { add(track.lang); });
        else if (!story.key) translationTracks().forEach(function (track) { add(trackLanguage(track)); });
        keys.push("model", "off");
        translationLanguage = keys[(keys.indexOf(translationLanguage) + 1) % keys.length];
        applyTranslationSource(true);
        saveState();
    }
    // Ctrl+J: the study mode, only for Japanese. Ctrl+I belongs to mpv-easy-translate, which needs no model.
    function japaneseVideo() {
        var sid = mp.get_property_number("sid", -1);
        return japanese(current) || !!story.key || (mp.get_property_native("track-list", []) || []).some(function (track) {
            return track.type === "sub" && track.id === sid && japaneseTrack(track);
        });
    }
    function toggleMode() {
        if (!studying && !japaneseVideo()) {
            say("Study mode: select Japanese subtitles first (j). For other languages: Ctrl+I", "Режим изучения: сначала выберите японские субтитры (j). Для других языков — Ctrl+I", 4);
            return;
        }
        setStudying(!studying);
    }
    function setStudying(on, quietly) {
        studying = on;
        failed = {};
        if (!on) { card = null; setHover(-1); if (breakdownFor !== null) closeBreakdown(); }
        // The bridge loads the model now and unloads it as soon as the mode is off.
        request("/mode", { on: on, targetLanguage: options["target-lang"] }, function () {});
        if (on && japanese(current)) { waiting = {}; askLine(""); }
        render();
        if (on) say("Study mode: on. Hover a word, 語 = every word of the line" + (quietly ? " (Ctrl+J turns it off)" : ""),
            "Режим изучения: вкл. Наведите на слово, 語 — вся реплика" + (quietly ? " (выключить — Ctrl+J)" : ""), 3);
        else say("Study mode: off, the model is unloaded", "Режим изучения: выкл, модель выгружена", 2);
    }

    // --- Subtitle sync (alass) ------------------------------------------------------------
    function localPath() {
        var path = mp.get_property("path", "");
        return path && !/^[a-z][a-z0-9+.-]*:\/\//i.test(path) ? utils.join_path(mp.get_property("working-directory", ""), path) : "";
    }
    function syncSubtitles(restore) {
        var subtitle = mp.get_property("current-tracks/sub/external-filename", "");
        var video = localPath();
        if (!subtitle || !video) {
            say("Sync: select an external Japanese subtitle file of a local video", "Синхронизация: выберите внешние японские субтитры локального видео", 4);
            return;
        }
        say(restore ? "Restoring original subtitles…" : "Synchronizing subtitles…", restore ? "Возвращаю исходные субтитры…" : "Синхронизирую субтитры…", 30);
        var args = ["python3", expand(options["project-dir"] + "/scripts/jtt_sync_subs.py"), "--video", video, "--subs", subtitle];
        if (restore) args.push("--restore");
        run(args, function (success, result) {
            var data = {};
            try { data = JSON.parse(result.stdout || "{}"); } catch (_) {}
            if (!success || !data.ok) {
                say("Sync failed: " + (data.error || result.stderr || "unknown error"), "Не удалось синхронизировать: " + (data.error || result.stderr || "ошибка"), 6);
                return;
            }
            mp.set_property_number("sub-delay", 0);
            mp.commandv("sub-reload");
            openStory();    // the lines have other times now: people's translations are laid on them anew
            if (data.restored) { say("Original subtitles restored", "Исходные субтитры возвращены", 4); return; }
            var shift = data.shift === null || data.shift === undefined ? "" : (data.shift > 0 ? "+" : "") + data.shift.toFixed(1) + (ru() ? " с" : " s");
            var reference = data.reference === "audio" ? (ru() ? "по звуку" : "to the audio") : (ru() ? "по дорожке " : "to track ") + data.reference;
            say("Subtitles synchronized " + reference + (shift ? ", shift " + shift : "") + ". Undo: Alt+Shift+S",
                "Субтитры синхронизированы " + reference + (shift ? ", сдвиг " + shift : "") + ". Отменить: Alt+Shift+S", 6);
        });
    }

    // --- Anki: word + sentence audio + picture -----------------------------------------
    function captureMedia(done) {
        var video = localPath();
        if (!video) return done({});
        var directory = expand(options["anki-dir"] + "/media");
        var times = subtitleTimes(), now = mp.get_property_number("time-pos", 0);
        var start = times ? times.start - 0.25 : Math.max(0, now - 2.5);
        var end = times ? times.end + 0.35 : now + 2.5;
        start = Math.max(0, start);
        end = Math.min(end, start + 20);
        var id = "jtt-" + Date.now().toString(36);
        var audio = id + ".mp3", image = id + ".jpg";
        var stream = mp.get_property_number("current-tracks/audio/ff-index");
        var external = mp.get_property_bool("current-tracks/audio/external", false);
        run(["mkdir", "-p", directory], function () {
            mp.commandv("screenshot-to-file", directory + "/" + image, "video");
            var args = ["ffmpeg", "-nostdin", "-v", "error", "-y", "-ss", start.toFixed(3), "-t", (end - start).toFixed(3), "-i", video];
            if (stream !== undefined && stream !== null && !external) args.push("-map", "0:" + stream);
            args.push("-vn", "-ac", "2", "-c:a", "libmp3lame", "-q:a", "4", directory + "/" + audio);
            run(args, function (success) {
                var exists = utils.file_info(directory + "/" + image);
                done({ audio: success ? audio : "", image: exists && exists.is_file ? image : "" });
            });
        });
    }
    function saveWord() {
        if (!selected || !japanese(selected.word) || selected.context !== current) {
            say("Anki: hover a Japanese word, then press Alt+A", "Anki: наведите на японское слово и нажмите Alt+A", 4);
            return;
        }
        var word = selected;
        var payload = { word: word.word, meaning: word.meaning || "", context: current,
            targetLanguage: options["target-lang"], source: mp.get_property("path", ""),
            sourceTitle: mp.get_property("media-title", ""), timestamp: mp.get_property_number("time-pos", 0) };
        say("Anki: saving " + word.word + "…", "Anki: сохраняю " + word.word + "…", 10);
        captureMedia(function (media) {
            payload.audio = media.audio || "";
            payload.image = media.image || "";
            request("/vocabulary", payload, function (result) {
                if (!result || !result.ok) { say("Anki: could not save; check the Japanese Tube Tutor bridge", "Anki: не удалось сохранить; проверьте сервис Japanese Tube Tutor", 4); return; }
                var extra = payload.audio ? (ru() ? " + звук и кадр" : " + audio & picture") : "";
                mp.osd_message((result.duplicate ? (ru() ? "Anki обновлено: " : "Anki updated: ") : (ru() ? "Anki сохранено: " : "Anki saved: ")) +
                    result.record.lemma + " [" + result.record.reading + "]" + extra + "  (" + result.count + (ru() ? " слов)" : " words)"), 4);
            });
        });
    }

    // Help panel (Alt+H): dark translucent card, keys in the accent colour.
    function showHelp() {
        if (helpTimer) { clearTimeout(helpTimer); helpTimer = null; helpOverlay.remove(); return; }
        if (!story.key) return drawHelp();
        // Fresh analysis progress for the "Story" row.
        var time = mp.get_property_number("sub-start");
        if (time === undefined || time === null) time = (mp.get_property_number("time-pos", 0) || 0) - (mp.get_property_number("sub-delay", 0) || 0);
        request("/context/at", { key: story.key, time: time, line: current, delay: mp.get_property_number("sub-delay", 0) || 0 }, function (result) {
            if (result && result.ok) { story.status = result; story.tracks = result.tracks || story.tracks; }
            drawHelp();
        });
    }
    function drawHelp() {
        var r = ru();
        var rows = [
            ["Ctrl+J", (r ? "режим изучения (слова, модель) — " : "study mode (words, model) — ") + onOff(studying)],
            ["Alt+W  語", r ? "разобрать реплику по словам" : "break the line down into words"],
            ["Ctrl+↑  訳", r ? "показать перевод этой реплики" : "show the translation of this line"],
            ["Alt+Shift+V", (r ? "перевод каждой реплики — " : "translation of every line — ") + onOff(translationAlways)],
            ["Alt+V", (r ? "источник: " : "source: ") + sourceName()],
            ["Ctrl+← →", r ? "предыдущая / следующая реплика" : "previous / next line"],
            ["Ctrl+↓", r ? "повторить реплику" : "replay the line"],
            ["Alt+P", (r ? "автопауза после реплики — " : "pause after every line — ") + onOff(options["auto-pause"])],
            ["Alt+M", (r ? "пауза при наведении — " : "pause on hover — ") + onOff(options["hover-pause"])],
            ["Alt+A", r ? "слово в Anki (со звуком и кадром)" : "save word to Anki (audio + picture)"],
            ["Alt+S", r ? "синхронизировать субтитры (Alt+Shift+S — отмена)" : "sync subtitles (Alt+Shift+S — undo)"],
            ["z  x", r ? "сдвиг субтитров ±0,1 с" : "subtitle delay ±0.1 s"],
            ["F7  F8", r ? "размер субтитров" : "subtitle size"],
            ["Ctrl+R", (r ? "фуригана — " : "furigana — ") + onOff(options.enabled)],
            ["Alt+L", (r ? "язык перевода — " : "translation language — ") + options["target-lang"].toUpperCase()],
            [r ? "Сюжет" : "Story", storyStatus()]
        ];
        var dimensions = mp.get_property_native("osd-dimensions", { w: 1280, h: 720 });
        var width = dimensions.h > 0 ? Math.round(dimensions.w * 720 / dimensions.h) : 1280;
        var lineHeight = 27, panelWidth = 700, panelHeight = 74 + rows.length * lineHeight;
        var x = Math.round((width - panelWidth) / 2), y = Math.round((720 - panelHeight) / 2) - 40;
        var events = ["{\\an7\\pos(" + x + "," + y + ")\\bord0\\shad0\\1c&H1E1914&\\1a&H30&\\p1}" +
            "m 12 0 l " + (panelWidth - 12) + " 0 b " + panelWidth + " 0 " + panelWidth + " 0 " + panelWidth + " 12 l " + panelWidth + " " + (panelHeight - 12) +
            " b " + panelWidth + " " + panelHeight + " " + panelWidth + " " + panelHeight + " " + (panelWidth - 12) + " " + panelHeight + " l 12 " + panelHeight +
            " b 0 " + panelHeight + " 0 " + panelHeight + " 0 " + (panelHeight - 12) + " l 0 12 b 0 0 0 0 12 0{\\p0}",
            "{\\an7\\pos(" + (x + 24) + "," + (y + 18) + ")\\fs24\\b1\\bord0\\shad0\\1c&H7FE6FF&}Japanese Tube Tutor{\\b0\\fs17\\1c&HA0A0A0&}   " +
            (r ? "Alt+H — закрыть" : "Alt+H — close")];
        rows.forEach(function (row, index) {
            var top = y + 60 + index * lineHeight;
            events.push("{\\an7\\pos(" + (x + 24) + "," + top + ")\\fs19\\b1\\bord0\\shad0\\1c&H7FE6FF&}" + escapeAss(row[0]));
            events.push("{\\an7\\pos(" + (x + 170) + "," + top + ")\\fs19\\bord0\\shad0\\1c&HF2F2F2&}" + escapeAss(row[1]));
        });
        helpOverlay.res_x = width;
        helpOverlay.res_y = 720;
        helpOverlay.z = 2000;
        helpOverlay.data = events.join("\n");
        helpOverlay.update();
        helpTimer = setTimeout(function () { helpTimer = null; helpOverlay.remove(); }, 15000);
    }

    mp.observe_property("sub-text", "string", subtitleChanged);
    mp.observe_property("secondary-sub-text", "string", function () { if (translationShown()) render(); });
    mp.observe_property("pause", "bool", function (_, paused) {
        if (paused) return;
        hoverPaused = false;
        breakdownPaused = false;
        if (breakdownFor !== null) { breakdownFor = null; render(); }
    });
    ["osd-dimensions", "sub-pos", "sub-scale", "sub-font-size", "sub-margin-y"].forEach(function (property) {
        mp.observe_property(property, "native", render);
    });
    mp.observe_property("sid", "native", function (_, sid) { if (sid && mp.get_property("path")) setTimeout(openStory, 300); });
    mp.register_script_message("jtt-save-word", saveWord);
    mp.register_script_message("jtt-hover-enter", hoverEnter);
    mp.register_script_message("jtt-hover-leave", hoverLeave);
    mp.register_script_message("jtt-replay-line", replayLine);
    mp.register_script_message("jtt-sync-subs", function () { syncSubtitles(false); });
    mp.register_script_message("jtt-restore-subs", function () { syncSubtitles(true); });
    mp.register_script_message("jtt-cycle-translation", cycleTranslationSource);
    mp.register_script_message("jtt-toggle-line-translation", toggleLineTranslation);
    mp.register_script_message("jtt-toggle-breakdown", toggleBreakdown);
    mp.register_script_message("jtt-toggle-mode", toggleMode);
    mp.register_script_message("jtt-toggle-translation-always", function () {
        translationAlways = !translationAlways;
        revealedFor = null;
        saveState();
        scheduleRender();
        say("Translation of every line: " + onOff(translationAlways), "Перевод каждой реплики: " + onOff(translationAlways), 2);
    });
    mp.register_script_message("jtt-help", showHelp);
    mp.register_script_message("jtt-toggle-auto-pause", function () {
        options["auto-pause"] = !options["auto-pause"];
        pausedFor = "";
        applyAutoPause();
        saveState();
        say("Pause after every line: " + onOff(options["auto-pause"]), "Автопауза после реплики: " + onOff(options["auto-pause"]), 2);
    });
    mp.register_script_message("jtt-toggle-hover-pause", function () {
        options["hover-pause"] = !options["hover-pause"];
        saveState();
        say("Pause while hovering a word: " + onOff(options["hover-pause"]), "Пауза при наведении на слово: " + onOff(options["hover-pause"]), 2);
    });
    mp.register_script_message("jtt-toggle-romaji", function () {
        options.enabled = !options.enabled;
        shareState();
        saveState();
        mp.commandv("script-message", "jtt-sync-subtitles");
        render();
        say("Furigana: " + onOff(options.enabled), "Фуригана: " + onOff(options.enabled), 2);
    });
    mp.register_script_message("jtt-cycle-language", function () {
        options["target-lang"] = options["target-lang"] === "en" ? "ru" : "en";
        selected = null;
        card = null;
        info = null;
        failed = {};
        applyTranslationSource(false);
        if (japanese(current)) subtitleChanged("sub-text", current);
        shareState();
        saveState();
        say("Translation from Japanese: " + (options["target-lang"] === "ru" ? "Russian" : "English"),
            "Перевод с японского: " + (options["target-lang"] === "ru" ? "русский" : "английский"), 2);
    });
    mp.register_event("file-loaded", function () {
        current = ""; info = null; selected = null; card = null; serial += 1; pausedFor = ""; shownLines = []; failed = {}; cache = {}; cacheKeys = [];
        story = { key: "", status: null }; breakdownFor = null; view.remove();
        if (translationLanguage.charAt(0) === "#") translationLanguage = "";
        shareState();
        applyTranslationSource(false);
        mp.command_native_async({ name: "subprocess", args: ["systemctl", "--user", "start", "japanese-tube-tutor-bridge.service"],
            capture_stdout: true, capture_stderr: true }, function () {
            subtitleChanged("sub-text", mp.get_property("sub-text", ""));
            openStory();
            if (options.mode && !studying && japaneseVideo()) setStudying(true);
        });
    });
    mp.register_event("end-file", function () { current = ""; serial += 1; selected = null; show(null); });
    mp.register_event("shutdown", function () {
        view.remove();
        // Fire and forget: mpv does not wait for it.
        if (studying) mp.commandv("run", "curl", "--silent", "--output", "/dev/null", "--max-time", "5", "-H", auth, "-H", "Content-Type: application/json",
            "--data", "{\"on\":false}", api + "/mode");
    });
    loadState();
    shareState();
    applyAutoPause();
})();
