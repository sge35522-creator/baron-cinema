# Baron Cinema — Bespoke Wedding Films

Live: **https://sge35522-creator.github.io/baron-cinema/**

A single-page, ten-language portfolio and invitation-style inquiry site for **Baron Cinema**.

- **Languages (10):** English, 한국어, 日本語, Español, Français, Deutsch, Italiano, Português, العربية (RTL), Tiếng Việt.
  Language is auto-detected from the browser, stored in `localStorage`, and can be forced with `?lang=ko`, `?lang=ar`, etc.
- **Design (v8 · Maison Ivory, kept in v9):** warm ivory / ecru paper `#F6F2EA` · `#EFE9DD`, espresso ink `#181614`, warm stone `#6B6258`,
  muted champagne bronze `#8C7355`, hairline rules `rgba(24,22,20,.12)`, 3% paper grain. Only the film theater goes dark (`#0D0C0B`).
  Ultra-light header (wordmark · Menu · Language), full-bleed editorial hero with slow drift, asymmetric magazine film chapters,
  and a double-hairline wedding-invitation inquiry card. Zero phone numbers anywhere on the site.
- **Type (Google Fonts + Pretendard CDN, $0):** Cormorant Garamond (display, italic accents) + Jost (wide-tracked labels) for Latin scripts;
  Gowun Batang + Pretendard for 한국어; Shippori Mincho for 日本語; Amiri for العربية.
- **Films (v9 · 10 approved films, every language):**
  - 01 Hollywood Luxury Editorial (9:16) · 02 “One Year Ago Today…” Diary (9:16) · 03 Lyric Love Story (9:16) · 04 First Look & Vows (9:16)
  - Wide chapters 05–10 (16:9): 05 Golden Curtain Opening · 06 Cinematic Live-Action Film · 07 Watercolor 2D Film · 08 3D Fairytale Film · 09 Youth 2D Romance Anime · 10 Golden Hour Rooftop Dance
  - Every master ends with the 2.0 s **BARON CINEMA v4** endcard.
  - **v9.2 playback:** each film plays in the in-page theater modal through a native HTML5 `<video>` element
    backed by a local fast-start H.264 MP4 (`videos/film01.mp4` … `videos/film10.mp4`, 720p short side, AAC 128k,
    `+faststart`, 5.4–8.0 MB each, 65.7 MB total) — no Google Drive iframe on tap. The modal keeps a
    "Download 1080p on Google Drive" link underneath for the full master (`1Y0sFUrGEx8QTDfYQ_wJuyGeYJMCaGAsb`).
  - The earlier-generation 4-style classics folder stays as a quiet archive shelf link.
  - **v9.2.3 launch pricing:** KR `₩39,000` / `₩99,000` (Recommended) / `₩199,000` · Global `$29` / `$79` (Recommended) / `$169`.
  - **v9.2.3 Korean shelf order (`?lang=ko`):** 01 3D 동화 시네마 → 02 시네마틱 실사 → 03–04 애니메이션(청춘 2D · 수채화 2D) → 05–10 글로벌(해외 다인종). Other languages keep the global order (01 Hollywood Luxury Editorial first).
- **No build step:** static HTML/CSS/JS, deployed with GitHub Pages.

## Structure

```
index.html
style.css
i18n.js      — all copy for the 10 languages
app.js       — language switcher, menu sheet, theater modal, invitation copy-email, reveal
film1.webp … film10.webp
videos/film01.mp4 … videos/film10.mp4  — 720p fast-start HTML5 playback copies
og.jpg · favicon.svg
```

## Local preview

Serve the folder with any static file server, e.g. `python3 -m http.server 8080`.
