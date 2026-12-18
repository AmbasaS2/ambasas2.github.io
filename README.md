# Anon’s Share Channel

Public documentation and creative archive for AmbasaS2's SillyTavern extensions, themes, personas and characters. Source documents and interactive preview assets are maintained here. GitHub Actions generates the bilingual HTML and search indexes before deployment; generated pages and unused historical illustrations are not committed.

## Characters

The Harry Potter AU gallery is generated from `source/character-gallery.json`. Images and cover thumbnails live in `site/assets/characters/harry-potter/` and are image-only WebP files. Each entry has a stable slug, Korean and English names, a cover and an ordered image list with intrinsic dimensions. To publish an updated character, optionally add `description`, `sheet` and `greetings` objects keyed by `ko` / `en`, and a `cardFile` path relative to `site/`; empty release fields are not displayed. The gallery and individual pages are regenerated with the existing bilingual site build.
