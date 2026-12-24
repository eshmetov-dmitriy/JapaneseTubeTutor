#!/usr/bin/env bash
# Japanese Tube Tutor — one-command installer for Linux.
#
#   git clone https://github.com/eshmetov-dmitriy/JapaneseTubeTutor.git
#   cd JapaneseTubeTutor && ./scripts/install-linux.sh
#
# Installs (inside this folder unless noted):
#   * system packages: python3, ffmpeg, mpv, curl… (pacman / apt / dnf / zypper, via sudo)
#   * runtime/reading-python — furigana/romaji + Anki vocabulary service (Janome, pykakasi)
#   * extension/dictionary   — offline JMdict (English + Russian), built locally
#   * runtime/llama-*        — llama.cpp server (Vulkan GPU build, or CPU with --cpu)
#   * runtime/dictionary     — the full JMdict for mpv: senses, spellings, frequency
#   * models/                — Gemma 4 E4B QAT (~4.2 GB) for word meanings, translations and explanations
#   * runtime/tools/alass    — automatic subtitle synchronization (mpv: Alt+S)
#   * ~/.config/systemd/user — japanese-tube-tutor-{model,bridge}.service
#   * ~/.config/mpv          — the mpv plugin, key bindings and settings (existing files are backed up)
#   * application menu       — "Japanese Tube Tutor" (start) and "… — stop the model"
#
# Options: --cpu  --no-system  --no-model  --no-mpv  --help
# Re-running is safe: finished downloads are verified and skipped.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RUNTIME="$ROOT/runtime"
DOWNLOADS="$RUNTIME/downloads"
LLAMA_TAG="b12110"
MODEL_URL="https://huggingface.co/unsloth/gemma-4-E4B-it-qat-GGUF/resolve/main/gemma-4-E4B-it-qat-UD-Q4_K_XL.gguf"
MODEL_FILE="$ROOT/models/gemma-4-E4B-it-qat-UD-Q4_K_XL.gguf"
MODEL_SHA256="df0fd4ee07072c607c29a0a1cb4f98918426cca12f45a2776bdd6ee6d09a4de3"
ALASS_URL="https://github.com/kaegi/alass/releases/download/v2.0.0/alass-linux64"
ALASS_SHA256="7bd0b9ae7e035d3ba940eacffb21243614df36231d47f21f0b4ce42001ab7fcd"
JMDICT_URL="https://www.edrdg.org/pub/Nihongo/JMdict.gz"
API_KEY="jtt-local-only-7d1a26"

USE_CPU=0 SYSTEM=1 MODEL=1 MPV=1
for argument in "$@"; do
    case "$argument" in
        --cpu) USE_CPU=1 ;;
        --no-system) SYSTEM=0 ;;
        --no-model) MODEL=0 ;;
        --no-mpv) MPV=0 ;;
        -h|--help) sed -n '2,21p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
        *) echo "Unknown option: $argument (see --help)" >&2; exit 2 ;;
    esac
done

bold() { printf '\n\033[1;33m==> %s\033[0m\n' "$*"; }
note() { printf '    %s\n' "$*"; }
warn() { printf '\033[1;31m!!  %s\033[0m\n' "$*" >&2; }
have() { command -v "$1" >/dev/null 2>&1; }

download() { # url destination [sha256]
    local url="$1" destination="$2" sum="${3:-}"
    mkdir -p "$(dirname "$destination")"
    if [ -n "$sum" ] && [ -f "$destination" ] && [ "$(sha256sum "$destination" | cut -d' ' -f1)" = "$sum" ]; then
        note "already downloaded: $(basename "$destination")"
        return
    fi
    note "downloading $(basename "$destination")…"
    curl -L --fail --retry 5 --retry-delay 3 -C - --progress-bar -o "$destination.part" "$url" \
        || curl -L --fail --retry 5 --retry-delay 3 --progress-bar -o "$destination.part" "$url"
    mv "$destination.part" "$destination"
    if [ -n "$sum" ] && [ "$(sha256sum "$destination" | cut -d' ' -f1)" != "$sum" ]; then
        rm -f "$destination"
        warn "checksum mismatch for $(basename "$destination"); run the installer again"
        exit 1
    fi
}

