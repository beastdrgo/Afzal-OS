# Asset Manifest — AFZAL OS

Image-generation mode: **approved-assets-only** (no external generator). Owner-supplied images were
optimized; app icons were generated *in-repo* as original pixel art via `scripts/make-icons.py`.

## Avatar (from owner-supplied pixel-art character)
Source: `ChatGPT Image ... .png` (1024×1536, transparent). Processing: matted out the soft dark
halo (alpha threshold 90→170), solidified body, autocropped to 516×1509.
| File | Size | Use |
|---|---|---|
| `assets/avatar/avatar-full.png` | 516×1509 | master |
| `assets/avatar/avatar.png` | 516×1509 | desktop hero portrait |
| `assets/avatar/companion.png` | 280×818 | bottom-left companion |
| `assets/avatar/mark.png` | 96×70 | nav / boot / favicon (face crop) |

Likeness note: face, hair, beard, streetwear kept as supplied. No second person generated. Owner
(Mohammed Afzal) approves final avatar use.

## Wallpapers (owner-supplied, pixel-art)
Optimized to 1920-wide progressive JPEG (~240–400 KB each):
`bahamas.jpg`, `ocean.jpg`, `newzealand.jpg`, `switzerland.jpg`, `valley.jpg`, `sunset.jpg`.

## App icons (original, generated in-repo)
`assets/icons/*.png` — 32px logical grid, nearest-scaled ×4, transparent, one cohesive palette +
dark outline + top-left highlight. Recreate with `python scripts/make-icons.py`.
Set: projects, results, systems, proof, journey, socials, voice, founder, whiteboard, browser,
contact, casefiles, fieldnotes, home.

To upgrade to lush AI-generated sprites later, regenerate this set on an image-capable builder and
drop the PNGs in place (same filenames) — no code change needed.

## Cursors (original pixel-art, 32×32 PNG)
`assets/cursor-default.png` (white arrow), `assets/cursor-pointer.png` (electric-blue arrow for
interactive elements), `assets/cursor-text.png` (I-beam). Wired in `styles.css` under
`@media (pointer:fine)` with hotspot `2 2`; touch devices keep the native cursor.

## Boot intro
Recreated in `index.html` (`#boot`) + `styles.css` (BOOT block) + `app.js` (`boot()`): CRT-scanline
pink→cream→blue backdrop, pixel avatar + `AFZAL OS v1.0 · FOUNDER EDITION`, a green terminal log
(revealed line-by-line with a blinking cursor), a striped progress bar with a live status label, and a
serif "welcome to Mohammed Afzal." Skippable, respects reduced-motion, `?boothold=1` freezes it for QA.
