/* ==========================================================================
   BARON CINEMA — app.js (v9 · Maison Ivory editorial · 10-film collection)
   Language switching (10 languages, RTL aware), full-bleed hero, editorial
   film chapters, menu sheet, invitation copy-email, theater modal, language
   modal, reveal animations.
   ========================================================================== */
(function () {
  'use strict';

  var I18N = window.BARON_I18N || {};
  var STORE_KEY = 'baron-cinema-lang';
  // v9.2: cache-busting query for every asset reference (mobile browsers drop stale v8/v9 cache)
  var VERSION = '9.2.4';
  function posterSrc(film) { return film.poster + '?v=' + VERSION; }
  function videoSrc(film) { return film.video + '?v=' + VERSION; }

  var LANGUAGES = [
    { code: 'en', native: 'English', label: 'EN' },
    { code: 'ko', native: '한국어', label: 'KO' },
    { code: 'ja', native: '日本語', label: 'JA' },
    { code: 'es', native: 'Español', label: 'ES' },
    { code: 'fr', native: 'Français', label: 'FR' },
    { code: 'de', native: 'Deutsch', label: 'DE' },
    { code: 'it', native: 'Italiano', label: 'IT' },
    { code: 'pt', native: 'Português', label: 'PT' },
    { code: 'ar', native: 'العربية', label: 'AR' },
    { code: 'vi', native: 'Tiếng Việt', label: 'VI' }
  ];
  var CODES = LANGUAGES.map(function (l) { return l.code; });

  var LINKS = {
    // v9: new public Drive folder — 10 approved masters (each with the 2.0 s BARON CINEMA endcard)
    enFolder: 'https://drive.google.com/drive/folders/1Y0sFUrGEx8QTDfYQ_wJuyGeYJMCaGAsb',
    koFolder: 'https://drive.google.com/drive/folders/1Y0sFUrGEx8QTDfYQ_wJuyGeYJMCaGAsb',
    // archive folders (earlier-generation 4-style classics, kept as an archive)
    classics: 'https://drive.google.com/drive/folders/1Y3uJ5BKLjJrb5QjiHg9bgd4vjWZ8pQG7',
    koClassics: 'https://drive.google.com/drive/folders/1m3H9epvtEjq7lKwzv9nAKFSJUSY9lVhx',
    kakao: 'https://open.kakao.com/o/souqET3i',
    email: 'sge35522@gmail.com'
  };

  // v9 — the 10 approved films (Drive folder 1Y0sFUrGEx8QTDfYQ_wJuyGeYJMCaGAsb).
  // Every master already ends with the 2.0 s 'BARON CINEMA v4' endcard. No subtitle track — one ID for every language.
  // v9.2: every film also has a local fast-start H.264 MP4 (videos/filmNN.mp4, 720p, ≤8 MB)
  // so the theater modal plays natively with <video> — no Google Drive iframe on tap.
  var FILMS = {
    f1:  { num: '01', en: '10Sqf8AN9chHB_M4lBF7KLXhmkGGp-fq3', ko: '10Sqf8AN9chHB_M4lBF7KLXhmkGGp-fq3', poster: 'film1.webp',  video: 'videos/film01.mp4', wide: false }, // Hollywood Luxury Editorial (9:16)
    f2:  { num: '02', en: '16Xt67o1arU6xVnkfFHWeolW5nuF15L5n', ko: '16Xt67o1arU6xVnkfFHWeolW5nuF15L5n', poster: 'film2.webp',  video: 'videos/film02.mp4', wide: false }, // “One Year Ago Today…” Diary (9:16)
    f3:  { num: '03', en: '1tw2ZwTw7KZzp5SmL_rn2-c_r1DFdGWlp', ko: '1tw2ZwTw7KZzp5SmL_rn2-c_r1DFdGWlp', poster: 'film3.webp',  video: 'videos/film03.mp4', wide: false }, // Lyric Love Story (9:16)
    f4:  { num: '04', en: '1wTKFFjSLot0NoXExl03chjCSVFQZ9KWW', ko: '1wTKFFjSLot0NoXExl03chjCSVFQZ9KWW', poster: 'film4.webp',  video: 'videos/film04.mp4', wide: false }, // First Look & Vows (9:16)
    f6:  { num: '05', en: '1FZwPBvh6uWmR4lmVjwu6dULWkqq1Ec1s', ko: '1FZwPBvh6uWmR4lmVjwu6dULWkqq1Ec1s', poster: 'film5.webp',  video: 'videos/film05.mp4', wide: true },  // Golden Curtain Overture (16:9)
    f7:  { num: '06', en: '1pI50H0tgpum7s0zshOZkaihS5577KpfO', ko: '1pI50H0tgpum7s0zshOZkaihS5577KpfO', poster: 'film6.webp',  video: 'videos/film06.mp4', wide: true },  // Cinematic Live-Action Film (16:9)
    f8:  { num: '07', en: '1KhwwHky04D0BCVzjSCZscUU8v_2n3tmA', ko: '1KhwwHky04D0BCVzjSCZscUU8v_2n3tmA', poster: 'film7.webp',  video: 'videos/film07.mp4', wide: true },  // Watercolor 2D Film (16:9)
    f9:  { num: '08', en: '1pkORvLiW_ZfWAYKb3LC2CT8WMxnGHcYF', ko: '1pkORvLiW_ZfWAYKb3LC2CT8WMxnGHcYF', poster: 'film8.webp',  video: 'videos/film08.mp4', wide: true },  // 3D Fairytale Film (16:9)
    f10: { num: '09', en: '1-OjPY7gs66ANQ9XRVG_Brz0sk6ZvSWrl', ko: '1-OjPY7gs66ANQ9XRVG_Brz0sk6ZvSWrl', poster: 'film9.webp',  video: 'videos/film09.mp4', wide: true },  // Youth 2D Romance Anime (16:9)
    f11: { num: '10', en: '1yXKqcHQnyIYioNqKzXWYMsH4kOW2Zo4u', ko: '1yXKqcHQnyIYioNqKzXWYMsH4kOW2Zo4u', poster: 'film10.webp', video: 'videos/film10.mp4', wide: true }   // Golden Hour Rooftop Dance (16:9)
  };

  // v9: vertical editorial rows (02–04) and the six wide-screen chapters (05–10), all languages
  var FILM_ROWS = ['f2', 'f3', 'f4'];
  var WIDE_CHAPTERS = ['f6', 'f7', 'f8', 'f9', 'f10', 'f11'];

  // v9.2.2 — Korean shelf order (user-specified 2027-01-02). Other languages keep the global order above.
  //   1) 3D 동화 시네마  →  2) 실사 시네마(시네마틱 실사)  →  3) 애니메이션 스타일(청춘 2D · 수채화 2D)
  //   → 4) 글로벌(해외 다인종) 영상 6편
  var KO_ORDER = ['f9', 'f7', 'f10', 'f8', 'f1', 'f2', 'f3', 'f4', 'f6', 'f11'];
  var KO_FEATURE = 'f9';
  var KO_LIVE = 'f7';
  var KO_ANIM = ['f10', 'f8'];
  var KO_GLOBAL = ['f1', 'f2', 'f3', 'f4', 'f6', 'f11'];
  var KO_TALL = ['f1', 'f2', 'f3', 'f4'];
  function filmNum(id, lang) {
    var l = lang || state.lang;
    if (l === 'ko') {
      var i = KO_ORDER.indexOf(id);
      if (i !== -1) return (i < 9 ? '0' : '') + (i + 1);
    }
    return FILMS[id].num;
  }

  var state = { lang: 'en', lastFocus: null, copyTimer: 0, theaterGen: 0, selectedTier: -1 };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function lookup(obj, path) {
    var parts = path.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }
  function t(path, lang) {
    var l = lang || state.lang;
    var v = lookup(I18N[l], path);
    if (v === undefined) v = lookup(I18N.en, path);
    return v;
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function escAttr(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function playIcon() {
    return '<span class="play-ring" aria-hidden="true"><svg viewBox="0 0 12 14"><path d="M0 0v14l12-7z"/></svg></span>';
  }

  /* ------------------------------------------------------------------ */
  /* Language detection                                                  */
  /* ------------------------------------------------------------------ */
  function detectLang() {
    try {
      var qs = new URLSearchParams(window.location.search);
      var q = (qs.get('lang') || '').toLowerCase();
      if (CODES.indexOf(q) !== -1) return { lang: q, persist: true };
    } catch (e) {}
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved && CODES.indexOf(saved) !== -1) return { lang: saved, persist: false };
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
    for (var i = 0; i < nav.length; i++) {
      var code = String(nav[i] || '').toLowerCase().split('-')[0];
      if (CODES.indexOf(code) !== -1) return { lang: code, persist: false };
      // Chinese (zh) and Russian (ru) are intentionally excluded → fall back to English.
    }
    return { lang: 'en', persist: false };
  }

  /* ------------------------------------------------------------------ */
  /* Static text + attributes                                            */
  /* ------------------------------------------------------------------ */
  function applyStatic(lang) {
    $all('[data-i18n]').forEach(function (n) {
      var v = t(n.getAttribute('data-i18n'), lang);
      if (typeof v === 'string') n.textContent = v;
    });
    $all('[data-i18n-html]').forEach(function (n) {
      var v = t(n.getAttribute('data-i18n-html'), lang);
      if (typeof v === 'string') n.innerHTML = v;
    });
    var d = I18N[lang];
    document.title = d.meta.title;
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', d.meta.desc);
    var langBtn = $('#langBtn');
    if (langBtn) langBtn.setAttribute('aria-label', t('a11y.langOpen', lang));
    var menuBtn = $('#menuBtn');
    if (menuBtn) menuBtn.setAttribute('aria-label', (t('menu.label', lang) || 'Menu'));
    $all('.modal-close').forEach(function (b) { b.setAttribute('aria-label', t('a11y.close', lang)); });
  }

  /* ------------------------------------------------------------------ */
  /* Hero — full-bleed editorial frame (flagship film 01 for every lang) */
  /* ------------------------------------------------------------------ */
  function heroFlagship(lang) { return lang === 'ko' ? KO_FEATURE : 'f1'; }

  function renderHero(lang) {
    var id = heroFlagship(lang);
    var film = FILMS[id];
    var item = t('films.items.' + id, lang) || {};
    var img = $('#heroPoster');
    // Korean hero is film 08 3D Fairytale — use a 9:16 poster crop on phones so faces stay in frame
    var portrait = window.matchMedia && window.matchMedia('(max-width: 640px)').matches;
    if (lang === 'ko' && id === KO_FEATURE && portrait) {
      img.src = 'film8_hero.webp?v=' + VERSION;
      img.setAttribute('width', '720');
      img.setAttribute('height', '1280');
    } else {
      img.src = posterSrc(film);
      img.setAttribute('width', film.wide ? '1200' : '720');
      img.setAttribute('height', film.wide ? '675' : '960');
    }
    img.alt = item.title || '';
    $('#heroNow').textContent = t('hero.nowShowing', lang) || '';
    $('#heroNowTitle').textContent = item.title || '';
    var play = $('#heroPlay');
    play.dataset.film = id;
    play.setAttribute('aria-label', (t('a11y.play', lang) || 'Play film') + ' — ' + (item.title || ''));
  }

  /* ------------------------------------------------------------------ */
  /* Formats (non-Korean only)                                           */
  /* ------------------------------------------------------------------ */
  function renderFormats(lang) {
    var sec = $('#formats');
    var d = I18N[lang];
    if (!d.formats) { sec.hidden = true; return; }
    sec.hidden = false;
    var grid = $('#formatGrid');
    grid.innerHTML = '';
    d.formats.items.forEach(function (it, i) {
      var li = el('li', 'reveal');
      li.style.setProperty('--d', (i * 0.08) + 's');
      li.appendChild(el('span', 'step-num', it[0]));
      li.appendChild(el('span', 'step-title', it[1]));
      li.appendChild(el('span', 'step-desc', it[2]));
      grid.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Films — editorial chapters (feature → asymmetric rows → chapters)    */
  /* ------------------------------------------------------------------ */
  function filmBody(id, lang) {
    var film = FILMS[id];
    var item = t('films.items.' + id, lang);
    return {
      num: filmNum(id, lang),
      title: item.title,
      meta: item.meta,
      desc: item.desc
    };
  }

  function buildFilmFeature(id, lang) {
    var film = FILMS[id];
    var b = filmBody(id, lang);
    var btn = el('button', 'film-feature reveal');
    btn.type = 'button';
    btn.dataset.film = id;
    btn.setAttribute('aria-label', t('a11y.play', lang) + ' — ' + b.title);
    btn.innerHTML =
      '<span class="film-feature__frame"><img src="' + posterSrc(film) + '" alt="' + escAttr(b.title) + '" width="720" height="960">' + playIcon() + '</span>' +
      '<span class="film-feature__body">' +
        '<span class="film-num">' + b.num + '</span>' +
        '<span class="film-title">' + escAttr(b.title) + '</span>' +
        '<span class="film-meta">' + escAttr(b.meta) + '</span>' +
        '<span class="film-desc">' + escAttr(b.desc) + '</span>' +
        '<span class="film-watch">' + escAttr(t('films.watch', lang)) + ' <span class="arrow" aria-hidden="true">→</span></span>' +
      '</span>';
    return btn;
  }

  function buildFilmRow(id, lang, index, flip) {
    var film = FILMS[id];
    var b = filmBody(id, lang);
    var btn = el('button', 'film-row reveal' + (flip ? ' film-row--flip' : ''));
    btn.type = 'button';
    btn.dataset.film = id;
    btn.style.setProperty('--d', (index * 0.04) + 's');
    btn.setAttribute('aria-label', t('a11y.play', lang) + ' — ' + b.title);
    btn.innerHTML =
      '<span class="film-row__media"><img src="' + posterSrc(film) + '" alt="' + escAttr(b.title) + '" loading="lazy" width="720" height="960">' + playIcon() + '</span>' +
      '<span class="film-row__body">' +
        '<span class="film-num">' + b.num + '</span>' +
        '<span class="film-title">' + escAttr(b.title) + '</span>' +
        '<span class="film-meta">' + escAttr(b.meta) + '</span>' +
        '<span class="film-desc">' + escAttr(b.desc) + '</span>' +
        '<span class="film-watch">' + escAttr(t('films.watch', lang)) + ' <span class="arrow" aria-hidden="true">→</span></span>' +
      '</span>';
    return btn;
  }

  function buildWideFeature(id, lang, flip) {
    var film = FILMS[id];
    var b = filmBody(id, lang);
    var btn = el('button', 'film-feature film-feature--wide reveal' + (flip ? ' film-feature--flip' : ''));
    btn.type = 'button';
    btn.dataset.film = id;
    btn.setAttribute('aria-label', t('a11y.play', lang) + ' — ' + b.title);
    btn.innerHTML =
      '<span class="film-feature__frame"><img src="' + posterSrc(film) + '" alt="' + escAttr(b.title) + '" width="1200" height="675">' + playIcon() + '</span>' +
      '<span class="film-feature__body">' +
        '<span class="film-num">' + b.num + '</span>' +
        '<span class="film-title">' + escAttr(b.title) + '</span>' +
        '<span class="film-meta">' + escAttr(b.meta) + '</span>' +
        '<span class="film-desc">' + escAttr(b.desc) + '</span>' +
        '<span class="film-watch">' + escAttr(t('films.watch', lang)) + ' <span class="arrow" aria-hidden="true">→</span></span>' +
      '</span>';
    return btn;
  }

  function buildWideCard(id, lang, index, tall) {
    var film = FILMS[id];
    var item = t('films.items.' + id, lang);
    var card = el('button', 'film-card reveal' + (tall ? ' film-card--tall' : ''));
    card.type = 'button';
    card.dataset.film = id;
    card.style.setProperty('--d', (index * 0.07) + 's');
    card.setAttribute('aria-label', t('a11y.play', lang) + ' — ' + item.title);
    card.innerHTML =
      '<span class="film-card__poster"><img src="' + posterSrc(film) + '" alt="' + escAttr(item.title) + '" loading="lazy" width="' + (tall ? '720' : '1200') + '" height="' + (tall ? '960' : '675') + '">' + playIcon() + '</span>' +
      '<span class="film-num">' + filmNum(id, lang) + '</span>' +
      '<span class="film-title">' + escAttr(item.title) + '</span>' +
      '<span class="film-meta">' + escAttr(item.meta) + '</span>' +
      '<span class="film-desc">' + escAttr(item.desc) + '</span>' +
      '<span class="film-watch">' + escAttr(t('films.watch', lang)) + ' <span class="arrow" aria-hidden="true">→</span></span>';
    return card;
  }

  function buildChapter(lang, copy, ids, tallIds) {
    var wrap = el('div', 'ko-four');
    var head = el('header', 'ko-four-head reveal');
    head.innerHTML =
      '<p class="eyebrow">' + escAttr(copy.eyebrow || '') + '</p>' +
      '<h3>' + (copy.titleHtml || '') + '</h3>' +
      '<span class="rule" aria-hidden="true"></span>' +
      '<p class="ko-four-intro">' + escAttr(copy.intro || '') + '</p>';
    wrap.appendChild(head);
    var grid = el('div', 'film-grid--wide');
    ids.forEach(function (id, i) {
      grid.appendChild(buildWideCard(id, lang, i, !!(tallIds && tallIds.indexOf(id) !== -1)));
    });
    wrap.appendChild(grid);
    return wrap;
  }

  // v9.2.2 — Korean render path: user-specified shelf order with its own chapter headings.
  function renderKoreanFeatures(lang) {
    var featureMount = $('#filmFeature');
    featureMount.innerHTML = '';
    featureMount.appendChild(buildWideFeature(KO_FEATURE, lang, false));

    var rows = $('#filmRows');
    rows.innerHTML = '';
    rows.appendChild(buildWideFeature(KO_LIVE, lang, true));

    var animMount = $('#bonusMount');
    if (animMount) {
      animMount.innerHTML = '';
      animMount.appendChild(buildChapter(lang, t('films.koAnim', lang) || {}, KO_ANIM));
    }
    var globalMount = $('#fourMount');
    if (globalMount) {
      globalMount.innerHTML = '';
      globalMount.appendChild(buildChapter(lang, t('films.koGlobal', lang) || {}, KO_GLOBAL, KO_TALL));
    }
  }

  function renderFilms(lang) {
    if (lang === 'ko') {
      renderKoreanFeatures(lang);
    } else {
      // 1) Signature feature — film 01, a large editorial frame
      var featureMount = $('#filmFeature');
      featureMount.innerHTML = '';
      featureMount.appendChild(buildFilmFeature('f1', lang));

      // 2) Asymmetric two-column editorial rows — 02 · 03 · 04
      var rows = $('#filmRows');
      rows.innerHTML = '';
      FILM_ROWS.forEach(function (id, i) {
        rows.appendChild(buildFilmRow(id, lang, i, i % 2 === 1));
      });

      // 3) v9: the bonus single-card mount is retired — film 05 now opens the wide chapter grid
      var bonusMount = $('#bonusMount');
      if (bonusMount) bonusMount.innerHTML = '';

      // 4) Wide-screen chapters 05–10 (every language) — 2-column magazine grid
      var fourMount = $('#fourMount');
      if (fourMount) {
        fourMount.innerHTML = '';
        var wideCopy = t('films.wide', lang) || {};
        var wideReady = WIDE_CHAPTERS.every(function (id) { return FILMS[id] && t('films.items.' + id, lang); });
        if (wideReady) {
          fourMount.appendChild(buildChapter(lang, wideCopy, WIDE_CHAPTERS));
        }
      }
    }

    // 5) Bespoke closing note
    var bespokeMount = $('#bespokeMount');
    bespokeMount.innerHTML = '';
    var b = t('films.bespoke', lang);
    if (b) {
      var bes = el('a', 'bespoke reveal');
      bes.href = '#contact';
      bes.innerHTML =
        '<span class="bespoke__copy">' +
          '<h3>' + escAttr(b.title) + '</h3>' +
          '<p>' + escAttr(b.desc) + '</p>' +
        '</span>' +
        '<span class="text-link">' + escAttr(b.cta) + ' <span class="arrow" aria-hidden="true">→</span></span>';
      bespokeMount.appendChild(bes);
    }

    // 6) Classics archive shelf (every language; Korean points at the 4-style folder)
    var classicsMount = $('#classicsMount');
    classicsMount.innerHTML = '';
    var c = t('films.classics', lang);
    if (c) {
      var shelf = el('div', 'classics-shelf reveal');
      var shelfHref = lang === 'ko' ? LINKS.koClassics : LINKS.classics;
      shelf.innerHTML =
        '<p class="eyebrow">' + escAttr(t('films.archive', lang)) + '</p>' +
        '<h3>' + escAttr(c.title) + '</h3>' +
        '<p>' + escAttr(c.desc) + '</p>' +
        '<a class="text-link" href="' + shelfHref + '" target="_blank" rel="noopener">' + escAttr(c.cta) + '</a>';
      classicsMount.appendChild(shelf);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Craft · facts & process                                             */
  /* ------------------------------------------------------------------ */
  function renderCraft(lang) {
    var facts = $('#facts');
    facts.innerHTML = '';
    (t('craft.facts', lang) || []).forEach(function (f) {
      var wrap = el('div');
      wrap.appendChild(el('dt', '', f[0]));
      wrap.appendChild(el('dd', '', f[1]));
      facts.appendChild(wrap);
    });
    var steps = $('#steps');
    steps.innerHTML = '';
    (t('process.steps', lang) || []).forEach(function (s) {
      var li = el('li');
      li.appendChild(el('span', 'step-num', s[0]));
      li.appendChild(el('span', 'step-title', s[1]));
      li.appendChild(el('span', 'step-desc', s[2]));
      steps.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Pricing                                                             */
  /* ------------------------------------------------------------------ */
  function renderPricing(lang) {
    var box = $('#tiers');
    box.innerHTML = '';
    (t('pricing.tiers', lang) || []).forEach(function (tier, idx) {
      var wrap = el('div', 'tier' + (tier.flag ? ' tier--featured' : ''));
      wrap.appendChild(el('p', 'tier-flag', tier.flag || ''));
      wrap.appendChild(el('p', 'tier-name', tier.name));
      wrap.appendChild(el('p', 'tier-price', tier.price));
      wrap.appendChild(el('p', 'tier-sub', tier.sub));
      var ul = el('ul', 'tier-features');
      tier.features.forEach(function (f) { ul.appendChild(el('li', '', f)); });
      wrap.appendChild(ul);
      // v9.2.4: remember which tier (name + price) the visitor clicked so the
      // inquiry mailto subject carries it, e.g. 'Signature ($79)' / '시그니처 (₩99,000)'.
      var a = el('a', 'btn', tier.cta);
      a.href = '#contact';
      a.dataset.tierIndex = String(idx);
      a.dataset.tierLabel = tier.name + ' (' + tier.price + ')';
      wrap.appendChild(a);
      box.appendChild(wrap);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Partners · FAQ                                                      */
  /* ------------------------------------------------------------------ */
  function renderPartners(lang) {
    var dl = $('#partnerPoints');
    dl.innerHTML = '';
    (t('partners.points', lang) || []).forEach(function (pt) {
      var wrap = el('div');
      wrap.appendChild(el('dt', '', pt[0]));
      wrap.appendChild(el('dd', '', pt[1]));
      dl.appendChild(wrap);
    });
  }

  function renderFaq(lang) {
    var list = $('#faqList');
    list.innerHTML = '';
    (t('faq.items', lang) || []).forEach(function (qa) {
      var d = el('details', 'faq-item');
      var s = el('summary', '', qa[0]);
      var a = el('div', 'faq-a');
      a.appendChild(el('p', '', qa[1]));
      d.appendChild(s); d.appendChild(a);
      list.appendChild(d);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Invitation (private inquiry card) · footer                          */
  /* ------------------------------------------------------------------ */
  function mailtoFor(lang, extra) {
    var subject = t('contact.subject', lang) || 'Baron Cinema';
    if (extra) subject += ' — ' + extra;
    return 'mailto:' + LINKS.email + '?subject=' + encodeURIComponent(subject);
  }

  // v9.2.4: the tier chosen in the pricing table (name + price in the current language)
  function selectedTierLabel(lang) {
    if (state.selectedTier < 0) return '';
    var tiers = t('pricing.tiers', lang) || [];
    var tier = tiers[state.selectedTier];
    if (!tier) return '';
    return tier.name + ' (' + tier.price + ')';
  }

  function renderContact(lang) {
    var extra = selectedTierLabel(lang);
    var href = mailtoFor(lang, extra);
    var mail = $('#inviteMail');
    var copy = $('#inviteCopy');
    var email = $('#inviteEmail');
    if (mail) { mail.href = href; mail.textContent = t('invite.mail', lang) || t('contact.primary', lang) || 'Email'; }
    if (copy) { copy.textContent = t('invite.copy', lang) || 'Copy email'; }
    if (email) { email.href = href; email.textContent = LINKS.email; }
    var chosen = $('#inviteSelected');
    if (chosen) {
      if (extra) {
        chosen.textContent = (t('invite.selected', lang) || 'Selected package') + ': ' + extra;
        chosen.hidden = false;
      } else {
        chosen.textContent = '';
        chosen.hidden = true;
      }
    }
    var kakao = $('#inviteKakao');
    if (kakao) kakao.hidden = lang !== 'ko';
  }

  function copyEmail() {
    var value = LINKS.email;
    var btn = $('#inviteCopy');
    function done() {
      if (!btn) return;
      btn.textContent = t('invite.copied', state.lang) || 'Copied';
      clearTimeout(state.copyTimer);
      state.copyTimer = setTimeout(function () {
        if (btn) btn.textContent = t('invite.copy', state.lang) || 'Copy email';
      }, 1800);
    }
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = value;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (e) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(done, fallback);
    } else {
      fallback();
    }
  }

  function renderFooter(lang) {
    var chatItem = $('#footChatItem');
    if (chatItem) chatItem.hidden = lang !== 'ko';
    var folder = $('#footFolder');
    if (folder) folder.href = lang === 'ko' ? LINKS.koFolder : LINKS.enFolder;
    var name = LANGUAGES.filter(function (l) { return l.code === lang; })[0];
    var fn = $('#footLangName');
    if (fn && name) fn.textContent = name.native;
  }

  /* ------------------------------------------------------------------ */
  /* Language modal                                                      */
  /* ------------------------------------------------------------------ */
  function buildLangGrid() {
    var grid = $('#langGrid');
    grid.innerHTML = '';
    LANGUAGES.forEach(function (l) {
      var b = el('button', 'lang-opt');
      b.type = 'button';
      b.dataset.lang = l.code;
      b.setAttribute('aria-pressed', l.code === state.lang ? 'true' : 'false');
      var nat = el('span', 'lang-native', l.native);
      nat.setAttribute('dir', 'auto');
      nat.lang = l.code;
      if (l.code === 'ar') nat.classList.add('lang-native--ar');
      b.appendChild(nat);
      b.appendChild(el('span', 'lang-code', l.label));
      grid.appendChild(b);
    });
  }
  function syncLangGrid() {
    $all('.lang-opt').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === state.lang ? 'true' : 'false');
    });
  }

  /* ------------------------------------------------------------------ */
  /* setLang                                                             */
  /* ------------------------------------------------------------------ */
  function setLang(lang, opts) {
    opts = opts || {};
    if (CODES.indexOf(lang) === -1) lang = 'en';
    state.lang = lang;
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.dataset.lang = lang;
    var meta = LANGUAGES.filter(function (l) { return l.code === lang; })[0];
    var codeEl = $('#langCode');
    if (codeEl && meta) codeEl.textContent = meta.label;

    applyStatic(lang);
    renderHero(lang);
    renderFormats(lang);
    renderFilms(lang);
    renderCraft(lang);
    renderPricing(lang);
    renderPartners(lang);
    renderFaq(lang);
    renderContact(lang);
    renderFooter(lang);
    syncLangGrid();
    observeReveals();
    resetHorizontalScroll();

    if (opts.persist !== false) {
      try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
      // v9.2.4: keep ?lang= in the URL in sync, so a reload or a shared link
      // stays in the language the visitor actually chose.
      if (window.history && window.history.replaceState) {
        try {
          var u = new URL(window.location.href);
          if (u.searchParams.get('lang') !== lang) {
            u.searchParams.set('lang', lang);
            window.history.replaceState(null, '', u.pathname + u.search + u.hash);
          }
        } catch (e) {}
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* v6: after a dir flip (ltr <-> rtl) some Android WebViews keep the    */
  /* old horizontal scroll offset, which scrolls the page out of view.    */
  /* ------------------------------------------------------------------ */
  function resetHorizontalScroll() {
    try {
      document.documentElement.scrollLeft = 0;
      if (document.body) document.body.scrollLeft = 0;
      if (!window.location.hash) window.scrollTo(0, 0);
    } catch (e) {}
  }

  /* ------------------------------------------------------------------ */
  /* Modals: theater · language · menu                                   */
  /* ------------------------------------------------------------------ */
  var theater = $('#theater');
  var langModal = $('#langModal');
  var menuOverlay = $('#menuOverlay');

  function lockScroll() {
    var open = !theater.hidden || !langModal.hidden || !menuOverlay.hidden;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  /* v7: size the theater frame to the largest 9:16 / 16:9 box that fits the stage. */
  function fitTheaterFrame() {
    if (!theater || theater.hidden) return;
    var frame = $('#theaterFrame');
    if (!frame || !frame.parentNode) return;
    var stage = frame.parentNode;
    var aw = stage.clientWidth, ah = stage.clientHeight;
    if (aw < 2 || ah < 2) return;
    var vw = window.innerWidth || document.documentElement.clientWidth || 390;
    var vh = window.innerHeight || document.documentElement.clientHeight || 844;
    var mobile = vw <= 640;
    var wide = theater.classList.contains('is-wide');
    var w, h;
    if (wide) {
      var maxW = mobile ? vw * 0.96 : Math.min(vw * 0.94, 1180);
      w = Math.min(aw, maxW, ah * 16 / 9);
      h = w * 9 / 16;
    } else {
      var w0 = Math.min(aw, mobile ? vw * 0.94 : aw);
      var maxH = mobile ? vh * 0.82 : Math.min(vh * 0.84, 860);
      h = Math.min(ah, maxH, w0 * 16 / 9);
      w = h * 9 / 16;
    }
    frame.style.width = Math.max(1, Math.floor(w)) + 'px';
    frame.style.height = Math.max(1, Math.floor(h)) + 'px';
  }

  function openTheater(id) {
    var film = FILMS[id];
    if (!film) return;
    // v9.2.4: generation token — a late error event from a previous/closed film
    // must never overwrite the film that is open now.
    var gen = ++state.theaterGen;
    var lang = state.lang;
    var item = t('films.items.' + id, lang);
    var d = I18N[lang];
    var driveId = lang === 'ko' ? film.ko : film.en;

    theater.classList.toggle('is-wide', !!film.wide);
    $('#theaterMeta').textContent = filmNum(id, lang) + ' · ' + item.meta;
    $('#theaterTitle').textContent = item.title;
    $('#theaterNote').textContent = d.modal.note;
    var frame = $('#theaterFrame');
    // v9.2: native HTML5 <video> — local fast-start MP4 (no Google Drive iframe on tap)
    frame.innerHTML = '<video class="theater-video" src="' + videoSrc(film) + '" poster="' + posterSrc(film) + '" title="' + escAttr(item.title) + '" controls playsinline webkit-playsinline preload="metadata" style="width:100%;height:100%;background:#000;object-fit:contain;"></video>';
    var video = frame.querySelector('video');
    var drive = $('#theaterDrive');
    drive.href = 'https://drive.google.com/file/d/' + driveId + '/view';
    drive.textContent = d.modal.openDrive;

    var inq = $('#theaterInquire');
    inq.textContent = d.modal.inquire;
    if (lang === 'ko') {
      inq.href = LINKS.kakao; inq.target = '_blank'; inq.rel = 'noopener';
    } else {
      inq.href = mailtoFor(lang, item.title); inq.removeAttribute('target'); inq.removeAttribute('rel');
    }

    state.lastFocus = document.activeElement;
    theater.hidden = false;
    lockScroll();
    fitTheaterFrame();
    if (window.requestAnimationFrame) window.requestAnimationFrame(fitTheaterFrame);
    // Autoplay starts inside the user's tap gesture; if the browser blocks sound,
    // fall back to muted playback so the film still plays (controls allow unmute).
    if (video) {
      video.onerror = function () {
        if (gen !== state.theaterGen) return;
        if (!frame.contains(video)) return;
        var fb = document.createElement('div');
        fb.className = 'theater-fallback';
        fb.innerHTML = '<p>' + escAttr(t('modal.note', state.lang)) + '</p>' +
          '<a class="text-link" href="https://drive.google.com/file/d/' + driveId + '/view" target="_blank" rel="noopener">' + escAttr(d.modal.openDrive) + '</a>';
        frame.innerHTML = '';
        frame.appendChild(fb);
      };
      try {
        var p = video.play();
        if (p && p.catch) {
          p.catch(function () {
            try {
              video.muted = true;
              var p2 = video.play();
              if (p2 && p2.catch) p2.catch(function () {});
            } catch (e) {}
          });
        }
      } catch (e) {}
    }
    var closeBtn = theater.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  var fitTimer = 0;
  function onTheaterResize() {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(fitTheaterFrame, 80);
  }
  window.addEventListener('resize', onTheaterResize);
  window.addEventListener('orientationchange', onTheaterResize);

  function closeTheater() {
    if (theater.hidden) return;
    // v9.2.4: invalidate any pending error handler before clearing the source;
    // removeAttribute('src') + load() can queue a late MEDIA_ERR_SRC_NOT_SUPPORTED.
    state.theaterGen++;
    theater.hidden = true;
    var frame = $('#theaterFrame');
    var video = frame.querySelector('video');
    if (video) {
      video.onerror = null;
      try { video.pause(); video.removeAttribute('src'); video.load(); } catch (e) {}
    }
    frame.innerHTML = '';
    frame.style.width = '';
    frame.style.height = '';
    lockScroll();
    if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
  }

  function openLangModal() {
    state.lastFocus = document.activeElement;
    langModal.hidden = false;
    lockScroll();
    var active = langModal.querySelector('.lang-opt[aria-pressed="true"]') || langModal.querySelector('.lang-opt');
    if (active) active.focus();
  }
  function closeLangModal() {
    if (langModal.hidden) return;
    langModal.hidden = true;
    lockScroll();
    if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
  }

  function openMenu() {
    if (!menuOverlay.hidden) return;
    state.lastFocus = document.activeElement;
    menuOverlay.hidden = false;
    lockScroll();
    var first = menuOverlay.querySelector('.menu-link');
    if (first) first.focus();
  }
  function closeMenu(restoreFocus) {
    if (menuOverlay.hidden) return;
    menuOverlay.hidden = true;
    lockScroll();
    if (restoreFocus !== false && state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var filmEl = e.target.closest('[data-film]');
    if (filmEl && !e.target.closest('.modal')) { openTheater(filmEl.dataset.film); return; }

    var closeEl = e.target.closest('[data-close]');
    if (closeEl) {
      var which = closeEl.getAttribute('data-close');
      if (which === 'theater') closeTheater();
      if (which === 'langModal') closeLangModal();
      if (which === 'menu') closeMenu();
      return;
    }

    var menuLink = e.target.closest('.menu-link');
    if (menuLink) { closeMenu(false); return; }

    var langOpt = e.target.closest('.lang-opt');
    if (langOpt) {
      setLang(langOpt.dataset.lang);
      closeLangModal();
      return;
    }

    // v9.2.4: pricing CTA — remember the tier so the inquiry mailto gets it in the subject
    var tierBtn = e.target.closest('#tiers .btn');
    if (tierBtn) {
      var tierIdx = parseInt(tierBtn.dataset.tierIndex, 10);
      if (!isNaN(tierIdx)) {
        state.selectedTier = tierIdx;
        renderContact(state.lang);
      }
      return;
    }

    if (e.target.closest('#inviteCopy')) {
      copyEmail();
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    var openModal = !theater.hidden ? theater : (!langModal.hidden ? langModal : (!menuOverlay.hidden ? menuOverlay : null));
    if (!openModal) return;
    if (e.key === 'Escape') {
      if (openModal === theater) closeTheater();
      else if (openModal === langModal) closeLangModal();
      else closeMenu();
      return;
    }
    if (e.key === 'Tab') {
      var focusables = $all('a[href],button:not([disabled]),summary,video,[tabindex]:not([tabindex="-1"])', openModal)
        .filter(function (n) { return n.offsetParent !== null || n.tagName === 'VIDEO'; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  $('#langBtn').addEventListener('click', openLangModal);
  $('#footLang').addEventListener('click', openLangModal);
  $('#menuBtn').addEventListener('click', openMenu);

  /* ------------------------------------------------------------------ */
  /* Nav stuck state — transparent over hero, ivory paper after scroll   */
  /* ------------------------------------------------------------------ */
  var nav = $('#nav');
  function onScroll() { nav.classList.toggle('is-stuck', window.scrollY > 36); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------ */
  /* Reveal on scroll                                                    */
  /* ------------------------------------------------------------------ */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealObserver = null;
  if ('IntersectionObserver' in window && !reduceMotion) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  }
  var revealTimers = [];
  function inViewportNow(node) {
    var r = node.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    return r.bottom > 0 && r.top < vh;
  }
  function observeReveals() {
    var nodes = $all('.reveal:not(.is-in)');
    if (!revealObserver) { nodes.forEach(function (n) { n.classList.add('is-in'); }); return; }
    nodes.forEach(function (n) { revealObserver.observe(n); });
    // v6 safety net: right after a dir="rtl" flip, Android Chromium can drop the
    // IntersectionObserver callbacks, leaving whole sections stuck at opacity:0.
    revealTimers.forEach(function (id) { clearTimeout(id); });
    revealTimers = [];
    revealTimers.push(setTimeout(function () {
      nodes.forEach(function (n) { if (inViewportNow(n)) n.classList.add('is-in'); });
    }, 350));
    revealTimers.push(setTimeout(function () {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
    }, 1200));
  }

  /* ------------------------------------------------------------------ */
  /* Init                                                                */
  /* ------------------------------------------------------------------ */
  function init() {
    buildLangGrid();
    var det = detectLang();
    setLang(det.lang, { persist: det.persist });
    // second nudge once the fonts/images have settled (Android dir-flip quirk)
    window.addEventListener('load', function () {
      resetHorizontalScroll();
      $all('.reveal:not(.is-in)').forEach(function (n) { if (inViewportNow(n)) n.classList.add('is-in'); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
