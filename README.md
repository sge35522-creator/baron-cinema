# Baron Cinema — Bespoke Wedding Films

A single-page, ten-language portfolio and inquiry site for **Baron Cinema**.

- **Languages (10):** English, 한국어, 日本語, Español, Français, Deutsch, Italiano, Português, العربية (RTL), Tiếng Việt
- **Design:** obsidian `#0A0B0E`, champagne gold `#D8B46A`, archival ivory `#F4EFE6`; Cormorant Garamond + Cinzel + Noto Serif; hairline rules; subtle film grain and champagne dust.
- **Films:** five signature concepts played through an in-page theater (Google Drive preview), plus the Golden Curtain opening for Korean.
- **No build step:** static HTML/CSS/JS, deployed with GitHub Pages.

## Structure

```
index.html
assets/css/style.css
assets/js/i18n.js      — all copy for the 10 languages
assets/js/app.js       — language switcher, theater modal, reveal, dust canvas
assets/posters/*.webp  — poster frames
assets/og.jpg · favicon.svg
```

## Local preview

Serve the folder with any static file server, e.g. `python3 -m http.server 8080`.

Language can be forced with `?lang=ko`, `?lang=ar`, etc. The chosen language is stored in `localStorage`.
