// Japanese Tube Tutor 0.9.0 for mpv: furigana, study controls, subtitle sync and Anki mining.
(function () {
    var options = { enabled: true, "target-lang": "en", "romaji-size": 22, "romaji-gap": 10,
        "hover-pause": true, "auto-pause": false, "project-dir": "~/Projects/JapaneseTubeTutor",
        "anki-dir": "~/Documents/JapaneseTubeTutor-Anki", bridge: "http://127.0.0.1:18138", "ui-lang": "ru" };
    mp.options.read_options(options, "japanese-tube-tutor");
    var utils = mp.utils;
    var api = options.bridge;
    var auth = "Authorization: Bearer jtt-reading-local-v1";
    var overlay = mp.create_osd_overlay("ass-events");
    var helpOverlay = mp.create_osd_overlay("ass-events"), helpTimer = null;
    var current = "", reading = null, selected = null, serial = 0;
    var interactive = false;
    var cache = {}, cacheKeys = [];
    var hoverPaused = false, hoverLeaveTimer = null;
    var autoPauseTimer = null, pausedFor = "";
    var translationLanguage = ""; // "" = Qwen, "off" = no translation line, otherwise an embedded track language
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

    // Settings survive restarts of mpv.
    function loadState() {
        try {
            var saved = JSON.parse(utils.read_file(statePath));
            ["enabled", "hover-pause", "auto-pause"].forEach(function (key) {
                if (typeof saved[key] === "boolean") options[key] = saved[key];
            });
            if (saved["target-lang"] === "en" || saved["target-lang"] === "ru") options["target-lang"] = saved["target-lang"];
            if (typeof saved.translationLanguage === "string") translationLanguage = saved.translationLanguage;
        } catch (_) {}
    }
    function saveState() {
        try {
            utils.write_file("file://" + statePath, JSON.stringify({ enabled: options.enabled, "target-lang": options["target-lang"],
                "hover-pause": options["hover-pause"], "auto-pause": options["auto-pause"], translationLanguage: translationLanguage }));
        } catch (_) {}
    }
    function shareState() {
        mp.set_property_bool("user-data/jtt-romaji-enabled", options.enabled);
        mp.set_property_native("user-data/jtt-target-language", options["target-lang"]);
    }

    function request(endpoint, payload, callback) {
        mp.command_native_async({ name: "subprocess", args: ["curl", "--silent", "--show-error", "--fail", "--max-time", "5",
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
    // Fallback furigana line for when the mpv-easy-translate adapter is not installed.
    function render() {
        if (mp.get_property_bool("user-data/jtt-adapter", false) || !options.enabled || interactive || !reading || !reading.romaji || !mp.get_property_bool("sub-visibility", true)) {
            overlay.remove();
            return;
        }
        var dimensions = mp.get_property_native("osd-dimensions", { w: 1280, h: 720 });
        var width = dimensions.h > 0 ? dimensions.w * 720 / dimensions.h : 1280;
        var fontSize = mp.get_property_number("sub-font-size", 38) * mp.get_property_number("sub-scale", 1);
        var count = current.split("\n").length;
        var y = Math.max(80, 720 * mp.get_property_number("sub-pos", 100) / 100 - 26 - fontSize * count * 1.35 - options["romaji-gap"]);
        overlay.res_x = Math.round(width);
        overlay.res_y = 720;
        overlay.z = 500;
        overlay.data = "{\\an2\\pos(" + Math.round(width / 2) + "," + Math.round(y) + ")\\fs" + options["romaji-size"] +
            "\\bord1.5\\shad0\\1c&H9EE8FF&\\3c&H101010&}" + escapeAss(reading.reading);
        overlay.update();
    }
    function publish(result) {
        reading = result;
        mp.set_property_native("user-data/jtt-reading", result || {});
        mp.commandv("script-message", "jtt-sync-subtitles");
        render();
    }
    function subtitleChanged(_, text) {
        current = text || "";
        selected = null;
        var requestSerial = ++serial;
        if (!japanese(current)) { publish(null); return; }
        if (cache[current]) { publish(cache[current]); return; }
        var source = current;
        publish(null);
        request("/romanize", { text: source }, function (result) {
            if (!result || !result.ok) return;
            cache[source] = result;
            cacheKeys.push(source);
            if (cacheKeys.length > 300) delete cache[cacheKeys.shift()];
            if (requestSerial === serial && source === current) publish(result);
        });
    }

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
    function replayLine() {
        var times = subtitleTimes();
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
        }, 450);
    }

    // --- Translation shown with Ctrl+I: local Qwen or an embedded (official) subtitle track -----
    function translationTracks() {
        var sid = mp.get_property_number("sid", -1);
        return (mp.get_property_native("track-list", []) || []).filter(function (track) {
            var language = (track.lang || "").toLowerCase();
            return track.type === "sub" && track.id !== sid && ["ja", "jpn", "jp"].indexOf(language) < 0 &&
                !/\.ja(\.|$)|japanese/i.test(track["external-filename"] || track.title || "");
        });
    }
    function trackName(track) {
        return (track.lang ? track.lang.toUpperCase() + " " : "") + (track.title || track["external-filename"] || "#" + track.id);
    }
    function applyTranslationSource(announce) {
        var tracks = translationTracks();
        var track = null;
        for (var i = 0; translationLanguage && i < tracks.length; i++) {
            if ((tracks[i].lang || ("#" + tracks[i].id)) === translationLanguage) { track = tracks[i]; break; }
        }
        if (translationLanguage === "off") {
            mp.set_property("secondary-sid", "no");
            mp.set_property_native("user-data/jtt-translation-source", "off");
        } else if (track) {
            mp.set_property_native("secondary-sid", track.id);
            // The text is drawn in the translation box under the Japanese line, not at the top.
            mp.set_property_bool("secondary-sub-visibility", false);
            mp.set_property_native("user-data/jtt-translation-source", "track");
        } else {
            mp.set_property("secondary-sid", "no");
            mp.set_property_native("user-data/jtt-translation-source", "qwen");
        }
        if (!announce) return;
        if (translationLanguage === "off") say("Line translation: off (word lookup on hover stays)", "Перевод реплики: выкл (разбор слов при наведении остаётся)", 3);
        else say("Ctrl+I translation: " + (track ? trackName(track) : "local Qwen"),
            "Перевод по Ctrl+I: " + (track ? trackName(track) : "локальная Qwen"), 3);
    }
    function cycleTranslationSource() {
        var tracks = translationTracks();
        var keys = [""].concat(tracks.map(function (track) { return track.lang || ("#" + track.id); }), ["off"]);
        var index = keys.indexOf(translationLanguage);
        translationLanguage = keys[(index + 1) % keys.length];
        applyTranslationSource(true);
        saveState();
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
        var r = ru();
        var rows = [
            ["Ctrl+I", r ? "перевод реплики + разбор слов при наведении" : "line translation + word lookup on hover"],
            ["Alt+V", r ? "перевод реплики: Qwen / дорожка из файла / выкл" : "line translation: Qwen / embedded track / off"],
            ["Ctrl+← →", r ? "предыдущая / следующая реплика" : "previous / next line"],
            ["Ctrl+↓", r ? "повторить реплику" : "replay the line"],
            ["Alt+P", (r ? "автопауза после реплики — " : "pause after every line — ") + onOff(options["auto-pause"])],
            ["Alt+M", (r ? "пауза при наведении — " : "pause on hover — ") + onOff(options["hover-pause"])],
            ["Alt+A", r ? "слово в Anki (со звуком и кадром)" : "save word to Anki (audio + picture)"],
            ["Alt+S", r ? "синхронизировать субтитры (Alt+Shift+S — отмена)" : "sync subtitles (Alt+Shift+S — undo)"],
            ["z  x", r ? "сдвиг субтитров ±0,1 с" : "subtitle delay ±0.1 s"],
            ["F7  F8", r ? "размер субтитров" : "subtitle size"],
            ["Ctrl+R", (r ? "фуригана — " : "furigana — ") + onOff(options.enabled)],
            ["Alt+L", (r ? "язык перевода — " : "translation language — ") + options["target-lang"].toUpperCase()]
        ];
        var dimensions = mp.get_property_native("osd-dimensions", { w: 1280, h: 720 });
        var width = dimensions.h > 0 ? Math.round(dimensions.w * 720 / dimensions.h) : 1280;
        var lineHeight = 27, panelWidth = 560, panelHeight = 74 + rows.length * lineHeight;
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
            events.push("{\\an7\\pos(" + (x + 140) + "," + top + ")\\fs19\\bord0\\shad0\\1c&HF2F2F2&}" + escapeAss(row[1]));
        });
        helpOverlay.res_x = width;
        helpOverlay.res_y = 720;
        helpOverlay.z = 2000;
        helpOverlay.data = events.join("\n");
        helpOverlay.update();
        helpTimer = setTimeout(function () { helpTimer = null; helpOverlay.remove(); }, 15000);
    }

    mp.observe_property("sub-text", "string", subtitleChanged);
    mp.observe_property("user-data/jtt-interactive", "bool", function (_, value) { interactive = !!value; render(); });
    mp.observe_property("user-data/jtt-hover", "native", function (_, value) {
        try {
            var candidate = value || {};
            if (candidate.context === current && japanese(candidate.word)) selected = candidate;
        } catch (_) {}
    });
    mp.observe_property("pause", "bool", function (_, paused) { if (!paused) hoverPaused = false; });
    ["osd-dimensions", "sub-pos", "sub-scale", "sub-font-size", "sub-visibility"].forEach(function (property) {
        mp.observe_property(property, "native", render);
    });
    mp.register_script_message("jtt-save-word", saveWord);
    mp.register_script_message("jtt-hover-enter", hoverEnter);
    mp.register_script_message("jtt-hover-leave", hoverLeave);
    mp.register_script_message("jtt-replay-line", replayLine);
    mp.register_script_message("jtt-sync-subs", function () { syncSubtitles(false); });
    mp.register_script_message("jtt-restore-subs", function () { syncSubtitles(true); });
    mp.register_script_message("jtt-cycle-translation", cycleTranslationSource);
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
        if (selected) selected.meaning = "";
        shareState();
        saveState();
        say("Translation from Japanese: " + (options["target-lang"] === "ru" ? "Russian" : "English"),
            "Перевод с японского: " + (options["target-lang"] === "ru" ? "русский" : "английский"), 2);
    });
    mp.register_event("file-loaded", function () {
        current = ""; reading = null; selected = null; serial += 1; pausedFor = ""; overlay.remove();
        shareState();
        applyTranslationSource(false);
        mp.command_native_async({ name: "subprocess", args: ["systemctl", "--user", "start", "japanese-tube-tutor-bridge.service"],
            capture_stdout: true, capture_stderr: true }, function () { subtitleChanged("sub-text", mp.get_property("sub-text", "")); });
    });
    mp.register_event("end-file", function () { current = ""; serial += 1; selected = null; publish(null); });
    mp.register_event("shutdown", function () { overlay.remove(); });
    loadState();
    shareState();
    applyAutoPause();
})();
