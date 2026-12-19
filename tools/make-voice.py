#!/usr/bin/env python3
"""Generate natural Malay narration for the animated explainers (free, Microsoft neural voices via edge-tts).

Run once on a computer with internet access:
    pip install edge-tts
    python tools/make-voice.py                 # voice: ms-MY-YasminNeural (female)
    python tools/make-voice.py --voice ms-MY-OsmanNeural   # male voice
Options: --rate -5%  (slower)  --force (regenerate existing files)
Output:  audio/<explainer>/<n>.mp3  and  audio/manifest.json   (upload the whole audio/ folder to GitHub)
Re-run `node tools/export-captions.js` first if you changed any caption text.
"""
import argparse, asyncio, hashlib, json, os, re, sys

try:
    import edge_tts
except ImportError:
    sys.exit("Please run:  pip install edge-tts")

ap = argparse.ArgumentParser()
ap.add_argument("--voice", default="ms-MY-YasminNeural")
ap.add_argument("--rate", default="-5%")
ap.add_argument("--force", action="store_true")
a = ap.parse_args()

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
script = json.load(open(os.path.join(here, "voice-script.json"), encoding="utf-8"))
out = os.path.join(root, "audio")


async def one(text, path):
    for attempt in range(8):
        try:
            await edge_tts.Communicate(text, a.voice, rate=a.rate).save(path)
            if os.path.getsize(path) > 500:
                return True
        except Exception as e:  # network hiccup: retry
            print("   retry", attempt + 1, e)
            await asyncio.sleep(3 + attempt * 3)  # back off a little more each time
    return False


def rebuild_sw():
    """Regenerate sw.js (same job as tools/build.js) so the audio files are cached for offline use."""
    skip = re.compile(r"(^|/)(tools|node_modules|\.git)(/|$)|\.md$|sw\.js$|\.zip$|(^|/)(VERSION|\.gitignore|\.nojekyll)$")
    files = []
    for d, _, names in os.walk(root):
        for n in names:
            rel = os.path.relpath(os.path.join(d, n), root).replace(os.sep, "/")
            if not skip.search(rel):
                files.append(rel)
    files.sort()
    h = hashlib.sha1()
    for f in files:
        h.update(f.encode()); h.update(open(os.path.join(root, f), "rb").read())
    tpl = open(os.path.join(here, "sw.template.js"), encoding="utf-8").read()
    lst = ["./"] + ["./" + f for f in files]
    open(os.path.join(root, "sw.js"), "w", encoding="utf-8").write(tpl.replace("__VERSION__", "kimia-t4-" + h.hexdigest()[:10]).replace("__FILES__", json.dumps(lst, indent=1)))
    print("sw.js updated:", len(lst), "files")


async def main():
    items, failed = {}, []
    for eid, lines in script.items():
        os.makedirs(os.path.join(out, eid), exist_ok=True)
        items[eid] = len(lines)
        for i, text in enumerate(lines):
            path = os.path.join(out, eid, f"{i}.mp3")
            if os.path.exists(path) and os.path.getsize(path) > 500 and not a.force:
                print("skip ", eid, i)
                continue
            print("make ", eid, i, "-", text[:50])
            if not await one(text, path):
                failed.append(f"{eid}/{i}")
            await asyncio.sleep(1.2)  # be gentle with the free service
    if failed:
        sys.exit("Failed: " + ", ".join(failed) + "  (check your internet, then run again)")
    json.dump({"voice": a.voice, "items": items}, open(os.path.join(out, "manifest.json"), "w"), indent=1)
    rebuild_sw()
    print("Done. Upload the audio/ folder AND sw.js (so the voice also works offline). Total clips:", sum(items.values()))


asyncio.run(main())
