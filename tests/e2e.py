import json
import re
import shutil
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
EXT_FILES = ["manifest.json", "bridge.js", "main.js", "popup.html", "popup.js", "theme.js", "icons", "_locales"]
VID = "abcDEF12345"
NOCAP = "zzzZZZ00000"

PLAYER = {
    "videoDetails": {"videoId": VID, "title": "Made-up Lecture: Sorting / Part 1", "author": "Example Channel",
                     "lengthSeconds": "754"},
    "captions": {"playerCaptionsTracklistRenderer": {"captionTracks": [
        {"baseUrl": f"https://www.youtube.com/api/timedtext?v={VID}&lang=en", "languageCode": "en",
         "name": {"simpleText": "English"}},
        {"baseUrl": f"https://www.youtube.com/api/timedtext?v={VID}&lang=tr&kind=asr", "languageCode": "tr",
         "kind": "asr", "name": {"simpleText": "Turkish (auto-generated)"}}]}}}
NOPLAYER = {"videoDetails": {"videoId": NOCAP, "title": "No captions here", "author": "Example Channel",
                             "lengthSeconds": "60"}}

EN = {"events": [{"tStartMs": 0, "dDurationMs": 2000, "segs": [{"utf8": "[Music]"}]},
                  {"tStartMs": 9000, "dDurationMs": 800, "segs": [{"utf8": "um"}]}]
      + [{"tStartMs": 2000 + 4000 * i, "dDurationMs": 3500, "segs": [{"utf8": f"Sentence number {i + 1}."}]}
         for i in range(16)]}
TR = {"events": [
    {"tStartMs": 0, "dDurationMs": 2500, "segs": [{"utf8": "bugün"}, {"utf8": " sıralama", "tOffsetMs": 600}]},
    {"tStartMs": 2500, "dDurationMs": 100, "aAppend": 1, "segs": [{"utf8": "\n"}]},
    {"tStartMs": 2500, "dDurationMs": 2000, "segs": [{"utf8": "bugün sıralama"}]},
    {"tStartMs": 4600, "dDurationMs": 2000, "segs": [{"utf8": "algoritmaları"}]}]}


def page_html(player):
    return f"<!doctype html><title>Made-up video</title><script>window.ytInitialPlayerResponse={json.dumps(player)};</script><p>made-up video page</p>"


def handler(route):
    u = route.request.url
    if "/api/timedtext" in u:
        return route.fulfill(json=TR if "lang=tr" in u else EN)
    if f"v={NOCAP}" in u:
        return route.fulfill(body=page_html(NOPLAYER), headers={"content-type": "text/html"})
    if "/watch" in u:
        return route.fulfill(body=page_html(PLAYER), headers={"content-type": "text/html"})
    if re.match(r"^https://www\.youtube\.com/?$", u):
        return route.fulfill(body="<!doctype html><title>Home</title><p>home</p>", headers={"content-type": "text/html"})
    route.fulfill(status=404, body="")


def check(cond, what, failures):
    print(("ok   " if cond else "FAIL ") + what)
    if not cond:
        failures.append(what)


def grab(pop, fmt):
    pop.click(f"main .seg button:text-is('{fmt}')")
    with pop.expect_download() as d:
        pop.click("main .btn.primary")
    dl = d.value
    return dl.suggested_filename, Path(dl.path()).read_text(encoding="utf-8")


def open_popup(ctx, ext_id, page):
    page.bring_to_front()
    pop = ctx.new_page()
    pop.goto(f"chrome-extension://{ext_id}/popup.html")
    return pop


