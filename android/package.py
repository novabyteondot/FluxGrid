"""Bundle the shared FluxGrid assets for the Android WebView."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED
from shutil import copyfile
import xml.etree.ElementTree as ET

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
BUILD = HERE / "build"
APP_ID = ET.parse(HERE / "AndroidManifest.xml").getroot().attrib["package"]


def replace_one(text, old, new):
    if text.count(old) != 1:
        raise ValueError(f"Check the Android adaptation for {old[:65]!r}")
    return text.replace(old, new)


def mobile_source(name, source):
    """Keep navigation and wallet callbacks in the app that opened them."""
    if name == "index.html":
        source = replace_one(source, 'src="offline.js?v=generator1"', 'src="android.js"')
        start = source.index("/* Desktop browsers keep the portrait title")
        return source[:start] + source[source.index("\n}\n", start) + 3:]
    if name == "startup.js":
        source = replace_one(source, "  const prefs = byId('preferences');",
                             "  const prefs = byId('preferences');\n"
                             "  byId('characters').onclick=()=>location.assign(\"/FluxGrid/open-characters\");")
        start = source.index("    // Only touch browsers should request portrait.")
        end = source.index("    layer.classList.add('portraitArt');", start)
        return source[:start] + "    document.title='FluxGrid - Title';\n" + source[end:]
    if name == "phantom-mobile.js":
        source = replace_one(source, "var J0=location.origin+location.pathname,",
                             f'var J0="{APP_ID}://phantom/return",')
        return replace_one(source, "Retry in your default browser.", "Reconnect in FluxGrid.")
    if name == "game.js":
        # Android gets the complete local movie, so skip the browser downloads.
        start = source.index("      // Browser finale begins.")
        end = source.index("      // Browser finale ends.", start)
        source = source[:start] + source[source.index("\n", end) + 1:]
        source = replace_one(source, "location.replace(location.pathname+location.search+'#data-bridge')",
                             'location.assign("/FluxGrid/close-characters")')
        source = replace_one(source, '  te("characters").onclick=()=>window.open(location.pathname+location.search+"#cyfur","_blank","noopener");\n', '')
        source = replace_one(source, "Approve in Phantom, then return to this browser.",
                             "Approve in Phantom, then return to FluxGrid.")
        source = replace_one(source, "Allow site storage and retry in your default browser.",
                             "Could not start Phantom. Reopen FluxGrid and try again.")
        # The packaged game already has its own assets and does not download HTML.
        start = source.index('(location.protocol.startsWith("http") ? \'<p><a')
        end = source.index(' : "")', start) + len(' : "")')
        return source[:start] + "''" + source[end:]
    return source


def asset(name):
    if name == "sectors/finale.mp4":
        film = b"".join((ROOT / f"sectors/finale-136.part{i}").read_bytes() for i in (1, 2))
        if sha256(film).hexdigest() != "6ae1043426eca337f60afa1d3182a0b44825cfb21dd545ff6f1f1987db078641":
            raise ValueError("Missing or damaged finale. Check both finale-136 parts.")
        return film
    if name == "android.js":
        return (HERE / name).read_bytes()
    if name in {"startup.js", "index.html", "game.js", "phantom-mobile.js"}:
        return mobile_source(name, (ROOT / name).read_text(encoding="utf-8")).encode()
    return (ROOT / name).read_bytes()


def main():
    output = BUILD / "package.apk"
    copyfile(BUILD / "base.apk", output)
    sizes = []
    with ZipFile(output, "a", compresslevel=7) as dest:
        dest.write(BUILD / "classes.dex", "classes.dex", compress_type=ZIP_STORED)
        for name in (HERE / "assets.list").read_text().splitlines():
            if not name or ".." in Path(name).parts or Path(name).is_absolute():
                raise ValueError("Invalid asset path")
            payload = asset(name)
            sizes.append(f"{len(payload)} {name}\n")
            direct = Path(name).suffix in {".mp4", ".jpg", ".png", ".webp", ".m4a", ".mp3", ".woff2"}
            dest.writestr("assets/game/" + name, payload, compress_type=ZIP_STORED if direct else ZIP_DEFLATED)
        dest.writestr("assets/sizes.txt", "".join(sizes).encode(), compress_type=ZIP_DEFLATED)


if __name__ == "__main__":
    main()
