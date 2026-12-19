# Japanese Tube Tutor for mpv

Installed by `scripts/install-linux.sh` (section "mpv plugin"). Files:

- `japanese-tube-tutor.js` → `~/.config/mpv/scripts/` — furigana service client, study controls
  (auto-pause, pause on hover, replay), subtitle sync (alass), translation source, Anki mining
  with sentence audio + picture, help panel (Alt+H).
- `easy-translate-japanese.js.inc` — adapter applied to `vendor/mpv-easy-translate.js` by
  `scripts/patch_mpv_translate.py`: Japanese word segmentation, furigana above kanji, the word
  card above the subtitle (dictionary + Qwen in context), one translation box per line.
- `config/` — default `script-opts`, key bindings and `mpv.conf` options (merged into a marked
  block of your files; re-running the installer replaces only that block).

Keys: see the main README or press Alt+H in mpv.
