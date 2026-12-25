/* Flouka home page */
const HERO = { d: { size: [2688, 1512], fx: .5, fy: .5, a: .332, b: .607 }, m: { size: [1512, 2688], fx: .4, fy: .5, a: .356, b: .486 } };
function heroPlace() {
  const e = $('#hs'), c = phone.matches ? HERO.m : HERO.d, W = e.clientWidth, H = e.clientHeight, k = Math.max(W / c.size[0], H / c.size[1]), h = c.size[1] * k, oy = clear($('.ht', e), (H - h) * c.fy, c.a * h), fy = h - H > 1 ? oy / (H - h) : c.fy;
  $$('.pl,.fr', e).forEach(i => i.style.objectPosition = `${c.fx * 100}% ${fy * 100}%`); e.style.setProperty('--ba', oy + c.a * h + 'px'); e.style.setProperty('--bb', oy + c.b * h + 'px');
}
addEventListener('resize', heroPlace);
const inf = x => `<div class="inf" data-i="${x.id}"><div class="inf-a"><p class="wh">${t('w.' + x.id)}</p><p class="ld">${t('d.' + x.id)}</p></div><div class="inf-b"><ul>${TRIP[x.id].facts.map(f => `<li>${t(f)}</li>`).join('')}</ul><div class="row"><a class="btn" href="${x.id}.html">${t('see')}</a><button class="btn line" data-book="${x.id}" ${DB.set(x.id).on ? '' : 'disabled'}>${t('nav.book')}</button><span class="pr">${price(x.id)}</span></div></div></div>`;
const OWN = [['horse', 'own.1'], ['sunset', 'own.2'], ['g10', 'own.3']], QU = [['r.1', 'Xenia Trafimova'], ['r.2', 'Magda Stafa'], ['r.3', 'Fatma Mohamed'], ['r.4', 'Nada Mahmoud']];
const REEL = ['g1', 'g2', 'v:camel', 'g6', 'v:tunnel', 'g5', 'g8', 'v:beach', 'g3', 'g4', 'v:horse', 'g7', 'g12', 'g9', 'g11'];
let oi = 0, qi = 0;
const own = () => { $('#owni').innerHTML = OWN.map((o, i) => `<div class="${i === oi ? 'on' : ''}">${pic(o[0], { sizes: '(max-width:820px) 100vw, 50vw' })}</div>`).join(''); $('#ownl').innerHTML = OWN.map((o, i) => `<button data-own="${i}" aria-pressed="${i === oi}"><b>${t(o[1] + 'h')}</b><span>${t(o[1] + 'p')}</span></button>`).join(''); };
const quote = () => { $('#q').innerHTML = `<p>${esc(t(QU[qi][0]))}</p><cite>${QU[qi][1]}</cite>`; $('#q').className = 'n' + qi; $('#qn').innerHTML = QU.map((x, i) => `<button data-q="${i}" aria-pressed="${i === qi}">${x[1]}</button>`).join(''); };
function open() { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value])), m = +p.hour * 60 + +p.minute, H = { Fri: [[480, 720], [780, 1200]], Sat: [[360, 1200]], Sun: [[360, 1200]] }[p.weekday] || [[480, 1200]], o = H.some(h => m >= h[0] && m < h[1]), e = $('#open'); e.textContent = t(o ? 'camp.open' : 'camp.shut'); e.className = o ? 'on' : ''; }
const select = () => { const v = $('#bt').value; $('#bt').innerHTML = `<option value="">${t('bar.any')}</option>` + DB.TRIPS.filter(x => DB.set(x.id).on).map(x => `<option value="${x.id}">${t('t.' + x.id)}</option>`).join(''); $('#bt').value = v; };
const compare = () => { const J = { aladdin: 1, super: 1 }; $('#cg').innerHTML = DB.TRIPS.map(x => `<article class="cc"><a class="ph" href="${x.id}.html" tabindex="-1" aria-hidden="true">${pic(TRIP[x.id].card, { sizes: '(max-width:820px) 80vw, 24vw' })}</a><h3><a href="${x.id}.html">${t('t.' + x.id)}</a></h3><dl><div><dt>${t('k.hi')}</dt><dd>${t('h.' + x.id)}</dd></div><div><dt>${t('k.quad')}</dt><dd>${t(J[x.id] ? 'v.45' : 'v.ride')}</dd></div><div><dt>${t('k.jeep')}</dt><dd class="${J[x.id] ? '' : 'no'}">${t(J[x.id] ? 'v.safari' : 'v.no')}</dd></div><div><dt>${t('k.eat')}</dt><dd>${t('e.' + x.id)}</dd></div></dl><div class="cc-b"><a class="tx" href="${x.id}.html">${t('see')}</a><span>${price(x.id)}</span></div></article>`).join(''); };
window.pageDraw = () => {
  $('#stp').innerHTML = DB.TRIPS.map(x => `<article class="act" id="s-${x.id}">${scene(x.id, 'h3')}${inf(x)}</article>`).join('') + `<nav class="idx" aria-label="${t('stage')}">${DB.TRIPS.map((x, i) => `<button data-go="${i}">${t('t.' + x.id)}</button>`).join('')}</nav>`;
  compare(); own(); quote(); open(); select(); heroPlace();
  $('#reel').innerHTML = REEL.map(n => n.startsWith('v:') ? `<figure class="v"><video muted loop playsinline preload="none" poster="vid/${n.slice(2)}.jpg" data-src="vid/${n.slice(2)}.mp4"></video></figure>` : `<figure>${pic(n, { sizes: '(max-width:820px) 80vw, 40vw' })}</figure>`).join('');
  const m = $('#man'); m.innerHTML = t('man').split(' ').map(w => `<span>${esc(w)}</span>`).join(' ');
  const f = $('#map'), u = `https://maps.google.com/maps?q=25.7121122,34.550875&hl=${lang}&z=10&output=embed`; if (f.dataset.u !== u) { f.dataset.u = u; f.src = u; }
};
window.pageData = () => { select(); compare(); DB.TRIPS.forEach(x => { const e = $(`.inf[data-i=${x.id}] .pr`); if (e) e.textContent = price(x.id); const b = $(`.inf[data-i=${x.id}] [data-book]`); if (b) b.disabled = !DB.set(x.id).on; }); };
let st = null;
window.pageMotion = () => {
  /* the opening: the words set behind the mountains */
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: true } }).fromTo('.hs .pl', { scale: 1 }, { scale: 1.07, ease: 'none' }, 0).fromTo('.hs .fr', { scale: 1 }, { scale: 1.13, ease: 'none' }, 0).fromTo('.ha', { y: 0 }, { y: () => innerHeight * .24, ease: 'power1.in' }, 0).fromTo('.hb', { y: 0 }, { y: () => innerHeight * .2, ease: 'power1.in' }, 0).fromTo('.hero-b', { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 60, duration: .3, ease: 'none' }, .12);
  gsap.fromTo('#man span', { opacity: .16 }, { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: '#man', start: 'top 78%', end: 'bottom 52%', scrub: true } });
  gsap.fromTo('.man .b', { y: 90 }, { y: -60, ease: 'none', scrollTrigger: { trigger: '.man-g', start: 'top bottom', end: 'bottom top', scrub: true } });
  /* four trips, one stage */
  const A = $$('.act'), n = A.length, tl = gsap.timeline({ defaults: { ease: 'none' } });
  A.forEach((a, i) => {
    const nm = $('.nm span', a), pl = $('.pl', a), fr = $('.fr', a), f = $('.inf', a), at = i * 1.5;
    if (i) { tl.fromTo(a, { autoAlpha: 0 }, { autoAlpha: 1, duration: .42 }, at - .5).fromTo(nm, { yPercent: 128 }, { yPercent: 0, duration: .62, ease: 'power2.out' }, at - .3).fromTo(f, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .3, ease: 'power2.out' }, at - .02); }
    tl.fromTo(pl, { scale: 1.06 }, { scale: 1, duration: 1.6 }, Math.max(0, at - .5)).fromTo(fr, { scale: 1.06 }, { scale: 1.015, duration: 1.6 }, Math.max(0, at - .5));
    if (i < n - 1) tl.to(f, { autoAlpha: 0, y: -30, duration: .22 }, at + .82).to(nm, { yPercent: 128, duration: .5, ease: 'power2.in' }, at + .72);
  });
  tl.to({}, { duration: .35 });
  st = ScrollTrigger.create({ trigger: '.stage', start: 'top top', end: 'bottom bottom', animation: tl, scrub: .6, onUpdate: s => { const k = clamp(Math.round((s.progress * tl.duration() - .1) / 1.5), 0, n - 1); $$('.idx button').forEach((b, i) => b.setAttribute('aria-current', i === k)); $('.st-p').dataset.k = k; } });
  $$('.idx button').forEach((b, i) => b.setAttribute('aria-current', i === 0));
  gsap.fromTo('.film video', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.film', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.end-i img', { yPercent: -7, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.end', start: 'top bottom', end: 'bottom top', scrub: true } });
};
window.pageIntro = () => { if (still) return; gsap.timeline().to('.curtain', { autoAlpha: 0, duration: .55, ease: 'power2.inOut', delay: .05 }).from('.hs', { scale: 1.09, duration: 2.4, ease: 'expo.out' }, .1).from('.ha i,.hb i', { yPercent: 118, duration: 1.7, ease: 'expo.out', stagger: .16 }, .3).from('.top>*', { y: -24, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: .08, clearProps: 'all' }, 1.2).from('.hero-b>*', { y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: .1, clearProps: 'all' }, 1.25); };
let guests = 2;
document.addEventListener('click', e => {
  const q = s => e.target.closest(s); let x;
  if (x = q('[data-go]')) { if (st) { const d = st.animation.duration(), y = st.start + (st.end - st.start) * clamp((+x.dataset.go * 1.5 + .38) / d); lenis ? lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: 'smooth' }); } }
  if (x = q('[data-own]')) { oi = +x.dataset.own; $$('#owni>div').forEach((d, i) => d.classList.toggle('on', i === oi)); $$('#ownl button').forEach((d, i) => d.setAttribute('aria-pressed', i === oi)); }
  if (x = q('[data-q]')) { qi = +x.dataset.q; quote(); if (!still) gsap.from('#q>*', { y: 24, autoAlpha: 0, duration: .8, ease: 'power3.out', stagger: .08 }); }
  if (x = q('.bar [data-d]')) { guests = clamp(guests + +x.dataset.d, 1, 30); $('#bn').textContent = guests; }
  if (q('#mp') || q('#mn')) $('#reel').scrollBy({ left: (q('#mn') ? 1 : -1) * (rtl() ? -1 : 1) * innerWidth * .6, behavior: still ? 'auto' : 'smooth' });
});
$('#ownl').addEventListener('pointerover', e => { const b = e.target.closest('[data-own]'); if (b && e.pointerType === 'mouse' && +b.dataset.own !== oi) b.click(); });
$('#bd').min = DB.day(0); $('#bd').value = DB.day(1);
$('#bar').addEventListener('submit', e => { e.preventDefault(); BK.start({ trip: $('#bt').value, date: $('#bd').value >= DB.day(0) ? $('#bd').value : '', adults: guests }); });
setInterval(open, 60000);
