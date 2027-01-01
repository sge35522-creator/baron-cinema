# Baron Cinema — Bespoke Wedding Films

Live: **https://sge35522-creator.github.io/baron-cinema/**

A single-page, ten-language portfolio and invitation-style inquiry site for **Baron Cinema**.

- **Languages (10):** English, 한국어, 日本語, Español, Français, Deutsch, Italiano, Português, العربية (RTL), Tiếng Việt.
  Language is auto-detected from the browser, stored in `localStorage`, and can be forced with `?lang=ko`, `?lang=ar`, etc.
- **Design (v8 · Maison Ivory):** warm ivory / ecru paper `#F6F2EA` · `#EFE9DD`, espresso ink `#181614`, warm stone `#6B6258`,
  muted champagne bronze `#8C7355`, hairline rules `rgba(24,22,20,.12)`, 3% paper grain. Only the film theater goes dark (`#0D0C0B`).
  Ultra-light header (wordmark · Menu · Language), full-bleed editorial hero with slow drift, asymmetric magazine film chapters,
  and a double-hairline wedding-invitation inquiry card. Zero phone numbers anywhere on the site.
- **Type (Google Fonts + Pretendard CDN, $0):** Cormorant Garamond (display, italic accents) + Jost (wide-tracked labels) for Latin scripts;
  Gowun Batang + Pretendard for 한국어; Shippori Mincho for 日本語; Amiri for العربية.
- **Films:** one signature feature (01), asymmetric editorial rows (02–05), the Korean page adds the 24-second Golden Curtain opening (06)
  and the four 4-style classics (07–10: Cinematic Live-Action, Watercolor 2D, European Storybook, Popup Fairytale Book), with the 4-style Drive folder kept as an archive link.
  All films play in the large in-page theater modal (Google Drive preview; mobile 9:16 at 94vw · 16:9 at 96vw).
- **No build step:** static HTML/CSS/JS, deployed with GitHub Pages.

## Structure

```
index.html
style.css
i18n.js      — all copy for the 10 languages
app.js       — language switcher, menu sheet, theater modal, invitation copy-email, reveal
film1.webp … film10.webp
og.jpg · favicon.svg
```

## Local preview

Serve the folder with any static file server, e.g. `python3 -m http.server 8080`.
