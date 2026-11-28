/* =========================================================
   Dragon Ball–inspired portfolio · main.js
   Renders content from data.js and wires up the interactions:
   ki charge + beam, dragon-ball collecting, radar, summoning.
   ========================================================= */
(() => {
  'use strict';

  const D = window.PORTFOLIO || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const store = {
    get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked — ignore */ } },
  };

  /* ---------- Language (EN / VI) ---------- */
  const DICT = window.I18N || { en: {} };
  const LANGS = ['en', 'vi'];
  const LANG_KEY = 'dbfolio:lang';
  let LANG = (() => {
    const saved = store.get(LANG_KEY, null);
    if (LANGS.includes(saved)) return saved;
    if (LANGS.includes(D.defaultLang)) return D.defaultLang;
    return /^vi\b/i.test(navigator.language || '') ? 'vi' : 'en';
  })();
  // UI string from i18n.js, with {placeholders}
  const t = (key, vars) => {
    let s = (DICT[LANG] && DICT[LANG][key]) ?? (DICT.en && DICT.en[key]) ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m));
    return s;
  };
  // content value from data.js: either plain, or { en: …, vi: … }
  const tr = (v) => (v && typeof v === 'object' && !Array.isArray(v) && ('en' in v || 'vi' in v) ? (v[LANG] ?? v.en ?? v.vi) : v);

  /* ---------- Icons ---------- */
  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.1 23.7v-8H6.63V12h2.47v-1.58c0-4.08 1.85-5.98 5.86-5.98.76 0 2.07.15 2.6.3v3.32c-.28-.03-.78-.04-1.38-.04-1.97 0-2.73.74-2.73 2.68V12h3.92l-.67 3.7h-3.25v8.25C19.4 23.24 24 18.18 24 12.04 24 5.42 18.63.04 12 .04S0 5.42 0 12.04c0 5.63 3.87 10.35 9.1 11.66z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  };
  // skill-group icons (stroke style, coloured by CSS)
  const GROUP_ICONS = {
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    server: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/></svg>',
    database: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
    layout: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></svg>',
  };
  // Tech logos from Devicon (MIT licensed) via jsDelivr
  const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
  const iconFor = (label = '') => {
    const k = label.toLowerCase();
    if (k.includes('github')) return ICONS.github;
    if (k.includes('linkedin')) return ICONS.linkedin;
    if (k.includes('facebook')) return ICONS.facebook;
    return ICONS.link;
  };

  /* ---------- Orbs: star layouts for 1–7 stars ---------- */
  const STAR_LAYOUT = {
    1: [[50, 50]],
    2: [[38, 40], [62, 62]],
    3: [[50, 33], [34, 62], [66, 62]],
    4: [[50, 28], [29, 50], [71, 50], [50, 72]],
    5: [[33, 33], [67, 33], [50, 51], [33, 69], [67, 69]],
    6: [[50, 25], [30, 39], [70, 39], [30, 63], [70, 63], [50, 77]],
    7: [[50, 23], [29, 37], [71, 37], [50, 51], [29, 65], [71, 65], [50, 79]],
  };
  // Orbs are drawn as 32×32 pixel art on a canvas, then scaled up with crisp pixels.
  const ORB_PX = 32;
  const ORB_SHADES = ['#9c3600', '#d45200', '#f27400', '#ff9a14', '#ffbf3a', '#ffe08a'];
  const STAR_PATTERNS = {
    big: ['...#...', '..###..', '#######', '.#####.', '.##.##.', '##...##'],
    med: ['..#..', '#####', '.###.', '.#.#.'],
    small: ['.#.', '###', '#.#'],
  };
  const orbCache = {};
  function pixelOrb(n) {
    n = Math.min(7, Math.max(1, n | 0));
    if (orbCache[n]) return orbCache[n];
    const c = document.createElement('canvas');
    c.width = c.height = ORB_PX;
    const g = c.getContext('2d');
    const R = ORB_PX / 2 - 0.5;
    const mid = ORB_PX / 2;
    for (let y = 0; y < ORB_PX; y++) {
      for (let x = 0; x < ORB_PX; x++) {
        const dx = x + 0.5 - mid;
        const dy = y + 0.5 - mid;
        const d = Math.hypot(dx, dy);
        if (d > R) continue;
        if (d > R - 1.3) { g.fillStyle = '#4a1600'; g.fillRect(x, y, 1, 1); continue; }
        // light from the top-left, banded into flat pixel-art shades
        const light = (-dx * 0.6 - dy * 0.7) / R + (1 - d / R) * 0.55;
        const t = Math.min(0.999, Math.max(0, (light + 0.75) / 1.9));
        g.fillStyle = ORB_SHADES[Math.floor(t * ORB_SHADES.length)];
        g.fillRect(x, y, 1, 1);
      }
    }
    g.fillStyle = '#fff8e0';
    [[9, 6], [10, 6], [8, 7], [9, 7], [8, 8]].forEach(([x, y]) => g.fillRect(x, y, 1, 1));
    const pat = n === 1 ? STAR_PATTERNS.big : n <= 4 ? STAR_PATTERNS.med : STAR_PATTERNS.small;
    g.fillStyle = '#d81e14';
    STAR_LAYOUT[n].forEach(([sx, sy]) => {
      const ox = Math.round((sx / 100) * ORB_PX - pat[0].length / 2);
      const oy = Math.round((sy / 100) * ORB_PX - pat.length / 2);
      pat.forEach((row, ry) => [...row].forEach((ch, rx) => { if (ch === '#') g.fillRect(ox + rx, oy + ry, 1, 1); }));
    });
    orbCache[n] = c.toDataURL();
    return orbCache[n];
  }
  function paintOrbs(root = document) {
    $$('.orb[data-stars]', root).forEach((o) => {
      if (!o.dataset.painted) {
        o.style.backgroundImage = `url(${pixelOrb(+o.dataset.stars)})`;
        o.dataset.painted = '1';
      }
    });
  }

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  function toast(msg, action) {
    toastEl.innerHTML = `<span>${esc(msg)}</span>${action ? `<a href="${esc(action.href)}">${esc(action.label)}</a>` : ''}`;
    toastEl.classList.add('is-on');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => toastEl.classList.remove('is-on'), action ? 6500 : 2600);
  }
  toastEl.addEventListener('click', (e) => { if (e.target.closest('a')) toastEl.classList.remove('is-on'); });

  /* ---------- Count-up numbers ---------- */
  function countUp(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const to = parseFloat(el.dataset.count) || 0;
    const dec = +el.dataset.dec || 0;
    const suf = el.dataset.suffix || '';
    const show = (v) => { el.textContent = (dec ? v.toFixed(dec) : fmt(v)) + suf; };
    if (reduce) return show(to);
    const dur = 1400;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      show(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* =========================================================
     RENDER
     ========================================================= */
  const projects = (D.projects || []).slice(0, 7);
  const TOTAL = projects.length;

  // static text in index.html tagged with data-i18n / data-i18n-html / data-i18n-aria
  function applyStatic() {
    document.documentElement.lang = LANG;
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  }

  function bindBasics() {
    $$('[data-bind]').forEach((n) => {
      const v = tr(D[n.dataset.bind]);
      if (v != null && v !== '') n.textContent = v;
    });
    if (D.name) document.title = `${tr(D.name)} — ${tr(D.role) || 'Portfolio'}`;
    $('#year').textContent = new Date().getFullYear();
    $$('[data-total]').forEach((n) => { n.textContent = TOTAL; });
  }

  function renderMarquee() {
    const words = (D.skills || []).flatMap((g) => g.items.map((s) => tr(s.name)));
    const html = words.map((w) => `<span class="marquee__item">${esc(w)}<i>★</i></span>`).join('');
    $('#marquee').innerHTML = html + html;
  }

  function renderAbout() {
    const name = tr(D.name) || '';
    const initials = D.shortName || name.split(' ').map((w) => w[0]).join('');
    $('#portrait').innerHTML = `
      ${D.avatar
        ? `<img src="${esc(D.avatar)}" alt="${esc(name)}" loading="lazy">`
        : `<div class="burst-wrap"><div class="burst"><span>${esc(initials)}</span></div></div>`}
      <span class="portrait__lv">Lv. ${new Date().getFullYear() - 2005}</span>
      <figcaption class="portrait__tag">${esc(name)}</figcaption>`;

    $('#about-bio').innerHTML = `
      <span class="caption">${esc(t('about.caption', { place: tr(D.location) || '…' }))}</span>
      <h3>${esc(t('about.hi', { name: tr(D.nickname) || name }))}</h3>
      ${(tr(D.about) || []).map((p) => `<p>${esc(p)}</p>`).join('')}
      <div class="bio__actions">
        ${D.cv ? `<a class="btn" href="${esc(D.cv)}" target="_blank" rel="noopener">${ICONS.download} ${esc(t('about.cv'))}</a>` : ''}
        <a class="btn btn--ghost" href="#wish">${esc(t('about.sayhi'))}</a>
      </div>`;

    $('#stats').innerHTML = (D.stats || []).map((s) => `
      <div class="panel stat">
        <span class="stat__num" data-count="${+s.value || 0}" data-dec="${s.decimals || 0}" data-suffix="${esc(s.suffix || '')}">0</span>
        <span class="stat__label">${esc(tr(s.label))}</span>
      </div>`).join('');
  }

  const rankOf = (l) => (l >= 85 ? 'elite' : l >= 75 ? 'warrior' : l >= 65 ? 'fighter' : 'trainee');
  function renderSkills() {
    let total = 0;
    $('#skill-groups').innerHTML = (D.skills || []).map((g, gi) => `
      <div class="sgroup reveal" style="--d:${gi * 90}ms">
        <h3>${GROUP_ICONS[g.icon] ? `<span class="sgroup__icon">${GROUP_ICONS[g.icon]}</span>` : ''}${esc(t('power.scanning', { group: tr(g.group) }))}</h3>
        <ul class="skills">
          ${g.items.map((s, i) => {
            const pl = (+s.level || 0) * 100;
            total += pl;
            const rc = rankOf(+s.level || 0);
            const sname = tr(s.name);
            const icon = s.icon
              ? `<span class="skill__icon"><img src="${esc(DEVICON + s.icon)}.svg" alt="" width="20" height="20" loading="lazy" decoding="async"></span>`
              : '<span class="skill__icon skill__icon--none" aria-hidden="true"></span>';
            return `<li class="skill">
              <div class="skill__top">
                ${icon}
                <span class="skill__name">${esc(sname)}</span>
                <span class="rank rank--${rc}">${esc(t(`rank.${rc}`))}</span>
                <span class="skill__pl">PL <b data-count="${pl}">0</b></span>
              </div>
              <div class="skill__bar" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${+s.level || 0}" aria-label="${esc(sname)}"><i style="--lvl:${+s.level || 0};--delay:${(i * 0.08).toFixed(2)}s"></i></div>
            </li>`;
          }).join('')}
        </ul>
      </div>`).join('');
    $('#pl-total').dataset.count = total;
    // a logo that fails to load falls back to the plain scouter marker
    $$('.skill__icon img').forEach((img) => img.addEventListener('error', () => {
      img.parentElement.classList.add('skill__icon--none');
      img.remove();
    }));
  }

  /* ---------- Stickers: your own images, configured in data.js ---------- */
  const SLOT_DEFAULTS = {
    power: { w: 120, side: 'left', r: 8 },
    balls: { w: 130, side: 'left', r: -5 },
    training: { w: 130, side: 'right', r: -6 },
    contact: { w: 96, side: 'left', r: 10 },
  };
  const STICKER_PREVIEW = new URLSearchParams(window.location.search).has('stickers');

  const SPRITES = window.SPRITES || {};
  const stickerRefreshers = []; // re-apply speech lines when the language changes

  function renderStickers() {
    const list = Array.isArray(D.stickers) ? D.stickers : [];
    $$('.sticker-slot').forEach((slot) => {
      const name = slot.dataset.slot;
      const cfg = list.find((s) => s && s.slot === name) || {};
      const def = SLOT_DEFAULTS[name] || { w: 120, side: 'left', r: 0 };
      const frames = (cfg.frames || []).map((n) => SPRITES[n]).filter(Boolean);
      const pixel = frames.length > 0;
      if (!pixel && !cfg.img && !STICKER_PREVIEW) { slot.remove(); return; }

      const w = +cfg.size || def.w;
      const linesNow = () => (tr(cfg.say) || []).filter(Boolean);
      const lines = linesNow();
      const placeholder = (note, missing) =>
        `<span class="sticker__ph${missing ? ' is-missing' : ''}">${esc(name)}<small>${esc(note)}</small></span>`;
      const src = pixel ? frames[0].src : cfg.img;

      slot.style.setProperty('--w', `${w}px`);
      slot.style.setProperty('--r', `${pixel ? 0 : cfg.rotate ?? def.r}deg`);
      if (pixel) slot.style.setProperty('--ps', Math.max(1, Math.round(+cfg.scale || 2)));
      slot.classList.add(`sticker-slot--${def.side}`);
      slot.innerHTML = `
        <button class="sticker${pixel ? ' sticker--pixel' : ''}${cfg.outline === false ? ' no-outline' : ''}" type="button"
          aria-label="${esc(tr(cfg.alt) || 'Sticker')}${lines.length ? esc(t('sticker.tap')) : ''}">
          ${src
            ? `<img src="${esc(src)}" alt=""${cfg.flip ? ' class="is-flipped"' : ''} draggable="false" decoding="async"${pixel ? ` style="--sw:${frames[0].w}"` : ''}>`
            : placeholder(`${w}px · set "frames" or "img" in data.js`)}
          ${lines.length ? `<span class="sticker__say">${esc(lines[0])}</span>` : ''}
        </button>`;

      const img = $('img', slot);
      if (img) {
        img.addEventListener('error', () => {
          if (STICKER_PREVIEW) img.outerHTML = placeholder(`missing: ${src}`, true);
          else slot.remove();
        });
        // multi-frame sprites loop like a game animation
        if (frames.length > 1 && !reduce) {
          let f = 0;
          frames.forEach((s) => { new Image().src = s.src; });
          setInterval(() => {
            f = (f + 1) % frames.length;
            img.src = frames[f].src;
            img.style.setProperty('--sw', frames[f].w);
          }, 1000 / (+cfg.fps || 8));
        }
      }

      const btn = $('.sticker', slot);
      const say = $('.sticker__say', slot);
      let k = 0;
      let talkTimer = 0;
      stickerRefreshers.push(() => {
        const ls = linesNow();
        if (say && ls.length) say.textContent = ls[k % ls.length];
        btn.setAttribute('aria-label', `${tr(cfg.alt) || 'Sticker'}${ls.length ? t('sticker.tap') : ''}`);
      });
      btn.addEventListener('click', () => {
        const ls = linesNow();
        if (say && ls.length > 1) { k = (k + 1) % ls.length; say.textContent = ls[k]; }
        btn.classList.remove('is-poke');
        void btn.offsetWidth;
        btn.classList.add('is-poke', 'is-talking');
        clearTimeout(talkTimer);
        talkTimer = setTimeout(() => btn.classList.remove('is-talking', 'is-poke'), 2800);
      });
    });
  }

  function renderCast() {
    const host = $('#cast');
    const cast = (D.cast || []).map((n) => SPRITES[n]).filter(Boolean);
    if (!cast.length) { host.remove(); return; }
    // pick an integer zoom per sprite so every fighter ends up roughly the same height
    host.innerHTML = cast.map((s, i) => {
      const z = Math.max(1, Math.round(96 / s.h));
      return `<img src="${esc(s.src)}" alt="" width="${s.w * z}" height="${s.h * z}" loading="lazy" style="--d:${(-i * 0.35).toFixed(2)}s">`;
    }).join('');
  }

  function projectLinks(p) {
    let h = '';
    if (p.demo) h += `<a class="chip-btn" href="${esc(p.demo)}" target="_blank" rel="noopener">${esc(t('balls.demo'))} ${ICONS.arrow}</a>`;
    if (p.code) h += `<a class="chip-btn" href="${esc(p.code)}" target="_blank" rel="noopener">${esc(t('balls.code'))} ${ICONS.arrow}</a>`;
    return h;
  }

  function renderProjects() {
    $('#balls').innerHTML = projects.map((p, i) => {
      const n = i + 1;
      const feat = i === 0;
      const title = tr(p.title);
      const points = tr(p.points);
      return `
      <article class="ball-card reveal${feat ? ' ball-card--featured' : ''}" data-i="${i}" style="--d:${feat ? 0 : ((i - 1) % 3) * 90}ms">
        <button class="ball-card__orb" type="button" data-collect="${i}" aria-label="${esc(t('balls.collect', { n, title }))}">
          <span class="orb" data-stars="${n}" style="--fd:${(-i * 0.6).toFixed(1)}s"></span>
        </button>
        <div class="ball-card__body">
          <p class="ball-card__meta">${esc(t('balls.star', { n }))}${p.period ? ` · ${esc(tr(p.period))}` : ''}${feat ? `<span class="feat-badge">${esc(t('balls.featured'))}</span>` : ''}</p>
          <h3 class="ball-card__title">${esc(title)}</h3>
          ${p.role ? `<p class="ball-card__role">${esc(tr(p.role))}${p.team ? ` · ${esc(tr(p.team))}` : ''}</p>` : ''}
          <p class="ball-card__desc">${esc(tr(p.desc))}</p>
          ${feat && points ? `<ul class="ball-card__points">${points.slice(0, 3).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          <ul class="tags">${(tr(p.tags) || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <div class="ball-card__actions">
            <button class="chip-btn chip-btn--solid" type="button" data-open="${i}">${esc(t('balls.inspect'))}</button>
            ${projectLinks(p)}
          </div>
        </div>
        <span class="stamp" aria-hidden="true">${esc(t('balls.got'))}</span>
      </article>`;
    }).join('');
  }

  const BLIPS = [[30, 28], [72, 24], [82, 58], [62, 80], [28, 72], [16, 46], [44, 36]];
  function renderRadar() {
    $('#radar-screen').insertAdjacentHTML('beforeend',
      projects.map((_, i) => `<span class="radar__blip" style="--x:${BLIPS[i][0]}%;--y:${BLIPS[i][1]}%"></span>`).join(''));
  }

  function renderTraining() {
    $('#timeline').innerHTML = (D.training || []).map((e, i) => {
      const points = tr(e.points) || [];
      const tags = tr(e.tags) || [];
      return `
      <li class="tl reveal${e.future ? ' tl--future' : ''}${e.now ? ' tl--now' : ''}">
        <span class="tl__node"><span class="orb" data-stars="${Math.min(7, i + 1)}"></span></span>
        <article class="tl__card">
          <span class="tl__period">${esc(tr(e.period))}</span>
          <h3 class="tl__title">${esc(tr(e.title))}</h3>
          ${e.org ? `<p class="tl__org">${esc(tr(e.org))}</p>` : ''}
          ${e.desc ? `<p>${esc(tr(e.desc))}</p>` : ''}
          ${points.length ? `<ul class="tl__list">${points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          ${tags.length ? `<ul class="tags tags--light">${tags.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          ${e.link ? `<a class="tl__link" href="${esc(e.link)}" target="_blank" rel="noopener">${esc(tr(e.linkLabel) || 'Visit')} ${ICONS.arrow}</a>` : ''}
        </article>
      </li>`;
    }).join('');
  }

  const wishes = () => {
    const w = tr(D.wishes);
    return w && w.length ? w : ['I wish to hire you', 'I wish to build something together', 'I wish to just say hi'];
  };
  let wishIdx = 0;
  // language-dependent bits of the contact card
  function renderWishText() {
    $('#wish-chips').innerHTML = wishes().map((w, i) => `<button type="button" class="chip-btn wish-chip" data-w="${i}" aria-pressed="${i === wishIdx}">${esc(w)}</button>`).join('');
    $('#loc').innerHTML = D.location ? `${ICONS.pin}<span>${esc(tr(D.location))}</span>` : '';
    const cv = $('#cv-link');
    if (cv) cv.innerHTML = `${ICONS.download} ${esc(t('about.cv'))}`;
  }
  function renderWish() {
    const ring = $('#altar-ring');
    ring.style.setProperty('--n', TOTAL || 7);
    ring.innerHTML = projects.map((_, i) => `<span class="orb" data-stars="${i + 1}" style="--i:${i}"></span>`).join('');


    const mail = $('#direct-email');
    mail.href = `mailto:${D.email || ''}`;
    mail.textContent = D.email || '';

    $('#socials').innerHTML = (D.socials || []).map((s) => `
      <li><a class="social" href="${esc(s.url)}" target="_blank" rel="noopener">
        ${iconFor(s.label)}<span class="social__label">${esc(s.label)}</span>${s.handle ? `<span class="social__handle">${esc(s.handle)}</span>` : ''}
      </a></li>`).join('');

    const cv = $('#cv-link');
    if (D.cv) cv.href = D.cv; else cv.remove();
    renderWishText();
  }

  /* ---------- Summoned dragon (image set in data.js → summon.img) ---------- */
  function buildSerpent() {
    const host = $('#serpent');
    const src = (D.summon && D.summon.img) || '';
    if (!src) { host.remove(); return; }
    host.innerHTML = `<img class="serpent__img" src="${esc(src)}" alt="" decoding="async" draggable="false">`;
  }

  /* =========================================================
     BEHAVIOUR
     ========================================================= */

  /* ---------- Nav ---------- */
  function setupNav() {
    const nav = $('#nav');
    const toggle = $('.nav__toggle');
    const onScroll = () => nav.classList.toggle('nav--solid', window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'));
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    $$('.nav__menu a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

    if (!('IntersectionObserver' in window)) return;
    const links = new Map($$('.nav__menu a').map((a) => [a.getAttribute('href').slice(1), a]));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.remove('is-active'));
        const a = links.get(en.target.id);
        if (a) a.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => obs.observe(s));
  }

  /* ---------- Reveal on scroll ---------- */
  let observeReveals = () => {};
  function setupReveal() {
    const fire = (el) => {
      el.classList.add('is-in');
      if (el.matches('[data-count]')) countUp(el);
      $$('[data-count]', el).forEach(countUp);
    };
    if (!('IntersectionObserver' in window)) { observeReveals = () => $$('.reveal:not(.is-in)').forEach(fire); observeReveals(); return; }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        fire(en.target);
        obs.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    observeReveals = () => $$('.reveal:not(.is-in)').forEach((el) => obs.observe(el));
    observeReveals();
  }

  /* ---------- Hero: power level + ki charge ---------- */
  function setupHero() {
    const hero = $('#top');
    const plEl = $('#pl-value');
    const over = $('#over9000');
    const btn = $('#charge');
    const label = $('.charge__label', btn);
    const orb = $('.orb--hero');
    const particlesBox = $('#particles');
    const fx = $('#fx');
    const BASE = +D.basePowerLevel || 8000;

    // flames around the hero orb — taller on top so the aura rises like fire
    const N = 18;
    $('#flames').innerHTML = Array.from({ length: N }, (_, i) => {
      const a = i * 360 / N + (Math.random() * 10 - 5);
      const up = (Math.cos((a * Math.PI) / 180) + 1) / 2; // 1 at the top, 0 at the bottom
      const h = 0.62 + up * 0.55 + Math.random() * 0.15;
      return `<i class="flame" style="--a:${a.toFixed(1)}deg;--h:${h.toFixed(2)};--dl:${(-Math.random()).toFixed(2)}s;--sp:${(0.3 + Math.random() * 0.3).toFixed(2)}s"></i>`;
    }).join('');

    let shown = 0;
    const setPL = (v) => {
      plEl.textContent = fmt(v);
      if (shown <= 9000 && v > 9000) {
        over.classList.add('is-on');
        clearTimeout(setPL.t);
        setPL.t = setTimeout(() => over.classList.remove('is-on'), 1800);
      }
      shown = v;
    };

    // intro "scan": scramble then settle on the base level
    if (reduce) setPL(BASE);
    else {
      const t0 = performance.now();
      const intro = (t) => {
        const k = (t - t0) / 1700;
        if (k < 0.4) plEl.textContent = fmt(Math.random() * 99999);
        else if (k < 1) { const e = (k - 0.4) / 0.6; setPL(BASE * (1 - Math.pow(1 - e, 3))); }
        else { setPL(BASE); return; }
        requestAnimationFrame(intro);
      };
      requestAnimationFrame(intro);
    }

    let charging = false;
    let charge = 0;
    let raf = 0;
    let last = 0;
    let spawnAcc = 0;
    let heroVisible = true;
    let decaying = false;

    function spawnParticle() {
      if (reduce || particlesBox.childElementCount > 48) return;
      const p = document.createElement('span');
      p.className = 'particle';
      const a = Math.random() * Math.PI * 2;
      const rr = 18 + Math.random() * 20;
      p.style.cssText = `--x:${(50 + Math.cos(a) * rr).toFixed(1)}%;--y:${(54 + Math.sin(a) * rr * 0.8).toFixed(1)}%;--sz:${(2 + Math.random() * 4).toFixed(1)}px;--t:${(1 + Math.random() * 1.2).toFixed(2)}s;--rise:${(-60 - Math.random() * 110 - charge * 90).toFixed(0)}px`;
      p.addEventListener('animationend', () => p.remove());
      particlesBox.appendChild(p);
    }

    // charge is derived from wall-clock time, so dropped frames never slow it down
    const CHARGE_MS = 2200;
    let chargeT0 = 0;
    let chargeFrom = 0;
    const chargeNow = () => Math.min(1, chargeFrom + (performance.now() - chargeT0) / CHARGE_MS);

    function loop(now) {
      const dt = Math.min(0.25, (now - last) / 1000 || 0);
      last = now;
      if (charging) charge = chargeNow();
      else if (charge > 0) charge = Math.max(0, charge - dt * 2.5);

      hero.style.setProperty('--charge', charge.toFixed(3));
      hero.classList.toggle('is-charging', charging || charge > 0);
      hero.classList.toggle('is-max', charging && charge >= 1);
      if (charging) label.textContent = charge >= 1 ? t('charge.max') : t('charge.progress', { n: Math.round(charge * 100) });
      if (charging || charge > 0) setPL(BASE * (1 + 3.2 * charge * charge));
      else if (decaying) { setPL(BASE); decaying = false; }

      spawnAcc += dt * (3 + charge * 40);
      while (spawnAcc >= 1) { spawnAcc -= 1; spawnParticle(); }

      // fighter sprite: idle → flickering aura frames while charging
      if (fighter.aura.length && (charging || charge > 0.05) && !firing) {
        showFrame(fighter.aura[Math.floor(now / 110) % fighter.aura.length]);
      } else if (!firing) showFrame(fighter.idle);

      if (heroVisible || charging || charge > 0) raf = requestAnimationFrame(loop);
      else raf = 0;
    }
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };

    // ----- pixel fighter (configured in data.js → fighter) -----
    const SPR = window.SPRITES || {};
    const F = D.fighter || {};
    const fighter = {
      idle: SPR[F.idle],
      aura: (F.aura || []).map((n) => SPR[n]).filter(Boolean),
      fire: SPR[F.fire],
    };
    const fighterEl = $('#fighter');
    const bodyImg = $('#fighter-body');
    const fireImg = $('#fighter-fire');
    let shownFrame = null;
    let firing = false;
    function showFrame(s) {
      if (!s || s === shownFrame) return;
      shownFrame = s;
      bodyImg.src = s.src;
      bodyImg.style.setProperty('--sw', s.w);
    }
    if (fighter.idle) {
      showFrame(fighter.idle);
      [...fighter.aura, fighter.fire].forEach((s) => { if (s) new Image().src = s.src; }); // preload
    } else fighterEl.remove();
    if (fighter.fire) { fireImg.src = fighter.fire.src; fireImg.style.setProperty('--sw', fighter.fire.w); } else fireImg.remove();

    function fireBeam(power) {
      if (power < 0.12) return;
      const dur = 900 + power * 900;

      if (fighter.fire && fighter.idle && fireImg.isConnected) {
        // line the firing sprite's fighter up with the idle sprite, beam heading right
        const ps = parseFloat(getComputedStyle(fighterEl).getPropertyValue('--ps')) || 3;
        const st = $('#stage').getBoundingClientRect();
        const b = bodyImg.getBoundingClientRect();
        fireImg.style.left = `${b.left - st.left + b.width / 2 - 42 * ps}px`;
        fireImg.style.top = `${b.top - st.top + b.height * 0.42 - 75 * ps}px`;
        firing = true;
        fighterEl.style.visibility = 'hidden';
        fireImg.animate([
          { clipPath: 'inset(0 78% 0 0)', opacity: 1, easing: 'steps(6, end)' },
          { clipPath: 'inset(0 0 0 0)', opacity: 1, offset: 0.25 },
          { clipPath: 'inset(0 0 0 0)', opacity: 1, offset: 0.8, easing: 'steps(3, end)' },
          { clipPath: 'inset(0 0 0 0)', opacity: 0 },
        ], { duration: reduce ? 900 : dur }).onfinish = () => {
          firing = false;
          fighterEl.style.visibility = '';
          shownFrame = null;
          showFrame(fighter.idle);
        };
      }

      if (!reduce) {
        const flash = document.createElement('div');
        flash.className = 'flash';
        fx.append(flash);
        flash.animate([{ opacity: 0 }, { opacity: 0.5 * power, offset: 0.12 }, { opacity: 0 }], { duration: 600 }).onfinish = () => flash.remove();
        hero.classList.remove('is-blast');
        void hero.offsetWidth;
        hero.classList.add('is-blast');
        setTimeout(() => hero.classList.remove('is-blast'), 700);
      }
    }

    const start = () => {
      if (charging) return;
      charging = true;
      chargeFrom = charge;
      chargeT0 = performance.now();
      btn.classList.add('is-held');
      kick();
    };
    const release = () => {
      if (!charging) return;
      charge = chargeNow();
      charging = false;
      decaying = true;
      btn.classList.remove('is-held');
      hero.classList.remove('is-max');
      label.textContent = t('charge.idle');
      fireBeam(charge);
    };

    btn.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      e.preventDefault();
      try { btn.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      start();
    });
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
    btn.addEventListener('keydown', (e) => {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      e.preventDefault();
      if (!e.repeat) start();
    });
    btn.addEventListener('keyup', (e) => {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      e.preventDefault();
      release();
    });
    btn.addEventListener('blur', release);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; if (heroVisible) kick(); }).observe(hero);
    } else kick();

    // Ki blast wherever you click on empty space
    if (!reduce) {
      document.addEventListener('click', (e) => {
        if (e.target.closest('a, button, input, textarea, select, label, dialog, .nav')) return;
        if (String(window.getSelection ? window.getSelection() : '')) return;
        const b = document.createElement('div');
        b.className = 'blast';
        b.style.left = `${e.clientX}px`;
        b.style.top = `${e.clientY}px`;
        b.innerHTML = '<i class="blast__ring"></i>' + Array.from({ length: 8 }, (_, i) => `<i class="blast__spark" style="--a:${(i * 45 + Math.random() * 20).toFixed(0)}deg"></i>`).join('');
        fx.appendChild(b);
        setTimeout(() => b.remove(), 650);
      });
    }
  }

  /* ---------- Dragon balls: collect, radar, modal ---------- */
  const KEY = 'dbfolio:collected';
  let collected = new Set((store.get(KEY, []) || []).filter((i) => Number.isInteger(i) && i < TOTAL));
  const wish = $('#wish');

  function syncCollected(fresh) {
    $$('.ball-card').forEach((c) => c.classList.toggle('is-collected', collected.has(+c.dataset.i)));
    $$('.radar__blip').forEach((b, i) => b.classList.toggle('is-got', collected.has(i)));
    $$('#altar-ring .orb').forEach((o, i) => o.classList.toggle('is-lit', collected.has(i)));
    const n = collected.size;
    $$('[data-collected]').forEach((e) => { e.textContent = n; });
    const done = TOTAL > 0 && n >= TOTAL;
    $('#summon-sub').textContent = done ? t('wish.ready') : t('wish.balls', { n, total: TOTAL });
    $('#radar').classList.toggle('is-complete', done);
    $('#radar-dock').setAttribute('href', done ? '#wish' : '#dragon-balls');
    wish.classList.toggle('is-ready', done);
    if (done && fresh) toast(t('toast.all', { total: TOTAL }), { label: t('toast.allLink'), href: '#wish' });
  }

  function flyOrb(orbEl) {
    const dock = $('#radar-dock');
    const target = dock.classList.contains('is-visible') ? $('.radar-dock__mini', dock) : $('#radar .radar__screen');
    const a = orbEl.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const clone = orbEl.cloneNode(true);
    clone.style.cssText = `${orbEl.style.cssText};position:fixed;left:${a.left}px;top:${a.top}px;margin:0;z-index:90;animation:none;pointer-events:none;--size:${a.width}px`;
    document.body.appendChild(clone);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    clone.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 140}px) scale(.75)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(.12)`, opacity: 0.3 },
    ], { duration: 900, easing: 'cubic-bezier(.5,0,.4,1)' }).onfinish = () => {
      clone.remove();
      const host = target.closest('.radar, .radar-dock');
      host.classList.remove('ping');
      void host.offsetWidth;
      host.classList.add('ping');
    };
  }

  function collect(i, orbEl) {
    if (collected.has(i)) return;
    collected.add(i);
    store.set(KEY, [...collected]);
    if (orbEl && !reduce) flyOrb(orbEl);
    syncCollected(true);
  }

  const dlg = $('#pmodal');
  function renderModal(i) {
    const p = projects[i];
    const n = i + 1;
    const points = tr(p.points) || [];
    const role = tr(p.role);
    const team = tr(p.team);
    $('#pmodal-body').innerHTML = `
      <div class="pm__head">
        <span class="orb" data-stars="${n}"></span>
        <div>
          <p class="pm__meta">${esc(t('balls.star', { n }))}${p.period ? ` · ${esc(tr(p.period))}` : ''}</p>
          <h3 class="pm__title" id="pmodal-title">${esc(tr(p.title))}</h3>
        </div>
      </div>
      ${role || team ? `<ul class="pm__facts">${role ? `<li><b>${esc(t('balls.role'))}</b>${esc(role)}</li>` : ''}${team ? `<li><b>${esc(t('balls.team'))}</b>${esc(team)}</li>` : ''}</ul>` : ''}
      <p class="pm__desc">${esc(tr(p.desc))}</p>
      ${points.length ? `<ul class="pm__list">${points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      <ul class="tags">${(tr(p.tags) || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      ${projectLinks(p) ? `<div class="pm__actions">${projectLinks(p)}</div>` : ''}`;
    dlg.dataset.i = i;
    paintOrbs(dlg);
  }
  function openProject(i) {
    if (!projects[i]) return;
    renderModal(i);
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    collect(i, null);
  }

  /* ---------- Wish voice + summon label keep their state across language switches ---------- */
  const voiceEl = $('#wish-voice');
  let voice = { key: 'wish.sleeping', vars: null };
  let summonKey = 'wish.summon';
  const setVoice = (key, vars) => { voice = { key, vars }; voiceEl.textContent = t(key, vars); };
  const setSummon = (key) => { summonKey = key; $('.summon__big').textContent = t(key); };

  function setupBalls() {
    $('#balls').addEventListener('click', (e) => {
      const c = e.target.closest('[data-collect]');
      if (c) {
        const i = +c.dataset.collect;
        if (collected.has(i)) openProject(i);
        else collect(i, $('.orb', c));
        return;
      }
      const o = e.target.closest('[data-open]');
      if (o) openProject(+o.dataset.open);
    });

    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.closest('[data-close]')) {
        if (dlg.close) dlg.close(); else dlg.removeAttribute('open');
      }
    });

    $('#radar-reset').addEventListener('click', () => {
      collected = new Set();
      store.set(KEY, []);
      wish.classList.remove('is-summoned', 'is-summoning');
      voiceEl.classList.remove('is-on');
      setVoice('wish.sleeping');
      setSummon('wish.summon');
      syncCollected(false);
      toast(t('toast.scatter'));
    });

    // floating radar dock: visible while the projects grid is on screen (and the big radar isn't)
    if ('IntersectionObserver' in window) {
      const dock = $('#radar-dock');
      let inSection = false;
      let radarVisible = false;
      const update = () => dock.classList.toggle('is-visible', inSection && !radarVisible);
      new IntersectionObserver(([en]) => { inSection = en.isIntersecting; update(); }, { threshold: 0.05 }).observe($('#balls'));
      new IntersectionObserver(([en]) => { radarVisible = en.isIntersecting; update(); }).observe($('#radar'));
    }
  }

  /* ---------- Wish: summon + contact form ---------- */
  function setupWish() {
    const btn = $('#summon');
    let busy = false;
    setVoice('wish.sleeping');
    setSummon('wish.summon');

    btn.addEventListener('click', async () => {
      if (busy) return;
      busy = true;
      btn.disabled = true;
      voiceEl.classList.remove('is-on');
      wish.classList.remove('is-summoned');
      void wish.offsetWidth;
      wish.classList.add('is-summoning');
      setVoice('wish.dark');
      await wait(reduce ? 50 : 1300);
      wish.classList.add('is-summoned');
      await wait(reduce ? 50 : 2300);
      const n = collected.size;
      if (n >= TOTAL) setVoice('wish.granted');
      else setVoice('wish.partial', { n, total: TOTAL });
      voiceEl.classList.add('is-on');
      wish.classList.remove('is-summoning');
      setSummon('wish.again');
      btn.disabled = false;
      busy = false;
    });

    $('#wish-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('.wish-chip');
      if (!chip) return;
      wishIdx = +chip.dataset.w || 0;
      $$('.wish-chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    });

    const form = $('#wish-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const msg = form.elements.message.value.trim();
      $$('.field', form).forEach((f) => f.classList.remove('is-invalid'));
      if (!name || !msg) {
        if (!name) form.elements.name.closest('.field').classList.add('is-invalid');
        if (!msg) form.elements.message.closest('.field').classList.add('is-invalid');
        (name ? form.elements.message : form.elements.name).focus();
        toast(t('toast.missing'));
        return;
      }
      const subj = `${wishes()[wishIdx] || ''} — ${t('wish.from')} ${name}`;
      const body = `${msg}\n\n— ${name}`;
      window.location.href = `mailto:${D.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
      toast(t('toast.sending'));
    });

    $('#copy-email').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(D.email);
        toast(t('toast.copied'));
      } catch {
        toast(D.email);
      }
    });
  }

  /* ---------- Music player: a random track each visit, then on through the playlist ---------- */
  let paintMusic = () => {};
  function setupMusic() {
    const navBtn = $('#music-btn');
    const box = $('#player');
    const listEl = $('#player-list');
    const listBtn = $('#player-list-btn');
    const M = D.music || {};
    const fileName = (src) => decodeURIComponent(src.split('/').pop()).replace(/\.[a-z0-9]+$/i, '');
    // a track is "path.mp3" or { src: "path.mp3", gain: 2 } (gain evens out quieter recordings)
    const tracks = (M.tracks || []).map((tk) => {
      const src = typeof tk === 'string' ? tk : tk && tk.src;
      return src ? { src, gain: Math.max(0, +(tk && tk.gain) || 1), name: () => fileName(src) } : null;
    }).filter(Boolean);
    if (!tracks.length) { navBtn.remove(); box.remove(); return; }
    box.hidden = false;

    const KEYM = 'dbfolio:music';
    const KEYV = 'dbfolio:volume';
    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    // the visitor's own volume (from the slider) wins over the default in data.js
    const savedVol = +store.get(KEYV, NaN);
    let vol = clamp01(Number.isFinite(savedVol) ? savedVol : (+M.volume || 0.06));
    const level = () => clamp01(vol * tracks[cur].gain); // what the speaker actually plays
    const audio = new Audio();
    audio.preload = 'none';
    let cur = Math.floor(Math.random() * tracks.length); // a random track on every visit
    let playing = false;
    let fadeTimer = 0;
    let errors = 0;

    function fadeIn() {
      clearInterval(fadeTimer);
      const target = level();
      audio.volume = 0;
      if (!target) return;
      fadeTimer = setInterval(() => {
        audio.volume = Math.min(target, audio.volume + target / 40);
        if (audio.volume >= target) clearInterval(fadeTimer);
      }, 75); // ≈ 3 s gentle fade-in
    }

    // volume slider: 0–100 on a squared curve, so the quiet end has fine control
    const slider = $('#player-vol');
    const volNum = $('#player-vol-num');
    const paintVol = () => {
      const s = Math.round(Math.sqrt(vol) * 100);
      slider.value = s;
      slider.style.setProperty('--fill', `${s}%`);
      volNum.textContent = s;
    };
    slider.addEventListener('input', () => {
      vol = clamp01((+slider.value / 100) ** 2);
      store.set(KEYV, vol);
      clearInterval(fadeTimer);
      audio.volume = level();
      paintVol();
    });
    paintVol();

    function renderList() {
      listEl.innerHTML = tracks.map((tk, i) => {
        const on = i === cur && playing;
        return `<li><button class="player__track${i === cur ? ' is-current' : ''}" type="button" data-k="${i}" aria-pressed="${on}">
          <span class="player__track-icon" aria-hidden="true">${on ? '❚❚' : '▶'}</span>
          <span class="player__track-name">${esc(tk.name())}</span>
        </button></li>`;
      }).join('');
    }

    paintMusic = () => {
      const label = t(playing ? 'music.on' : 'music.off');
      navBtn.classList.toggle('is-on', playing);
      navBtn.setAttribute('aria-pressed', String(playing));
      navBtn.setAttribute('aria-label', label);
      navBtn.title = label;
      $('#music-state').textContent = playing ? 'ON' : 'OFF';
      box.classList.toggle('is-playing', playing);
      $('#player-title').textContent = tracks[cur].name();
      const pb = $('#player-play');
      $('.player__icon', pb).textContent = playing ? '❚❚' : '▶';
      pb.setAttribute('aria-label', t(playing ? 'player.pause' : 'player.play'));
      renderList();
      if ('mediaSession' in navigator && window.MediaMetadata) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: tracks[cur].name(), artist: tr(D.name) || '' });
      }
    };

    function stopAll() {
      audio.pause();
      clearInterval(fadeTimer);
    }

    // browsers block sound until the visitor interacts — start on their first click / tap / key
    let armed = false;
    function arm() {
      if (armed) return;
      armed = true;
      const go = (e) => {
        if (!armed) return;
        armed = false;
        if (e.target && e.target.closest && e.target.closest('#player, #music-btn')) return; // those buttons handle it
        play();
      };
      ['pointerup', 'touchend', 'keydown'].forEach((ev) => window.addEventListener(ev, go, { capture: true, passive: true }));
    }

    async function play() {
      stopAll();
      const src = encodeURI(tracks[cur].src);
      if (!audio.src.endsWith(src)) audio.src = src;
      try {
        const p = audio.play();
        playing = true;
        paintMusic();
        await p;
        fadeIn();
        errors = 0;
      } catch (err) {
        playing = false;
        if (err && err.name === 'NotAllowedError') arm();
      }
      paintMusic();
    }

    function pause() {
      stopAll();
      playing = false;
      paintMusic();
    }

    function next() {
      cur = (cur + 1) % tracks.length;
      audio.currentTime = 0;
      play();
    }

    audio.addEventListener('ended', next);
    audio.addEventListener('error', () => {
      // a missing/broken file skips ahead (but never loops forever)
      if (playing && ++errors < tracks.length) next();
      else pause();
    });

    const toggle = () => {
      armed = false;
      if (playing) { pause(); store.set(KEYM, false); } else { play(); store.set(KEYM, true); }
    };
    navBtn.addEventListener('click', toggle);
    $('#player-play').addEventListener('click', toggle);
    $('#player-next').addEventListener('click', () => { armed = false; store.set(KEYM, true); next(); });

    listBtn.addEventListener('click', () => {
      const open = listEl.hidden;
      listEl.hidden = !open;
      listBtn.setAttribute('aria-expanded', String(open));
      box.classList.toggle('is-open', open);
    });
    listEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-k]');
      if (!b) return;
      const k = +b.dataset.k;
      armed = false;
      if (k === cur) { toggle(); return; }
      cur = k;
      audio.currentTime = 0;
      store.set(KEYM, true);
      play();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !listEl.hidden) listBtn.click();
    });
    document.addEventListener('click', (e) => {
      // composedPath() is fixed at dispatch time, so re-rendered list items still count as "inside"
      if (!listEl.hidden && !e.composedPath().includes(box)) listBtn.click();
    });

    paintMusic();
    // play straight away unless this visitor turned music off before
    if (store.get(KEYM, null) !== false) {
      play();
    }
  }

  /* ---------- Language switch ---------- */
  function paintLangBtn() {
    const btn = $('#lang-btn');
    $$('[data-lang]', btn).forEach((o) => o.classList.toggle('is-active', o.dataset.lang === LANG));
    btn.setAttribute('aria-label', t('lang.switch'));
    btn.title = t('lang.switch');
  }
  function switchLang(lang) {
    if (lang === LANG || !LANGS.includes(lang)) return;
    LANG = lang;
    store.set(LANG_KEY, lang);
    applyStatic();
    bindBasics();
    renderMarquee();
    renderAbout();
    renderSkills();
    renderProjects();
    renderTraining();
    renderWishText();
    stickerRefreshers.forEach((f) => f());
    paintOrbs();
    syncCollected(false);
    // panels that were already on screen keep showing; fill in their freshly rendered numbers
    $$('.reveal.is-in').forEach((el) => {
      if (el.matches('[data-count]')) countUp(el);
      $$('[data-count]', el).forEach(countUp);
    });
    observeReveals();
    setVoice(voice.key, voice.vars);
    setSummon(summonKey);
    const nav = $('#nav');
    $('.nav__toggle').setAttribute('aria-label', t(nav.classList.contains('is-open') ? 'nav.close' : 'nav.open'));
    if (dlg.open && dlg.dataset.i) renderModal(+dlg.dataset.i);
    paintLangBtn();
    paintMusic();
  }
  function setupLang() {
    $('#lang-btn').addEventListener('click', () => switchLang(LANG === 'en' ? 'vi' : 'en'));
    paintLangBtn();
  }

  /* ---------- Init ---------- */
  applyStatic();
  bindBasics();
  renderMarquee();
  renderAbout();
  renderSkills();
  renderStickers();
  renderCast();
  renderProjects();
  renderRadar();
  renderTraining();
  renderWish();
  buildSerpent();
  paintOrbs();
  syncCollected(false);
  setupNav();
  setupReveal();
  setupHero();
  setupBalls();
  setupWish();
  setupLang();
  setupMusic();
})();
