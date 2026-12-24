#!/bin/sh
# Stop the local model and free video memory (the light readings service keeps running).
set -eu
systemctl --user stop japanese-tube-tutor-model.service
if command -v notify-send >/dev/null 2>&1; then
    notify-send 'Japanese Tube Tutor' 'Локальная модель остановлена. Память освобождена.'
fi