# ---------------------------------------------------------------------------------------
bold "1/8 System packages"
if [ "$SYSTEM" = 1 ]; then
    if have pacman; then
        sudo pacman -S --needed --noconfirm python curl ffmpeg mpv tar gzip vulkan-icd-loader
    elif have apt-get; then
        sudo apt-get update
        sudo apt-get install -y python3 python3-venv curl ffmpeg mpv tar gzip libvulkan1 libgomp1
    elif have dnf; then
        sudo dnf install -y python3 curl ffmpeg mpv tar gzip vulkan-loader libgomp
    elif have zypper; then
        sudo zypper install -y python3 curl ffmpeg mpv tar gzip libvulkan1 libgomp1
    else
        warn "Unknown package manager: install python3 (with venv), curl, ffmpeg, mpv and the Vulkan loader yourself."
    fi
else
    note "skipped (--no-system)"
fi
for tool in python3 curl tar ffmpeg; do
    have "$tool" || { warn "$tool is required"; exit 1; }
done

# ---------------------------------------------------------------------------------------
bold "2/8 Readings and vocabulary service (Python)"
if [ ! -x "$RUNTIME/reading-python/bin/python" ]; then
    python3 -m venv "$RUNTIME/reading-python"
fi
"$RUNTIME/reading-python/bin/python" -m pip install --quiet --upgrade pip
"$RUNTIME/reading-python/bin/python" -m pip install --quiet -r "$ROOT/scripts/requirements-reading.txt"
note "Janome + pykakasi ready"

# ---------------------------------------------------------------------------------------
bold "3/8 Offline dictionary (JMdict, English + Russian)"
if [ -f "$ROOT/extension/dictionary/meta.json" ]; then
    note "already built ($(python3 -c "import json;print(json.load(open('$ROOT/extension/dictionary/meta.json'))['entries'])") entries)"
else
    [ -f "$DOWNLOADS/JMdict.gz" ] || download "$JMDICT_URL" "$DOWNLOADS/JMdict.gz"
    python3 "$ROOT/scripts/build_jmdict.py" --source "$DOWNLOADS/JMdict.gz" --output "$ROOT/extension/dictionary"
fi
if [ -f "$RUNTIME/dictionary/jmdict.sqlite" ]; then
    note "full dictionary for mpv: already built"
else
    [ -f "$DOWNLOADS/JMdict.gz" ] || download "$JMDICT_URL" "$DOWNLOADS/JMdict.gz"
    python3 "$ROOT/scripts/build_dictionary_db.py" --source "$DOWNLOADS/JMdict.gz" --output "$RUNTIME/dictionary/jmdict.sqlite" | sed 's/^/    /'
fi

