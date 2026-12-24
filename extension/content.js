(() => {
  if (window.__JAPANESE_TUBE_TUTOR_LOADED__) return;
  window.__JAPANESE_TUBE_TUTOR_LOADED__ = true;

  document.querySelectorAll(".jtt-panel, .jtt-toggle").forEach((node) => node.remove());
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
    requestSerial: 0,
    explanationSerial: 0,
    targetLanguage: "en",
    followCurrent: true,
    repeatCue: false,
    transcriptKey: "",
    lastSelection: null,
    showRomaji: true,
    readingSerial: 0,
    readingCache: new Map(),
    savePayload: null,
    // On-video subtitles (0.9.0)
    overlay: true,
    // The line translation is hidden until the 訳 button / E asks for it (that line only);
    // alwaysTranslation (Shift+E) shows it under every line.
    alwaysTranslation: false,
    revealedLine: "",
    hoverPause: true,
    autoPause: false,
    fontScale: 1,
    translationCues: [],
    translationLabel: "",
    translationSerial: 0,
    lineTranslations: new Map(),
    hoverPaused: false,
    autoPausedIndex: -1,
    cardPinned: false,
    cardSerial: 0
  };

  const ui = createUi();
  const ov = createOverlay();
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
  ui.romajiToggle.addEventListener("change", () => {
    state.showRomaji = ui.romajiToggle.checked;
    chrome.storage.local.set({ showRomaji: state.showRomaji });
    renderCurrentCue();
  });
  ui.saveWord.addEventListener("click", async () => {
    if (!state.savePayload || ui.saveWord.disabled) return;
    const payload = { ...state.savePayload };
    const selectionSerial = state.explanationSerial;
    ui.saveWord.disabled = true;
    ui.saveStatus.textContent = "Сохраняю…";
    const response = await sendMessage({ type: "jtt:save-word", payload });
    if (selectionSerial !== state.explanationSerial) return;
    ui.saveStatus.textContent = response?.ok
      ? `${response.duplicate ? "Обновлено" : "Сохранено"} · ${response.count} слов в коллекции Anki`
      : response?.error || "Не удалось сохранить слово.";
    ui.saveWord.disabled = !state.savePayload;
  });
  ui.targetLanguage.addEventListener("change", () => {
    state.targetLanguage = ui.targetLanguage.value === "ru" ? "ru" : "en";
    chrome.storage.local.set({ targetLanguage: state.targetLanguage });
    hideCard(true); // it is in the previous language
    renderOverlay(true);
    loadTranslationTrack();
    if (state.lastSelection) explainSelection(state.lastSelection.selected, state.lastSelection.cueIndex);
  });
  ui.search.addEventListener("input", () => renderNearby());
  ui.follow.addEventListener("click", () => {
    ui.search.value = "";
    setFollowCurrent(true);
    renderNearby();
  });
  ui.nearby.addEventListener("wheel", () => setFollowCurrent(false), { passive: true });
  ui.nearby.addEventListener("touchstart", () => setFollowCurrent(false), { passive: true });
  ui.nearby.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].includes(event.key)) setFollowCurrent(false);
  });
  ui.nearby.addEventListener("pointerdown", (event) => {
    if (event.target === ui.nearby) setFollowCurrent(false);
  });
  ui.previous.addEventListener("click", () => seekTo(Math.max(0, state.activeIndex - 1)));
  ui.next.addEventListener("click", () => seekTo(Math.min(state.cues.length - 1, state.activeIndex + 1)));
  ui.repeat.addEventListener("click", () => {
    state.repeatCue = !state.repeatCue;
    ui.repeat.setAttribute("aria-pressed", String(state.repeatCue));
  });
  ui.copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(ui.answerText.textContent);
      ui.copy.textContent = "Скопировано ✓";
    } catch (_error) {
      ui.copy.textContent = "Выделите текст для копирования";
    }
    window.setTimeout(() => { ui.copy.textContent = "Копировать"; }, 1800);
  });
  // Keep YouTube's player shortcuts from intercepting typing or navigation in the panel.
  ["keydown", "keyup"].forEach((type) => ui.panel.addEventListener(type, (event) => {
    if (type === "keydown" && event.key === "Escape") setPanelOpen(false);
    event.stopPropagation();
  }));
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.panelOpen) setPanelOpen(false);
  });
  chrome.storage.local.get({ targetLanguage: "en", showRomaji: true, overlay: true, alwaysTranslation: false,
    hoverPause: true, autoPause: false, fontScale: 1, panelOpen: false }, (settings) => {
    if (chrome.runtime.lastError) return;
    state.targetLanguage = settings.targetLanguage === "ru" ? "ru" : "en";
    ui.targetLanguage.value = state.targetLanguage;
    state.showRomaji = settings.showRomaji !== false;
    ui.romajiToggle.checked = state.showRomaji;
    state.overlay = settings.overlay !== false;
    state.alwaysTranslation = settings.alwaysTranslation === true;
    state.hoverPause = settings.hoverPause !== false;
    state.autoPause = settings.autoPause === true;
    state.fontScale = Math.min(1.8, Math.max(0.6, Number(settings.fontScale) || 1));
    setPanelOpen(settings.panelOpen === true, false);
    syncSettingsUi();
    applyAutoPause();
    renderCurrentCue();
  });

  setPanelOpen(false, false);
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
          <div class="jtt-title">Japanese Tube Tutor <small>v0.9.0</small></div>
        </div>
        <button class="jtt-icon-button jtt-close" type="button" aria-label="Закрыть">×</button>
      </header>
      <div class="jtt-body" tabindex="0" aria-label="Панель Japanese Tube Tutor">
      <div class="jtt-toolbar">
        <label class="jtt-select-wrap">
          <span>Дорожка субтитров</span>
          <select class="jtt-track-select" aria-label="Дорожка субтитров"></select>
        </label>
        <button class="jtt-icon-button jtt-refresh" type="button" title="Обновить">↻</button>
      </div>
      <label class="jtt-select-wrap jtt-language-wrap">
        <span>Перевод и объяснения</span>
        <select class="jtt-target-language" aria-label="Язык перевода">
          <option value="en">日本語 → English</option>
          <option value="ru">日本語 → Русский</option>
        </select>
      </label>
      <div class="jtt-settings">
        <label class="jtt-switch"><input type="checkbox" class="jtt-overlay-toggle" checked><span>Субтитры на видео</span><kbd>H</kbd></label>
        <label class="jtt-switch"><input type="checkbox" class="jtt-romaji-toggle" checked><span>Фуригана над кандзи</span><kbd>R</kbd></label>
        <label class="jtt-switch"><input type="checkbox" class="jtt-translation-toggle"><span>Перевод под каждой репликой</span><kbd>⇧E</kbd></label>
        <label class="jtt-switch"><input type="checkbox" class="jtt-hover-pause-toggle" checked><span>Пауза при наведении</span></label>
        <label class="jtt-switch"><input type="checkbox" class="jtt-auto-pause-toggle"><span>Пауза после каждой реплики</span><kbd>Q</kbd></label>
        <label class="jtt-size-setting"><span>Размер субтитров</span><input type="range" class="jtt-size" min="0.6" max="1.8" step="0.05" value="1"><kbd>− +</kbd></label>
        <div class="jtt-translation-source"></div>
      </div>
      <div class="jtt-status-row">
        <span class="jtt-dot"></span>
        <span class="jtt-model-status">Проверяю модель…</span>
      </div>
      <section class="jtt-current-card">
        <div class="jtt-section-label">Текущая реплика</div>
        <div class="jtt-current-romaji" hidden role="status"></div>
        <div class="jtt-current-text">Откройте видео с японскими субтитрами.</div>
        <button class="jtt-explain-line" type="button">Объяснить всю реплику</button>
        <div class="jtt-playback-controls">
          <button class="jtt-previous" type="button" title="Предыдущая реплика" aria-label="Предыдущая реплика">←</button>
          <button class="jtt-repeat" type="button" aria-pressed="false" title="Повторять текущую реплику">↻ Повтор</button>
          <button class="jtt-next" type="button" title="Следующая реплика" aria-label="Следующая реплика">→</button>
        </div>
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
          <span class="jtt-section-label">Объяснение нейросети</span>
          <span class="jtt-selected-word"></span>
        </div>
        <div class="jtt-answer-text"></div>
        <button class="jtt-copy" type="button">Копировать</button>
        <button class="jtt-save-word" type="button" disabled>＋ В Anki</button>
        <div class="jtt-save-status" role="status"></div>
      </section>
      <section class="jtt-nearby-section">
        <div class="jtt-transcript-head">
          <span class="jtt-section-label">Все субтитры <span class="jtt-cue-count"></span></span>
          <button class="jtt-follow" type="button" aria-pressed="true">К текущей ↗</button>
        </div>
        <input class="jtt-search" type="search" placeholder="Поиск по японским субтитрам…" aria-label="Поиск по субтитрам">
        <div class="jtt-nearby" tabindex="0" aria-label="Все субтитры"></div>
      </section>
      </div>
      <footer class="jtt-footer"><kbd>A</kbd> <kbd>D</kbd> реплики · <kbd>S</kbd> повтор · наведите на слово, клик — подробный разбор</footer>
    `;

    document.documentElement.append(toggle, panel);
    return {
      toggle,
      panel,
      body: panel.querySelector(".jtt-body"),
      targetLanguage: panel.querySelector(".jtt-target-language"),
      search: panel.querySelector(".jtt-search"),
      follow: panel.querySelector(".jtt-follow"),
      cueCount: panel.querySelector(".jtt-cue-count"),
      previous: panel.querySelector(".jtt-previous"),
      next: panel.querySelector(".jtt-next"),
      repeat: panel.querySelector(".jtt-repeat"),
      copy: panel.querySelector(".jtt-copy"),
      romajiToggle: panel.querySelector(".jtt-romaji-toggle"),
      overlayToggle: panel.querySelector(".jtt-overlay-toggle"),
      translationToggle: panel.querySelector(".jtt-translation-toggle"),
      hoverPauseToggle: panel.querySelector(".jtt-hover-pause-toggle"),
      autoPauseToggle: panel.querySelector(".jtt-auto-pause-toggle"),
      size: panel.querySelector(".jtt-size"),
      translationSource: panel.querySelector(".jtt-translation-source"),
      currentRomaji: panel.querySelector(".jtt-current-romaji"),
      saveWord: panel.querySelector(".jtt-save-word"),
      saveStatus: panel.querySelector(".jtt-save-status"),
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

  function setPanelOpen(open, remember = true) {
    state.panelOpen = open;
    if (remember) chrome.storage.local.set({ panelOpen: open });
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
    if (event.data?.source === SOURCE && event.data?.type === "timedtext") { onTimedText(event.data.url, event.data.text); return; }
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
    state.signedUrl = "";
    state.requestSerial += 1;
    state.explanationSerial += 1;
    state.cues = [];
    state.activeIndex = -1;
    state.transcriptKey = "";
    state.lastSelection = null;
    state.savePayload = null;
    ui.saveWord.disabled = true;
    ui.answerCard.hidden = true;
    ui.dictionaryCard.hidden = true;
    ui.search.value = "";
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
    state.explanationSerial += 1;
    state.lastSelection = null;
    state.savePayload = null;
    ui.saveWord.disabled = true;
    state.cues = [];
    state.activeIndex = -1;
    state.transcriptKey = "";
    ui.answerCard.hidden = true;
    ui.dictionaryCard.hidden = true;
    state.liveFallback = false;
    ui.trackSelect.value = track.id;
    setCaptionMessage("Загружаю субтитры…");
    const serial = ++state.requestSerial;

    const response = await sendMessage({ type: "jtt:captions", url: track.baseUrl });
    if (serial !== state.requestSerial) return;
    if (!response?.ok) {
      // Ask the player itself to load the track; its signed response arrives via onTimedText.
      state.liveFallback = true;
      state.cues = [];
      setCaptionMessage("Загружаю субтитры через плеер YouTube…");
      // Retried a few times: during a pre-roll ad the player loads the ad's captions instead.
      [0, 2500, 6000, 11000, 18000, 30000].forEach((delay) => window.setTimeout(() => {
        if (serial !== state.requestSerial || !state.liveFallback || state.cues.length) return;
        window.postMessage({ source: SOURCE, type: "request-captions", languageCode: track.languageCode, kind: track.kind }, "*");
      }, delay));
      window.setTimeout(() => {
        if (serial === state.requestSerial && state.liveFallback && !state.cues.length) {
          setCaptionMessage("Не удалось загрузить всю дорожку. Включите кнопку CC — приложение будет читать видимые субтитры по мере просмотра.");
        }
      }, 32000);
      return;
    }

    state.cues = response.cues || [];
    state.transcriptKey = "";
    state.activeIndex = -1;
    if (!state.cues.length) {
      setCaptionMessage("Дорожка оказалась пустой. Выберите другую дорожку.");
      return;
    }
    loadTranslationTrack();
    updateActiveCue(true);
  }

  function parseTimedText(text) {
    const draft = [];
    const raw = String(text || "").trim();
    if (raw.startsWith("{")) {
      let data;
      try { data = JSON.parse(raw); } catch (_error) { return []; }
      (Array.isArray(data.events) ? data.events : []).filter((event) => Array.isArray(event.segs)).forEach((event) => {
        draft.push({ startMs: Number(event.tStartMs || 0), durationMs: Number(event.dDurationMs || 0),
          text: event.segs.map((segment) => segment.utf8 || "").join("") });
      });
    } else if (raw.startsWith("<")) {
      const xml = new DOMParser().parseFromString(raw, "text/xml");
      xml.querySelectorAll("p[t], text[start]").forEach((node) => {
        const seconds = node.tagName === "text";
        const start = Number(node.getAttribute(seconds ? "start" : "t") || 0) * (seconds ? 1000 : 1);
        const duration = Number(node.getAttribute(seconds ? "dur" : "d") || 0) * (seconds ? 1000 : 1);
        draft.push({ startMs: start, durationMs: duration, text: node.textContent || "" });
      });
    }
    const cues = draft.map((cue) => ({ ...cue, text: cue.text.replace(/\s*\n\s*/g, " ").replace(/\s+/g, " ").trim() }))
      .filter((cue) => cue.text);
    return cues.map((cue, index) => {
      const nextStart = cues[index + 1]?.startMs;
      const durationMs = cue.durationMs > 0 ? cue.durationMs : nextStart ? Math.max(500, nextStart - cue.startMs) : 3500;
      return { ...cue, durationMs, endMs: cue.startMs + durationMs };
    });
  }

  function onTimedText(url, text) {
    let params;
    try { params = new URL(url, location.href).searchParams; } catch (_error) { return; }
    if (params.get("v") && state.videoId && params.get("v") !== state.videoId) return;
    const cues = parseTimedText(text);
    if (!cues.length) return;
    const language = (params.get("lang") || "").toLowerCase();
    const translated = (params.get("tlang") || "").toLowerCase();
    const track = state.tracks.find((candidate) => candidate.id === state.selectedTrackId);
    if (!translated && track && language === track.languageCode.toLowerCase()
      && (params.get("kind") === "asr") === (track.kind === "asr")) {
      state.signedUrl = url;
      if (state.liveFallback || !state.cues.length) {
        state.liveFallback = false;
        state.cues = cues;
        state.transcriptKey = "";
        state.activeIndex = -1;
        loadTranslationTrack();
        updateActiveCue(true);
      }
    } else if (translated.split("-")[0] === state.targetLanguage && !state.translationCues.length) {
      state.translationCues = cues;
      state.translationLabel = translated ? "автоперевод YouTube" : "дорожка YouTube";
      syncSettingsUi();
      renderOverlay(true);
    }
  }

  // Share of Japanese lines that start together with a line of the other track.
  function alignment(cues) {
    if (!state.cues.length) return 0;
    const starts = cues.map((cue) => cue.startMs);
    let matched = 0;
    state.cues.forEach((cue) => {
      let low = 0, high = starts.length - 1;
      while (low < high) { const middle = (low + high) >> 1; if (starts[middle] < cue.startMs) low = middle + 1; else high = middle; }
      const near = [starts[low], starts[low - 1]].filter((value) => value !== undefined);
      if (near.some((value) => Math.abs(value - cue.startMs) <= 350)) matched += 1;
    });
    return matched / state.cues.length;
  }

  // Signed variants of the player's own caption URL (same token, another language).
  function signedVariant(changes) {
    if (!state.signedUrl) return "";
    const url = new URL(state.signedUrl, location.href);
    Object.entries(changes).forEach(([key, value]) => {
      if (value === null) url.searchParams.delete(key);
      else url.searchParams.set(key, value);
    });
    url.searchParams.set("fmt", "json3");
    return url.toString();
  }

  async function fetchSignedCues(url) {
    try {
      const response = await fetch(url, { credentials: "include" });
      return response.ok ? parseTimedText(await response.text()) : [];
    } catch (_error) {
      return [];
    }
  }

  function updateActiveCue(force = false) {
    if (state.liveFallback) {
      captureVisibleCaption();
      return;
    }
    if (!state.cues.length) return;
    const video = document.querySelector("video");
    if (!video) return;
    const repeating = state.cues[state.activeIndex];
    if (state.repeatCue && repeating && !video.paused
      && video.currentTime * 1000 >= repeating.endMs
      && video.currentTime * 1000 < repeating.endMs + 800) {
      video.currentTime = repeating.startMs / 1000;
      return;
    }
    const index = findCueIndex(video.currentTime * 1000);
    if (!force && index === state.activeIndex) { renderOverlay(); return; }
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
    renderOverlay();
    const cue = state.cues[state.activeIndex];
    const serial = ++state.readingSerial;
    ui.currentRomaji.hidden = true;
    ui.currentRomaji.textContent = "";
    ui.currentText.replaceChildren();
    ui.previous.disabled = state.activeIndex <= 0;
    ui.next.disabled = state.activeIndex < 0 || state.activeIndex >= state.cues.length - 1;
    ui.repeat.disabled = !cue;
    if (!cue) {
      ui.currentText.textContent = "Перемотайте видео к реплике с субтитрами.";
      ui.explainLine.disabled = true;
      return;
    }

    ui.explainLine.disabled = false;
    prefetchReadings(state.activeIndex);
    renderTokens(ui.currentText, cue.text, (token) => explainSelection(token, state.activeIndex));
    if (state.showRomaji && /[\u3040-\u30ff\u3400-\u9fff]/u.test(cue.text)) {
      const key = readingKey(cue.text);
      const cached = state.readingCache.get(key);
      if (cached?.ok) showReading(cached);
      else sendMessage({ type: "jtt:reading", payload: { text: cue.text, targetLanguage: state.targetLanguage } }).then((result) => {
        if (result?.ok) {
          state.readingCache.set(key, result);
          if (state.readingCache.size > 300) state.readingCache.delete(state.readingCache.keys().next().value);
        }
        if (serial === state.readingSerial) showReading(result);
      });
    }
    function showReading(result) {
      ui.currentRomaji.hidden = Boolean(result?.ok);
      ui.currentRomaji.textContent = result?.ok ? "" : "Фуригана недоступна: запустите локальный сервис чтений.";
      if (!result?.ok || !result.lines?.length) return;
      ui.currentText.replaceChildren();
      const cueIndex = state.activeIndex;
      result.lines.forEach((line, lineIndex) => {
        if (lineIndex) ui.currentText.append(document.createTextNode("\n"));
        line.tokens.forEach((token) => {
          if (!token.word) { ui.currentText.append(document.createTextNode(token.surface)); return; }
          const button = el("button", "jtt-word");
          button.type = "button";
          button.title = `Объяснить «${token.surface}»`;
          appendRuby(button, token);
          button.querySelectorAll("ruby").forEach((ruby) => ruby.classList.add("jtt-ruby"));
          button.addEventListener("click", () => explainSelection(token.surface, cueIndex));
          ui.currentText.append(button);
        });
      });
    }
  }

  function renderNearby() {
    const query = ui.search.value.trim().normalize("NFKC").toLowerCase();
    const key = `${state.cues.length}:${query}`;
    if (key !== state.transcriptKey) {
      state.transcriptKey = key;
      const fragment = document.createDocumentFragment();
      let matches = 0;
      state.cues.forEach((cue, index) => {
        if (query && !cue.text.normalize("NFKC").toLowerCase().includes(query)) return;
        const row = el("button", "jtt-cue-row");
        row.type = "button";
        row.dataset.cueIndex = index;
        row.append(el("span", "jtt-cue-time", formatTime(cue.startMs)), el("span", "jtt-cue-text", cue.text));
        row.addEventListener("click", () => seekTo(index));
        fragment.append(row);
        matches += 1;
      });
      if (!matches && state.cues.length) fragment.append(el("div", "jtt-empty", "Ничего не найдено"));
      ui.cueCount.textContent = query ? `(${matches}/${state.cues.length})` : `(${state.cues.length})`;
      ui.nearby.replaceChildren(fragment);
    }
    ui.nearby.querySelector(".jtt-cue-active")?.classList.remove("jtt-cue-active");
    const active = ui.nearby.querySelector(`[data-cue-index="${state.activeIndex}"]`);
    if (!active) return;
    active.classList.add("jtt-cue-active");
    if (!state.followCurrent || query) return;
    const rowRect = active.getBoundingClientRect();
    const listRect = ui.nearby.getBoundingClientRect();
    if (rowRect.top < listRect.top || rowRect.bottom > listRect.bottom) {
      ui.nearby.scrollTop += rowRect.top - listRect.top - ui.nearby.clientHeight / 3;
    }
  }

  function setFollowCurrent(enabled) {
    state.followCurrent = enabled;
    ui.follow.setAttribute("aria-pressed", String(enabled));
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
    const serial = ++state.explanationSerial;
    const targetLanguage = state.targetLanguage;
    state.lastSelection = { selected, cueIndex };
    state.savePayload = selected === "вся реплика" ? null : {
      word: selected, context: cue.text, targetLanguage,
      source: location.href, sourceTitle: state.title, timestamp: cue.startMs / 1000
    };
    ui.saveWord.disabled = !state.savePayload;
    ui.saveStatus.textContent = "";
    const video = document.querySelector("video");
    video?.pause();
    ui.answerCard.hidden = false;
    ui.dictionaryCard.hidden = true;
    ui.selectedWord.textContent = selected === "вся реплика" ? "вся реплика" : `「${selected}」`;
    ui.answerText.classList.add("jtt-loading");
    ui.answerCard.classList.remove("jtt-answer-error");
    ui.copy.disabled = true;
    ui.answerText.textContent = "Модель читает контекст…";

    const response = await sendMessage({
      type: "jtt:explain",
      payload: {
        selected,
        targetLanguage,
        current: cue.text,
        videoTitle: state.title,
        channelName: state.channelName,
        channelId: state.channelId,
        description: state.description.slice(0, 1200),
        before: state.cues.slice(Math.max(0, cueIndex - 3), cueIndex).map((item) => item.text),
        after: state.cues.slice(cueIndex + 1, cueIndex + 4).map((item) => item.text)
      }
    });
    if (serial !== state.explanationSerial) return;
    ui.answerText.classList.remove("jtt-loading");
    ui.copy.disabled = false;
    if (!response?.ok) {
      ui.answerText.textContent = response?.error || "Не удалось получить объяснение.";
      checkModel();
      return;
    }
    const resolvedSelected = response.resolvedSelected || selected;
    ui.selectedWord.textContent = resolvedSelected === "вся реплика" ? "вся реплика" : `「${resolvedSelected}」`;
    renderDictionary(response.dictionary || [], resolvedSelected);
    ui.answerText.textContent = response.text;
    if (state.savePayload) {
      const entry = response.dictionary?.[0];
      const meanings = targetLanguage === "en" ? entry?.english : entry?.russian;
      state.savePayload = { ...state.savePayload, word: resolvedSelected,
        meaning: (meanings || []).join("; "), explanation: response.modelError ? "" : response.text };
    }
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
      const primary = state.targetLanguage === "en" ? entry.english : entry.russian;
      const secondary = state.targetLanguage === "en" ? entry.russian : entry.english;
      const meanings = primary?.length ? primary : secondary || [];
      const list = el("ol", "jtt-meaning-list");
      meanings.slice(0, index === 0 ? 6 : 3).forEach((meaning) => {
        list.append(el("li", "", meaning));
      });
      if (!primary?.length && secondary?.length) {
        article.append(heading, pronunciation);
        if (parts) article.append(parts);
        article.append(el("div", "jtt-english-note", state.targetLanguage === "en"
          ? "No English entry; showing the Russian dictionary meaning."
          : "Русского значения пока нет; ниже английский вариант."), list);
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
    row.append(el("span", "jtt-romaji", reading ? `Чтение: ${reading}` : "Чтение не найдено"));

    const speak = el("button", "jtt-pronunciation-button", "🔊 Слушать");
    speak.type = "button";
    speak.title = `Произнести «${reading}» по-японски`;
    const audioRequest = sendMessage({ type: "jtt:pronounce", text: reading });
    speak.addEventListener("click", () => speakJapanese(reading, speak, audioRequest));

    const online = el("a", "jtt-translate-link", "Google ↗");
    online.href = `https://translate.google.com/?sl=ja&tl=${state.targetLanguage}&text=${encodeURIComponent(sourceText || reading)}&op=translate`;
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
    setFollowCurrent(true);
    renderCurrentCue();
    renderNearby();
  }

  async function checkModel() {
    const response = await sendMessage({ type: "jtt:health" });
    state.modelOnline = Boolean(response?.ok);
    ui.dot.classList.toggle("jtt-dot-online", state.modelOnline);
    ui.modelStatus.textContent = state.modelOnline
      ? "Модель работает локально"
      : "Модель выключена — запустите приложение";
  }

  function setCaptionMessage(message) {
    state.readingSerial += 1;
    renderOverlay();
    ui.currentRomaji.hidden = true;
    ui.currentRomaji.textContent = "";
    ui.currentText.replaceChildren();
    ui.currentText.textContent = message;
    ui.explainLine.disabled = true;
    ui.previous.disabled = true;
    ui.next.disabled = true;
    ui.repeat.disabled = true;
    ui.cueCount.textContent = "";
    ui.nearby.replaceChildren();
  }

  // ---------------------------------------------------------------------------------------
  // On-video subtitles: furigana, hover card, translation line, study shortcuts (0.9.0).
  // Lives inside the player, so it also works in fullscreen where the side panel is hidden.
  // ---------------------------------------------------------------------------------------
  ui.overlayToggle.addEventListener("change", () => setSetting("overlay", ui.overlayToggle.checked));
  ui.translationToggle.addEventListener("change", () => setSetting("alwaysTranslation", ui.translationToggle.checked));
  ui.hoverPauseToggle.addEventListener("change", () => setSetting("hoverPause", ui.hoverPauseToggle.checked));
  ui.autoPauseToggle.addEventListener("change", () => setSetting("autoPause", ui.autoPauseToggle.checked));
  ui.size.addEventListener("input", () => setSetting("fontScale", Number(ui.size.value)));
  window.addEventListener("keydown", onStudyKey, true);
  window.setInterval(attachOverlay, 1000);

  function createOverlay() {
    const root = el("div", "jtt-ov");
    root.setAttribute("lang", "ja");
    const card = el("div", "jtt-ov-card");
    card.hidden = true;
    const line = el("div", "jtt-ov-line");
    const translation = el("div", "jtt-ov-translation");
    const toast = el("div", "jtt-ov-toast");
    toast.hidden = true;
    root.append(card, line, translation);
    root.addEventListener("mouseenter", () => {
      if (!state.hoverPause || !line.childElementCount) return;
      const video = document.querySelector("video");
      if (video && !video.paused) { state.hoverPaused = true; video.pause(); }
    });
    root.addEventListener("mouseleave", () => {
      window.setTimeout(() => {
        if (root.matches(":hover")) return;
        if (!state.cardPinned) hideCard();
        const video = document.querySelector("video");
        if (state.hoverPaused && video?.paused) video.play().catch(() => {});
        state.hoverPaused = false;
      }, 350);
    });
    // YouTube's player toggles playback on click; clicks on our subtitles are ours.
    ["click", "dblclick", "mousedown", "mouseup", "pointerdown", "pointerup"].forEach((type) =>
      root.addEventListener(type, (event) => event.stopPropagation()));
    return { root, card, line, translation, toast, toastTimer: 0, hoverTimer: 0, resizeObserver: null, lineKey: "" };
  }

  function attachOverlay() {
    const video = document.querySelector("video");
    const host = document.getElementById("movie_player") || video?.parentElement;
    if (!host) return;
    if (ov.root.parentElement !== host) {
      host.append(ov.root, ov.toast);
      ov.resizeObserver?.disconnect();
      ov.resizeObserver = new ResizeObserver(updateOverlaySize);
      ov.resizeObserver.observe(host);
      updateOverlaySize();
    }
    host.classList.toggle("jtt-hide-native", state.overlay && Boolean(state.cues.length));
  }

  function updateOverlaySize() {
    const host = ov.root.parentElement;
    if (!host) return;
    const height = host.clientHeight || 360;
    ov.root.style.setProperty("--jtt-ov-size", `${Math.round(Math.max(16, height * 0.052) * state.fontScale)}px`);
  }

  function setSetting(key, value) {
    state[key] = value;
    chrome.storage.local.set({ [key]: value });
    if (key === "fontScale") updateOverlaySize();
    if (key === "autoPause") { state.autoPausedIndex = -1; applyAutoPause(); }
    if (key === "alwaysTranslation") state.revealedLine = "";
    syncSettingsUi();
    renderOverlay(true);
  }

  function syncSettingsUi() {
    ui.overlayToggle.checked = state.overlay;
    ui.translationToggle.checked = state.alwaysTranslation;
    ui.hoverPauseToggle.checked = state.hoverPause;
    ui.autoPauseToggle.checked = state.autoPause;
    ui.size.value = String(state.fontScale);
    ui.translationSource.textContent = state.translationLabel ? `Перевод: ${state.translationLabel}` : "";
  }

  function toast(message) {
    ov.toast.textContent = message;
    ov.toast.hidden = false;
    window.clearTimeout(ov.toastTimer);
    ov.toastTimer = window.setTimeout(() => { ov.toast.hidden = true; }, 1600);
  }

  // The words come with their dictionary meanings, so another language is another answer.
  function readingKey(text) { return `${state.targetLanguage}:${text}`; }

  function prefetchReadings(index) {
    for (let next = index + 1; next <= index + 3; next += 1) {
      const text = state.cues[next]?.text;
      const key = readingKey(text);
      if (!text || state.readingCache.has(key) || !/[\u3040-\u30ff\u3400-\u9fff]/u.test(text)) continue;
      state.readingCache.set(key, null); // in flight
      sendMessage({ type: "jtt:reading", payload: { text, targetLanguage: state.targetLanguage } }).then((result) => {
        state.readingCache.set(key, result?.ok ? result : { ok: false, failedAt: Date.now() });
      });
    }
  }

  function renderOverlay(force = false) {
    attachOverlay();
    const cue = state.cues[state.activeIndex];
    const video = document.querySelector("video");
    const now = video ? video.currentTime * 1000 : 0;
    const visible = Boolean(state.overlay && cue && video && now >= cue.startMs - 250 && now <= cue.endMs + 300);
    const key = visible ? `${state.activeIndex}:${cue.text}:${state.showRomaji}` : "";
    ov.root.hidden = !visible;
    if (!visible) { ov.lineKey = ""; hideCard(true); return; }
    // A revealed translation belongs to that one line: any other line starts hidden again.
    if (state.revealedLine && state.revealedLine !== cueKey(cue)) state.revealedLine = "";
    if (key !== ov.lineKey || force) {
      if (key !== ov.lineKey) hideCard(true);
      ov.lineKey = key;
      drawLine(cue);
    }
    drawTranslation(cue);
  }

  function drawLine(cue) {
    const key = readingKey(cue.text);
    const reading = state.readingCache.get(key);
    const stale = reading && reading.ok === false && Date.now() - reading.failedAt > 10000;
    if (/[\u3040-\u30ff\u3400-\u9fff]/u.test(cue.text) && (reading === undefined || stale)) {
      state.readingCache.set(key, null);
      sendMessage({ type: "jtt:reading", payload: { text: cue.text, targetLanguage: state.targetLanguage } }).then((result) => {
        // A failure is remembered (retry after 10 s) so a stopped service is not flooded.
        state.readingCache.set(key, result?.ok ? result : { ok: false, failedAt: Date.now() });
        if (result?.ok && state.cues[state.activeIndex] === cue && key === readingKey(cue.text)) renderOverlay(true);
      });
    }
    ov.line.replaceChildren();
    if (!reading?.lines?.length) {
      ov.line.textContent = cue.text;
      ov.line.append(revealButton(cue));
      return;
    }
    reading.lines.forEach((line, lineIndex) => {
      if (lineIndex) ov.line.append(el("br"));
      // Whole words from the bridge (見つけてくれたならば is one word); older services send only morphemes.
      const groups = reading.rows?.[lineIndex] ? reading.rows[lineIndex].map(wordGroup) : groupTokens(line.tokens);
      groups.forEach((group) => {
        if (!group.word) { ov.line.append(document.createTextNode(group.tokens.map((token) => token.surface).join(""))); return; }
        const span = el("span", "jtt-ov-word");
        group.tokens.forEach((token) => appendRuby(span, token));
        span.addEventListener("mouseenter", () => {
          window.clearTimeout(ov.hoverTimer);
          if (state.cardPinned) return;
          ov.hoverTimer = window.setTimeout(() => showCard(group, cue, span, false), 120);
        });
        span.addEventListener("mouseleave", () => window.clearTimeout(ov.hoverTimer));
        span.addEventListener("click", () => showCard(group, cue, span, true));
        ov.line.append(span);
      });
    });
    ov.line.append(revealButton(cue));
  }

  function cueKey(cue) { return `${cue.startMs}:${cue.text}`; }
  function translationShown(cue) { return state.alwaysTranslation || state.revealedLine === cueKey(cue); }

  // 訳 at the end of the line: translation of this line only, for when the words are clear but the sentence is not.
  function revealButton(cue) {
    const button = el("button", "jtt-ov-reveal", "訳");
    button.type = "button";
    button.title = "Перевод реплики (E)";
    button.classList.toggle("jtt-ov-reveal-on", translationShown(cue));
    button.addEventListener("click", () => toggleLineTranslation());
    return button;
  }

  function toggleLineTranslation() {
    const cue = state.cues[state.activeIndex];
    if (!cue) return;
    if (state.alwaysTranslation) { setSetting("alwaysTranslation", false); toast("Перевод под каждой репликой: выкл"); return; }
    state.revealedLine = state.revealedLine === cueKey(cue) ? "" : cueKey(cue);
    renderOverlay(true);
  }

  function wordGroup(word) {
    const tokens = word.parts.map(([surface, reading]) => ({ surface, reading }));
    return { word: word.kind !== "text" && word.kind !== "label", surface: word.surface, tokens, head: tokens[0], details: word };
  }

  // A word plus its auxiliaries/suffixes (食べ+ませ+ん) is one unit to hover.
  function groupTokens(tokens) {
    const groups = [];
    tokens.forEach((token) => {
      const last = groups[groups.length - 1];
      if (token.word && token.attach && last?.word) last.tokens.push(token);
      else groups.push({ word: Boolean(token.word), tokens: [token] });
    });
    groups.forEach((group) => {
      group.surface = group.tokens.map((token) => token.surface).join("");
      group.head = group.tokens[0];
    });
    return groups;
  }

  // Furigana only over the kanji: 知っ/しっ → 知(し)っ, お茶/おちゃ → お茶(ちゃ).
  function appendRuby(container, token) {
    const surface = token.surface;
    const reading = token.reading || "";
    // Over kanji, and over Latin letters whose reading the subtitle itself gives: DISC(ディスク).
    if (!state.showRomaji || !/[\u3400-\u9fffA-Za-z]/u.test(surface) || !reading || reading === surface) {
      container.append(document.createTextNode(surface));
      return;
    }
    let prefix = 0;
    while (prefix < surface.length && prefix < reading.length && surface[prefix] === reading[prefix]
      && !/[\u3400-\u9fff]/u.test(surface[prefix])) prefix += 1;
    let suffix = 0;
    while (suffix < surface.length - prefix && suffix < reading.length - prefix
      && surface[surface.length - 1 - suffix] === reading[reading.length - 1 - suffix]
      && !/[\u3400-\u9fff]/u.test(surface[surface.length - 1 - suffix])) suffix += 1;
    const base = surface.slice(prefix, surface.length - suffix);
    const ruby = el("ruby");
    ruby.append(document.createTextNode(base), el("rt", "", reading.slice(prefix, reading.length - suffix)));
    if (prefix) container.append(document.createTextNode(surface.slice(0, prefix)));
    container.append(ruby);
    if (suffix) container.append(document.createTextNode(surface.slice(surface.length - suffix)));
  }

  function drawTranslation(cue) {
    const shown = translationShown(cue);
    ov.line.querySelector(".jtt-ov-reveal")?.classList.toggle("jtt-ov-reveal-on", shown);
    if (!shown) { ov.translation.hidden = true; return; }
    const text = translationFor(cue) || (state.lineTranslations.get(`${state.targetLanguage}:${cue.text}`) === undefined ? "" : "Перевожу…");
    ov.translation.hidden = !text;
    ov.translation.classList.toggle("jtt-ov-translation-loading", text === "Перевожу…");
    if (ov.translation.textContent !== text) ov.translation.textContent = text;
  }

  function trackTranslation(cue) {
    const middle = (cue.startMs + Math.min(cue.endMs, cue.startMs + 4000)) / 2;
    const match = state.translationCues.find((item) => item.startMs <= middle && item.endMs > middle)
      || state.translationCues.find((item) => Math.abs(item.startMs - cue.startMs) < 600);
    return match ? match.text.replace(/^[\s.,、。…]+/u, "") : "";
  }

  function translationFor(cue) {
    const track = trackTranslation(cue);
    if (track) return track;
    // No YouTube translation track: online translation of the line, cached.
    const key = `${state.targetLanguage}:${cue.text}`;
    if (!state.lineTranslations.has(key)) {
      state.lineTranslations.set(key, "");
      if (state.lineTranslations.size > 500) state.lineTranslations.delete(state.lineTranslations.keys().next().value);
      sendMessage({ type: "jtt:translate", text: cue.text, targetLanguage: state.targetLanguage }).then((response) => {
        if (!response?.ok || !response.text) { // no retry storm while offline
          state.lineTranslations.set(key, "Перевод недоступен (нет сети)");
          if (state.cues[state.activeIndex] === cue) drawTranslation(cue);
          return;
        }
        state.lineTranslations.set(key, response.text);
        if (state.cues[state.activeIndex] === cue) drawTranslation(cue);
      });
    }
    return state.lineTranslations.get(key) || "";
  }

  // Prefer a human track in the target language, then YouTube's machine translation of the
  // Japanese track; both are aligned with the video and arrive instantly.
  async function loadTranslationTrack() {
    const serial = ++state.translationSerial;
    state.translationCues = [];
    state.translationLabel = "";
    syncSettingsUi();
    if (!state.tracks.length) return; // loaded in the background so the 訳 button answers instantly
    const language = state.targetLanguage;
    const matches = state.tracks.filter((track) => track.languageCode.toLowerCase().split("-")[0] === language);
    const human = matches.find((track) => track.kind !== "asr") || matches[0];
    const source = state.tracks.find((track) => track.id === state.selectedTrackId);
    const load = async (url, signed) => {
      if (!url) return [];
      if (signed) return fetchSignedCues(url);
      const response = await sendMessage({ type: "jtt:captions", url });
      return response?.ok ? response.cues || [] : [];
    };
    // A human track is best when it is cut into the same lines as the Japanese one; otherwise
    // YouTube's translation of the Japanese track matches line by line.
    let humanCues = [];
    if (human) {
      humanCues = await load(human.baseUrl);
      if (!humanCues.length && state.signedUrl) {
        humanCues = await load(signedVariant({ lang: human.languageCode, kind: human.kind === "asr" ? "asr" : null, tlang: null, name: null }), true);
      }
      if (serial !== state.translationSerial) return;
    }
    const humanLabel = human ? human.name + (human.kind === "asr" ? " · авто" : "") : "";
    if (humanCues.length && alignment(humanCues) >= 0.6) {
      state.translationCues = humanCues;
      state.translationLabel = humanLabel;
    } else {
      let machine = [];
      if (source?.isTranslatable) {
        machine = await load(`${source.baseUrl}&tlang=${language}`);
        if (!machine.length && state.signedUrl) machine = await load(signedVariant({ tlang: language }), true);
        if (serial !== state.translationSerial) return;
      }
      if (machine.length) {
        state.translationCues = machine;
        state.translationLabel = "автоперевод YouTube (совпадает по репликам)";
      } else if (humanCues.length) {
        state.translationCues = humanCues;
        state.translationLabel = humanLabel;
      }
    }
    if (!state.translationCues.length) state.translationLabel = "онлайн-перевод реплик";
    syncSettingsUi();
    renderOverlay(true);
  }

  async function showCard(group, cue, anchor, pinned) {
    const serial = ++state.cardSerial;
    state.cardPinned = pinned;
    ov.line.querySelectorAll(".jtt-ov-word-active").forEach((node) => node.classList.remove("jtt-ov-word-active"));
    anchor.classList.add("jtt-ov-word-active");
    const card = ov.card;
    card.hidden = false;
    card.classList.toggle("jtt-ov-card-pinned", pinned);
    card.replaceChildren();
    const head = el("div", "jtt-ov-card-head");
    const word = el("span", "jtt-ov-card-word", group.surface);
    const readingText = group.tokens.map((token) => token.reading || token.surface).join("");
    const reading = el("span", "jtt-ov-card-reading", readingText === group.surface ? "" : readingText);
    head.append(word, reading);
    const meanings = el("ol", "jtt-ov-card-meanings");
    meanings.append(el("li", "jtt-ov-muted", "Словарь…"));
    const actions = el("div", "jtt-ov-card-actions");
    const listen = el("button", "", "🔊");
    listen.type = "button";
    listen.title = "Произношение";
    const explain = el("button", "", "Разобрать в контексте");
    explain.type = "button";
    const save = el("button", "", "＋ Anki");
    save.type = "button";
    const close = el("button", "jtt-ov-card-close", "×");
    close.type = "button";
    close.title = "Закрыть (Esc)";
    actions.append(listen, explain, save, close);
    const answer = el("div", "jtt-ov-card-answer");
    answer.hidden = true;
    const status = el("div", "jtt-ov-card-status");
    card.append(head, meanings, answer, actions, status);

    const cueIndex = state.cues.indexOf(cue);
    const payload = { word: group.surface, context: cue.text, targetLanguage: state.targetLanguage,
      source: location.href, sourceTitle: state.title, timestamp: cue.startMs / 1000, meaning: "" };
    let lemmaReading = "";
    close.addEventListener("click", () => hideCard(true));
    listen.addEventListener("click", () => {
      const text = lemmaReading || readingText;
      speakJapanese(text, listen, sendMessage({ type: "jtt:pronounce", text }));
    });
    explain.addEventListener("click", () => explainInCard(group.surface, cue, cueIndex, answer, explain));
    save.addEventListener("click", async () => {
      save.disabled = true;
      status.textContent = "Сохраняю…";
      const response = await sendMessage({ type: "jtt:save-word", payload });
      status.textContent = response?.ok
        ? `${response.duplicate ? "Обновлено" : "Сохранено"} · ${response.count} слов в коллекции`
        : response?.error || "Не удалось сохранить слово.";
      save.disabled = false;
    });
    if (pinned) explainInCard(group.surface, cue, cueIndex, answer, explain);
    if (group.details) {
      await fillWord(group.details, cue, serial, { head, meanings, payload, setReading: (text) => { lemmaReading = text; } });
      return;
    }

    const entry = await sendMessage({ type: "jtt:lookup", payload: { word: group.head.surface, context: cue.text, targetLanguage: state.targetLanguage } });
    if (serial !== state.cardSerial) return;
    meanings.replaceChildren();
    if (entry?.ok) {
      lemmaReading = entry.reading || "";
      if (entry.lemma && entry.lemma !== group.surface) {
        head.append(el("span", "jtt-ov-card-lemma", `→ ${entry.lemma}${entry.reading && entry.reading !== entry.lemma ? `【${entry.reading}】` : ""}`));
      }
      (entry.meanings || []).slice(0, 4).forEach((meaning) => meanings.append(el("li", "", meaning)));
      payload.meaning = (entry.meanings || []).slice(0, 4).join("; ");
    }
    if (!meanings.childElementCount) meanings.append(el("li", "jtt-ov-muted", "Нет в словаре — нажмите «Разобрать в контексте»"));
  }

  // Dictionary and form at once, then the meaning in this very line chosen by the local model.
  async function fillWord(word, cue, serial, card) {
    const lemma = word.kind === "word" && word.lemma !== word.surface ? word.lemma : "";
    card.setReading(word.reading || "");
    if (lemma || word.kanji) {
      card.head.append(el("span", "jtt-ov-card-lemma", [lemma && `→ ${lemma}${word.reading && word.reading !== lemma ? `【${word.reading}】` : ""}`,
        word.kanji && word.kanji !== lemma ? `(${word.kanji})` : ""].filter(Boolean).join(" ")));
    }
    const draw = (details, pending, stopped = false) => {
      card.meanings.replaceChildren();
      if (details.meaning) card.meanings.append(el("li", "jtt-ov-card-here", details.meaning));
      if (details.dictionary) card.meanings.append(el("li", details.meaning ? "jtt-ov-muted" : "", details.dictionary));
      (details.notes || []).forEach((note) => card.meanings.append(el("li", "jtt-ov-card-form", note)));
      if (pending) card.meanings.append(el("li", "jtt-ov-muted", "Значение в этой реплике…"));
      if (stopped) card.meanings.append(el("li", "jtt-ov-muted", "Значение именно здесь подскажет модель: «Japanese Tube Tutor» в меню приложений"));
      if (!card.meanings.childElementCount) card.meanings.append(el("li", "jtt-ov-muted", "Нет в словаре — нажмите «Разобрать в контексте»"));
      card.payload.meaning = [details.meaning, details.dictionary].filter(Boolean).join("\n");
    };
    const ask = word.kind === "word" && !word.meaning && Boolean(word.dictionary);
    draw(word, ask);
    if (!ask) return;
    const known = trackTranslation(cue); // a hint for the model
    const result = await sendMessage({ type: "jtt:line", payload: { line: cue.text, targetLanguage: state.targetLanguage, translation: known } });
    if (serial !== state.cardSerial) return;
    const same = result?.ok ? result.rows.flat().find((item) => item.surface === word.surface && item.lemma === word.lemma) : null;
    draw(same || word, false, /not running/.test(result?.error || ""));
  }

  async function explainInCard(selected, cue, cueIndex, target, button) {
    const serial = state.cardSerial;
    button.disabled = true;
    target.hidden = false;
    target.classList.add("jtt-loading");
    target.textContent = "Модель читает контекст…";
    const response = await sendMessage({ type: "jtt:explain", payload: {
      selected, targetLanguage: state.targetLanguage, current: cue.text, videoTitle: state.title,
      channelName: state.channelName, channelId: state.channelId, description: state.description.slice(0, 1200),
      before: state.cues.slice(Math.max(0, cueIndex - 3), cueIndex).map((item) => item.text),
      after: state.cues.slice(cueIndex + 1, cueIndex + 4).map((item) => item.text)
    } });
    if (serial !== state.cardSerial) return;
    button.disabled = false;
    target.classList.remove("jtt-loading");
    target.textContent = response?.ok ? response.text : response?.error || "Не удалось получить объяснение.";
  }

  function hideCard(force = false) {
    if (state.cardPinned && !force) return;
    state.cardPinned = false;
    state.cardSerial += 1;
    ov.card.hidden = true;
    ov.card.replaceChildren();
    ov.line.querySelectorAll(".jtt-ov-word-active").forEach((node) => node.classList.remove("jtt-ov-word-active"));
  }

  function applyAutoPause() {
    window.clearInterval(state.autoPauseTimer);
    state.autoPauseTimer = state.autoPause ? window.setInterval(checkAutoPause, 50) : 0;
  }

  function checkAutoPause() {
    const video = document.querySelector("video");
    const cue = state.cues[state.activeIndex];
    if (!video || video.paused || !cue || state.repeatCue) return;
    const now = video.currentTime * 1000;
    if (now >= cue.endMs - 80 && now < cue.endMs + 600 && state.autoPausedIndex !== state.activeIndex) {
      state.autoPausedIndex = state.activeIndex;
      video.pause();
    }
  }

  function replayCue() {
    const video = document.querySelector("video");
    let cue = state.cues[state.activeIndex];
    if (!video || !cue) return;
    // Pressed right after a line ended (up to a second): that line is meant, not the one just starting.
    const previous = state.cues[state.activeIndex - 1];
    const now = video.currentTime * 1000;
    if (previous && now - cue.startMs < 1000 && now - previous.endMs <= 1000) cue = previous;
    state.autoPausedIndex = -1;
    video.currentTime = cue.startMs / 1000 + 0.02;
    video.play().catch(() => {});
  }

  function onStudyKey(event) {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const target = event.target;
    if (target?.closest?.("input, textarea, select, [contenteditable=''], [contenteditable='true']")) return;
    if (event.key === "Escape" && !ov.card.hidden) { hideCard(true); event.stopPropagation(); return; }
    if (!state.cues.length) return;
    const key = event.key.toLowerCase();
    const actions = {
      a: () => { seekTo(Math.max(0, state.activeIndex - 1)); document.querySelector("video")?.play().catch(() => {}); },
      d: () => { seekTo(Math.min(state.cues.length - 1, state.activeIndex + 1)); document.querySelector("video")?.play().catch(() => {}); },
      s: replayCue,
      q: () => { setSetting("autoPause", !state.autoPause); toast(`Пауза после реплики: ${state.autoPause ? "вкл" : "выкл"}`); },
      e: () => {
        if (!event.shiftKey) { toggleLineTranslation(); return; }
        setSetting("alwaysTranslation", !state.alwaysTranslation);
        toast(`Перевод под каждой репликой: ${state.alwaysTranslation ? "вкл" : "выкл"}`);
      },
      r: () => { ui.romajiToggle.checked = !state.showRomaji; ui.romajiToggle.dispatchEvent(new Event("change")); toast(`Фуригана: ${state.showRomaji ? "вкл" : "выкл"}`); },
      h: () => { setSetting("overlay", !state.overlay); toast(`Субтитры на видео: ${state.overlay ? "вкл" : "выкл"}`); }
    };
    if (state.overlay && (key === "-" || key === "=" || key === "+")) {
      const scale = Math.round(Math.min(1.8, Math.max(0.6, state.fontScale + (key === "-" ? -0.1 : 0.1))) * 100) / 100;
      setSetting("fontScale", scale);
      toast(`Размер субтитров: ${Math.round(scale * 100)}%`);
    } else if (actions[key]) actions[key]();
    else return;
    event.preventDefault();
    event.stopPropagation();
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
