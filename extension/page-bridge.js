(() => {
  const SOURCE = "japanese-tube-tutor";

  function textFromName(name) {
    if (!name) return "Субтитры";
    if (typeof name.simpleText === "string") return name.simpleText;
    if (Array.isArray(name.runs)) return name.runs.map((run) => run.text || "").join("");
    return "Субтитры";
  }

  function getPlayerResponse() {
    const player = document.getElementById("movie_player");
    let response;

    try {
      response = player?.getPlayerResponse?.();
    } catch (_error) {
      response = null;
    }

    if (typeof response === "string") {
      try {
        response = JSON.parse(response);
      } catch (_error) {
        response = null;
      }
    }

    return response || window.ytInitialPlayerResponse || null;
  }

  function emitTracks() {
    const response = getPlayerResponse();
    const rawTracks = response?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
    const tracks = rawTracks.map((track, index) => ({
      id: track.vssId || `${track.languageCode || "track"}-${index}`,
      baseUrl: track.baseUrl,
      languageCode: track.languageCode || "",
      name: textFromName(track.name),
      kind: track.kind || "",
      isTranslatable: Boolean(track.isTranslatable)
    })).filter((track) => track.baseUrl);

    window.postMessage({
      source: SOURCE,
      type: "tracks",
      videoId: response?.videoDetails?.videoId || "",
      title: response?.videoDetails?.title || "",
      channelName: response?.videoDetails?.author || "",
      channelId: response?.videoDetails?.channelId || "",
      description: String(response?.videoDetails?.shortDescription || "").slice(0, 5000),
      tracks
    }, "*");
  }

  // YouTube now answers direct timedtext requests with an empty body unless they carry the
  // player's proof-of-origin token. The player's own caption requests do, so we pass their
  // responses (and the signed URL) to the content script.
  function isTimedText(url) {
    return typeof url === "string" && url.includes("/api/timedtext");
  }
  const recent = [];
  function emitTimedText(url, text, remember = true) {
    if (!text || !text.trim()) return;
    const payload = { source: SOURCE, type: "timedtext", url: String(url), text: String(text).slice(0, 8000000) };
    if (remember) {
      recent.push(payload);
      if (recent.length > 8) recent.shift();
    }
    window.postMessage(payload, "*");
  }
  const originalFetch = window.fetch;
  window.fetch = function (resource, init) {
    const url = typeof resource === "string" ? resource : resource?.url;
    const result = originalFetch.apply(this, arguments);
    if (isTimedText(url)) {
      result.then((response) => response.clone().text()).then((text) => emitTimedText(url, text)).catch(() => {});
    }
    return result;
  };
  const originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    if (isTimedText(String(url))) {
      this.addEventListener("load", () => {
        try { emitTimedText(this.responseURL || url, typeof this.response === "string" ? this.response : this.responseText); } catch (_error) {}
      });
    }
    return originalOpen.apply(this, arguments);
  };

  function requestCaptions(languageCode, kind) {
    // Responses the player already downloaded (it caches tracks and will not ask again).
    recent.forEach((payload) => window.postMessage(payload, "*"));
    const player = document.getElementById("movie_player");
    if (!player?.setOption) return;
    try {
      player.loadModule?.("captions");
      if (player.isSubtitlesOn && !player.isSubtitlesOn()) player.toggleSubtitlesOn?.();
      player.setOption("captions", "track", kind === "asr" ? { languageCode, kind: "asr" } : { languageCode });
    } catch (_error) {}
  }

  window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    if (event.data?.source === SOURCE && event.data?.type === "request-tracks") {
      emitTracks();
    }
    if (event.data?.source === SOURCE && event.data?.type === "request-captions") {
      requestCaptions(String(event.data.languageCode || ""), String(event.data.kind || ""));
    }
  });

  document.addEventListener("yt-navigate-finish", () => {
    window.setTimeout(emitTracks, 450);
    window.setTimeout(emitTracks, 1400);
  });

  window.setTimeout(emitTracks, 900);
})();