# ---------------------------------------------------------------------------------------
bold "4/8 llama.cpp server"
VARIANT="vulkan-x64"
has_vulkan() {
    # No "grep -q": with pipefail an early exit would kill ldconfig with SIGPIPE.
    { ldconfig -p 2>/dev/null || /sbin/ldconfig -p 2>/dev/null || true; } | grep 'libvulkan.so.1' >/dev/null && return 0
    ls /usr/lib*/libvulkan.so.1 /usr/lib/*-linux-gnu/libvulkan.so.1 >/dev/null 2>&1
}
if [ "$USE_CPU" = 1 ] || ! has_vulkan; then
    VARIANT="x64"
    note "CPU build (pass nothing and install the Vulkan loader to use the GPU)"
fi
ARCHIVE="llama-$LLAMA_TAG-bin-ubuntu-$VARIANT.tar.gz"
LLAMA_DIR="$RUNTIME/llama-$LLAMA_TAG-$VARIANT"
if [ ! -x "$LLAMA_DIR/llama-server" ]; then
    download "https://github.com/ggml-org/llama.cpp/releases/download/$LLAMA_TAG/$ARCHIVE" "$DOWNLOADS/$ARCHIVE"
    rm -rf "$LLAMA_DIR" "$RUNTIME/llama-extract"
    mkdir -p "$RUNTIME/llama-extract"
    tar -xzf "$DOWNLOADS/$ARCHIVE" -C "$RUNTIME/llama-extract"
    mv "$(dirname "$(find "$RUNTIME/llama-extract" -name llama-server -type f | head -1)")" "$LLAMA_DIR"
    rm -rf "$RUNTIME/llama-extract"
fi
"$LLAMA_DIR/llama-server" --version 2>&1 | head -1 | sed 's/^/    /' || true
GPU_LAYERS=all
[ "$VARIANT" = "x64" ] && GPU_LAYERS=0

# ---------------------------------------------------------------------------------------
bold "5/8 Model: Gemma 4 E4B (~4.2 GB)"
if [ "$MODEL" = 1 ]; then
    download "$MODEL_URL" "$MODEL_FILE" "$MODEL_SHA256"
else
    note "skipped (--no-model): explanations and line translations need it"
fi

# ---------------------------------------------------------------------------------------
bold "6/8 Subtitle synchronization (alass)"
download "$ALASS_URL" "$RUNTIME/tools/alass-linux64" "$ALASS_SHA256"
chmod +x "$RUNTIME/tools/alass-linux64"

# ---------------------------------------------------------------------------------------
bold "7/8 Background services"
UNITS="$HOME/.config/systemd/user"
mkdir -p "$UNITS" "$RUNTIME/state"
# Two slots: what is on the screen, and the analysis of the whole episode. After 5 idle minutes the model leaves the memory.
cat > "$UNITS/japanese-tube-tutor-model.service" <<EOF
[Unit]
Description=Japanese Tube Tutor - local model (Gemma 4 E4B)

[Service]
Type=simple
WorkingDirectory=$LLAMA_DIR
ExecStart=$LLAMA_DIR/llama-server -m $MODEL_FILE --alias jtt-local --host 127.0.0.1 --port 18139 --ctx-size 12288 --parallel 2 --threads $(( $(nproc) > 8 ? 8 : $(nproc) )) --batch-size 512 --ubatch-size 128 --cache-ram 0 --gpu-layers $GPU_LAYERS --flash-attn on --jinja --chat-template-kwargs '{"enable_thinking":false}' --reasoning off --sleep-idle-seconds 300 --api-key $API_KEY --no-ui --offline
Restart=on-failure
RestartSec=3
# Nothing to save: do not wait for the answer in progress when the study mode is turned off.
KillSignal=SIGKILL
SuccessExitStatus=SIGKILL
StandardOutput=append:$RUNTIME/state/server.log
StandardError=append:$RUNTIME/state/server.log
EOF
cat > "$UNITS/japanese-tube-tutor-bridge.service" <<EOF
[Unit]
Description=Japanese Tube Tutor - offline readings and Anki vocabulary

[Service]
Type=simple
WorkingDirectory=$ROOT
ExecStart=$RUNTIME/reading-python/bin/python $ROOT/scripts/jtt_bridge.py
Restart=on-failure
RestartSec=2

[Install]
WantedBy=default.target
EOF
if systemctl --user daemon-reload 2>/dev/null; then
    systemctl --user enable --now japanese-tube-tutor-bridge.service >/dev/null 2>&1 || true
    systemctl --user restart japanese-tube-tutor-bridge.service || true
    systemctl --user try-restart japanese-tube-tutor-model.service || true  # pick up a new build if running
    note "readings service: $(systemctl --user is-active japanese-tube-tutor-bridge.service || true) (starts at login, no GPU)"
    note "the model starts on demand (application menu, or Ctrl+J in mpv)"
else
    warn "systemd --user is not available: start the services from scripts/run-linux.sh manually"
fi

if [ -f "$UNITS/japanese-tube-tutor.service" ]; then
    # Nothing talks to it any more, but until the next login it would hold its video memory.
    systemctl --user disable --now japanese-tube-tutor.service >/dev/null 2>&1 || true
    note "the Qwen service of an older version is stopped and is not used any more. To remove it:"
    note "  rm '$UNITS/japanese-tube-tutor.service' and the Qwen file in $ROOT/models"
fi

# Application menu entries.
APPS="$HOME/.local/share/applications"
mkdir -p "$APPS"
chmod +x "$ROOT/scripts/run-linux.sh" "$ROOT/scripts/stop-linux.sh"
cat > "$APPS/japanese-tube-tutor.desktop" <<EOF
[Desktop Entry]
Type=Application
Name=Japanese Tube Tutor
Comment=Start the local model and open YouTube with interactive Japanese subtitles
Exec=$ROOT/scripts/run-linux.sh
Icon=accessories-dictionary
Terminal=false
Categories=Education;Languages;
EOF
cat > "$APPS/japanese-tube-tutor-stop.desktop" <<EOF
[Desktop Entry]
Type=Application
Name=Japanese Tube Tutor — остановить модель
Comment=Stop the local model and free video memory
Exec=$ROOT/scripts/stop-linux.sh
Icon=process-stop
Terminal=false
Categories=Education;Languages;
EOF

# ---------------------------------------------------------------------------------------
bold "8/8 mpv plugin"
if [ "$MPV" = 1 ] && have mpv; then
    MPV_DIR="${MPV_HOME:-$HOME/.config/mpv}"
    BACKUP="$MPV_DIR/jtt-backups/$(date +%Y%m%d-%H%M%S)"
    mkdir -p "$MPV_DIR/scripts" "$MPV_DIR/script-opts"
    backup() { if [ -f "$1" ]; then mkdir -p "$BACKUP"; cp -p "$1" "$BACKUP/"; fi; }
    # Plugin: vendored build + Japanese adapter.
    if ! grep -q "Japanese Tube Tutor integration" "$MPV_DIR/scripts/mpv-easy-translate.js" 2>/dev/null; then
        backup "$MPV_DIR/scripts/mpv-easy-translate.js"
    fi
    cp "$ROOT/mpv/vendor/mpv-easy-translate.js" "$MPV_DIR/scripts/mpv-easy-translate.js"
    python3 "$ROOT/scripts/patch_mpv_translate.py" --path "$MPV_DIR/scripts/mpv-easy-translate.js" | sed 's/^/    /'
    cp "$ROOT/mpv/japanese-tube-tutor.js" "$MPV_DIR/scripts/japanese-tube-tutor.js"
    [ -f "$MPV_DIR/script-opts/mpv-easy-translate.conf" ] || cp "$ROOT/mpv/config/mpv-easy-translate.conf" "$MPV_DIR/script-opts/"
    if [ -f "$MPV_DIR/script-opts/japanese-tube-tutor.conf" ] && grep -q '^project-dir=' "$MPV_DIR/script-opts/japanese-tube-tutor.conf"; then
        sed -i "s|^project-dir=.*|project-dir=$ROOT|" "$MPV_DIR/script-opts/japanese-tube-tutor.conf"
    else
        backup "$MPV_DIR/script-opts/japanese-tube-tutor.conf"
        sed "s|@PROJECT_DIR@|$ROOT|" "$ROOT/mpv/config/japanese-tube-tutor.conf" > "$MPV_DIR/script-opts/japanese-tube-tutor.conf"
    fi
    # Key bindings and settings go into a marked block that re-runs replace.
    merge_block() { # file template
        local file="$1" template="$2" begin="# >>> Japanese Tube Tutor >>>" end="# <<< Japanese Tube Tutor <<<"
        touch "$file"
        backup "$file"
        python3 - "$file" "$template" "$begin" "$end" <<'PY'
import re, sys
path, template, begin, end = sys.argv[1:]
text = open(path, encoding="utf-8").read()
block = open(template, encoding="utf-8").read().strip()
name = lambda line: re.split(r"[\s=]", line.strip())[0].lower()
keys = {name(line) for line in block.splitlines() if line.strip() and not line.startswith("#")}
text = re.sub(re.escape(begin) + r".*?" + re.escape(end) + r"\n?", "", text, flags=re.S)
# Drop older copies of the same bindings/options (and our old comments) outside the block.
kept = [line for line in text.splitlines()
        if not (line.strip() and not line.startswith("#") and name(line) in keys)
        and not (line.startswith("#") and re.search(r"Japanese Tube Tutor|mpv-easy-translate|Remember the playback|Prefer Japanese audio", line))]
open(path, "w", encoding="utf-8").write("\n".join(kept).rstrip() + ("\n\n" if kept else "") + begin + "\n" + block + "\n" + end + "\n")
PY
    }
    merge_block "$MPV_DIR/input.conf" "$ROOT/mpv/config/input.conf"
    merge_block "$MPV_DIR/mpv.conf" "$ROOT/mpv/config/mpv.conf"
    note "installed into $MPV_DIR (backups: $MPV_DIR/jtt-backups/)"
elif [ "$MPV" = 1 ]; then
    warn "mpv is not installed — skipped the mpv plugin"
else
    note "skipped (--no-mpv)"
fi

# ---------------------------------------------------------------------------------------
cat <<EOF

$(printf '\033[1;32m')Japanese Tube Tutor is installed.$(printf '\033[0m')

YouTube (Chromium, Chrome, Brave, Edge):
  1. Open chrome://extensions (brave://extensions …), enable "Developer mode".
  2. "Load unpacked" → choose: $ROOT/extension
  3. Start "Japanese Tube Tutor" from the application menu (starts the model and opens YouTube).
     On a Japanese video the subtitles appear on the video; the 日 button opens the panel.
     Keys: A/D previous/next line · S replay · Q pause after every line · E translation
           R furigana · H subtitles on/off · −/+ size · hover a word = card, click = explanation

mpv (films, anime):  Ctrl+J = study mode (starts the model) · hover a word = its meaning · 訳 or Ctrl+↑ = translation of the line
  語 or Alt+W = the line word by word · Alt+A word to Anki (audio + picture) · Alt+H all keys

Anki collection: ~/Documents/JapaneseTubeTutor-Anki/ (vocabulary.tsv + media/;
copy media/* into your Anki profile's collection.media before importing the TSV).
Stop the model to free video memory: "Japanese Tube Tutor — остановить модель" or scripts/stop-linux.sh
EOF
