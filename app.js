/* ==========================================================================
   BARON CINEMA — app.js
   Language switching (10 languages, RTL aware), film theater, language modal,
   reveal animations, champagne dust canvas.
   ========================================================================== */
(function () {
  'use strict';

  var I18N = window.BARON_I18N || {};
  var STORE_KEY = 'baron-cinema-lang';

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
    enFolder: 'https://drive.google.com/drive/folders/1ECgxnN_t7CAYHWYCuEBVrJH5vbcNCjEa',
    koFolder: 'https://drive.google.com/drive/folders/1HoHxWeJ5czDdn5loh8whSBCf_O82SAsQ',
    classics: 'https://drive.google.com/drive/folders/1Y3uJ5BKLjJrb5QjiHg9bgd4vjWZ8pQG7',
    koClassics: 'https://drive.google.com/drive/folders/1m3H9epvtEjq7lKwzv9nAKFSJUSY9lVhx',
    kakao: 'https://open.kakao.com/o/souqET3i',
    email: 'sge35522@gmail.com'
  };

  var FILMS = {
    f1: { num: '01', en: '1bHmWhYJ3CV-fgXT44q6BhP4zqlICCAUf', ko: '1rBo-NsG-iynBH1MVFqxGkLckcM3DU0EU', poster: 'film1.webp', wide: false },
    f2: { num: '02', en: '1NCWOcayJjS8EPAvvKg69RNykh8Zc8GE9', ko: '12dilnwzbk5Z6PnTK5HFOd_RE6YBIQZ3d', poster: 'film2.webp', wide: false },
    f3: { num: '03', en: '1a-nhsMsCPgVkcKMGaQtsOfJy3FBH60f7', ko: '1s4-nxljA9BamtNFCWkTNNfphsH1M3RPC', poster: 'film3.webp', wide: false },
    f4: { num: '04', en: '1z8JBbuCVHW4ri5hpqRJCZznMn9xuGhyF', ko: '1YufbqaSa72l8m2WzwimLlvvHX9bI6INC', poster: 'film4.webp', wide: false },
    f5: { num: '05', en: '1OjLK-TIJD_TZzxu-WRMvg5eXCXYBF8V9', ko: '1IbE_x9y1gPLqA71wPwCLDj2o8kM4T8ie', poster: 'film5.webp', wide: false },
    f6: { num: '06', en: '1eZJszWqgcsLVOvkTgwcAOX_jxiOlD1d3', ko: '1eZJszWqgcsLVOvkTgwcAOX_jxiOlD1d3', poster: 'film6.webp', wide: true },
    // v7: Korean signature 4-style classics (public Drive folder 1m3H9epvtEjq7lKwzv9nAKFSJUSY9lVhx)
    f7: { num: '07', en: '12CpZNN-6g0Lg-6TZL4ioAG3mzJjOyoEz', ko: '12CpZNN-6g0Lg-6TZL4ioAG3mzJjOyoEz', poster: 'film7.webp', wide: true },
    f8: { num: '08', en: '1ozje2t6Yzjt4p1xAkevrUgqwDGjvAlFI', ko: '1ozje2t6Yzjt4p1xAkevrUgqwDGjvAlFI', poster: 'film8.webp', wide: true },
    f9: { num: '09', en: '18nyasAIBMbeFXaDz3OMu4xBRrLC6edbF', ko: '18nyasAIBMbeFXaDz3OMu4xBRrLC6edbF', poster: 'film9.webp', wide: true },
    f10: { num: '10', en: '19VWrGnhLd4T-PFO2m8FdGZ_YEKERMXAH', ko: '19VWrGnhLd4T-PFO2m8FdGZ_YEKERMXAH', poster: 'film10.webp', wide: true }
  };

  // v7: the four Korean 4-style classics shown as cards 07–10 on the Korean page only
  var KO_FOUR = ['f7', 'f8', 'f9', 'f10'];

  var state = { lang: 'en', lastFocus: null };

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
    var heroFrame = $('#heroFrame');
    if (heroFrame) heroFrame.setAttribute('aria-label', t('a11y.play', lang) + ' — ' + t('films.items.f1.title', lang));
    $all('.modal-close').forEach(function (b) { b.setAttribute('aria-label', t('a11y.close', lang)); });
  }

  /* ------------------------------------------------------------------ */
  /* Hero                                                                */
  /* ------------------------------------------------------------------ */
  function heroFlagship(lang) { return lang === 'ko' ? 'f6' : 'f1'; }

  function renderHero(lang) {
    var id = heroFlagship(lang);
    var film = FILMS[id];
    var item = t('films.items.' + id, lang) || {};
    var img = $('#heroPoster');
    img.src = film.poster;
    img.alt = item.title || '';
    img.setAttribute('width', film.wide ? '1200' : '720');
    img.setAttribute('height', film.wide ? '675' : '960');
    $('#heroCaptionTitle').textContent = item.title || '';
    $('#heroCaptionMeta').textContent = item.meta || '';
    var frame = $('#heroFrame');
    frame.setAttribute('aria-label', t('a11y.play', lang) + ' — ' + (item.title || ''));
    frame.dataset.film = id;
    var play = $('#heroPlay');
    play.dataset.film = id;
    if (lang === 'ko' && !document.querySelector('link[data-hero-preload]')) {
      var l = document.createElement('link');
      l.rel = 'preload'; l.as = 'image'; l.href = film.poster; l.setAttribute('data-hero-preload', '');
      document.head.appendChild(l);
    }
    var stats = $('#heroStats');
    stats.innerHTML = '';
    var arr = t('hero.stats', lang) || [];
    arr.forEach(function (row) {
      var wrap = el('div');
      wrap.appendChild(el('dt', '', row[0]));
      wrap.appendChild(el('dd', '', row[1]));
      stats.appendChild(wrap);
    });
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
  /* Films                                                               */
  /* ------------------------------------------------------------------ */
  function buildFilmCard(id, lang, index, wide) {
    var film = FILMS[id];
    var item = t('films.items.' + id, lang);
    var card = el('button', 'film-card reveal' + (wide ? ' film-card--wide' : ''));
    card.type = 'button';
    card.dataset.film = id;
    card.style.setProperty('--d', (index * 0.07) + 's');
    card.setAttribute('aria-label', t('a11y.play', lang) + ' — ' + item.title);
    var pw = wide ? 1200 : 720, ph = wide ? 675 : 960;
    card.innerHTML =
      '<span class="film-poster"><img src="' + film.poster + '" alt="' + escAttr(item.title) + '" loading="lazy" width="' + pw + '" height="' + ph + '">' + playIcon() + '</span>' +
      '<span class="film-num">' + film.num + '</span>' +
      '<span class="film-title">' + escAttr(item.title) + '</span>' +
      '<span class="film-meta">' + escAttr(item.meta) + '</span>' +
      '<span class="film-desc">' + escAttr(item.desc) + '</span>' +
      '<span class="film-watch">' + escAttr(t('films.watch', lang)) + ' <span class="arrow" aria-hidden="true">→</span></span>';
    return card;
  }

  function renderFilms(lang) {
    var grid = $('#filmGrid');
    grid.innerHTML = '';
    var ids = ['f1', 'f2', 'f3', 'f4', 'f5'];
    ids.forEach(function (id, i) { grid.appendChild(buildFilmCard(id, lang, i)); });

    // Bespoke tile
    var b = t('films.bespoke', lang);
    var tile = el('a', 'tile-bespoke reveal');
    tile.href = '#contact';
    tile.style.setProperty('--d', (ids.length * 0.07) + 's');
    tile.innerHTML =
      '<span class="num">✦</span>' +
      '<h3>' + escAttr(b.title) + '</h3>' +
      '<p>' + escAttr(b.desc) + '</p>' +
      '<span class="text-link">' + escAttr(b.cta) + ' <span class="arrow" aria-hidden="true">→</span></span>';
    grid.appendChild(tile);

    // Bonus opening (Korean only)
    var bonusMount = $('#bonusMount');
    bonusMount.innerHTML = '';
    if (lang === 'ko' && t('films.items.f6', lang)) {
      var wrap = el('div', 'bonus-wrap');
      var card = el('button', 'bonus-card reveal');
      card.type = 'button';
      card.dataset.film = 'f6';
      card.setAttribute('aria-label', t('a11y.play', lang) + ' — ' + t('films.items.f6.title', lang));
      card.innerHTML =
        '<span class="bonus-frame"><img src="' + FILMS.f6.poster + '" alt="' + escAttr(t('films.items.f6.title', lang)) + '" loading="lazy" width="1200" height="675">' + playIcon() + '</span>' +
        '<span class="film-num">' + t('films.bonusTag', lang) + ' · 06</span>' +
        '<span class="film-title">' + escAttr(t('films.items.f6.title', lang)) + '</span>' +
        '<span class="film-meta">' + escAttr(t('films.items.f6.meta', lang)) + '</span>' +
        '<span class="film-desc">' + escAttr(t('films.items.f6.desc', lang)) + '</span>' +
        '<span class="film-watch">' + escAttr(t('films.watch', lang)) + ' <span class="arrow" aria-hidden="true">→</span></span>';
      wrap.appendChild(card);
      bonusMount.appendChild(wrap);
    }

    // v7: Korean signature 4-style classics (07–10) as playable wide cards on the page
    var fourMount = $('#fourMount');
    if (fourMount) {
      fourMount.innerHTML = '';
      if (lang === 'ko') {
        var fourCopy = t('films.styles4', lang) || {};
        var fourReady = KO_FOUR.every(function (id) { return FILMS[id] && t('films.items.' + id, lang); });
        if (fourReady) {
          var four = el('div', 'ko-four');
          var fourHead = el('header', 'ko-four-head reveal');
          fourHead.innerHTML =
            '<p class="eyebrow">' + escAttr(fourCopy.eyebrow || '') + '</p>' +
            '<h3>' + (fourCopy.titleHtml || '') + '</h3>' +
            '<span class="rule" aria-hidden="true"></span>' +
            '<p class="ko-four-intro">' + escAttr(fourCopy.intro || '') + '</p>';
          four.appendChild(fourHead);
          var fourGrid = el('div', 'film-grid film-grid--wide');
          KO_FOUR.forEach(function (id, i) { fourGrid.appendChild(buildFilmCard(id, lang, i, true)); });
          four.appendChild(fourGrid);
          fourMount.appendChild(four);
        }
      }
    }

    // Classics shelf (every language; Korean points at the 4-style character folder)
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
    (t('pricing.tiers', lang) || []).forEach(function (tier) {
      var wrap = el('div', 'tier' + (tier.flag ? ' tier--featured' : ''));
      wrap.appendChild(el('p', 'tier-flag', tier.flag || ''));
      wrap.appendChild(el('p', 'tier-name', tier.name));
      wrap.appendChild(el('p', 'tier-price', tier.price));
      wrap.appendChild(el('p', 'tier-sub', tier.sub));
      var ul = el('ul', 'tier-features');
      tier.features.forEach(function (f) { ul.appendChild(el('li', '', f)); });
      wrap.appendChild(ul);
      var a = el('a', 'btn', tier.cta);
      a.href = '#contact';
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
  /* Contact · footer                                                    */
  /* ------------------------------------------------------------------ */
  function mailtoFor(lang, extra) {
    var subject = t('contact.subject', lang) || 'Baron Cinema';
    if (extra) subject += ' — ' + extra;
    return 'mailto:' + LINKS.email + '?subject=' + encodeURIComponent(subject);
  }

  function renderContact(lang) {
    var c = t('contact', lang);
    var p = $('#contactPrimary');
    var s = $('#contactSecondary');
    if (lang === 'ko') {
      p.href = LINKS.kakao; p.target = '_blank'; p.rel = 'noopener';
      p.textContent = c.primary;
      s.href = mailtoFor(lang); s.removeAttribute('target'); s.removeAttribute('rel');
      s.textContent = c.secondary;
    } else {
      p.href = mailtoFor(lang); p.removeAttribute('target'); p.removeAttribute('rel');
      p.textContent = c.primary;
      s.href = LINKS.enFolder; s.target = '_blank'; s.rel = 'noopener';
      s.textContent = c.secondary;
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
    }
  }

  /* ------------------------------------------------------------------ */
  /* v6: after a dir flip (ltr <-> rtl) some Android WebViews keep the    */
  /* old horizontal scroll offset, which scrolls the page out of view.    */
  /* Pull every scroll origin back to the start.                          */
  /* ------------------------------------------------------------------ */
  function resetHorizontalScroll() {
    try {
      document.documentElement.scrollLeft = 0;
      if (document.body) document.body.scrollLeft = 0;
      if (!window.location.hash) window.scrollTo(0, 0);
    } catch (e) {}
  }

  /* ------------------------------------------------------------------ */
  /* Modals                                                              */
  /* ------------------------------------------------------------------ */
  var theater = $('#theater');
  var langModal = $('#langModal');

  function lockScroll() {
    var open = !theater.hidden || !langModal.hidden;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  /* ------------------------------------------------------------------ */
  /* v7: size the theater frame to the largest 9:16 / 16:9 box that fits   */
  /* the stage, so the film opens as big as the screen allows.             */
  /* ------------------------------------------------------------------ */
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
    var lang = state.lang;
    var item = t('films.items.' + id, lang);
    var d = I18N[lang];
    var driveId = lang === 'ko' ? film.ko : film.en;

    theater.classList.toggle('is-wide', !!film.wide);
    $('#theaterMeta').textContent = film.num + ' · ' + item.meta;
    $('#theaterTitle').textContent = item.title;
    $('#theaterNote').textContent = d.modal.note;
    var frame = $('#theaterFrame');
    frame.innerHTML = '<iframe src="https://drive.google.com/file/d/' + driveId + '/preview" title="' + escAttr(item.title) + '" allow="autoplay; fullscreen" allowfullscreen></iframe>';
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
    theater.hidden = true;
    var frame = $('#theaterFrame');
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

  document.addEventListener('click', function (e) {
    var filmEl = e.target.closest('[data-film]');
    if (filmEl && !e.target.closest('.modal')) { openTheater(filmEl.dataset.film); return; }

    var closeEl = e.target.closest('[data-close]');
    if (closeEl) {
      var which = closeEl.getAttribute('data-close');
      if (which === 'theater') closeTheater();
      if (which === 'langModal') closeLangModal();
      return;
    }

    var langOpt = e.target.closest('.lang-opt');
    if (langOpt) {
      setLang(langOpt.dataset.lang);
      closeLangModal();
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    var openModal = !theater.hidden ? theater : (!langModal.hidden ? langModal : null);
    if (!openModal) return;
    if (e.key === 'Escape') {
      if (openModal === theater) closeTheater(); else closeLangModal();
      return;
    }
    if (e.key === 'Tab') {
      var focusables = $all('a[href],button:not([disabled]),summary,iframe,[tabindex]:not([tabindex="-1"])', openModal)
        .filter(function (n) { return n.offsetParent !== null || n.tagName === 'IFRAME'; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  $('#langBtn').addEventListener('click', openLangModal);
  $('#footLang').addEventListener('click', openLangModal);

  /* ------------------------------------------------------------------ */
  /* Nav stuck state                                                     */
  /* ------------------------------------------------------------------ */
  var nav = $('#nav');
  function onScroll() { nav.classList.toggle('is-stuck', window.scrollY > 24); }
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
    // 350ms: show everything already on screen. 1200ms: show everything, no matter what.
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
  /* Champagne dust canvas (hero)                                        */
  /* ------------------------------------------------------------------ */
  function initDust() {
    var canvas = $('#dust');
    if (!canvas || !canvas.getContext || reduceMotion) return;
    var ctx = canvas.getContext('2d');
    var hero = $('#hero');
    var particles = [];
    var w = 0, h = 0, dpr = 1, running = false, raf = 0, visible = true;

    function resize() {
      var rect = hero.getBoundingClientRect();
      w = rect.width; h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }
    function seed() {
      var count = Math.max(26, Math.min(70, Math.round((w * h) / 30000)));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.5 + Math.random() * 1.5,
          vy: 0.05 + Math.random() * 0.16,
          vx: (Math.random() - 0.5) * 0.08,
          a: 0.05 + Math.random() * 0.22,
          ph: Math.random() * Math.PI * 2,
          sp: 0.004 + Math.random() * 0.008
        });
      }
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.y -= p.vy; p.x += p.vx; p.ph += p.sp;
        if (p.y < -6) { p.y = h + 6; p.x = Math.random() * w; }
        if (p.x < -6) p.x = w + 6;
        if (p.x > w + 6) p.x = -6;
        var alpha = p.a * (0.65 + 0.35 * Math.sin(p.ph));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(216,180,106,' + alpha.toFixed(3) + ')';
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (running || !visible || document.hidden) return;
      running = true; raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false; cancelAnimationFrame(raf);
    }
    resize();
    start();
    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { resize(); }, 160);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0 }).observe(hero);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Init                                                                */
  /* ------------------------------------------------------------------ */
  function init() {
    buildLangGrid();
    var det = detectLang();
    setLang(det.lang, { persist: det.persist });
    initDust();
    // second nudge once the fonts/images have settled (Android dir-flip quirk)
    window.addEventListener('load', function () {
      resetHorizontalScroll();
      $all('.reveal:not(.is-in)').forEach(function (n) { if (inViewportNow(n)) n.classList.add('is-in'); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
