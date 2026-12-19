# Vendored: mpv-easy-translate

`mpv-easy-translate.js` is the bundled `scripts/main.js` of
[mpv-easy-translate](https://github.com/mpv-easy/mpv-easy/tree/main/mpv-translate)
0.1.15-alpha (mpv-easy nightly, autumn 2026), © mpv-easy contributors, MIT licence
(see the `license` field of the project's `package.json`).

It is kept here unchanged except for one small local fix (word lookup on the original
subtitle track), because `scripts/patch_mpv_translate.py` adapts this exact minified build:
newer nightly builds are minified differently and the adapter would not apply.
The installer copies this file to `~/.config/mpv/scripts/` and applies the Japanese adapter
(`mpv/easy-translate-japanese.js.inc`).
