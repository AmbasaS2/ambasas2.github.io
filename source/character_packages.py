"""Create portable character-card downloads from source cards and gallery originals."""
import json
import re
import sys
import struct
import zipfile
from pathlib import Path

def build_character_packages(output):
    root = Path(__file__).resolve().parent.parent
    output = Path(output)
    data = json.loads((root / "source/character-gallery.json").read_text(encoding="utf-8"))
    image_dir = output / "assets/characters/harry-potter"
    pack_dir = image_dir / "packs"
    pack_dir.mkdir(parents=True, exist_ok=True)
    active = set()
    for character in data["characters"]:
        name = character.get("release")
        if not name:
            continue
        if not re.fullmatch(r"[A-Za-z0-9_]+", name):
            raise ValueError(f"Invalid card release name: {name}")
        card = root / "source/character-cards" / (name + ".json")
        original = card.read_bytes()
        parsed = json.loads(original)
        if not parsed.get("data", {}).get("name"):
            raise ValueError(f"Invalid character card: {card.name}")
        destination = pack_dir / (name + ".zip")
        active.add(destination.name)
        with zipfile.ZipFile(destination, "w") as archive:
            archive.writestr(card.name, original, compress_type=zipfile.ZIP_DEFLATED)
            for number, image in enumerate(character["images"], 1):
                filename = image["file"]
                if not re.fullmatch(r"[a-z0-9-]+\.webp", filename):
                    raise ValueError(f"Invalid image filename: {filename}")
                png = image_dir / "downloads" / (Path(filename).stem + ".png")
                # The Node build generates the PNG once; both the individual
                # download and the archive use those very same bytes.
                with png.open("rb") as file:
                    header = file.read(24)
                if header[:8] != b"\x89PNG\r\n\x1a\n" or header[12:16] != b"IHDR" or struct.unpack(">II", header[16:24]) != (image["width"], image["height"]):
                    raise ValueError(f"Invalid full-resolution PNG: {png.name}")
                archive.write(png, f"{name}_{number:02}.png", compress_type=zipfile.ZIP_STORED)
        with zipfile.ZipFile(destination) as archive:
            assert archive.testzip() is None
            assert archive.read(card.name) == original
            assert len(archive.namelist()) == len(character["images"]) + 1
            assert all("(" not in filename for filename in archive.namelist())
    for archive in pack_dir.glob("*.zip"):
        if re.fullmatch(r"[A-Za-z0-9_]+\.zip", archive.name) and archive.name not in active:
            archive.unlink()
    print(f"Packaged {len(active)} released character cards.")

if __name__ == "__main__":
    build_character_packages(sys.argv[1] if len(sys.argv) > 1 else "public")