def main():
    failures = []
    tmp = Path(tempfile.mkdtemp(prefix="tsv-e2e-"))
    ext = tmp / "extension"
    ext.mkdir()
    for name in EXT_FILES:
        src = ROOT / name
        (shutil.copytree if src.is_dir() else shutil.copy)(src, ext / name)
    try:
        with sync_playwright() as pw:
            ctx = pw.chromium.launch_persistent_context(
                str(tmp / "profile"), channel="chromium", headless=True, accept_downloads=True,
                args=[f"--disable-extensions-except={ext}", f"--load-extension={ext}"],
                viewport={"width": 400, "height": 640}, locale="en-US")
            ctx.route(re.compile(r"^https://www\.youtube\.com/.*"), handler)
            yt = ctx.new_page()
            yt.goto(f"https://www.youtube.com/watch?v={VID}")
            yt.wait_for_timeout(500)
            probe = ctx.new_page()
            probe.goto("chrome://extensions")
            ext_id = probe.evaluate("""async () => {
                const m = document.querySelector('extensions-manager');
                const items = m.shadowRoot.querySelector('extensions-item-list').shadowRoot.querySelectorAll('extensions-item');
                return items[0] ? items[0].id : null; }""")
            probe.close()
            check(bool(ext_id), "extension loaded", failures)

            pop = open_popup(ctx, ext_id, yt)
            pop.wait_for_selector("main .video .title", timeout=10000)
            check(pop.text_content("main .video .title") == PLAYER["videoDetails"]["title"], "video title shown", failures)
            check(pop.text_content("main .video .dur") == "12:34", "video length shown", failures)
            opts = pop.eval_on_selector_all("main select option", "e => e.map(o => o.textContent)")
            check(opts[0] == "English" and len(opts) == 2 and "(1)" in opts[1], f"preferred language first, others folded ({opts})", failures)

            name, text = grab(pop, "TXT")
            check(name.endswith(f"[{VID}] en.txt"), f"TXT file name ({name})", failures)
            check("[Music]" not in text and "\num" not in text, "AI mode drops noise and fillers", failures)
            paras = text.split("\n\n")[1:]
            check(paras[0].startswith("[0:02] Sentence number 1. Sentence number 2.") and len(paras) == 2,
                  f"AI mode makes paragraphs of about 30 s ({len(paras)})", failures)

            pop.click("main label.ai")
            pop.wait_for_timeout(200)
            name, text = grab(pop, "SRT")
            check(name.endswith(".srt"), "SRT file name", failures)
            check(text.startswith("1\n00:00:00,000 --> 00:00:02,000\n[Music]\n") and text.count(" --> ") == 18,
                  "SRT keeps every cue without AI mode", failures)
            name, text = grab(pop, "VTT")
            check(text.startswith("WEBVTT\n\n00:00:00.000 --> "), "VTT header", failures)

            pop.select_option("main select", value="all")
            pop.wait_for_timeout(200)
            opts = pop.eval_on_selector_all("main select option", "e => e.map(o => o.textContent)")
            check(len(opts) == 2 and any("auto" in o for o in opts), f"other languages shown ({opts})", failures)
            pop.select_option("main select", index=[i for i, o in enumerate(opts) if "auto" in o][0])
            name, text = grab(pop, "TXT")
            check(name.endswith("tr-auto.txt"), f"auto track file name ({name})", failures)
            check(text.count("bugün sıralama") == 1, "repeated auto-caption lines merged", failures)
            pop.close()

            yt.goto(f"https://www.youtube.com/watch?v={NOCAP}")
            yt.wait_for_timeout(400)
            pop = open_popup(ctx, ext_id, yt)
            pop.wait_for_selector("main .msg", timeout=10000)
            check("No captions" in pop.text_content("main .msg"), "no-captions message", failures)
            pop.close()

            yt.goto("https://www.youtube.com/")
            yt.wait_for_timeout(400)
            pop = open_popup(ctx, ext_id, yt)
            pop.wait_for_selector("main .msg", timeout=10000)
            check("No video on this page" in pop.text_content("main .msg"), "not-a-video message", failures)
            ctx.close()
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    print(f"\n{len(failures)} failed" if failures else "\nall passed")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
