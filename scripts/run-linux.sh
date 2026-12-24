#!/bin/sh
# Start the local services (readings + model) and open YouTube with the extension.
set -eu
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
systemctl --user start japanese-tube-tutor-bridge.service japanese-tube-tutor-model.service
python3 - <<'PY'
import time, urllib.request, urllib.error
for attempt in range(90):
    try:
        request = urllib.request.Request("http://127.0.0.1:18139/health", headers={"Authorization": "Bearer jtt-local-only-7d1a26"})
        with urllib.request.urlopen(request, timeout=2) as response:
            if response.status == 200:
                break
    except (OSError, urllib.error.URLError):
        time.sleep(1)
else:
    raise SystemExit("The model did not start. Log: runtime/state/server.log")
PY
for browser in "${JTT_BROWSER:-}" chromium chromium-browser /usr/lib/chromium/chromium google-chrome-stable google-chrome brave-browser brave microsoft-edge; do
    [ -n "$browser" ] && command -v "$browser" >/dev/null 2>&1 || continue
    # --load-extension works in Chromium; in Chrome/Brave load the folder once via chrome://extensions.
    exec "$browser" --load-extension="$ROOT/extension" --disable-features=DisableLoadExtensionCommandLineSwitch "https://www.youtube.com/"
done
xdg-open "https://www.youtube.com/"
