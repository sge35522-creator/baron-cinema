/* ==========================================================================
   BARON CINEMA — app.js (v8 · Maison Ivory editorial)
   Language switching (10 languages, RTL aware), full-bleed hero, editorial
   film chapters, menu sheet, invitation copy-email, theater modal, language
   modal, reveal animations.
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

  // v7: the four Korean 4-style classics shown as chapters 07–10 on the Korean page only
  var KO_FOUR = ['f7', 'f8', 'f9', 'f10'];

  var state = { lang: 'en', lastFocus: null, copyTimer: 0 };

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
  function heroFlagship() { return 'f1'; }

  function renderHero(lang) {
    var id = heroFlagship(lang);
    var film = FILMS[id];
    var item = t('films.items.' + id, lang) || {};
    var img = $('#heroPoster');
    img.src = film.poster;
    img.alt = item.title || '';
    img.setAttribute('width', film.wide ? '1200' : '720');
    img.setAttribute('height', film.wide ? '675' : '960');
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
      num: film.num,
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
      '<span class="film-feature__frame"><img src="' + film.poster + '" alt="' + escAttr(b.title) + '" width="720" height="960">' + playIcon() + '</span>' +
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
      '<span class="film-row__media"><img src="' + film.poster + '" alt="' + escAttr(b.title) + '" loading="lazy" width="720" height="960">' + playIcon() + '</span>' +
      '<span class="film-row__body">' +
        '<span class="film-num">' + b.num + '</span>' +
        '<span class="film-title">' + escAttr(b.title) + '</span>' +
        '<span class="film-meta">' + escAttr(b.meta) + '</span>' +
        '<span class="film-desc">' + escAttr(b.desc) + '</span>' +
        '<span class="film-watch">' + escAttr(t('films.watch', lang)) + ' <span class="arrow" aria-hidden="true">→</span></span>' +
      '</span>';
    return btn;
  }

  function buildWideCard(id, lang, index) {
    var film = FILMS[id];
    var item = t('films.items.' + id, lang);
    var card = el('button', 'film-card reveal');
    card.type = 'button';
    card.dataset.film = id;
    card.style.setProperty('--d', (index * 0.07) + 's');
    card.setAttribute('aria-label', t('a11y.play', lang) + ' — ' + item.title);
    card.innerHTML =
      '<span class="film-card__poster"><img src="' + film.poster + '" alt="' + escAttr(item.title) + '" loading="lazy" width="1200" height="675">' + playIcon() + '</span>' +
      '<span class="film-num">' + film.num + '</span>' +
      '<span class="film-title">' + escAttr(item.title) + '</span>' +
      '<span class="film-meta">' + escAttr(item.meta) + '</span>' +
      '<span class="film-desc">' + escAttr(item.desc) + '</span>' +
      '<span class="film-watch">' + escAttr(t('films.watch', lang)) + ' <span class="arrow" aria-hidden="true">→</span></span>';
    return card;
  }

  function renderFilms(lang) {
    // 1) Signature feature — film 01, a large editorial frame
    var featureMount = $('#filmFeature');
    featureMount.innerHTML = '';
    featureMount.appendChild(buildFilmFeature('f1', lang));

    // 2) Asymmetric two-column editorial rows — 02 · 03 · 04 · 05
    var rows = $('#filmRows');
    rows.innerHTML = '';
    ['f2', 'f3', 'f4', 'f5'].forEach(function (id, i) {
      rows.appendChild(buildFilmRow(id, lang, i, i % 2 === 1));
    });

    // 3) Bonus opening (Korean only) — 06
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

    // 4) Korean signature 4-style classics (07–10) — magazine chapter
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
          var fourGrid = el('div', 'film-grid--wide');
          KO_FOUR.forEach(function (id, i) { fourGrid.appendChild(buildWideCard(id, lang, i)); });
          four.appendChild(fourGrid);
          fourMount.appendChild(four);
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
  /* Invitation (private inquiry card) · footer                          */
  /* ------------------------------------------------------------------ */
  function mailtoFor(lang, extra) {
    var subject = t('contact.subject', lang) || 'Baron Cinema';
    if (extra) subject += ' — ' + extra;
    return 'mailto:' + LINKS.email + '?subject=' + encodeURIComponent(subject);
  }

  function renderContact(lang) {
    var href = mailtoFor(lang);
    var mail = $('#inviteMail');
    var copy = $('#inviteCopy');
    var email = $('#inviteEmail');
    if (mail) { mail.href = href; mail.textContent = t('invite.mail', lang) || t('contact.primary', lang) || 'Email'; }
    if (copy) { copy.textContent = t('invite.copy', lang) || 'Copy email'; }
    if (email) { email.href = href; email.textContent = LINKS.email; }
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
