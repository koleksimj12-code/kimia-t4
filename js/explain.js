// Animated explainers: 24-40 second SVG animations for tough ideas. Every frame is a pure function of time t,
// so play, pause, replay and scrubbing all work. Captions are Bahasa Melayu; interface labels follow EN/MS.
(function () {
  'use strict';
  const R = {
    en: {
      title: 'Animated explainers', desc: 'Short animations for tough ideas: electron transfer, collision theory, titration and more.', play: 'Play', pause: 'Pause', replay: 'Replay', speed: 'Speed', steps: 'Steps (tap to jump)',
      check: 'Check your understanding', right: 'Correct!', wrong: 'Not quite.', finished: 'Animation finished', xp: 'XP', min: 'Seek', seconds: 'seconds', chapter: 'Chapter', watched: 'Watched', noMotion: 'Animations are paused because your device asks for reduced motion. Press Play or drag the slider.', back: 'Back',
      note: 'Simplified model for learning. Particle sizes and speeds are not to scale.', watchAnim: 'Watch the animation', relatedAnim: 'Related animation', animTitle: 'Animations for this topic', voiceOn: 'Narration on', voiceOff: 'Narration off'
    },
    ms: {
      title: 'Animasi penerang', desc: 'Animasi ringkas untuk konsep sukar: pemindahan elektron, teori perlanggaran, pentitratan dan lain-lain.', play: 'Main', pause: 'Jeda', replay: 'Main semula', speed: 'Kelajuan', steps: 'Langkah (ketik untuk lompat)',
      check: 'Semak kefahaman anda', right: 'Betul!', wrong: 'Kurang tepat.', finished: 'Animasi tamat', xp: 'XP', min: 'Cari', seconds: 'saat', chapter: 'Bab', watched: 'Telah ditonton', noMotion: 'Animasi dijeda kerana peranti anda meminta gerakan dikurangkan. Tekan Main atau seret peluncur.', back: 'Kembali',
      note: 'Model dipermudahkan untuk pembelajaran. Saiz dan kelajuan zarah tidak mengikut skala.', watchAnim: 'Tonton animasi', relatedAnim: 'Animasi berkaitan', animTitle: 'Animasi untuk topik ini', voiceOn: 'Naratif dihidupkan', voiceOff: 'Naratif dimatikan'
    }
  };
  const K = () => window.UIKit, C = () => window.Core, S = () => K().S();
  const L = () => (S().lang === 'ms' ? 'ms' : 'en'), r = (k) => R[L()][k] || R.en[k] || k;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NS = 'http://www.w3.org/2000/svg', TAU = Math.PI * 2;

  // ---------- helpers ----------
  function E(tag, a, p, txt) { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; if (p) p.appendChild(e); return e; }
  const clamp = (x, a, b) => Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, x));
  const lin = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (t, a, b) => { const x = lin(t, a, b); return x * x * (3 - 2 * x); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const op = (e, v) => e.setAttribute('opacity', clamp(v).toFixed(3));
  const at = (e, x, y) => { e.setAttribute('cx', x.toFixed(1)); e.setAttribute('cy', y.toFixed(1)); };
  const txt = (g, x, y, s, cls, anchor) => E('text', { x: x, y: y, 'class': cls || 'xt', 'text-anchor': anchor || 'middle' }, g, s);
  const tri = (x, len) => { const m = ((x % (2 * len)) + 2 * len) % (2 * len); return m <= len ? m : 2 * len - m; };
  function rng(s) { return function () { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function marker(defs, id, color) { const m = E('marker', { id: id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs); E('path', { d: 'M0 0 L10 5 L0 10 z', fill: color }, m); }
  function defs(s) { const d = E('defs', {}, s); marker(d, 'xar-red', '#c0392b'); marker(d, 'xar-grn', '#1b8a5a'); marker(d, 'xar-ink', '#7a8aa0'); return d; }
  const BLUE = '#2f6fd0', GREEN = '#2a9d5c', ORANGE = '#e8762b', RED = '#c0392b', GOLD = '#f0b429';

  // ======================= 1. Ionic bond (electron transfer) =======================
  function ionic(s) {
    defs(s); const g = E('g', {}, s), Rr = [22, 40, 58], cy = 160;
    const ring = (c) => Rr.map((x) => E('circle', { r: x, 'class': 'xring' }, g));
    const naR = ring(), clR = ring();
    const naN = E('circle', { r: 13, fill: BLUE }, g), clN = E('circle', { r: 13, fill: GREEN }, g);
    const naT = txt(g, 0, 0, 'Na', 'xnuc'), clT = txt(g, 0, 0, 'Cl', 'xnuc');
    const mk = (cnt) => { const a = []; cnt.forEach((n, k) => { for (let j = 0; j < n; j++) a.push({ k: k, j: j, n: n, el: E('circle', { r: 4.2, 'class': 'xe' }, g) }); }); return a; };
    const naE = mk([2, 8, 0]), clE = mk([2, 8, 7]);
    const tE = E('circle', { r: 4.2, 'class': 'xe' }, g), glow = E('circle', { r: 10, fill: 'none', stroke: GOLD, 'stroke-width': 2.5 }, g), slot = E('circle', { r: 7, fill: 'none', stroke: RED, 'stroke-width': 2, 'stroke-dasharray': '3 3' }, g);
    const bNa = E('circle', { r: 13, fill: RED }, g), bCl = E('circle', { r: 13, fill: BLUE }, g), bNaT = txt(g, 0, 0, '+', 'xbadge'), bClT = txt(g, 0, 0, '−', 'xbadge');
    const lNa1 = txt(g, 0, 250, 'Na  (2.8.1)', 'xt'), lNa2 = txt(g, 0, 250, 'Na⁺  (2.8)', 'xt'), lCl1 = txt(g, 0, 250, 'Cl  (2.8.7)', 'xt'), lCl2 = txt(g, 0, 250, 'Cl⁻  (2.8.8)', 'xt');
    const att = E('line', { y1: cy, y2: cy, stroke: RED, 'stroke-width': 3, 'marker-start': 'url(#xar-red)', 'marker-end': 'url(#xar-red)' }, g);
    const t1 = txt(g, 300, 292, 'Daya tarikan elektrostatik antara ion Na⁺ dan Cl⁻ = ikatan ion', 'xm'), t2 = txt(g, 300, 322, 'Natrium klorida, NaCl (sebatian ion)', 'xt xb');
    const tit = txt(g, 300, 34, 'Elektron valens dipindahkan', 'xt xb');
    const P = (cx, k, j, n, t) => { const a = (j / n) * TAU - Math.PI / 2 + k * 0.6 + t * 0.3 * (k % 2 ? 1 : -1); return [cx + Rr[k] * Math.cos(a), cy + Rr[k] * Math.sin(a)]; };
    return function (t) {
      const mv = sm(t, 4, 8), c2 = sm(t, 22, 27), nx = 150 + 65 * mv + 25 * c2, cx = 450 - 65 * mv - 25 * c2, ion = sm(t, 18, 20);
      naR.forEach((e, k) => { at(e, nx, cy); }); clR.forEach((e) => at(e, cx, cy)); op(naR[2], 1 - ion);
      at(naN, nx, cy); at(clN, cx, cy); [[naT, nx], [clT, cx]].forEach((p) => { p[0].setAttribute('x', p[1]); p[0].setAttribute('y', cy + 5); });
      naE.forEach((o) => { const p = P(nx, o.k, o.j, o.n, t); at(o.el, p[0], p[1]); }); clE.forEach((o) => { const p = P(cx, o.k, o.j, o.n, t); at(o.el, p[0], p[1]); });
      const sp = P(nx, 2, 0, 1, t), ep = P(cx, 2, 7, 8, t), q = sm(t, 12, 18);
      at(tE, lerp(sp[0], ep[0], q), lerp(sp[1], ep[1], q) - Math.sin(Math.PI * q) * 50);
      const hi = t >= 8 && t < 12 ? 0.6 + 0.4 * Math.sin(t * 7) : 0; at(glow, sp[0], sp[1]); op(glow, hi);
      at(slot, ep[0], ep[1]); op(slot, t >= 8 && q < 0.97 ? 0.5 + 0.5 * Math.sin(t * 5) : 0);
      at(bNa, nx, 84); at(bCl, cx, 84); [[bNaT, nx], [bClT, cx]].forEach((p) => { p[0].setAttribute('x', p[1]); p[0].setAttribute('y', 91); }); [bNa, bCl, bNaT, bClT].forEach((e) => op(e, ion));
      [lNa1, lNa2].forEach((e) => e.setAttribute('x', nx)); [lCl1, lCl2].forEach((e) => e.setAttribute('x', cx)); op(lNa1, 1 - ion); op(lNa2, ion); op(lCl1, 1 - ion); op(lCl2, ion);
      att.setAttribute('x1', nx + 44); att.setAttribute('x2', cx - 62); op(att, t >= 22 ? (0.55 + 0.45 * Math.sin(t * 5)) * lin(t, 22, 23) : 0);
      op(t1, lin(t, 22, 24)); op(t2, lin(t, 28, 30)); op(tit, 1 - lin(t, 20, 21));
    };
  }

  // ======================= 2. Covalent bond (sharing) =======================
  function covalent(s) {
    const g = E('g', {}, s), O = [300, 138], RO = 56, RH = 26, deg = (d) => d * Math.PI / 180;
    const bonds = [125, 55], lones = [200, 340];
    const bl = bonds.map(() => E('line', { stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linecap': 'round' }, g));
    E('circle', { cx: O[0], cy: O[1], r: RO, 'class': 'xring' }, g);
    const hr = bonds.map(() => E('circle', { r: RH, 'class': 'xring' }, g));
    const oN = E('circle', { cx: O[0], cy: O[1], r: 16, fill: RED }, g); txt(g, O[0], O[1] + 5, 'O', 'xnuc');
    const hN = bonds.map(() => E('circle', { r: 10, fill: BLUE }, g)), hT = bonds.map(() => txt(g, 0, 0, 'H', 'xnuc'));
    const pt = (a, off) => { const d = [Math.cos(deg(a)), Math.sin(deg(a))], p = [-d[1], d[0]]; return [O[0] + RO * d[0] + p[0] * off, O[1] + RO * d[1] + p[1] * off]; };
    const own = []; lones.forEach((a) => { [-4.5, 4.5].forEach((o) => { const p = pt(a, o); own.push(E('circle', { cx: p[0], cy: p[1], r: 4.2, 'class': 'xe' }, g)); }); });
    bonds.forEach((a, i) => { const p = pt(a, i ? 4.5 : -4.5); own.push(E('circle', { cx: p[0], cy: p[1], r: 4.2, 'class': 'xe' }, g)); });
    const he = bonds.map(() => E('circle', { r: 4.2, 'class': 'xe xh' }, g)), pair = bonds.map(() => E('circle', { r: 15, fill: 'none', stroke: GOLD, 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, g));
    const tit = txt(g, 300, 30, 'Hanya elektron valens ditunjukkan', 'xm'), t1 = txt(g, 300, 296, 'Setiap pasangan elektron dikongsi = 1 ikatan kovalen tunggal', 'xt'), t2 = txt(g, 300, 324, 'O: 8 elektron (oktet) · setiap H: 2 elektron (duplet)', 'xt xb'), t3 = txt(g, 300, 58, '2 pasangan elektron bebas', 'xm');
    return function (t) {
      const d = 190 - 108 * sm(t, 5, 11), on = sm(t, 19, 22);
      bonds.forEach((a, i) => {
        const dir = [Math.cos(deg(a)), Math.sin(deg(a))], perp = [-dir[1], dir[0]], hc = [O[0] + d * dir[0], O[1] + d * dir[1]];
        at(hr[i], hc[0], hc[1]); at(hN[i], hc[0], hc[1]); hT[i].setAttribute('x', hc[0]); hT[i].setAttribute('y', hc[1] + 5);
        const off = i ? -4.5 : 4.5; at(he[i], hc[0] - RH * dir[0] + perp[0] * off, hc[1] - RH * dir[1] + perp[1] * off);
        const sp = pt(a, 0); at(pair[i], sp[0], sp[1]); op(pair[i], t >= 13 && t < 19 ? 0.5 + 0.5 * Math.sin(t * 6) : 0);
        bl[i].setAttribute('x1', O[0]); bl[i].setAttribute('y1', O[1]); bl[i].setAttribute('x2', hc[0]); bl[i].setAttribute('y2', hc[1]); op(bl[i], on * 0.9);
      });
      op(tit, 1 - lin(t, 12, 13)); op(t1, lin(t, 14, 16) * (1 - lin(t, 24, 25))); op(t3, lin(t, 22, 24)); op(t2, lin(t, 25, 27));
    };
  }

  // ======================= 3. Collision theory =======================
  function collision(s) {
    const g = E('g', {}, s), X0 = 20, Y0 = 44, BW = 420, BH = 246, r = 9, N = 24, THR = 24000;
    E('rect', { x: X0, y: Y0, width: BW, height: BH, rx: 8, 'class': 'xbox' }, g);
    const rnd = rng(11), P = [];
    for (let i = 0; i < N; i++) { const sp = 60 + rnd() * 70, a = rnd() * TAU; P.push({ sp: sp, x0: rnd() * (BW - 2 * r), y0: rnd() * (BH - 2 * r), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, el: E('circle', { r: r, fill: i % 2 ? ORANGE : BLUE, 'class': 'xpart' }, g) }); }
    const fl = []; for (let i = 0; i < 14; i++) fl.push(E('circle', { r: 10, fill: 'none', 'stroke-width': 3 }, g));
    const ph = txt(g, X0 + 10, 34, '', 'xt xb', 'start'); txt(g, X0 + 4, 316, 'Lingkaran hijau: perlanggaran berkesan · kelabu: tidak berkesan', 'xm xs', 'start');
    const th = E('rect', { x: 484, y: 60, width: 22, height: 130, rx: 8, 'class': 'xbox' }, g), lv = E('rect', { x: 487, width: 16, rx: 6, fill: RED }, g);
    txt(g, 495, 214, 'Suhu', 'xm'); const c1 = txt(g, 450, 246, '', 'xt', 'start'), c2 = txt(g, 450, 272, '', 'xt', 'start');
    c1.setAttribute('x', 456); c2.setAttribute('x', 456); const c0 = txt(g, 456, 220, '', 'xm', 'start'); c0.setAttribute('y', 300);
    const f = (t) => (t < 12 ? 1 : t < 14 ? lerp(1, 1.6, (t - 12) / 2) : t < 24 ? 1.6 : t < 26 ? lerp(1.6, 1, (t - 24) / 2) : 1);
    const act = (i, t) => i < 12 || t >= 26.5, pos = (p, tau) => [X0 + r + tri(p.x0 + p.vx * tau, BW - 2 * r), Y0 + r + tri(p.y0 + p.vy * tau, BH - 2 * r)];
    let st = null;
    function reset() { st = { t: 0, tau: 0, cnt: [[0, 0], [0, 0], [0, 0]], inC: {}, ev: [] }; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) { const a = pos(P[i], 0), b = pos(P[j], 0); if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 2 * r) st.inC[i * 40 + j] = 1; } }
    function step(dt) {
      const t = st.t + dt, fv = f(t); st.tau += fv * dt; st.t = t; const ph2 = t < 12 ? 0 : t < 24 ? 1 : 2, ps = [];
      for (let i = 0; i < N; i++) ps.push(act(i, t) ? pos(P[i], st.tau) : null);
      for (let i = 0; i < N; i++) { if (!ps[i]) continue; for (let j = i + 1; j < N; j++) { if (!ps[j]) continue; const k = i * 40 + j, d = Math.hypot(ps[i][0] - ps[j][0], ps[i][1] - ps[j][1]);
        if (d < 2 * r) { if (!st.inC[k]) { st.inC[k] = 1; const eff = (P[i].sp * P[i].sp + P[j].sp * P[j].sp) * fv * fv >= THR; st.cnt[ph2][0]++; if (eff) st.cnt[ph2][1]++; st.ev.push({ t: t, x: (ps[i][0] + ps[j][0]) / 2, y: (ps[i][1] + ps[j][1]) / 2, eff: eff }); } } else st.inC[k] = 0; } }
      while (st.ev.length && t - st.ev[0].t > 1) st.ev.shift();
    }
    return function (t) {
      if (!st || t < st.t) reset(); while (st.t + 1 / 30 <= t) step(1 / 30);
      const tau = st.tau + f(t) * (t - st.t), p = t < 12 ? 0 : t < 24 ? 1 : 2, fv = f(t);
      P.forEach((o, i) => { if (!act(i, t)) { op(o.el, 0); return; } const q = pos(o, tau); at(o.el, q[0], q[1]); op(o.el, i < 12 ? 1 : lin(t, 26, 27)); });
      fl.forEach((e, i) => { const ev = st.ev[st.ev.length - 1 - i]; if (!ev || t - ev.t > 0.7 || t < ev.t) { op(e, 0); return; } const a = (t - ev.t) / 0.7; at(e, ev.x, ev.y); e.setAttribute('r', (10 + 14 * a).toFixed(1)); e.setAttribute('stroke', ev.eff ? '#1b8a5a' : '#8a96a8'); op(e, 1 - a); });
      ph.textContent = ['Fasa 1: suhu rendah', 'Fasa 2: suhu tinggi', 'Fasa 3: suhu rendah, kepekatan tinggi'][p];
      const h = 130 * clamp((fv - 0.6) / 1.2, 0.05, 1); lv.setAttribute('height', h.toFixed(1)); lv.setAttribute('y', (190 - h - 3).toFixed(1));
      c1.textContent = 'Perlanggaran: ' + st.cnt[p][0]; c2.textContent = 'Berkesan: ' + st.cnt[p][1]; c0.textContent = '';
    };
  }

  // ======================= 4. Catalyst and activation energy =======================
  function catalyst(s) {
    defs(s); const g = E('g', {}, s), base = 'M40 200 H110 C190 200 210 ', tail = ' 300 PK C390 PK 410 250 490 250 H560';
    const d1 = base + '60 300 60 C390 60 410 250 490 250 H560', d2 = base + '120 300 120 C390 120 410 250 490 250 H560';
    E('line', { x1: 40, y1: 300, x2: 560, y2: 300, 'class': 'xaxis' }, g); E('line', { x1: 40, y1: 300, x2: 40, y2: 40, 'class': 'xaxis' }, g);
    txt(g, 44, 34, 'Tenaga', 'xm', 'start'); txt(g, 560, 326, 'Koordinat tindak balas →', 'xm', 'end');
    const p1 = E('path', { d: d1, fill: 'none', stroke: RED, 'stroke-width': 4, 'stroke-linecap': 'round' }, g), p2 = E('path', { d: d2, fill: 'none', stroke: '#1b8a5a', 'stroke-width': 4, 'stroke-dasharray': '9 6', 'stroke-linecap': 'round' }, g);
    let L1 = 700, L2 = 700; try { L1 = p1.getTotalLength(); L2 = p2.getTotalLength(); } catch (e) { /* old browser */ }
    const tR = txt(g, 44, 226, 'Bahan tindak balas', 'xt', 'start'), tP = txt(g, 560, 278, 'Hasil', 'xt', 'end'), tC = txt(g, 48, 68, 'Laluan dengan mangkin', 'xt xb', 'start'); tC.style.fill = '#1b8a5a';
    const ea = E('line', { x1: 335, y1: 200, x2: 335, y2: 62, stroke: RED, 'stroke-width': 3, 'marker-start': 'url(#xar-red)', 'marker-end': 'url(#xar-red)' }, g), eaT = txt(g, 346, 140, 'Ea', 'xt xb', 'start'); eaT.style.fill = RED;
    const eb = E('line', { x1: 285, y1: 200, x2: 285, y2: 122, stroke: '#1b8a5a', 'stroke-width': 3, 'marker-start': 'url(#xar-grn)', 'marker-end': 'url(#xar-grn)' }, g), ebT = txt(g, 274, 170, "Ea'", 'xt xb', 'end'); ebT.style.fill = '#1b8a5a';
    const dh = E('line', { x1: 530, y1: 202, x2: 530, y2: 248, stroke: '#7a8aa0', 'stroke-width': 3, 'marker-start': 'url(#xar-ink)', 'marker-end': 'url(#xar-ink)' }, g), dhT = txt(g, 520, 232, 'ΔH', 'xt xb', 'end');
    const b1 = E('circle', { r: 10, fill: BLUE, stroke: '#fff', 'stroke-width': 2 }, g), b2 = E('circle', { r: 10, fill: '#1b8a5a', stroke: '#fff', 'stroke-width': 2 }, g), msg = txt(g, 300, 28, '', 'xt xb');
    const prog1 = (t) => (t < 6 ? 0 : t < 8.5 ? 0.38 * sm(t, 6, 8.5) : t < 10 ? 0.38 * (1 - sm(t, 8.5, 10)) : sm(t, 10, 15));
    const place = (b, p, d, L) => { let q; try { q = p.getPointAtLength(L * d); } catch (e) { q = { x: 40 + 520 * d, y: 200 }; } at(b, q.x, q.y - 12); };
    return function (t) {
      p1.setAttribute('stroke-dasharray', L1); p1.setAttribute('stroke-dashoffset', (L1 * (1 - sm(t, 1, 5))).toFixed(1));
      op(p2, lin(t, 18, 19)); p2.setAttribute('stroke-dasharray', '9 6'); op(tC, lin(t, 19, 21));
      op(tR, lin(t, 0, 1)); op(tP, lin(t, 4, 5)); op(ea, lin(t, 15, 16)); op(eaT, lin(t, 15, 16)); op(eb, lin(t, 20, 21)); op(ebT, lin(t, 20, 21)); op(dh, lin(t, 23, 24)); op(dhT, lin(t, 23, 24));
      place(b1, p1, prog1(t), L1); op(b1, t >= 5.5 && t < 16 ? 1 : lin(16, 0, 1) * (1 - lin(t, 16, 17)) * (t >= 16 ? 1 : 0));
      place(b2, p2, sm(t, 22, 27), L2); op(b2, t >= 21.5 ? 1 : 0);
      msg.textContent = t < 6 ? '' : t < 10 ? 'Tenaga tidak cukup: zarah berpatah balik' : t < 16 ? 'Tenaga ≥ Ea: tindak balas berlaku' : t < 22 ? '' : t < 28 ? 'Dengan mangkin: Ea lebih rendah' : '';
    };
  }

  // ======================= 5. Titration =======================
  function titration(s) {
    const g = E('g', {}, s), bx = 150, top = 36, pxm = 3;
    const pH = (v) => { if (v < 24.999) { const c = 0.1 * (25 - v) / (25 + v); return -Math.log10(Math.max(c, 1e-13)); } if (v < 25.001) return 7; const c = 0.1 * (v - 25) / (25 + v); return 14 + Math.log10(Math.max(c, 1e-13)); };
    const vt = (t) => { const k = [[6, 0], [20, 22], [28, 24.8], [31, 25.05], [40, 25.05]]; if (t <= 6) return 0; for (let i = 1; i < k.length; i++) if (t <= k[i][0]) return lerp(k[i - 1][1], k[i][1], (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return 25.05; };
    E('rect', { x: bx - 15, y: top, width: 30, height: 150, rx: 3, 'class': 'xbox' }, g);
    for (let i = 0; i <= 5; i++) { E('line', { x1: bx - 15, x2: bx - 8, y1: top + i * 30, y2: top + i * 30, 'class': 'xaxis' }, g); txt(g, bx - 20, top + i * 30 + 5, String(i * 10), 'xm xs', 'end'); }
    const liq = E('rect', { x: bx - 13, width: 26, fill: '#8fb8ee', opacity: 0.85 }, g);
    E('rect', { x: bx - 5, y: 188, width: 10, height: 12, 'class': 'xbox' }, g);
    txt(g, bx + 24, top + 20, 'NaOH', 'xt xb', 'start'); txt(g, bx + 24, top + 40, '0.10 mol dm⁻³', 'xm', 'start');
    const drop = E('ellipse', { cx: bx, rx: 4, ry: 6, fill: '#8fb8ee' }, g);
    E('path', { d: 'M' + (bx - 12) + ' 224 H' + (bx + 12) + ' L' + (bx + 62) + ' 318 H' + (bx - 62) + ' Z', 'class': 'xbox' }, g);
    const fl = E('path', { d: 'M' + (bx - 7) + ' 252 H' + (bx + 7) + ' L' + (bx + 58) + ' 316 H' + (bx - 58) + ' Z', fill: '#9cc7f0', opacity: 0.35 }, g), pk = E('path', { d: 'M' + (bx - 7) + ' 252 H' + (bx + 7) + ' L' + (bx + 58) + ' 316 H' + (bx - 58) + ' Z', fill: '#e8528d' }, g);
    const flT = txt(g, bx, 336, 'HCl + fenolftalein', 'xt xs'), gx = 345, gy = 252, gw = 210, gh = 165;
    E('line', { x1: gx, y1: gy, x2: gx + gw, y2: gy, 'class': 'xaxis' }, g); E('line', { x1: gx, y1: gy, x2: gx, y2: gy - gh, 'class': 'xaxis' }, g);
    txt(g, gx + gw, gy + 36, 'V(NaOH) / mL', 'xm xs', 'end'); txt(g, gx + 6, gy - gh - 4, 'pH', 'xm xs', 'start');
    [0, 7, 14].forEach((v) => { txt(g, gx - 5, gy - v * gh / 14 + 5, String(v), 'xm xs', 'end'); }); [0, 10, 20, 30].forEach((v) => { txt(g, gx + v * gw / 30, gy + 17, String(v), 'xm xs'); });
    E('line', { x1: gx, x2: gx + gw, y1: gy - 7 * gh / 14, y2: gy - 7 * gh / 14, stroke: '#7a8aa0', 'stroke-dasharray': '4 4' }, g);
    const curve = E('path', { fill: 'none', stroke: RED, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g), dot = E('circle', { r: 6, fill: RED, stroke: '#fff', 'stroke-width': 2 }, g);
    const rv = txt(g, gx, 24, '', 'xt xb', 'start'), rp = txt(g, gx, 46, '', 'xt', 'start'), ep = txt(g, gx + 25 * gw / 30 - 10, gy - 7 * gh / 14 + 22, 'takat akhir', 'xt xs', 'end');
    const k1 = txt(g, 330, 297, 'M₁V₁ / M₂V₂ = a / b   (a : b = 1 : 1)', 'xt xs', 'start'), k2 = txt(g, 330, 320, 'M = 0.10 × 25.0 ÷ 25.0 = 0.10 mol dm⁻³', 'xt xs xb', 'start');
    [k1, k2].forEach((e) => e.setAttribute('x', 318)); k1.setAttribute('y', 312); k2.setAttribute('y', 332);
    return function (t) {
      const v = vt(t), my = top + pxm * v; liq.setAttribute('y', my.toFixed(1)); liq.setAttribute('height', (190 - my).toFixed(1));
      const adding = t > 6 && t < 31.5, rate = t < 20 ? 3.2 : 1.4, ph = (t * rate) % 1; drop.setAttribute('cy', (206 + 62 * ph * ph).toFixed(1)); op(drop, adding ? 1 : 0);
      op(fl, lin(t, 0, 2)); const pink = sm(v, 24.97, 25.05) * 0.8; op(pk, pink);
      const n = Math.max(2, Math.ceil(v / 0.25)); let d = ''; for (let i = 0; i <= n; i++) { const x = (i === n ? v : Math.min(v, i * 0.25 + (i * 0.25 > 24.2 && i * 0.25 < 26 ? 0 : 0))); const px = gx + x * gw / 30, py = gy - clamp(pH(x), 0, 14) * gh / 14; d += (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1); }
      if (v > 24.9) { for (let x = 24.9; x <= v; x += 0.02) d += 'L' + (gx + x * gw / 30).toFixed(1) + ' ' + (gy - clamp(pH(x), 0, 14) * gh / 14).toFixed(1); }
      curve.setAttribute('d', d); const cx2 = gx + v * gw / 30, cy2 = gy - clamp(pH(v), 0, 14) * gh / 14; at(dot, cx2, cy2); op(dot, t >= 6 ? 1 : 0);
      rv.textContent = 'V(NaOH) = ' + v.toFixed(2) + ' mL'; rp.textContent = 'pH = ' + pH(v).toFixed(1);
      op(ep, lin(t, 30, 31)); op(k1, lin(t, 34, 36)); op(k2, lin(t, 37, 39));
      flT.textContent = pink > 0.4 ? 'merah jambu: takat akhir' : 'HCl + fenolftalein';
    };
  }

  // ======================= 6. States of matter and heating curve =======================
  function states(s) {
    const g = E('g', {}, s), N = 20, rnd = rng(5), P = [];
    E('path', { d: 'M40 56 V290 H330 V56', fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, g);
    for (let i = 0; i < N; i++) { const sp = 60 + rnd() * 60, a = rnd() * TAU; P.push({ lx: 110 + 32 * (i % 5), ly: 170 + 30 * Math.floor(i / 5), qx: 65 + (i % 7) * 38 + (rnd() - 0.5) * 14, qy: 222 + Math.floor(i / 7) * 28 + (rnd() - 0.5) * 8, x0: rnd() * 250, y0: rnd() * 210, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, ph: rnd() * TAU, el: E('circle', { r: 8, fill: BLUE, 'class': 'xpart' }, g) }); }
    const fire = txt(g, 185, 322, '🔥', 'xt'); fire.setAttribute('style', 'font-size:24px');
    const lab = txt(g, 40, 38, '', 'xt xb', 'start');
    const gx = 376, gy = 252, gw = 200, gh = 190;
    E('line', { x1: gx, y1: gy, x2: gx + gw, y2: gy, 'class': 'xaxis' }, g); E('line', { x1: gx, y1: gy, x2: gx, y2: gy - gh, 'class': 'xaxis' }, g);
    txt(g, gx + 4, gy - gh - 8, 'Suhu', 'xm xs', 'start'); txt(g, gx + gw, gy + 22, 'Masa pemanasan →', 'xm xs', 'end');
    const T = [[0, 0.06], [6, 0.3], [10, 0.3], [15, 0.62], [19, 0.62], [30, 0.98]], temp = (t) => { for (let i = 1; i < T.length; i++) if (t <= T[i][0]) return lerp(T[i - 1][1], T[i][1], (t - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T[T.length - 1][1]; };
    const gX = (t) => gx + t / 30 * gw, gY = (v) => gy - v * gh;
    const curve = E('path', { fill: 'none', stroke: RED, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g), dot = E('circle', { r: 6, fill: RED, stroke: '#fff', 'stroke-width': 2 }, g);
    const m1 = txt(g, gX(8), gY(0.3) - 10, 'takat lebur', 'xt xs'), m2 = txt(g, gX(17), gY(0.62) - 10, 'takat didih', 'xt xs');
    return function (t) {
      const m = sm(t, 6, 10), gs = sm(t, 15, 19), heat = lin(t, 0, 30);
      P.forEach((o) => {
        const jit = (1 - m) * (1.5 + 3 * lin(t, 0, 6)) * Math.sin(t * 9 + o.ph), wob = m * 7 * (0.5 + 0.5 * lin(t, 10, 15));
        let x = lerp(o.lx + jit, o.qx + wob * Math.sin(t * 2.1 + o.ph), m), y = lerp(o.ly + jit * Math.cos(o.ph), o.qy + wob * Math.cos(t * 1.7 + o.ph), m);
        const gx2 = 48 + tri(o.x0 + o.vx * t, 274), gy2 = 64 + tri(o.y0 + o.vy * t, 218); x = lerp(x, gx2, gs); y = lerp(y, gy2, gs); at(o.el, x, y);
      });
      lab.textContent = t < 6 ? 'Pepejal (dipanaskan)' : t < 10 ? 'Peleburan' : t < 15 ? 'Cecair' : t < 19 ? 'Pendidihan' : 'Gas';
      let d = ''; for (let x = 0; x <= t + 0.001; x += 0.5) d += (x ? 'L' : 'M') + gX(x).toFixed(1) + ' ' + gY(temp(x)).toFixed(1); d += 'L' + gX(t).toFixed(1) + ' ' + gY(temp(t)).toFixed(1);
      curve.setAttribute('d', d); at(dot, gX(t), gY(temp(t))); op(m1, lin(t, 7, 8)); op(m2, lin(t, 16, 17)); op(fire, 0.75 + 0.25 * Math.sin(t * 9) + (heat > 1 ? 0 : 0));
    };
  }

  // ---------- catalogue ----------
  const EXP = [
    { id: 'states', nodes: ['b2n2'], ch: 2, icon: '🌡️', dur: 30, build: states, en: 'States of matter and the heating curve', ms: 'Keadaan jirim dan lengkung pemanasan',
      caps: [[0, 'Pepejal: zarah tersusun rapat dan teratur, hanya bergetar pada kedudukan tetap.'], [6, 'Takat lebur: haba digunakan untuk mengatasi daya tarikan antara zarah, maka suhu tidak berubah.'], [10, 'Cecair: zarah masih rapat tetapi tersusun tidak teratur dan boleh bergerak antara satu sama lain.'], [15, 'Takat didih: haba mengatasi daya tarikan antara zarah sepenuhnya, suhu kekal malar.'], [19, 'Gas: zarah sangat berjauhan, bergerak bebas dan laju ke semua arah.'], [26, 'Tenaga kinetik zarah bertambah apabila suhu naik. Semasa perubahan keadaan, tenaga haba menukar susunan zarah, bukan suhu.']],
      q: { q: 'Semasa takat lebur, suhu tidak berubah walaupun pemanasan diteruskan. Mengapa?', o: ['Zarah berhenti bergerak', 'Tenaga haba digunakan untuk mengatasi daya tarikan antara zarah', 'Haba hilang ke persekitaran sepenuhnya'], a: 1, e: 'Tenaga haba diserap untuk melemahkan daya tarikan antara zarah, bukan untuk menambah tenaga kinetik purata zarah.' } },
    { id: 'ionic', nodes: ['b5n2'], ch: 5, icon: '🧂', dur: 32, build: ionic, en: 'Electron transfer: the ionic bond (NaCl)', ms: 'Pemindahan elektron: ikatan ion (NaCl)',
      caps: [[0, 'Atom natrium (2.8.1) mempunyai 1 elektron valens. Atom klorin (2.8.7) mempunyai 7 elektron valens.'], [4, 'Kedua-dua atom saling mendekati.'], [8, 'Natrium mahu melepaskan 1 elektron untuk mencapai susunan oktet. Klorin memerlukan 1 elektron untuk melengkapkan oktet.'], [12, 'Satu elektron dipindahkan daripada atom natrium kepada atom klorin.'], [18, 'Natrium menjadi ion Na⁺ (2.8) yang bercas positif. Klorin menjadi ion Cl⁻ (2.8.8) yang bercas negatif.'], [22, 'Ion positif dan ion negatif saling menarik melalui daya tarikan elektrostatik yang kuat.'], [28, 'Daya tarikan ini ialah ikatan ion. Sebatian yang terbentuk ialah natrium klorida, NaCl.']],
      q: { q: 'Apakah yang berlaku kepada atom natrium apabila ia membentuk ion Na⁺?', o: ['Menerima satu elektron', 'Berkongsi satu elektron', 'Menderma satu elektron'], a: 2, e: 'Atom natrium menderma 1 elektron valens supaya mencapai susunan oktet 2.8 dan menjadi ion positif.' } },
    { id: 'covalent', nodes: ['b5n3'], ch: 5, icon: '💧', dur: 30, build: covalent, en: 'Electron sharing: the covalent bond (H₂O)', ms: 'Perkongsian elektron: ikatan kovalen (H₂O)',
      caps: [[0, 'Atom oksigen mempunyai 6 elektron valens dan memerlukan 2 lagi untuk mencapai oktet. Setiap atom hidrogen mempunyai 1 elektron dan memerlukan 1 lagi untuk duplet.'], [5, 'Dua atom hidrogen mendekati atom oksigen.'], [13, 'Setiap atom hidrogen berkongsi 1 elektronnya dengan oksigen. Terbentuk pasangan elektron yang dikongsi.'], [19, 'Setiap pasangan dikongsi ialah satu ikatan kovalen tunggal, ditunjukkan sebagai satu garis.'], [22, 'Oksigen masih mempunyai 2 pasangan elektron bebas yang tidak terlibat dalam ikatan.'], [25, 'Oksigen mencapai susunan oktet (8 elektron) dan setiap hidrogen mencapai duplet (2 elektron).']],
      q: { q: 'Bagaimanakah atom oksigen mencapai susunan oktet dalam molekul H₂O?', o: ['Berkongsi pasangan elektron dengan dua atom hidrogen', 'Menderma dua elektron kepada hidrogen', 'Menerima enam elektron daripada hidrogen'], a: 0, e: 'Atom bukan logam berikatan kovalen dengan berkongsi elektron. Dua pasangan dikongsi dengan dua atom H melengkapkan oktet oksigen.' } },
    { id: 'titration', nodes: ['b6n4'], ch: 6, icon: '🧪', dur: 40, build: titration, en: 'Acid–alkali titration', ms: 'Pentitratan asid–alkali',
      caps: [[0, 'Pipetkan 25.0 mL asid hidroklorik ke dalam kelalang kon dan tambah beberapa titis fenolftalein. Larutan tidak berwarna.'], [6, 'Tambahkan natrium hidroksida daripada buret. pH meningkat perlahan-lahan kerana asid dineutralkan.'], [20, 'Menghampiri takat akhir, tambah alkali setitik demi setitik sambil menggoyang kelalang.'], [28, 'pH meningkat dengan sangat cepat di sekitar takat kesetaraan.'], [31, 'Takat akhir: satu titisan lebihan alkali menukar warna kepada merah jambu yang kekal. Hentikan pentitratan dan catat bacaan buret.'], [34, 'Gunakan isi padu pada takat akhir untuk mengira kepekatan: M₁V₁ / M₂V₂ = a / b. Untuk HCl dan NaOH, a : b = 1 : 1.']],
      q: { q: 'Apakah yang ditunjukkan oleh warna merah jambu yang kekal bagi fenolftalein dalam pentitratan asid dengan alkali?', o: ['Asid belum dineutralkan', 'Takat akhir telah dicapai', 'Alkali belum ditambah'], a: 1, e: 'Fenolftalein berubah kepada merah jambu dalam keadaan beralkali. Perubahan warna yang kekal menandakan neutralisasi lengkap (takat akhir).' } },
    { id: 'collision', nodes: ['b7n5'], ch: 7, icon: '💥', dur: 36, build: collision, en: 'Collision theory', ms: 'Teori perlanggaran',
      caps: [[0, 'Zarah bergerak sentiasa dan berlanggar. Hanya perlanggaran dengan tenaga ≥ tenaga pengaktifan (Ea) menghasilkan tindak balas. Ini ialah perlanggaran berkesan.'], [6, 'Pada suhu rendah, kebanyakan perlanggaran tidak berkesan (lingkaran kelabu). Sedikit yang berkesan (lingkaran hijau).'], [12, 'Suhu dinaikkan: zarah bergerak lebih laju dan lebih banyak zarah mempunyai tenaga ≥ Ea.'], [16, 'Frekuensi perlanggaran dan peratusan perlanggaran berkesan bertambah, maka kadar tindak balas meningkat.'], [24, 'Suhu kembali rendah tetapi kepekatan ditingkatkan: lebih banyak zarah dalam isi padu yang sama.'], [28, 'Frekuensi perlanggaran bertambah, maka frekuensi perlanggaran berkesan juga bertambah dan kadar tindak balas meningkat.']],
      q: { q: 'Mengapakah kadar tindak balas meningkat apabila suhu dinaikkan?', o: ['Tenaga pengaktifan berkurang', 'Zarah menjadi lebih besar', 'Lebih banyak zarah mempunyai tenaga ≥ Ea, maka perlanggaran berkesan bertambah'], a: 2, e: 'Kenaikan suhu menambah tenaga kinetik zarah. Frekuensi perlanggaran berkesan bertambah, maka kadar tindak balas meningkat. Ea tidak berubah.' } },
    { id: 'catalyst', nodes: ['b7n4', 'b7n5'], ch: 7, icon: '⛰️', dur: 30, build: catalyst, en: 'Catalysts and activation energy', ms: 'Mangkin dan tenaga pengaktifan',
      caps: [[0, 'Lengkung profil tenaga: bahan tindak balas mesti melepasi puncak tenaga sebelum membentuk hasil.'], [6, 'Zarah yang tenaganya kurang daripada Ea tidak dapat melepasi puncak dan berpatah balik.'], [10, 'Zarah yang tenaganya ≥ Ea melepasi puncak dan menghasilkan hasil tindak balas.'], [15, 'Tinggi puncak daripada aras bahan tindak balas ialah tenaga pengaktifan, Ea.'], [18, 'Mangkin menyediakan laluan alternatif dengan tenaga pengaktifan yang lebih rendah, Ea′.'], [22, 'Lebih banyak zarah mempunyai tenaga ≥ Ea′, maka lebih banyak perlanggaran berkesan dan kadar tindak balas meningkat.'], [26, 'Mangkin tidak mengubah ΔH dan tidak mengubah kuantiti hasil, hanya kadar tindak balas.']],
      q: { q: 'Bagaimanakah mangkin meningkatkan kadar tindak balas?', o: ['Menaikkan suhu campuran', 'Mengubah nilai ΔH tindak balas', 'Menyediakan laluan dengan tenaga pengaktifan yang lebih rendah'], a: 2, e: 'Mangkin menurunkan Ea melalui laluan alternatif. Ia tidak mengubah ΔH atau jumlah hasil.' } }
  ];

  // ---------- player ----------
  let raf = 0, pl = null;
  // Recorded narration (optional): audio/manifest.json + audio/<id>/<n>.mp3, made by tools/make-voice.py.
  let manifest;
  function loadManifest(cb) {
    if (manifest !== undefined) return cb(manifest);
    manifest = null;
    try { fetch('audio/manifest.json', { cache: 'no-cache' }).then((x) => (x.ok ? x.json() : null)).then((j) => { manifest = j && j.items ? j : null; cb(manifest); }).catch(() => cb(null)); } catch (e) { cb(null); }
  }
  const voiceOn = () => { try { return localStorage.getItem('kimiaT4:voice') !== 'off'; } catch (e) { return true; } };
  const capIdx = (x, t) => { let ci = 0; x.caps.forEach((c, i) => { if (c[0] <= t + 0.001) ci = i; }); return ci; };
  function hasVoice() { return !!(pl && pl.voice && manifest && manifest.items && manifest.items[pl.x.id]); }
  function killAudio() { if (pl && pl.aud) { try { pl.aud.pause(); } catch (e) { /* ignore */ } pl.aud = null; } }
  function voiceReset() { killAudio(); if (pl) pl.vi = -1; }
  function voiceStep() {
    if (!hasVoice()) return; const x = pl.x, cur = pl.aud;
    if (cur && !cur.ended && !cur.error && pl.vi >= 0) { const nt = pl.vi + 1 < x.caps.length ? x.caps[pl.vi + 1][0] : x.dur; if (pl.t >= nt - 0.001) pl.t = nt - 0.002; }
    const ci = capIdx(x, pl.t);
    if (pl.vi !== ci && voiceOn()) {
      pl.vi = ci; killAudio();
      const a = new Audio('audio/' + x.id + '/' + ci + '.mp3'); a.playbackRate = pl.speed; pl.aud = a;
      a.addEventListener('error', () => { if (pl && pl.aud === a) pl.aud = null; });
      try { const pr = a.play(); if (pr && pr.catch) pr.catch(() => { if (pl && pl.aud === a) pl.aud = null; }); } catch (e) { pl.aud = null; }
    }
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; killAudio(); pl = null; }
  window.addEventListener('hashchange', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden && pl && pl.playing) setPlay(false); });
  const fmt = (n) => Math.floor(n / 60) + ':' + ('0' + Math.floor(n % 60)).slice(-2);
  const title = (e) => e[L()] || e.en;
  const ex = () => { const s = S(); s.ex = s.ex || {}; s.ex.done = s.ex.done || {}; s.ex.q = s.ex.q || {}; return s.ex; };

  function card(x, e) { return '<a class="card cta" href="#/explain/' + x.id + '"><div class="ctaic" style="--ac:#2f4a82">' + x.icon + '</div><div class="grow"><b>' + esc(title(x)) + '</b><small>' + fmt(x.dur) + ' · ' + r('chapter') + ' ' + x.ch + (e.done[x.id] ? ' · ✅ ' + r('watched') : '') + '</small></div></a>'; }
  function hub() {
    stop(); K().setNav('learn'); const e = ex();
    const body = C().chapters.map((ch) => { const l = EXP.filter((x) => x.ch === ch.no); return l.length ? '<h2>' + r('chapter') + ' ' + ch.no + ' · ' + esc(ch.title) + '</h2>' + l.map((x) => card(x, e)).join('') : ''; }).join('');
    K().view().innerHTML = K().topbar(r('title'), '#/') + '<div class="pad"><p class="muted">' + r('desc') + '</p>' + body + '<p class="muted"><small>' + r('note') + '</small></p></div>';
  }
  // placement helpers used by the chapter page, topic page and wrong-answer feedback
  function nodeCards(nodeId) {
    const l = EXP.filter((x) => x.nodes && x.nodes.indexOf(nodeId) >= 0); if (!l.length) return ''; const e = ex();
    return '<div class="xnode"><b>🎬 ' + r('animTitle') + '</b>' + l.map((x) => card(x, e)).join('') + '</div>';
  }
  function chapterCards(chId) {
    const ch = C().chapters.find((c) => c.id === chId), l = ch ? EXP.filter((x) => x.ch === ch.no) : []; if (!l.length) return ''; const e = ex();
    return '<details class="card xchap"><summary>🎬 ' + r('animTitle') + ' (' + l.length + ')</summary>' + l.map((x) => card(x, e)).join('') + '</details>';
  }
  function hint(qid) {
    const n = /^(b\d+n\d+)/.exec(qid || ''); if (!n) return ''; const x = EXP.find((y) => y.nodes && y.nodes.indexOf(n[1]) >= 0); if (!x) return '';
    return '<a class="xhint" href="#/explain/' + x.id + '">🎬 ' + r('relatedAnim') + ': ' + esc(title(x)) + ' ›</a>';
  }
  function homeCard() {
    return '<a class="card cta" href="#/explain"><div class="ctaic" style="--ac:#1f7a7a">🎬</div><div class="grow"><b>' + r('title') + '</b><small>' + r('desc') + '</small></div></a>';
  }
  function play(id) {
    stop(); const x = EXP.find((e) => e.id === id); if (!x) return hub(); K().setNav('learn'); const e = ex();
    K().view().innerHTML = K().topbar(title(x), '#/explain') + '<div class="pad xwrap"><svg id="xsvg" viewBox="0 0 600 340" role="img" aria-label="' + esc(title(x)) + '" preserveAspectRatio="xMidYMid meet"></svg>' +
      '<div class="xctl"><button class="xbtn" id="xplay" data-x="play" aria-label="' + r('play') + '">▶</button><button class="xbtn ghost" data-x="replay" aria-label="' + r('replay') + '">↺</button><input type="range" id="xseek" min="0" max="' + (x.dur * 20) + '" value="0" aria-label="' + r('min') + '"><span class="xtime" id="xtime">0:00</span></div>' +
      '<div class="xspd"><span>' + r('speed') + '</span><div class="seg" role="group">' + [0.5, 1, 1.5].map((v) => '<button data-x="spd" data-v="' + v + '" class="' + (v === 1 ? 'on' : '') + '">' + v + '×</button>').join('') + '</div></div>' +
      '<div class="card xcap" id="xcap" aria-live="polite" lang="ms"></div>' +
      '<h2>' + r('steps') + '</h2><ol class="xsteps" lang="ms">' + x.caps.map((c, i) => '<li><button data-x="seek" data-t="' + c[0] + '" id="xs' + i + '"><b>' + fmt(c[0]) + '</b> ' + esc(c[1]) + '</button></li>').join('') + '</ol>' +
      '<div class="card xq" lang="ms"><b>' + r('check') + '</b><p>' + esc(x.q.q) + '</p>' + x.q.o.map((o, i) => '<button class="opt" data-x="ans" data-i="' + i + '">' + esc(o) + '</button>').join('') + '<div id="xres"></div></div><p class="muted"><small>' + r('note') + '</small></p></div>';
    const svg = document.getElementById('xsvg'), upd = x.build(svg);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    pl = { x: x, upd: upd, t: 0, playing: false, last: 0, speed: 1, fin: !!e.done[x.id], voice: false, aud: null, vi: -1 };
    const mine = pl; loadManifest((m) => { if (pl !== mine || !m || !m.items[x.id]) return; pl.voice = true; const ctl = document.querySelector('.xctl'); if (ctl && !document.getElementById('xvoice')) { const v = document.createElement('button'); v.id = 'xvoice'; v.className = 'xbtn ghost'; v.setAttribute('data-x', 'voice'); ctl.insertBefore(v, document.getElementById('xseek')); voiceBtn(); } });
    render(); if (!reduce) setPlay(true); else { const c = document.getElementById('xcap'); if (c) c.insertAdjacentHTML('beforeend', '<p class="muted"><small>' + r('noMotion') + '</small></p>'); }
  }
  function render() {
    if (!pl) return; const x = pl.x, t = pl.t; try { pl.upd(t); } catch (e) { /* keep UI alive */ }
    let ci = 0; x.caps.forEach((c, i) => { if (c[0] <= t + 0.001) ci = i; });
    const cap = document.getElementById('xcap'); if (cap && cap.dataset.i !== String(ci)) { cap.dataset.i = ci; cap.innerHTML = '<span class="xn">' + (ci + 1) + '/' + x.caps.length + '</span> ' + esc(x.caps[ci][1]); }
    x.caps.forEach((c, i) => { const b = document.getElementById('xs' + i); if (b) b.classList.toggle('on', i === ci); });
    const sk = document.getElementById('xseek'); if (sk && document.activeElement !== sk) sk.value = Math.round(t * 20); if (sk) sk.setAttribute('aria-valuetext', fmt(t) + ' / ' + fmt(x.dur));
    const tm = document.getElementById('xtime'); if (tm) tm.textContent = fmt(t) + ' / ' + fmt(x.dur);
  }
  function voiceBtn() { const b = document.getElementById('xvoice'); if (!b) return; const on = voiceOn(); b.textContent = on ? '🔊' : '🔇'; b.setAttribute('aria-label', r(on ? 'voiceOn' : 'voiceOff')); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  function setPlay(on) {
    if (!pl) return; if (on && pl.t >= pl.x.dur - 0.01) pl.t = 0; pl.playing = on; const b = document.getElementById('xplay'); if (b) { b.textContent = on ? '⏸' : '▶'; b.setAttribute('aria-label', r(on ? 'pause' : 'play')); }
    if (on) { pl.last = performance.now(); if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); if (pl.aud && pl.aud.paused && !pl.aud.ended && voiceOn()) { try { pl.aud.play().catch(() => {}); } catch (e) { /* ignore */ } } }
    else if (pl.aud) { try { pl.aud.pause(); } catch (e) { /* ignore */ } }
  }
  function loop(ts) {
    if (!pl || !pl.playing) return; const dt = Math.min(0.1, (ts - pl.last) / 1000) * pl.speed; pl.last = ts; pl.t += dt; voiceStep();
    if (pl.t >= pl.x.dur) { pl.t = pl.x.dur; render(); setPlay(false); finish(); return; }
    render(); raf = requestAnimationFrame(loop);
  }
  function finish() {
    const e = ex(), id = pl.x.id; if (e.done[id]) return; e.done[id] = 1; const lv = C().addXP(5); C().touchStreak(); C().save(); K().toast('🎬 ' + r('finished') + ' +5 ' + r('xp'));
  }
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-x]'); if (!b || !pl) return; const a = b.dataset.x;
    if (a === 'play') setPlay(!pl.playing);
    else if (a === 'replay') { pl.t = 0; voiceReset(); render(); setPlay(true); }
    else if (a === 'seek') { pl.t = +b.dataset.t; voiceReset(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); setPlay(true); }
    else if (a === 'voice') { try { localStorage.setItem('kimiaT4:voice', voiceOn() ? 'off' : 'on'); } catch (e2) { /* ignore */ } if (!voiceOn()) killAudio(); else pl.vi = -1; voiceBtn(); }
    else if (a === 'spd') { pl.speed = +b.dataset.v; if (pl.aud) pl.aud.playbackRate = pl.speed; document.querySelectorAll('[data-x="spd"]').forEach((e2) => e2.classList.toggle('on', e2 === b)); }
    else if (a === 'ans') {
      const q = pl.x.q, i = +b.dataset.i, ok = i === q.a, res = document.getElementById('xres'); if (res.dataset.done) return; res.dataset.done = '1';
      document.querySelectorAll('.xq .opt').forEach((o, k) => { o.disabled = true; if (k === q.a) o.classList.add('ok'); else if (k === i) o.classList.add('bad'); });
      const e = ex(); let xp = 0; if (ok && !e.q[pl.x.id]) { e.q[pl.x.id] = 1; C().addXP(5); xp = 5; C().save(); }
      res.innerHTML = '<div class="fb ' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? '✅ ' + r('right') + (xp ? ' +' + xp + ' ' + r('xp') : '') : '❌ ' + r('wrong')) + '</b><p>' + esc(q.e) + '</p></div>';
    }
  });
  document.addEventListener('input', (ev) => { if (ev.target && ev.target.id === 'xseek' && pl) { pl.t = ev.target.value / 20; setPlay(false); voiceReset(); render(); } });

  const kit = { E: E, clamp: clamp, lin: lin, sm: sm, lerp: lerp, op: op, at: at, txt: txt, tri: tri, rng: rng, defs: defs, BLUE: BLUE, GREEN: GREEN, ORANGE: ORANGE, RED: RED, GOLD: GOLD, TAU: TAU,
    ball: function (g, r2, fill, label) { const gg = E('g', {}, g), c = E('circle', { r: r2, fill: fill, 'class': 'xpart' }, gg), tt = label ? E('text', { 'class': 'xnuc', y: 5, 'text-anchor': 'middle', 'font-size': r2 < 12 ? 11 : 14 }, gg, label) : null; return { g: gg, c: c, t: tt, mv: function (x, y) { gg.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); }, op: function (v) { op(gg, v); }, set: function (lab) { if (tt) tt.textContent = lab; } }; },
    arrow: function (g, x1, y1, x2, y2, col, w) { const m = col === GREEN ? 'xar-grn' : col === RED ? 'xar-red' : 'xar-ink'; return E('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col || '#7a8aa0', 'stroke-width': w || 3, 'marker-end': 'url(#' + m + ')' }, g); },
    line: function (g, x1, y1, x2, y2, col, w, dash) { const a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col || 'var(--ink)', 'stroke-width': w || 2, 'stroke-linecap': 'round' }; if (dash) a['stroke-dasharray'] = dash; return E('line', a, g); },
    rect: function (g, x, y, w, h, cls, fill) { const a = { x: x, y: y, width: w, height: h, rx: 6, 'class': cls || 'xbox' }; if (fill) a.fill = fill; return E('rect', a, g); },
    poly: function (fn, t0, t1, n) { let d = ''; for (let i = 0; i <= n; i++) { const x = lerp(t0, t1, i / n), p = fn(x); d += (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); } return d; },
    fmt: fmt, esc: esc };
  const addList = (list) => { list.forEach((x) => EXP.push(x)); };
  window.Explain = { hub, play, homeCard, nodeCards, chapterCards, hint, stop, list: EXP, kit: kit, register: addList, strings: R };
})();
