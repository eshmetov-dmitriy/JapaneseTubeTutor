# Japanese Tube Tutor for mpv

Installed by `scripts/install-linux.sh` (section "mpv plugin"). Files:

- `japanese-tube-tutor.js` → `~/.config/mpv/scripts/` — renders Japanese subtitles itself: the line is
  one ASS text run (natural kana/kanji spacing), furigana and hover zones are placed from libass
  measurements of line prefixes; the study mode (Ctrl+J: word card on hover, the local model runs only while it is on, `/mode`), the line broken down into words (語 / Alt+W) and the line translation (訳 / Ctrl+↑, Alt+Shift+V for every line). Everything about the line comes from the bridge (`/context/open`, `/line`, see `scripts/jtt_lines.py`). Also study controls
  (auto-pause, pause on hover, replay), subtitle sync (alass), translation source, Anki mining
  with sentence audio + picture, help panel (Alt+H).
- `easy-translate-japanese.js.inc` — adapter applied to `vendor/mpv-easy-translate.js` by
  `scripts/patch_mpv_translate.py`: the plugin leaves Japanese lines to `japanese-tube-tutor.js`
  (keeping mpv's own rendering of them hidden) and keeps handling other languages with its own key
  Ctrl+I (`toggle-interactive-translate`), which never touches the study mode or the model.
- `config/` — default `script-opts`, key bindings and `mpv.conf` options (merged into a marked
  block of your files; re-running the installer replaces only that block).

Keys: see the main README or press Alt+H in mpv.
