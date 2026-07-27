(() => {
  if (window.__JAPANESE_TUBE_TUTOR_LOADED__) return;
  window.__JAPANESE_TUBE_TUTOR_LOADED__ = true;

  const SOURCE = "japanese-tube-tutor";
  const state = {
    videoId: "",
    title: "",
    channelName: "",
    channelId: "",
    description: "",
    tracks: [],
    selectedTrackId: "",
    cues: [],
    activeIndex: -1,
    liveFallback: false,
    modelOnline: false,
    panelOpen: true,
    requestSerial: 0
  };

  const ui = createUi();
  const segmenter = typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("ja", { granularity: "word" })
    : null;
  const romajiSingle = {
    あ: "a", い: "i", う: "u", え: "e", お: "o",
    か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko",
    さ: "sa", し: "shi", す: "su", せ: "se", そ: "so",
    た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to",
    な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no",
    は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho",
    ま: "ma", み: "mi", む: "mu", め: "me", も: "mo",
    や: "ya", ゆ: "yu", よ: "yo",
    ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro",
    わ: "wa", ゐ: "wi", ゑ: "we", を: "o",
    が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go",
    ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo",
    だ: "da", ぢ: "ji", づ: "zu", で: "de", ど: "do",
    ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo",
    ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po",
    ゔ: "vu", ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o",
    ゃ: "ya", ゅ: "yu", ょ: "yo", ゎ: "wa"
  };
  const romajiPairs = {
    きゃ: "kya", きゅ: "kyu", きょ: "kyo", ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo",
    しゃ: "sha", しゅ: "shu", しょ: "sho", しぇ: "she",
    じゃ: "ja", じゅ: "ju", じょ: "jo", じぇ: "je",
    ちゃ: "cha", ちゅ: "chu", ちょ: "cho", ちぇ: "che",
    にゃ: "nya", にゅ: "nyu", にょ: "nyo",
    ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo",
    びゃ: "bya", びゅ: "byu", びょ: "byo", ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo",
    みゃ: "mya", みゅ: "myu", みょ: "myo", りゃ: "rya", りゅ: "ryu", りょ: "ryo",
    ふぁ: "fa", ふぃ: "fi", ふぇ: "fe", ふぉ: "fo", ふゅ: "fyu",
    てぃ: "ti", でぃ: "di", とぅ: "tu", どぅ: "du",
    うぃ: "wi", うぇ: "we", うぉ: "wo",
    ゔぁ: "va", ゔぃ: "vi", ゔぇ: "ve", ゔぉ: "vo", ゔゅ: "vyu",
    つぁ: "tsa", つぃ: "tsi", つぇ: "tse", つぉ: "tso",
    くぁ: "kwa", くぃ: "kwi", くぇ: "kwe", くぉ: "kwo"
  };

  window.addEventListener("message", onBridgeMessage);
  ui.toggle.addEventListener("click", () => setPanelOpen(!state.panelOpen));
  ui.close.addEventListener("click", () => setPanelOpen(false));
  ui.refresh.addEventListener("click", requestTracks);
  ui.trackSelect.addEventListener("change", () => selectTrack(ui.trackSelect.value));
  ui.explainLine.addEventListener("click", () => explainSelection("вся реплика", state.activeIndex));

  setPanelOpen(true);
  requestTracks();
  checkModel();
  window.setInterval(updateActiveCue, 250);
  window.setInterval(() => {
    if (!state.tracks.length) requestTracks();
  }, 2500);
  window.setInterval(checkModel, 12000);

  function createUi() {
    const toggle = el("button", "jtt-toggle", "日");
    toggle.type = "button";
    toggle.title = "Открыть Japanese Tube Tutor";

    const panel = el("aside", "jtt-panel");
    panel.innerHTML = `
      <header class="jtt-header">
        <div>
          <div class="jtt-eyebrow">Локальный помощник</div>
          <div class="jtt-title">Japanese Tube Tutor <small>v0.6.0</small></div>
        </div>
        <button class="jtt-icon-button jtt-close" type="button" aria-label="Закрыть">×</button>
      </header>
      <div class="jtt-toolbar">
        <label class="jtt-select-wrap">
          <span>Дорожка субтитров</span>
          <select class="jtt-track-select" aria-label="Дорожка субтитров"></select>
        </label>
        <button class="jtt-icon-button jtt-refresh" type="button" title="Обновить">↻</button>
      </div>
      <div class="jtt-status-row">
        <span class="jtt-dot"></span>
        <span class="jtt-model-status">Проверяю Qwen…</span>
      </div>
      <section class="jtt-current-card">
        <div class="jtt-section-label">Текущая реплика</div>
        <div class="jtt-current-text">Откройте видео с японскими субтитрами.</div>
        <button class="jtt-explain-line" type="button">Объяснить всю реплику</button>
      </section>
      <section class="jtt-dictionary-card" hidden>
        <div class="jtt-answer-head">
          <span class="jtt-section-label">Офлайн-словарь</span>
          <span class="jtt-dictionary-query"></span>
        </div>
        <div class="jtt-dictionary-entries"></div>
        <a class="jtt-dictionary-source" href="https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project" target="_blank" rel="noreferrer">Источник: JMdict · EDRDG</a>
      </section>
      <section class="jtt-answer-card" hidden>
        <div class="jtt-answer-head">
          <span class="jtt-section-label">Объяснение Qwen</span>
          <span class="jtt-selected-word"></span>
        </div>
        <div class="jtt-answer-text"></div>
      </section>
      <section class="jtt-nearby-section">
        <div class="jtt-section-label">Субтитры рядом</div>
        <div class="jtt-nearby"></div>
      </section>
      <footer class="jtt-footer">Нажмите на слово · строка — переход по видео</footer>
    `;

    document.documentElement.append(toggle, panel);
    return {
      toggle,
      panel,
      close: panel.querySelector(".jtt-close"),
      refresh: panel.querySelector(".jtt-refresh"),
      trackSelect: panel.querySelector(".jtt-track-select"),
      dot: panel.querySelector(".jtt-dot"),
      modelStatus: panel.querySelector(".jtt-model-status"),
      currentText: panel.querySelector(".jtt-current-text"),
      explainLine: panel.querySelector(".jtt-explain-line"),
      answerCard: panel.querySelector(".jtt-answer-card"),
      dictionaryCard: panel.querySelector(".jtt-dictionary-card"),
      dictionaryQuery: panel.querySelector(".jtt-dictionary-query"),
      dictionaryEntries: panel.querySelector(".jtt-dictionary-entries"),
      selectedWord: panel.querySelector(".jtt-selected-word"),
      answerText: panel.querySelector(".jtt-answer-text"),
      nearby: panel.querySelector(".jtt-nearby")
    };
  }

  function setPanelOpen(open) {
    state.panelOpen = open;
    ui.panel.classList.toggle("jtt-panel-open", open);
    ui.toggle.classList.toggle("jtt-toggle-shifted", open);
    ui.toggle.textContent = open ? "閉" : "日";
    ui.toggle.title = open ? "Свернуть Japanese Tube Tutor" : "Открыть Japanese Tube Tutor";
  }

  function requestTracks() {
    window.postMessage({ source: SOURCE, type: "request-tracks" }, "*");
  }

  async function onBridgeMessage(event) {
    if (event.source !== window) return;
    if (event.data?.source !== SOURCE || event.data?.type !== "tracks") return;

    const nextVideoId = event.data.videoId || "";
    const nextTitle = event.data.title || "";
    const nextChannelName = event.data.channelName || "";
    const nextChannelId = event.data.channelId || "";
    const nextDescription = event.data.description || "";
    const tracks = Array.isArray(event.data.tracks) ? event.data.tracks : [];
    const sameVideo = nextVideoId && nextVideoId === state.videoId;
    const sameTracks = sameVideo && JSON.stringify(tracks.map((track) => track.id)) === JSON.stringify(state.tracks.map((track) => track.id));
    const metadataChanged = nextTitle !== state.title
      || nextChannelName !== state.channelName
      || nextChannelId !== state.channelId
      || nextDescription !== state.description;

    state.videoId = nextVideoId;
    state.title = nextTitle;
    state.channelName = nextChannelName;
    state.channelId = nextChannelId;
    state.description = nextDescription;
    if (sameTracks) {
      if (metadataChanged) renderCurrentCue();
      return;
    }
    state.tracks = tracks;
    state.cues = [];
    state.activeIndex = -1;
    renderTrackOptions();

    if (!tracks.length) {
      setCaptionMessage("У этого видео не найдены субтитры. Попробуйте другое видео или включите дорожку CC.");
      return;
    }

    const japanese = tracks.find((track) => /^ja(?:-|$)/i.test(track.languageCode));
    const preferred = tracks.find((track) => track.id === state.selectedTrackId);
    await selectTrack((preferred || japanese || tracks[0]).id);
  }

  function renderTrackOptions() {
    ui.trackSelect.replaceChildren();
    if (!state.tracks.length) {
      const option = el("option", "", "Субтитров нет");
      option.value = "";
      ui.trackSelect.append(option);
      ui.trackSelect.disabled = true;
      return;
    }

    ui.trackSelect.disabled = false;
    state.tracks.forEach((track) => {
      const option = el("option", "", `${track.name}${track.kind === "asr" ? " · авто" : ""}`);
      option.value = track.id;
      ui.trackSelect.append(option);
    });
  }

  async function selectTrack(trackId) {
    const track = state.tracks.find((candidate) => candidate.id === trackId);
    if (!track) return;

    state.selectedTrackId = track.id;
    state.liveFallback = false;
    ui.trackSelect.value = track.id;
    setCaptionMessage("Загружаю субтитры…");
    const serial = ++state.requestSerial;

    const response = await sendMessage({ type: "jtt:captions", url: track.baseUrl });
    if (serial !== state.requestSerial) return;
    if (!response?.ok) {
      state.liveFallback = true;
      state.cues = [];
      setCaptionMessage(`${response?.error || "Не удалось загрузить всю дорожку."} Включите кнопку CC — приложение будет читать видимые субтитры по мере просмотра.`);
      return;
    }

    state.cues = response.cues || [];
    state.activeIndex = -1;
    if (!state.cues.length) {
      setCaptionMessage("Дорожка оказалась пустой. Выберите другую дорожку.");
      return;
    }
    updateActiveCue(true);
  }

  function updateActiveCue(force = false) {
    if (state.liveFallback) {
      captureVisibleCaption();
      return;
    }
    if (!state.cues.length) return;
    const video = document.querySelector("video");
    if (!video) return;
    const index = findCueIndex(video.currentTime * 1000);
    if (!force && index === state.activeIndex) return;
    state.activeIndex = index;
    renderCurrentCue();
    renderNearby();
  }

  function captureVisibleCaption() {
    const video = document.querySelector("video");
    if (!video) return;
    const text = Array.from(document.querySelectorAll(".ytp-caption-segment"))
      .map((segment) => segment.textContent || "")
      .join("")
      .replace(/\s+/g, " ")
      .trim();
    if (!text) return;

    const nowMs = Math.round(video.currentTime * 1000);
    const last = state.cues[state.cues.length - 1];
    if (last?.text === text) {
      last.endMs = Math.max(last.endMs, nowMs + 1200);
      last.durationMs = last.endMs - last.startMs;
      return;
    }

    state.cues.push({ startMs: nowMs, endMs: nowMs + 3000, durationMs: 3000, text });
    state.activeIndex = state.cues.length - 1;
    renderCurrentCue();
    renderNearby();
  }

  function findCueIndex(timeMs) {
    let low = 0;
    let high = state.cues.length - 1;
    let candidate = -1;
    while (low <= high) {
      const middle = Math.floor((low + high) / 2);
      if (state.cues[middle].startMs <= timeMs) {
        candidate = middle;
        low = middle + 1;
      } else {
        high = middle - 1;
      }
    }
    if (candidate < 0) return 0;
    return candidate;
  }

  function renderCurrentCue() {
    const cue = state.cues[state.activeIndex];
    ui.currentText.replaceChildren();
    if (!cue) {
      ui.currentText.textContent = "Перемотайте видео к реплике с субтитрами.";
      ui.explainLine.disabled = true;
      return;
    }

    ui.explainLine.disabled = false;
    renderTokens(ui.currentText, cue.text, (token) => explainSelection(token, state.activeIndex));
  }

  function renderNearby() {
    ui.nearby.replaceChildren();
    if (!state.cues.length) return;
    const start = Math.max(0, state.activeIndex - 3);
    const end = Math.min(state.cues.length, state.activeIndex + 7);
    for (let index = start; index < end; index += 1) {
      const cue = state.cues[index];
      const row = el("button", "jtt-cue-row");
      row.type = "button";
      row.classList.toggle("jtt-cue-active", index === state.activeIndex);
      const time = el("span", "jtt-cue-time", formatTime(cue.startMs));
      const text = el("span", "jtt-cue-text", cue.text);
      row.append(time, text);
      row.addEventListener("click", () => seekTo(index));
      ui.nearby.append(row);
    }
  }

  function renderTokens(container, text, onWord) {
    const ranges = protectedEntityRanges(text);
    let cursor = 0;
    ranges.forEach((range) => {
      appendSegmentedText(container, text.slice(cursor, range.start), onWord);
      const entity = el("button", "jtt-word jtt-entity-word", range.text);
      entity.type = "button";
      entity.title = `Объяснить название канала «${range.text}»`;
      entity.addEventListener("click", () => onWord(range.text));
      container.append(entity);
      cursor = range.end;
    });
    appendSegmentedText(container, text.slice(cursor), onWord);
  }

  function appendSegmentedText(container, text, onWord) {
    if (!text) return;
    const segments = segmenter
      ? Array.from(segmenter.segment(text), (entry) => ({ text: entry.segment, word: entry.isWordLike }))
      : Array.from(text, (character) => ({ text: character, word: /[\p{L}\p{N}]/u.test(character) }));

    segments.forEach((segment) => {
      if (!segment.word) {
        container.append(document.createTextNode(segment.text));
        return;
      }
      const word = el("button", "jtt-word", segment.text);
      word.type = "button";
      word.title = `Объяснить «${segment.text}»`;
      word.addEventListener("click", () => onWord(segment.text));
      container.append(word);
    });
  }

  function protectedEntityRanges(text) {
    const candidates = channelNameVariants(state.channelName)
      .filter((candidate) => candidate.length >= 3 && text.includes(candidate))
      .sort((left, right) => right.length - left.length);
    const ranges = [];
    candidates.forEach((candidate) => {
      let start = text.indexOf(candidate);
      while (start >= 0) {
        const end = start + candidate.length;
        if (!ranges.some((range) => start < range.end && end > range.start)) {
          ranges.push({ start, end, text: candidate });
        }
        start = text.indexOf(candidate, end);
      }
    });
    return ranges.sort((left, right) => left.start - right.start);
  }

  function channelNameVariants(value) {
    const compact = String(value || "").normalize("NFKC").replace(/^@/, "").replace(/\s+/g, "").trim();
    if (!compact) return [];
    const base = compact.split(/[（(【\[]/, 1)[0];
    const variants = new Set([compact, base]);
    [compact, base].forEach((name) => {
      variants.add(name.replace(/ょー/g, "ょう").replace(/ゅー/g, "ゅう").replace(/ゃー/g, "ゃあ"));
    });
    return [...variants].filter(Boolean);
  }

  async function explainSelection(selected, cueIndex) {
    const cue = state.cues[cueIndex];
    if (!cue) return;
    const video = document.querySelector("video");
    video?.pause();
    ui.answerCard.hidden = false;
    ui.dictionaryCard.hidden = true;
    ui.selectedWord.textContent = selected === "вся реплика" ? "вся реплика" : `「${selected}」`;
    ui.answerText.classList.add("jtt-loading");
    ui.answerText.textContent = "Qwen читает контекст…";

    const response = await sendMessage({
      type: "jtt:explain",
      payload: {
        selected,
        current: cue.text,
        videoTitle: state.title,
        channelName: state.channelName,
        channelId: state.channelId,
        description: state.description.slice(0, 1200),
        before: state.cues.slice(Math.max(0, cueIndex - 3), cueIndex).map((item) => item.text),
        after: state.cues.slice(cueIndex + 1, cueIndex + 4).map((item) => item.text)
      }
    });

    ui.answerText.classList.remove("jtt-loading");
    if (!response?.ok) {
      ui.answerText.textContent = response?.error || "Не удалось получить объяснение.";
      checkModel();
      return;
    }
    const resolvedSelected = response.resolvedSelected || selected;
    ui.selectedWord.textContent = resolvedSelected === "вся реплика" ? "вся реплика" : `「${resolvedSelected}」`;
    renderDictionary(response.dictionary || [], resolvedSelected);
    ui.answerText.textContent = response.text;
    ui.answerCard.classList.toggle("jtt-answer-error", Boolean(response.modelError));
  }

  function renderDictionary(entries, selected) {
    ui.dictionaryEntries.replaceChildren();
    ui.dictionaryQuery.textContent = selected === "вся реплика" ? "" : `「${selected}」`;
    if (!entries.length) {
      ui.dictionaryCard.hidden = true;
      return;
    }

    entries.forEach((entry, index) => {
      const article = el("article", "jtt-dictionary-entry");
      const heading = el("div", "jtt-dictionary-heading");
      const word = el("span", "jtt-dictionary-word", entry.word);
      const reading = el("span", "jtt-dictionary-reading", entry.readings.join("・") || "чтение не указано");
      heading.append(word, reading);
      if (!entry.exact && entry.matched !== selected) {
        heading.append(el("span", "jtt-base-badge", "словарная форма"));
      }

      const pronunciation = createPronunciation(entry, selected);
      const parts = entry.parts?.length ? el("div", "jtt-dictionary-parts", entry.parts.join(" · ")) : null;
      const meanings = entry.russian?.length ? entry.russian : entry.english || [];
      const list = el("ol", "jtt-meaning-list");
      meanings.slice(0, index === 0 ? 6 : 3).forEach((meaning) => {
        list.append(el("li", "", meaning));
      });
      if (!entry.russian?.length && entry.english?.length) {
        article.append(heading, pronunciation);
        if (parts) article.append(parts);
        article.append(el("div", "jtt-english-note", "Русского значения пока нет; ниже английский вариант."), list);
      } else {
        article.append(heading, pronunciation);
        if (parts) article.append(parts);
        article.append(list);
      }
      ui.dictionaryEntries.append(article);
    });
    ui.dictionaryCard.hidden = false;
  }

  function createPronunciation(entry, selected) {
    const reading = entry.readings?.[0] || entry.word || "";
    const sourceText = entry.exact ? (entry.matched || selected || entry.word) : (selected || entry.word);
    const row = el("div", "jtt-pronunciation-row");
    const transcription = kanaToRomaji(reading);
    row.append(el("span", "jtt-romaji", transcription ? `ромадзи: ${transcription}` : "ромадзи не найдено"));

    const speak = el("button", "jtt-pronunciation-button", "🔊 Слушать");
    speak.type = "button";
    speak.title = `Произнести «${reading}» по-японски`;
    const audioRequest = sendMessage({ type: "jtt:pronounce", text: reading });
    speak.addEventListener("click", () => speakJapanese(reading, speak, audioRequest));

    const online = el("a", "jtt-translate-link", "Google ↗");
    online.href = `https://translate.google.com/?sl=ja&tl=ru&text=${encodeURIComponent(sourceText || reading)}&op=translate`;
    online.target = "_blank";
    online.rel = "noopener noreferrer";
    online.title = "Открыть слово в Google Translate — там можно включить озвучивание";
    row.append(speak, online);
    return row;
  }

  async function speakJapanese(text, button, audioRequest) {
    if (!text) return;
    if (button.classList.contains("jtt-pronunciation-speaking")) {
      state.pronunciationAudio?.pause();
      window.speechSynthesis?.cancel();
      button.textContent = "🔊 Слушать";
      button.classList.remove("jtt-pronunciation-speaking");
      return;
    }

    state.pronunciationAudio?.pause();
    window.speechSynthesis?.cancel();
    button.textContent = "Загрузка…";
    try {
      const response = await audioRequest;
      if (!response?.ok || !response.audio) throw new Error(response?.error || "Сетевой звук недоступен.");
      const audio = new Audio(response.audio);
      state.pronunciationAudio = audio;
      const reset = () => {
        button.textContent = "🔊 Слушать";
        button.classList.remove("jtt-pronunciation-speaking");
      };
      audio.addEventListener("playing", () => {
        button.textContent = "■ Стоп";
        button.classList.add("jtt-pronunciation-speaking");
      });
      audio.addEventListener("ended", reset, { once: true });
      audio.addEventListener("error", reset, { once: true });
      await audio.play();
      return;
    } catch (_error) {
      speakWithSystemVoice(text, button);
    }
  }

  function speakWithSystemVoice(text, button) {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance !== "function") {
      button.textContent = "Откройте Google";
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.78;
    utterance.pitch = 1;
    const voices = window.speechSynthesis.getVoices();
    utterance.voice = voices.find((voice) => /^ja(?:-|_)/i.test(voice.lang) && voice.localService)
      || voices.find((voice) => /^ja(?:-|_)/i.test(voice.lang))
      || null;

    const reset = () => {
      button.textContent = "🔊 Слушать";
      button.classList.remove("jtt-pronunciation-speaking");
    };
    utterance.onstart = () => {
      button.textContent = "■ Стоп";
      button.classList.add("jtt-pronunciation-speaking");
    };
    utterance.onend = reset;
    utterance.onerror = reset;
    window.speechSynthesis.speak(utterance);
  }

  function kanaToRomaji(value) {
    const kana = Array.from(String(value || ""), (character) => {
      const code = character.charCodeAt(0);
      return code >= 0x30a1 && code <= 0x30f6 ? String.fromCharCode(code - 0x60) : character;
    }).join("");
    let result = "";
    let geminate = false;

    for (let index = 0; index < kana.length; index += 1) {
      const character = kana[index];
      if (character === "っ") {
        geminate = true;
        continue;
      }
      if (character === "ー") {
        const lastVowel = Array.from(result).reverse().find((letter) => "aeiou".includes(letter));
        if (lastVowel) result += lastVowel;
        continue;
      }

      const pair = kana.slice(index, index + 2);
      let syllable = romajiPairs[pair];
      if (syllable) index += 1;
      else syllable = romajiSingle[character] || character;

      if (character === "ん") {
        const nextPair = romajiPairs[kana.slice(index + 1, index + 3)];
        const next = nextPair || romajiSingle[kana[index + 1]] || "";
        syllable = /^[bmp]/.test(next) ? "m" : /^[aeiouy]/.test(next) ? "n'" : "n";
      }
      if (geminate && syllable) {
        const onset = syllable.match(/^(ch|sh|ts|[bcdfghjkpqrstvwxyz])/);
        if (onset) result += onset[1] === "ch" ? "t" : onset[1][0];
        geminate = false;
      }
      result += syllable;
    }
    return result;
  }

  function seekTo(index) {
    const video = document.querySelector("video");
    const cue = state.cues[index];
    if (!video || !cue) return;
    video.currentTime = Math.max(0, cue.startMs / 1000 + 0.03);
    state.activeIndex = index;
    renderCurrentCue();
    renderNearby();
  }

  async function checkModel() {
    const response = await sendMessage({ type: "jtt:health" });
    state.modelOnline = Boolean(response?.ok);
    ui.dot.classList.toggle("jtt-dot-online", state.modelOnline);
    ui.modelStatus.textContent = state.modelOnline
      ? "Qwen работает локально"
      : "Qwen выключена — запустите приложение";
  }

  function setCaptionMessage(message) {
    ui.currentText.replaceChildren();
    ui.currentText.textContent = message;
    ui.explainLine.disabled = true;
    ui.nearby.replaceChildren();
  }

  function sendMessage(message) {
    return new Promise((resolve) => {
      try {
        chrome.runtime.sendMessage(message, (response) => {
          if (chrome.runtime.lastError) {
            resolve({ ok: false, error: chrome.runtime.lastError.message });
            return;
          }
          resolve(response);
        });
      } catch (error) {
        resolve({ ok: false, error: error?.message || "Ошибка расширения." });
      }
    });
  }

  function formatTime(milliseconds) {
    const seconds = Math.max(0, Math.floor(milliseconds / 1000));
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return `${minutes}:${String(rest).padStart(2, "0")}`;
  }

  function el(tag, className = "", text = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
})();
