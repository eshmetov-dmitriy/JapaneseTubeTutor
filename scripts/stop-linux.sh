#!/bin/sh
# Stop local Qwen and free video memory (the light readings service keeps running).
set -eu
systemctl --user stop japanese-tube-tutor.service
if command -v notify-send >/dev/null 2>&1; then
    notify-send 'Japanese Tube Tutor' 'Qwen остановлена. Память освобождена.'
fi
