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

  window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    if (event.data?.source === SOURCE && event.data?.type === "request-tracks") {
      emitTracks();
    }
  });

  document.addEventListener("yt-navigate-finish", () => {
    window.setTimeout(emitTracks, 450);
    window.setTimeout(emitTracks, 1400);
  });

  window.setTimeout(emitTracks, 900);
})();
