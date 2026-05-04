# Fading Faces

Interactive p5.js piece: a family portrait slowly crossfades into an identical composition with facial features removed, driven by **system time** from **1 Jan 2026** to **1 Jan 2036** (UTC). Intended for minting as an interactive OBJKT on [Teia](https://teia.art/).

## Replace the art

1. Export two images with the **same pixel dimensions**:
   - `assets/portrait-original.png` — full family portrait  
   - `assets/portrait-featureless.png` — same frame, features removed  

   (JPEG is fine too; keep paths in sync with `sketch.js` `preload`.)

2. Replace `assets/cover.jpg` with your marketplace preview (JPEG/PNG/GIF per Teia docs).

3. Keep filenames the same, or update paths in `sketch.js` (`preload`).

## Local preview

Browsers block loading images from `file://`. Serve the folder over HTTP:

```bash
cd fading-faces
python3 -m http.server 8080
```

Open `http://localhost:8080/`.

## Debug: simulate time

Press **`d`** to toggle a **time slider** at the bottom. It overrides the real clock so you can scrub the full 10-year transition. A small readout shows an approximate calendar year and `t ∈ [0, 1]`. Press **`d`** again to hide and return to real time.

## Mint on Teia (interactive ZIP)

1. Ensure everything is **self-contained**: `index.html`, `sketch.js`, `lib/p5.min.js`, and all assets use **relative** paths (no CDN for scripts).
2. Add `<meta property="og:image" content="assets/cover.jpg" />` — already set in `index.html`; adjust if your cover path changes.
3. Zip the **contents** of this folder so `index.html` is at the **root** of the ZIP (not `fading-faces/index.html` inside another folder).
4. Upload the ZIP on Teia, set the cover image, and mint.

See Teia’s wiki: [Interactive OBJKTs](https://github.com/teia-community/teia-docs/wiki/Interactive-OBJKTs).

## Files

| File | Role |
|------|------|
| `index.html` | Shell, `og:image`, debug range input |
| `sketch.js` | Time math, crossfade, layout, debug toggle |
| `lib/p5.min.js` | p5.js (bundled, v1.9.4 from official release) |

## Time model

Progress `t` is `clamp((now - START) / (END - START), 0, 1)` with `START` / `END` as `Date.UTC(2026,0,1)` and `Date.UTC(2036,0,1)`, so all viewers see the same progression regardless of local timezone.
