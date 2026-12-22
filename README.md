# Anon’s Share Channel

Public documentation and creative archive for AmbasaS2's SillyTavern extensions, themes, personas and characters. Source documents and interactive preview assets are maintained here. GitHub Actions generates the bilingual HTML and search indexes before deployment; generated pages and unused historical illustrations are not committed.

## Characters

The Harry Potter AU gallery is generated from `source/character-gallery.json`. Images and cover thumbnails live in `site/assets/characters/harry-potter/` and are image-only WebP files. Each entry has a stable slug, Korean and English names, a cover and an ordered image list with intrinsic dimensions. To publish a finished character, place the original card JSON and matching Korean translation JSON in `source/character-cards/` and `source/character-translations/`, respectively, and set the entry’s `release` to their shared filename stem. The build generates the bilingual profile, full-resolution PNG downloads from the WebP gallery sources, and a ZIP containing the original JSON and the same PNG images in gallery order. PNG downloads and ZIPs are generated artifacts, not committed. Without a release, the page remains an image-only gallery and no card ZIP is published. The gallery and individual pages are regenerated with the existing bilingual site build.
