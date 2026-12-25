/* one trip, told step by step */
const ID = document.body.dataset.trip, ME = DB.trip(ID), CFG = TRIP[ID], NEXT = DB.TRIPS[(DB.TRIPS.indexOf(ME) + 1) % 4];
const stepPic = (s, i) => { const k = s.slice(2); return ID === 'super' && k === 'quad45' ? 'dusk' : ID === 'quad' && k === 'quad' ? 'ride' : STEP[k]; };
window.pageDraw = () => {
  document.title = `${t('t.' + ID)} | Flouka`;
  $('#thp').innerHTML = scene(ID, 'h1') + `<div class="inf"><div class="inf-a"><p class="wh">${t('w.' + ID)}</p><p class="ld">${t('d.' + ID)}</p></div><div class="inf-b"><ul>${CFG.facts.map(f => `<li>${t(f)}</li>`).join('')}</ul><div class="row"><button class="btn" data-book="${ID}" ${DB.set(ID).on ? '' : 'disabled'}>${t('book')}</button><a class="btn line" target="_blank" rel="noopener" href="${esc(wa(t('wa.ask') + ' ' + t('t.' + ID)))}">${t('ask')}</a><span class="pr">${price(ID)}</span></div></div></div>`;
  $('#tli').innerHTML = `<div class="tl-f">${ME.steps.map((s, i) => `<div class="${i ? '' : 'on'}">${pic(stepPic(s, i), { sizes: '(max-width:820px) 100vw, 48vw' })}</div>`).join('')}</div>`;
  $('#tls').innerHTML = ME.steps.map((s, i) => `<li data-s="${i}"><div class="mi">${pic(stepPic(s, i), { sizes: '100vw' })}</div><h3>${t(s)}</h3><p>${t('x.' + s.slice(2))}</p></li>`).join('');
  $('#inc').innerHTML = ME.steps.filter(s => s !== 'a.return').map(s => `<li>${t(s)}</li>`).join(''); $('#bring').innerHTML = CFG.bring.map(s => `<li>${t(s)}</li>`).join('');
  $('#tib').textContent = t('t.' + ID); $('#tibk').dataset.book = ID; const w = $('#tiwa'); w.href = wa(t('wa.ask') + ' ' + t('t.' + ID)); w.target = '_blank'; w.rel = 'noopener';
  const n = $('#nx'); n.href = NEXT.id + '.html'; n.innerHTML = `${scene(NEXT.id, 'h2')}<span class="nx-t">${t('tp.next')}</span>`; window.pageData();
};
window.pageData = () => { $('#tip').textContent = price(ID); const p = $('#thp .pr'); if (p) p.textContent = price(ID); $$('[data-book]').forEach(b => { if (b.dataset.book === ID) b.disabled = !DB.set(ID).on; }); };
window.pageMotion = () => {
  gsap.timeline({ scrollTrigger: { trigger: '.th', start: 'top top', end: 'bottom bottom', scrub: true } }).fromTo('.th .pl', { scale: 1 }, { scale: 1.07, ease: 'none' }, 0).fromTo('.th .fr', { scale: 1 }, { scale: 1.12, ease: 'none' }, 0).fromTo('.th .nm', { yPercent: -100, y: 0 }, { yPercent: -100, y: () => innerHeight * .3, ease: 'power1.in' }, 0).fromTo('.th .inf', { autoAlpha: 1 }, { autoAlpha: 0, duration: .3, ease: 'none' }, .15);
  const F = $$('.tl-f>div'); $$('#tls li').forEach((l, i) => ScrollTrigger.create({ trigger: l, start: 'top 56%', end: 'bottom 56%', onToggle: s => { if (!s.isActive) return; F.forEach((f, k) => f.classList.toggle('on', k === i)); $$('#tls li').forEach((x, k) => x.classList.toggle('on', k === i)); } }));
  gsap.fromTo('.nx .nm span', { yPercent: 110 }, { yPercent: 0, ease: 'power2.out', scrollTrigger: { trigger: '.nx', start: 'top 60%', end: 'top 5%', scrub: .5 } });
};
window.pageIntro = () => { if (still) return; gsap.timeline().to('.curtain', { autoAlpha: 0, duration: .6, ease: 'power2.inOut', delay: .15 }).from('.th .sc', { scale: 1.08, duration: 2.2, ease: 'expo.out' }, .3).from('.th .nm span', { yPercent: 125, duration: 1.7, ease: 'expo.out' }, .4).from('.th .inf>*', { y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: .12, clearProps: 'all' }, .9); };
