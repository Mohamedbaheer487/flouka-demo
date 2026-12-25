/* Flouka shared data: the website and the dashboard read and write the same store (this browser only, demo). */
(function () {
  const KEY = 'flouka.v3', pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const day = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return iso(d); };

  /* Trips: names, order and contents come from Flouka's own posters. */
  const TRIPS = [
    { id: 'aladdin', sky: 'dawn', img: 'aladdin', pos: '46% 50%', strip: ['breakfast', 'jeep', 'tea'], facts: ['f.quad45', 'f.jeep', 'f.breakfast'], steps: ['a.breakfast', 'a.quad45', 'a.jeep', 'a.tent', 'a.camel', 'a.tea', 'a.sheepLife', 'a.return'] },
    { id: 'moto', sky: 'sea', img: 'moto', pos: '50% 70%', strip: ['g-green', 'snorkel', 'lunch'], facts: ['f.quad', 'f.snorkel', 'f.lunch'], steps: ['a.quad', 'a.photo', 'a.camel', 'a.teaBread', 'a.life', 'a.sheep', 'a.sunset', 'a.snorkel', 'a.lunch'], sea: 7 },
    { id: 'quad', sky: 'dusk', img: 'quad', pos: '50% 60%', strip: ['sunset', 'g-camel', 'g-ride'], facts: ['f.quad', 'f.camel', 'f.sunset'], steps: ['a.quad', 'a.photo', 'a.camel', 'a.teaBread', 'a.life', 'a.sheep', 'a.sunset'] },
    { id: 'super', sky: 'night', img: 'stars', pos: '50% 60%', strip: ['super', 'dinner', 'tanoura'], facts: ['f.quad45', 'f.dinner', 'f.show'], steps: ['a.quad45', 'a.jeep', 'a.camelLife', 'a.teaOr', 'a.dinner', 'a.tanoura', 'a.stars'] }
  ];

  const seed = () => {
    /* Sample figures for the demo only. Flouka changes them in Trips and prices. */
    const trips = {
      aladdin: { adult: 40, child: 20, cap: 24, times: ['08:30'], on: true, show: false },
      moto: { adult: 45, child: 25, cap: 20, times: ['09:00'], on: true, show: false },
      quad: { adult: 25, child: 15, cap: 30, times: ['14:30'], on: true, show: false },
      super: { adult: 50, child: 25, cap: 36, times: ['14:00'], on: true, show: false }
    };
    const P = ['Marta K.', 'Thomas B.', 'Giulia R.', 'Omar F.', 'Anna W.', 'Lukas M.', 'Piotr N.', 'Chiara V.', 'Sophie L.', 'Hana S.', 'Karim A.', 'Ewa D.', 'Marco P.', 'Jonas H.', 'Emma T.', 'Pavel C.', 'Laura G.', 'Tomasz Z.', 'Nadia E.', 'Felix R.', 'Kasia J.', 'Elena B.', 'Magda O.', 'Stefan U.', 'Paola C.', 'Jan L.', 'Birgit S.', 'Matteo F.', 'Agata W.', 'Peter K.', 'Olivia H.', 'Filip D.', 'Sara M.', 'Julia N.'];
    const C = ['PL', 'DE', 'IT', 'EG', 'PL', 'DE', 'PL', 'IT', 'GB', 'CZ', 'EG', 'PL', 'IT', 'DE', 'GB', 'CZ', 'IT', 'PL', 'EG', 'DE', 'PL', 'IT', 'PL', 'DE', 'IT', 'PL', 'DE', 'IT', 'PL', 'DE', 'GB', 'CZ', 'IT', 'PL'];
    const LG = { PL: 'pl', DE: 'de', IT: 'it', EG: 'ar', GB: 'en', CZ: 'en' };
    const H = ['Hotel A', 'Hotel B', 'Hotel C', 'Hotel D', 'Own car'];
    const S = ['web', 'whatsapp', 'facebook', 'hotel', 'whatsapp', 'web', 'agent'];
    /* day, trip, adults, kids, quads, status, paid share, guest */
    const R = [
      [0, 'aladdin', 2, 0, 2, 'confirmed', 1, 0], [0, 'aladdin', 2, 2, 2, 'confirmed', .3, 1], [0, 'aladdin', 4, 0, 3, 'confirmed', 1, 2], [0, 'super', 2, 1, 2, 'confirmed', 0, 4], [0, 'super', 6, 0, 5, 'confirmed', .5, 5], [0, 'super', 2, 0, 1, 'confirmed', 1, 8], [0, 'quad', 3, 0, 3, 'confirmed', 1, 6], [0, 'quad', 2, 0, 2, 'new', 0, 10],
      [1, 'moto', 2, 0, 2, 'confirmed', .5, 7], [1, 'moto', 4, 1, 3, 'new', 0, 11], [1, 'super', 2, 2, 2, 'confirmed', 0, 3], [1, 'super', 5, 0, 4, 'confirmed', 1, 13], [1, 'quad', 2, 0, 1, 'new', 0, 14],
      [2, 'aladdin', 3, 1, 2, 'confirmed', .5, 9], [2, 'super', 8, 2, 6, 'confirmed', .3, 17], [2, 'quad', 2, 0, 2, 'confirmed', 0, 12], [3, 'moto', 6, 0, 6, 'confirmed', 1, 19], [3, 'super', 2, 0, 2, 'new', 0, 16],
      [4, 'super', 4, 0, 4, 'confirmed', 0, 20], [4, 'quad', 5, 1, 4, 'confirmed', .5, 15], [5, 'aladdin', 2, 0, 2, 'new', 0, 18], [6, 'super', 10, 0, 8, 'confirmed', .3, 21], [6, 'moto', 2, 2, 2, 'confirmed', 0, 0],
      [-1, 'super', 4, 1, 4, 'done', 1, 1], [-1, 'quad', 6, 0, 6, 'done', 1, 2], [-2, 'aladdin', 2, 0, 2, 'done', 1, 4], [-2, 'super', 5, 2, 4, 'done', 1, 6], [-3, 'moto', 4, 0, 4, 'done', 1, 7], [-3, 'quad', 2, 0, 2, 'cancelled', 0, 8], [-4, 'super', 7, 0, 6, 'done', 1, 11],
      [-5, 'quad', 4, 1, 3, 'done', 1, 12], [-5, 'super', 2, 0, 2, 'done', 1, 13], [-6, 'aladdin', 3, 0, 3, 'done', 1, 15], [-7, 'super', 6, 1, 5, 'done', 1, 17], [-8, 'moto', 2, 0, 2, 'done', 1, 19], [-9, 'quad', 5, 0, 5, 'done', 1, 20], [-10, 'super', 4, 0, 4, 'done', 1, 21], [-11, 'aladdin', 2, 2, 2, 'done', 1, 14], [-12, 'quad', 3, 0, 3, 'done', 1, 9], [-13, 'super', 8, 0, 7, 'done', 1, 5], [-20, 'super', 2, 1, 2, 'done', 1, 0], [-34, 'quad', 2, 0, 2, 'done', 1, 11]
    ];
    const bookings = R.map((r, i) => {
      const [d, t, a, k, q, st, ps, g0] = r, g = d < 0 && i % 4 ? 22 + (i * 5) % 12 : g0, made = Math.min(d, 0) - 1 - (i % 4), tr = trips[t], total = a * tr.adult + k * tr.child, paid = Math.round(total * ps), src = S[i % S.length], h = H[g % H.length];
      const [hh, mm] = tr.times[0].split(':').map(Number), pm = hh * 60 + mm - 50 - (g % 4) * 10;
      return { id: 'FL-' + (1010 + i), trip: t, date: day(d), time: tr.times[0], status: st, name: P[g], phone: '+00 000 000 ' + pad(10 + g) + pad((g * 7) % 100), lang: LG[C[g]], country: C[g], hotel: h, room: h === 'Own car' ? '' : String(100 + g * 7), adults: a, kids: k, quads: q, pickup: h === 'Own car' ? '' : pad(Math.floor(pm / 60)) + ':' + pad(pm % 60), total, payments: paid ? [{ d: day(d < 0 ? d : d > 0 || i % 2 ? made : 0), amt: paid, m: ['cash', 'card', 'transfer'][g % 3] }] : [], source: src, partner: src === 'hotel' ? 'p1' : src === 'agent' ? 'p2' : '', note: { 1: 'Two children, first time on a quad', 9: 'Vegetarian food', 17: 'Birthday on the day, small surprise please', 4: 'Wants sunset photos', 21: 'Group of friends' }[g] || '', guide: st === 'new' ? '' : ['g1', 'g2', 'g3'][i % 3], sent: st === 'done' ? ['confirm', 'remind', 'thanks'] : st === 'confirmed' && i % 2 ? ['confirm'] : [], created: day(made) };
    });
    const quads = Array.from({ length: 24 }, (_, i) => ({ id: 'q' + (i + 1), n: i + 1, s: i === 8 ? 'fix' : i === 17 ? 'fix' : 'ready', note: i === 8 ? 'Brake pads' : i === 17 ? 'Front tyre' : '', service: day(-3 - (i * 5) % 40) }));
    return {
      trips, bookings, quads, seq: 1010 + R.length,
      jeeps: [1, 2, 3, 4].map(n => ({ id: 'j' + n, n: 'Jeep ' + n, seats: 8, s: n === 4 ? 'fix' : 'ready', note: n === 4 ? 'Gearbox' : '' })),
      animals: ['Camel 1', 'Camel 2', 'Camel 3', 'Camel 4', 'Horse 1', 'Horse 2'].map((n, i) => ({ id: 'c' + i, n, s: i === 3 ? 'rest' : 'ready', note: i === 3 ? 'Rest day' : '' })),
      team: [{ id: 'g1', n: 'Guide 1', r: 'guide' }, { id: 'g2', n: 'Guide 2', r: 'guide' }, { id: 'g3', n: 'Guide 3', r: 'guide' }, { id: 'd1', n: 'Driver 1', r: 'driver' }, { id: 'd2', n: 'Driver 2', r: 'driver' }, { id: 'k1', n: 'Chef', r: 'chef' }, { id: 'f1', n: 'Photographer', r: 'photo' }],
      partners: [{ id: 'p1', n: 'Hotel reception', c: 15 }, { id: 'p2', n: 'Travel agent', c: 20 }], paidOut: {},
      costs: [{ id: 1, d: day(0), k: 'fuel', amt: 60, n: 'Quads and jeeps' }, { id: 2, d: day(-1), k: 'food', amt: 85, n: 'Dinner for 26' }, { id: 3, d: day(-3), k: 'fix', amt: 40, n: 'Brake pads' }, { id: 4, d: day(-6), k: 'fuel', amt: 75, n: '' }, { id: 5, d: day(-9), k: 'pay', amt: 120, n: 'Guides' }],
      assign: {}, msg: {}, guests: {}, base: day(0), touched: 0
    };
  };

  let S; const load = () => { try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } if (!S || !S.trips) { S = seed(); save(1); } fresh(); return S; };
  /* demo only: move every date along with today, so the sample week never gets old */
  const fresh = () => { const n = Math.round((new Date(day(0) + 'T12:00') - new Date((S.base || day(0)) + 'T12:00')) / 864e5); if (n < 1) return; const mv = d => { const x = new Date(d + 'T12:00'); x.setDate(x.getDate() + n); return iso(x); }; S.bookings.forEach(b => { b.date = mv(b.date); b.created = mv(b.created); b.payments.forEach(p => p.d = mv(p.d)); }); S.quads.forEach(q => q.service = mv(q.service)); S.costs.forEach(c => c.d = mv(c.d)); S.assign = Object.fromEntries(Object.entries(S.assign).map(([k, v]) => { const [t, d] = k.split('|'); return [t + '|' + mv(d), v]; })); S.base = day(0); save(1); };
  const subs = [];
  const save = quiet => { S.touched = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } if (!quiet) subs.forEach(f => f()); };
  addEventListener('storage', e => { if (e.key === KEY) { load(); subs.forEach(f => f()); } });
  load();

  window.DB = {
    TRIPS, iso, day, pad, get s() { return S; }, save, on: f => subs.push(f),
    restore(j) { S = JSON.parse(j); save(); },
    reset() { S = seed(); save(); },
    trip: id => TRIPS.find(t => t.id === id), set: id => S.trips[id],
    price(b) { const t = S.trips[b.trip]; return b.adults * t.adult + b.kids * t.child; },
    paid: b => b.payments.reduce((a, p) => a + p.amt, 0),
    live: b => b.status === 'new' || b.status === 'confirmed' || b.status === 'done',
    seats(trip, date) { return S.bookings.filter(b => b.trip === trip && b.date === date && DB.live(b)).reduce((a, b) => a + b.adults + b.kids, 0); },
    add(b) { b.id = 'FL-' + (S.seq++); b.created = day(0); S.bookings.push(b); save(); return b; },
    find: id => S.bookings.find(b => b.id === id)
  };
})();
