# AFZAL OS

The personal operating system of **Mohammed Afzal** — an AI-focused builder and Data Science student.
A single-page portfolio that behaves like a desktop OS: apps, windows, a dock, a whiteboard, a
browser, contact tools, and a pixel-art character — built for `https://afzalxq.me`.

Live-reference note: a separate "OS portfolio" was used only as a *behavioural* reference. None of its
identity, brands, links, copy, metrics, or assets appear in this build (verified — see
`PERSONALIZATION_AUDIT.md`).

## Run locally
Any static server works — there is no build step.

```bash
python -m http.server 8777
# then open http://localhost:8777
```

## Structure
```
index.html            # shell: boot, nav, desktop, dock, palette
styles.css            # design system + all layout (day/night/dark, responsive)
app.js                # window manager, apps, companion, whiteboard, search
content/
  owner-profile.js    # SINGLE source of truth for all identity/content
assets/
  avatar/             # portrait, companion, nav mark (from supplied character PNG)
  icons/              # original pixel-art app icons (generated in-repo, see ASSET_MANIFEST.md)
  wallpapers/         # 6 pixel-art wallpapers (day/evening)
robots.txt, sitemap.xml, netlify.toml
```

## Editing content
Everything the visitor reads comes from **`content/owner-profile.js`**. To add a project, testimonial,
social link, journey milestone, or metric, edit that file only — nothing is hard-coded in markup.

- **Metrics** must carry a `status` (`verified` / `client-reported` / `founder-reported` /
  `estimated` / `illustrative` / `private`). `private` never renders. The array is empty by design —
  no numbers are invented.
- **Socials / videos / testimonials / articles** render only when present. Empty = an honest
  "coming" state, never a placeholder claim.

## Themes & wallpapers
Day / Night / Dark switch in the nav (persisted). Wallpapers live in `owner-profile.js` → `wallpapers`.

## Deep links
`?theme=day|night|dark` and `?app=<id>` open the OS in a given state (e.g. `?app=contact`).

## Known limitations / owner TODO
- **Companion states** are driven by motion/UI on a single supplied sprite. Drop true state PNGs
  into `assets/avatar/` and extend `companionReact()` for distinct art.
- **Booking ping** is intentionally dormant — no fake "someone just booked" events. Wire a real
  server-side booking webhook before enabling.
- **Contact form** currently opens the visitor's mail app (`mailto:`) pre-filled. Swap for Netlify
  Forms / Formspree when a provider is chosen.
- Booking/WhatsApp, YouTube, Instagram, analytics, and hosting/DNS are `TBD` in the profile.

## Deploy (Netlify example)
Publish directory is the repo root (`netlify.toml` included). After deploy, point `afzalxq.me` at it,
verify HTTPS, and submit `sitemap.xml`.
