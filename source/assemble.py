"""Restore source screenshots and verify the published site."""
import concurrent.futures, json, pathlib, shutil, time, urllib.request, zipfile
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit
root = pathlib.Path("public").resolve()
manifest = json.loads(pathlib.Path("source/image-manifest.json").read_text(encoding="utf-8"))
def download(pair):
    url, rel = pair
    dest = root / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size:
        return
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Ambasa-Docs/1.0"})
            with urllib.request.urlopen(req, timeout=45) as response:
                data = response.read()
            if not data:
                raise ValueError("Empty asset")
            dest.write_bytes(data)
            return
        except Exception:
            if attempt == 3:
                raise RuntimeError(f"Unable to retrieve required asset {rel}: {url}") from None
            time.sleep(2 ** attempt)
font_base = "https://raw.githubusercontent.com/Jihwan-Suh/PyeojinGothic/0f9af0f3365037c1127a2e96828df3b2b9bd0c85/"
fonts = [[font_base + "fonts/web/woff2/PyeojinGothic-" + name + ".woff2", "assets/fonts/PyeojinGothic-" + name + ".woff2"] for name in ("Regular","Medium","SemiBold","Bold","ExtraBold")]
fonts.append([font_base + "LICENSE.txt", "assets/fonts/LICENSE.txt"])
# The original image map is retained for stable guide URLs, but most of its
# screenshots have been replaced by interactive previews. Only fetch assets
# referenced by the assembled website, never the entire historical manifest.
import re
tracked = {rel for _, rel in manifest["downloads"]}
tracked.update(dest for dest, _ in manifest["copies"])
by_name = {}
for rel in tracked:
    by_name.setdefault(pathlib.PurePosixPath(rel).name, set()).add(rel)
pattern = re.compile("|".join(re.escape(name) for name in sorted(by_name, key=len, reverse=True)))
required = set()
for page in root.rglob("*"):
    if page.is_file() and page.suffix.lower() in {".html", ".css", ".js", ".mjs", ".json", ".svg"}:
        for match in pattern.finditer(page.read_text(encoding="utf-8", errors="replace")):
            required.update(by_name[match.group()])
# Include source files needed to satisfy a retained copy, even when not linked.
while True:
    before = len(required)
    required.update(source for dest, source in manifest["copies"] if dest in required)
    if len(required) == before:
        break
# Historical guide images were removed from extension distribution branches.
# For any still referenced, read the exact verified pre-cleanup commit instead
# of restoring obsolete screenshots to those repositories.
archives = {
    "AmbasaS2/konggomul-talk/main/": "bf5c19c6239d42bb8993d1d11a82c8e4e2e1a232",
    "AmbasaS2/map/main/": "4b4974b6548d6a93a20b49705c1371ebe09f2c21",
    "AmbasaS2/phrase-desk/main/": "e8191377357d59cb65711356f38d060387fb186f",
    "AmbasaS2/folio/main/": "4019177bdfc251adc59de561818d0c3a735e1310",
    "AmbasaS2/SillyTavern-MemoryBooks/main/": "5ac6993c7f54cfcf85222658ef24788dfbb97915",
    "AmbasaS2/SillyTavern-LorebookOrdering/main/": "6be20c5f779661bd230e884554812d37847ae4e3",
    "AmbasaS2/SillyTavern-WorldInfoInfo/master/": "5a20d064d64940deb8e2e96a18c429bc81446fe9",
    "AmbasaS2/lore-manager/main/": "7ac34750ea8d7483f7f879ee0c41600014b6977e",
}
def archived_url(url):
    for prefix, revision in archives.items():
        base = "https://raw.githubusercontent.com/" + prefix
        if url.startswith(base):
            return base.rsplit("/", 2)[0] + "/" + revision + "/" + url[len(base):]
    return url
downloads = [(archived_url(url), rel) for url, rel in manifest["downloads"] if rel in required]
copies = [(dest, source) for dest, source in manifest["copies"] if dest in required]
print(f"Source images: {len(downloads)}/{len(manifest['downloads'])} referenced; {len(copies)}/{len(manifest['copies'])} shared copies.", flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
    list(pool.map(download, downloads + fonts))
for dest, source in copies:
    target = root / dest
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(root / source, target)
# Package original persona images for bulk download without duplicating binaries in Git.
for image_dir in sorted((root / "persona").glob("*/images")):
    pack = image_dir.parent
    images = sorted(image_dir.glob("*.webp"))
    if not images:
        continue
    with zipfile.ZipFile(pack / f"{pack.name}-persona-pack.zip", "w", compression=zipfile.ZIP_STORED) as archive:
        for image in images:
            archive.write(image, image.name)
from character_packages import build_character_packages
build_character_packages(root)
class Links(HTMLParser):
    def __init__(self, page):
        super().__init__()
        self.page = page
        self.errors = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        v = a.get("src") if tag in ("img","script") else a.get("href") if tag in ("a","link") else None
        if not v or v.startswith("#"):
            return
        u = urlsplit(v)
        if u.scheme or u.netloc or not u.path:
            return
        p = (self.page.parent / unquote(u.path)).resolve()
        if not p.is_file() or (tag == "img" and p.stat().st_size == 0):
            self.errors.append(f"{self.page.relative_to(root)}: {v}")
errors = []
for page in root.rglob("*.html"):
    parser = Links(page)
    parser.feed(page.read_text(encoding="utf-8"))
    errors.extend(parser.errors)
if errors:
    raise SystemExit("Missing assets:\n" + "\n".join(errors))
print(f"Verified {len(list(root.rglob('*.html')))} HTML pages, {len(downloads)} referenced source assets and {len(copies)} shared assets.")
