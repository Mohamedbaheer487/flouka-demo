/* Flouka: shared by the home page and the four trip pages */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const WA = '201017020230', still = matchMedia('(prefers-reduced-motion:reduce)').matches, phone = matchMedia('(max-width:820px)');
const LC = { en: 'en-GB', ar: 'ar-EG-u-nu-latn', de: 'de-DE', it: 'it-IT', pl: 'pl-PL' };
let lang = (() => { const q = new URLSearchParams(location.search).get('lang'); if (LC[q]) return q; try { const s = localStorage.getItem('flouka.lang'); if (LC[s]) return s; } catch (e) { } return 'en'; })();
const li = () => LANGS.findIndex(l => l[0] === lang), rtl = () => lang === 'ar';
const t = (k, v) => { let s = (TX[k] || [k])[li()] ?? TX[k]?.[0] ?? k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
const wa = m => `https://wa.me/${WA}?text=${encodeURIComponent(m)}`, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fmtDay = (d, o = { weekday: 'long', day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat(LC[lang], o).format(new Date(d + 'T12:00'));
const pic = (n, o = {}) => `<img src="img/${n}-m.webp" srcset="img/${n}-s.webp 760w, img/${n}-m.webp 1400w, img/${n}.webp 2400w" sizes="${o.sizes || '100vw'}" alt="${esc(o.alt || '')}" ${o.now ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${o.pos ? ` style="object-position:${o.pos}"` : ''}>`;
const price = id => { const s = DB.set(id); return !s.on ? t('off') : s.show && s.adult ? t('price.from', { p: s.adult }) : t('price.ask'); };

/* The four trips. "scene" says how the layered photo sits: size of the picture, focus, and the height of the name (all as parts of the picture). */
const TRIP = {
  aladdin: { tone: 'day', plate: 'aladdin-tall', size: [2496, 2230], d: { fx: .5, fy: .4, y: .336, x: .5 }, m: { fx: .43, fy: .42, y: .335 }, card: 'breakfast', facts: ['f.breakfast', 'f.quad45', 'f.jeep'], bring: ['br.1', 'br.2', 'br.3'] },
  moto: { tone: 'day', plate: 'moto', size: [2496, 1664], d: { fx: .5, fy: .72, y: .478, x: .5 }, m: { fx: .5, fy: .5, y: .462 }, card: 'snorkel', facts: ['f.quad', 'f.snorkel', 'f.lunch'], bring: ['br.4', 'br.1', 'br.2'] },
  quad: { tone: 'glow right', plate: 'sunset', size: [1790, 2240], d: { fx: .5, fy: .78, y: .592, x: .5 }, m: { fx: .22, fy: .6, y: .53 }, card: 'ride', facts: ['f.quad', 'f.camel', 'f.sunset'], bring: ['br.1', 'br.2', 'br.3'] },
  super: { tone: 'night', plate: 'super-tall', size: [2496, 2063], d: { fx: .5, fy: .66, y: .424, x: .5 }, m: { fx: .72, fy: .5, y: .385 }, card: 'tanoura', facts: ['f.quad45', 'f.dinner', 'f.show'], bring: ['br.5', 'br.1', 'br.2'] }
};
const STEP = { breakfast: 'breakfast', quad45: 'ride', quad: 'drift', jeep: 'jeep', tent: 'tent', camel: 'g8', tea: 'tea', sheepLife: 'sheep', return: 'hero', photo: 'camera', teaBread: 'tea', life: 'tent', sheep: 'sheep', sunset: 'sunset', snorkel: 'snorkel', lunch: 'lunch', camelLife: 'g8', teaOr: 'tea', dinner: 'dinner', tanoura: 'tanoura', stars: 'stars' };

/* ---------- layered scene: photo, name, then the land in front of the name ---------- */
const mid = (s, x) => s.size[0] > 2000 ? `img/${s.plate}${x}-l.webp 1920w, ` : '';
const scene = (id, tag = 'h2') => { const s = TRIP[id]; return `<div class="sc ${s.tone}" data-sc="${id}"><img class="pl" src="img/${s.plate}-m.webp" srcset="img/${s.plate}-m.webp 1400w, ${mid(s, '')}img/${s.plate}.webp ${s.size[0]}w" sizes="100vw" alt="" decoding="async" ${tag === 'h1' ? 'fetchpriority="high"' : 'loading="lazy"'}><${tag} class="nm"><span>${nameLines(t('t.' + id))}</span></${tag}><img class="fr" src="img/${s.plate}-front-m.webp" srcset="img/${s.plate}-front-m.webp 1400w, ${mid(s, '-front')}img/${s.plate}-front.webp ${s.size[0]}w" sizes="100vw" alt="" aria-hidden="true" decoding="async" ${tag === 'h1' ? '' : 'loading="lazy"'}></div>`; };
const nameLines = s => { const w = s.split(' '); return w.length > 1 ? `<b>${esc(w[0])}</b> <b>${esc(w.slice(1).join(' '))}</b>` : `<b>${esc(s)}</b>`; };
/* on short windows slide the photo down so the name never touches the menu */
const clear = (n, oy, at) => phone.matches || !n ? oy : Math.min(0, Math.max(oy, 88 + parseFloat(getComputedStyle(n).fontSize) * (lang === 'ar' ? .95 : .76) - at));
function place(el, cfg, size) {
  /* same maths as object-fit: cover, so the name always meets the same ridge */
  const W = el.clientWidth, H = el.clientHeight, k = Math.max(W / size[0], H / size[1]), w = size[0] * k, h = size[1] * k;
  const oy = clear($('.nm', el), (H - h) * cfg.fy, cfg.y * h), fy = h - H > 1 ? oy / (H - h) : cfg.fy;
  $$('.pl,.fr', el).forEach(i => i.style.objectPosition = `${cfg.fx * 100}% ${fy * 100}%`);
  el.style.setProperty('--base', (oy + cfg.y * h).toFixed(1) + 'px');
}
const placeAll = () => $$('[data-sc]').forEach(e => { const s = TRIP[e.dataset.sc]; if (s) place(e, phone.matches ? s.m : s.d, s.size); });

/* ---------- movement ---------- */
let lenis = null;
function motion() {
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
  if (still) return document.documentElement.classList.add('still');
  if (!phone.matches) { lenis = new Lenis({ lerp: .11, wheelMultiplier: 1 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(x => lenis.raf(x * 1000)); gsap.ticker.lagSmoothing(0); }
}
const lines = el => { if (el.dataset.cut === lang) return $$('.ln>i', el); el.dataset.cut = lang; const w = el.textContent.trim().split(/\s+/); el.innerHTML = w.map(x => `<span class="w">${esc(x)}</span>`).join(' '); const rows = []; let y = null; $$('.w', el).forEach(s => { if (y === null || Math.abs(s.offsetTop - y) > 6) { rows.push([]); y = s.offsetTop; } rows.at(-1).push(s.textContent); }); el.innerHTML = rows.map(r => `<span class="ln"><i>${esc(r.join(' '))}</i></span>`).join(' '); return $$('.ln>i', el); };
let ctx = null;
function reveals() {
  if (still) return; ctx?.revert?.();
  ctx = gsap.context(() => {
    $$('[data-rise]').forEach(e => gsap.from(lines(e), { yPercent: 112, duration: 1.15, ease: 'expo.out', stagger: .09, scrollTrigger: { trigger: e, start: 'top 86%', once: true } }));
    $$('[data-in]').forEach(e => gsap.from(e.children.length && e.dataset.in === 'kids' ? e.children : e, { y: 34, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: .09, scrollTrigger: { trigger: e, start: 'top 88%', once: true } }));
    $$('[data-open]').forEach(e => { gsap.fromTo(e, { clipPath: 'inset(14% 0 14% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: e, start: 'top 86%', once: true } }); const m = $('img,video', e); if (m) gsap.fromTo(m, { scale: 1.16, yPercent: -4 }, { scale: 1.04, yPercent: 4, ease: 'none', scrollTrigger: { trigger: e, start: 'top bottom', end: 'bottom top', scrub: true } }); });
    window.pageMotion?.();
  });
}
const vis = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on) { if (!v.src && v.dataset.src) v.src = v.dataset.src; if (!still) v.play().catch(() => { }); } else if (v.src) v.pause(); }), { rootMargin: '200px' });

/* ---------- frame ---------- */
function text() {
  document.documentElement.lang = lang; document.documentElement.dir = rtl() ? 'rtl' : 'ltr';
  $('#langs').innerHTML = LANGS.map(l => `<li role="option" tabindex="0" data-l="${l[0]}" lang="${l[0]}" aria-selected="${l[0] === lang}">${l[1]}</li>`).join(''); $('#langn').textContent = LANGS[li()][1];
  $$('[data-t]').forEach(e => { delete e.dataset.cut; e.textContent = t(e.dataset.t); });
  $$('a[data-wa]').forEach(a => { const k = a.dataset.wa; a.href = wa(t('wa.ask') + (k ? ' ' + t(k) : '')); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-trips]').forEach(e => e.innerHTML = DB.TRIPS.map(x => `<a href="${x.id}.html">${t('t.' + x.id)}</a>`).join(''));
  $('#mlang').innerHTML = LANGS.map(l => `<button data-l="${l[0]}" lang="${l[0]}" aria-pressed="${l[0] === lang}">${l[1]}</button>`).join('');
  let id; try { id = localStorage.getItem('flouka.mine'); } catch (e) { } const b = id && DB.find(id), m = $('#mine'); m.hidden = !b; if (b) m.dataset.s = b.status;
}
const menu = on => { $('#menu').classList.toggle('on', on); $('#menu').inert = !on; $('#burger').setAttribute('aria-expanded', on); document.documentElement.classList.toggle('lock', on); on ? lenis?.stop() : lenis?.start(); };
function setLang(l) { lang = l; try { localStorage.setItem('flouka.lang', l); } catch (e) { } menu(false); $('#langs').hidden = true; draw(); if (BK.open) BK.draw(); }
let lastY = 0; const head = () => { const y = scrollY, h = $('.top'); h.classList.toggle('solid', y > innerHeight * .72); h.classList.toggle('away', y > lastY && y > innerHeight * .9 && !document.documentElement.classList.contains('lock')); document.documentElement.classList.toggle('hd', !h.classList.contains('away')); const g = $('.stage'), r = g?.getBoundingClientRect(), f = $('.end,.nx')?.getBoundingClientRect(); $('.mbar').classList.toggle('on', y > innerHeight * 1.2 && !(r && r.top < innerHeight * .6 && r.bottom > innerHeight * .7) && !(f && f.top < innerHeight * .5)); lastY = y; };
addEventListener('scroll', head, { passive: true });
document.addEventListener('click', e => {
  const q = s => e.target.closest(s); let x;
  if (x = q('[data-l]')) return setLang(x.dataset.l);
  if (q('#langb')) { const u = $('#langs'); u.hidden = !u.hidden; $('#langb').setAttribute('aria-expanded', !u.hidden); return; } $('#langs').hidden = true;
  if (q('#burger')) return menu(!$('#menu').classList.contains('on')); if (q('#menu a')) menu(false);
  if (x = q('[data-book]')) return BK.start({ trip: x.dataset.book || '' }); if (q('#mine')) return BK.pass();
  if ((x = q('a[href*="#"]')) && lenis) { const u = new URL(x.href), o = u.pathname === location.pathname && u.hash.length > 1 && $(u.hash); if (o) { e.preventDefault(); lenis.scrollTo(o, { duration: 1.5 }); } }
});
addEventListener('keydown', e => { if (e.key === 'Escape') { $('#langs').hidden = true; menu(false); } if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('li[data-l]')) { e.preventDefault(); setLang(e.target.dataset.l); } });

/* ---------- booking ---------- */
const BK = (() => {
  const D = $('#bk'); let s, b, mon, err; const max = 30, left = (tr, d) => DB.set(tr).cap - DB.seats(tr, d), people = () => b.adults + b.kids;
  const show = () => { if (!D.open) { D.showModal(); lenis?.stop(); } D.scrollTop = 0; }; D.addEventListener('close', () => lenis?.start());
  function start(o) {
    b = { trip: '', date: '', adults: 2, kids: 0, quads: 2, name: '', phone: '', hotel: '', note: '' }; for (const k in o) if (o[k]) b[k] = o[k]; b.quads = b.adults;
    const d = new Date((b.date || DB.day(0)) + 'T12:00'); mon = [d.getFullYear(), d.getMonth()]; if (b.trip && !DB.set(b.trip).on) b.trip = ''; s = !b.trip ? 1 : !b.date || left(b.trip, b.date) < people() ? 2 : 3; err = ''; draw(); show();
  }
  const side = () => { const x = TRIP[b.trip]; return `<aside class="bs">${pic(x ? { aladdin: 'aladdin', moto: 'moto', quad: 'sunset', super: 'stars' }[b.trip] : 'hero-phone', { now: 1, sizes: '45vw' })}<div><h3>${b.trip ? t('t.' + b.trip) : t('nav.book')}</h3>${b.date && s > 1 ? `<p>${esc(fmtDay(b.date))}</p>` : ''}${s > 2 ? `<p>${t('b.adults')}: ${b.adults}${b.kids ? `, ${t('b.kids')}: ${b.kids}` : ''}</p>` : ''}</div></aside>`; };
  const cnt = (k, sub) => `<div class="cnt"><div><b>${t('b.' + k)}</b>${sub ? `<small>${t(sub)}</small>` : ''}</div><div class="step"><button type="button" data-c="${k}" data-v="-1" aria-label="− ${t('b.' + k)}">−</button><output>${b[k]}</output><button type="button" data-c="${k}" data-v="1" aria-label="+ ${t('b.' + k)}">+</button></div></div>`;
  function cal() {
    const [y, m] = mon, sat = rtl(), first = new Date(y, m, 1, 12), n = new Date(y, m + 1, 0).getDate(), off = (first.getDay() + (sat ? 1 : 6)) % 7, now = new Date(), W = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(LC[lang], { weekday: 'short' }).format(new Date(2026, 7, (sat ? 1 : 3) + i, 12)));
    let h = '<i></i>'.repeat(off); for (let d = 1; d <= n; d++) { const iso = `${y}-${DB.pad(m + 1)}-${DB.pad(d)}`, past = iso < DB.day(0), l = past ? 0 : left(b.trip, iso), no = past || l < 1; h += `<button type="button" data-day="${iso}" ${no ? 'disabled' : ''} class="${iso === b.date ? 'on' : ''}" aria-label="${esc(fmtDay(iso))}">${d}</button>`; }
    const prev = y > now.getFullYear() || m > now.getMonth();
    return `<div class="cal"><div class="cal-h"><button type="button" data-m="-1" ${prev ? '' : 'disabled'} class="ar"><span class="sr">${t('prev')}</span></button><b>${new Intl.DateTimeFormat(LC[lang], { month: 'long', year: 'numeric' }).format(first)}</b><button type="button" data-m="1" class="ar n"><span class="sr">${t('next')}</span></button></div><div class="wd">${W.map(w => `<span>${w}</span>`).join('')}</div><div class="ds">${h}</div>${b.date ? `<p class="left">${esc(fmtDay(b.date))}. ${left(b.trip, b.date) < 1 ? t('b.full') : t('b.free', { n: left(b.trip, b.date) })}</p>` : ''}</div>`;
  }
  function draw() {
    if (s === 9) return pass();
    const f = (k, ty, ac) => `<label class="fi"><span>${t('b.' + k)}</span><input id="bk-${k}" type="${ty}" value="${esc(b[k])}" autocomplete="${ac}"></label>`;
    const body = { 1: () => `<div class="pick">${DB.TRIPS.map(x => `<button type="button" data-trip="${x.id}" class="${b.trip === x.id ? 'on' : ''}" ${DB.set(x.id).on ? '' : 'disabled'}>${pic({ aladdin: 'aladdin', moto: 'moto', quad: 'sunset', super: 'super' }[x.id], { now: 1, sizes: '300px' })}<span><b>${t('t.' + x.id)}</b><small>${DB.set(x.id).on ? t('h.' + x.id) : t('off')}</small></span></button>`).join('')}</div>`, 2: cal, 3: () => cnt('adults') + cnt('kids', 'b.kidsn') + cnt('quads', 'b.quadsn'),
      4: () => `<div class="two">${f('name', 'text', 'name')}<label class="fi"><span>${t('b.wa')}</span><input id="bk-phone" type="tel" dir="ltr" inputmode="tel" autocomplete="tel" value="${esc(b.phone)}" placeholder="${{ en: '+44', ar: '+20', de: '+49', it: '+39', pl: '+48' }[lang]}"></label></div>${f('hotel', 'text', 'off')}<label class="fi"><span>${t('b.note')}</span><textarea id="bk-note" rows="3" placeholder="${esc(t('b.notep'))}">${esc(b.note)}</textarea></label><p class="pay">${t('b.pay')}</p>` }[s]();
    D.innerHTML = `${side()}<form class="bm" novalidate><header><h2 id="bkh">${t('b.t' + s)}</h2><button type="button" class="x" data-x><span class="sr">${t('nav.close')}</span></button></header><div class="prog" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i <= s ? 'on' : ''}"></i>`).join('')}</div><div class="bb" data-lenis-prevent>${body}</div><p class="err" role="alert">${err}</p><footer>${s > 1 ? `<button type="button" class="tx" data-back>${t('b.back')}</button>` : '<span></span>'}<button class="btn dark" ${s === 1 && !b.trip ? 'hidden' : ''} ${s === 2 && !b.date ? 'disabled' : ''}>${t(s === 4 ? 'b.send' : 'b.next')}</button></footer></form>`;
  }
  const grab = () => ['name', 'phone', 'hotel', 'note'].forEach(k => { const e = $('#bk-' + k); if (e) b[k] = e.value.trim(); });
  D.addEventListener('click', e => {
    const q = z => e.target.closest(z); let x; if (e.target === D || q('[data-x]')) return D.close();
    if (x = q('[data-trip]')) { b.trip = x.dataset.trip; if (b.date && left(b.trip, b.date) < people()) b.date = ''; s = b.date ? 3 : 2; return draw(); }
    if (x = q('[data-day]')) { b.date = x.dataset.day; return draw(); }
    if (x = q('[data-m]')) { const d = new Date(mon[0], mon[1] + +x.dataset.m, 1); mon = [d.getFullYear(), d.getMonth()]; return draw(); }
    if (x = q('[data-c]')) { const k = x.dataset.c, v = +x.dataset.v, room = Math.min(max, left(b.trip, b.date)); if (k !== 'quads' && v > 0 && people() >= room) return; const min = { adults: 1, kids: 0, quads: Math.ceil(b.adults / 2) }[k], old = b.adults; b[k] = Math.max(min, b[k] + v); if (k === 'adults') b.quads = b.quads === old ? b.adults : Math.max(Math.ceil(b.adults / 2), Math.min(b.quads, b.adults)); b.quads = Math.min(b.quads, b.adults); draw(); $(`[data-c="${k}"][data-v="${v}"]`, D)?.focus(); return; }
    if (q('[data-back]')) { grab(); s--; err = ''; return draw(); }
  });
  D.addEventListener('submit', e => {
    e.preventDefault(); if (s < 4) { if (s === 2 && left(b.trip, b.date) < people()) b.adults = Math.max(1, left(b.trip, b.date) - b.kids), b.quads = Math.min(b.quads, b.adults); s++; err = ''; draw(); if (s === 4) $('#bk-name').focus(); return; }
    grab(); err = b.name.length < 2 ? t('b.e1') : b.phone.replace(/\D/g, '').length < 8 ? t('b.e2') : ''; if (err) { draw(); $(b.name.length < 2 ? '#bk-name' : '#bk-phone').focus(); return; }
    const n = DB.add({ trip: b.trip, date: b.date, time: DB.set(b.trip).times[0], status: 'new', name: b.name, phone: b.phone, lang, country: '', hotel: b.hotel, room: '', adults: b.adults, kids: b.kids, quads: b.quads, pickup: '', total: DB.price(b), payments: [], source: 'web', partner: '', note: b.note, guide: '', sent: [], fresh: 1 });
    try { localStorage.setItem('flouka.mine', n.id); } catch (x) { } text(); pass();
  });
  function pass() {
    let id; try { id = localStorage.getItem('flouka.mine'); } catch (e) { } const n = DB.find(id); if (!n) return; s = 9; b = n;
    const msg = `${t('wa.hi')}\n${t('t.' + n.trip)}\n${fmtDay(n.date)}\n${t('b.adults')}: ${n.adults}${n.kids ? `, ${t('b.kids')}: ${n.kids}` : ''}, ${t('b.quads')}: ${n.quads}\n${n.hotel || ''}\n${n.name}\n${n.id}`.replace(/\n\n/g, '\n');
    D.innerHTML = `<div class="ps"><button type="button" class="x" data-x><span class="sr">${t('nav.close')}</span></button><div class="ps-p">${pic({ aladdin: 'aladdin', moto: 'moto', quad: 'sunset', super: 'stars' }[n.trip], { now: 1, sizes: '50vw' })}</div><div class="ps-t"><p class="st" data-s="${n.status}">${t('s.' + n.status)}</p><h2 id="bkh">${n.status === 'new' ? t('b.done') : t('t.' + n.trip)}</h2><dl><div><dt>${t('bar.trip')}</dt><dd>${t('t.' + n.trip)}</dd></div><div><dt>${t('bar.day')}</dt><dd>${esc(fmtDay(n.date))}${n.status === 'confirmed' ? `, ${n.time}` : ''}</dd></div><div><dt>${t('bar.people')}</dt><dd>${n.adults + n.kids}</dd></div><div><dt>${t('b.code')}</dt><dd dir="ltr">${n.id}</dd></div></dl><p class="pay">${t('b.pay')}</p><a class="btn dark" target="_blank" rel="noopener" href="${esc(wa(msg))}">${t('b.wab')}</a></div></div>`; show();
  }
  return { start, pass, draw, get open() { return D.open; }, get s() { return s; } };
})();

/* ---------- start ---------- */
function draw() { text(); window.pageDraw?.(); placeAll(); $$('video[data-src]').forEach(v => vis.observe(v)); requestAnimationFrame(() => { reveals(); ScrollTrigger.refresh(); }); head(); }
/* once the page is open, fetch the next big photos quietly so fast scrolling never meets an empty screen */
addEventListener('load', () => setTimeout(() => $$('.stage .sc img, #nx .sc img').forEach(i => { i.fetchPriority = 'low'; i.loading = 'eager'; }), 600));
let rw = innerWidth, rt; addEventListener('resize', () => { placeAll(); if (innerWidth !== rw) { rw = innerWidth; clearTimeout(rt); rt = setTimeout(draw, 250); } });
DB.on(() => { text(); window.pageData?.(); if (BK.open && BK.s === 9) BK.pass(); });
document.addEventListener('DOMContentLoaded', () => { motion(); $('#menu').inert = true; Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 700))]).then(() => { draw(); document.documentElement.classList.add('ready'); window.pageIntro?.(); }); });
