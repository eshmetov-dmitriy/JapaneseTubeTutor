# Japanese Tube Tutor for mpv

Installed by `scripts/install-linux.sh` (section "mpv plugin"). Files:

- `japanese-tube-tutor.js` → `~/.config/mpv/scripts/` — renders Japanese subtitles itself: the line is
  one ASS text run (natural kana/kanji spacing), furigana and hover zones are placed from libass
  measurements of line prefixes; word card, mouse hover (Ctrl+I mode), spoiler-free story context from the bridge (`/context/open`, `/context/at`, see `scripts/jtt_context.py`), and an on-demand line translation box (訳 button / Ctrl+↑, Alt+Shift+V for every line). Also study controls
  (auto-pause, pause on hover, replay), subtitle sync (alass), translation source, Anki mining
  with sentence audio + picture, help panel (Alt+H).
- `easy-translate-japanese.js.inc` — adapter applied to `vendor/mpv-easy-translate.js` by
  `scripts/patch_mpv_translate.py`: the plugin leaves Japanese lines to `japanese-tube-tutor.js`
  (keeping mpv's own rendering of them hidden) and keeps handling other languages; it exposes
  the Ctrl+I state as `user-data/jtt-interactive`.
- `config/` — default `script-opts`, key bindings and `mpv.conf` options (merged into a marked
  block of your files; re-running the installer replaces only that block).

Keys: see the main README or press Alt+H in mpv.
