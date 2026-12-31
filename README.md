# Baron Cinema — Bespoke Wedding Films

Live: **https://sge35522-creator.github.io/baron-cinema/**

A single-page, ten-language portfolio and inquiry site for **Baron Cinema**.

- **Languages (10):** English, 한국어, 日本語, Español, Français, Deutsch, Italiano, Português, العربية (RTL), Tiếng Việt.
  Language is auto-detected from the browser, stored in `localStorage`, and can be forced with `?lang=ko`, `?lang=ar`, etc.
- **Design:** obsidian `#0A0B0E`, champagne gold `#D8B46A`, archival ivory `#F4EFE6`; Cormorant Garamond + Cinzel + Noto Serif; hairline rules; subtle film grain and champagne dust.
- **Films:** five signature concepts played through an in-page theater (Google Drive preview), plus the 24-second Golden Curtain opening. The Korean page shows ten playable cards — the five concepts, the opening, and the four 4-style classics (07–10: Cinematic Live-Action, Watercolor 2D, European Storybook, Popup Fairytale Book) — with the 4-style Drive folder kept as an archive link.
- **No build step:** static HTML/CSS/JS, deployed with GitHub Pages.

## Structure

```
index.html
style.css
i18n.js      — all copy for the 10 languages
app.js       — language switcher, theater modal, reveal, dust canvas
film1.webp … film10.webp
og.jpg · favicon.svg
```

## Local preview

Serve the folder with any static file server, e.g. `python3 -m http.server 8080`.
