"""Apply the Japanese Tube Tutor adapter to the installed mpv-easy-translate bundle."""
from pathlib import Path
import argparse
import shutil

ROOT = Path(__file__).resolve().parent.parent
MARKER = "// Japanese Tube Tutor integration v"


def patch(text):
    fragment = (ROOT / "mpv/easy-translate-japanese.js.inc").read_text()
    helper, components = fragment.split("function khe(props)", 1)
    start = text.index(MARKER) if MARKER in text else text.index("function Qhe(e)")
    end = text.index("var Zhe =", start)
    text = text[:start] + helper + text[end:]
    start = text.index("function khe(")
    end = text.index("function Ej(", start)
    text = text[:start] + "function khe(props)" + components + text[end:]
    anchor = '      ue(Te), nn(Ce.current, Te), Pr("Interactive: ".concat(Te ? "On" : "Off"));'
    toggle = '      mp.set_property_bool("user-data/jtt-interactive", Te);'
    if toggle not in text:
        if text.count(anchor) != 1:
            raise ValueError("The installed mpv-easy-translate version needs a new toggle adapter")
        text = text.replace(anchor, anchor + "\n" + toggle)
    original = '      var lt = Te;'
    adjusted = '      var lt = Te || (jttJapanese(mp.get_property("sub-text", "")) && mp.get_property_bool("user-data/jtt-romaji-enabled", true));'
    if original in text:
        if text.count(original) != 1:
            raise ValueError("Ambiguous native subtitle visibility adapter")
        text = text.replace(original, adjusted)
    original = '    G && oe(qe || "");'
    adjusted = '''    var text = qe || "";
    var visible = It.current || (jttJapanese(text) && mp.get_property_bool("user-data/jtt-romaji-enabled", true));
    V(visible); oe(text); vi("sub-visibility", !visible);'''
    if original in text:
        text = text.replace(original, adjusted)
    anchor = '    }), wn("toggle-interactive-translate", function () {'
    if 'wn("jtt-sync-subtitles"' not in text:
        if text.count(anchor) != 1:
            raise ValueError("Missing subtitle update adapter")
        text = text.replace(anchor, '''    }), wn("jtt-sync-subtitles", function () {
      U.current(mp.get_property("sub-text", ""));
    }), wn("toggle-interactive-translate", function () {''')
    # Word card directly above the subtitle lines (replaces the corner tooltip for Japanese).
    anchor = '''    alignItems: "center"
  }, e), te.trim().replaceAll("\\r\\n", "\\n").split("\\n").map(function (qe, Te) {'''
    if "jttCardView, {" not in text:
        if text.count(anchor) != 1:
            raise ValueError("Missing subtitle container adapter for the word card")
        text = text.replace(anchor, anchor.replace("}, e), te.trim()", "}, e), Ee.default.createElement(jttCardView, { key: \"jtt-card\" }), te.trim()"))
    return text


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--path", type=Path, default=Path.home() / ".config/mpv/scripts/mpv-easy-translate.js")
    args = parser.parse_args()
    original = args.path.read_text()
    updated = patch(original)
    backup = args.path.parent.parent / "jtt-backups" / "mpv-easy-translate.js.before-jtt-0.8.0.bak"
    backup.parent.mkdir(parents=True, exist_ok=True)
    if not backup.exists():
        shutil.copy2(args.path, backup)
    args.path.write_text(updated)
    print("Patched:", args.path)
    print("Backup:", backup)
