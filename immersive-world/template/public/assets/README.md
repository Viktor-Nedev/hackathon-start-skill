# Artwork

Processed images live here, grouped as `scene/`, `props/` and `textures/`.

- Only files listed in `manifest.json` are loaded, so missing art never causes 404s.
  `tools/generate_images.py` and `tools/remove_bg.py --manifest public/assets/manifest.json` keep it updated.
- An `<img class="art" data-art="scene/sky.webp">` replaces its drawn SVG/CSS fallback as soon as
  the file is in the manifest.
- Textures in `textures/` become CSS variables: `textures/paper-texture.webp` → `var(--art-paper-texture)`.
- See `art.json` (automatic generation) and `docs/image-prompts.md` for the prompts and the processing commands.
