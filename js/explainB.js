// Animated explainers, batch B: Bab 2 (matter and atoms), Bab 3 (mole), Bab 4 (periodic table). Pure functions of time t.
(function () {
  'use strict';
  const X = window.Explain, k = X.kit, E = k.E, lin = k.lin, sm = k.sm, lerp = k.lerp, op = k.op, at = k.at, txt = k.txt, tri = k.tri, TAU = k.TAU;
  const BLUE = k.BLUE, GREEN = k.GREEN, ORANGE = k.ORANGE, RED = k.RED, GOLD = k.GOLD, GREY = '#8a96a8';
  const tr = (e, x, y) => e.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
  const el = (g) => E('circle', { r: 4.2, 'class': 'xe' }, g);
  const ring = (g, r) => E('circle', { r: r, 'class': 'xring' }, g);
  // protons (red) and neutrons (grey) packed in a cluster; returns a <g>
  function cluster(g, np, nn) {
    const gg = E('g', {}, g), n = np + nn;
    for (let i = 0; i < n; i++) { const isP = Math.floor((i + 1) * np / n) > Math.floor(i * np / n), rad = 6.2 * Math.sqrt(i) * 1.12, a = i * 2.4; E('circle', { cx: (rad * Math.cos(a)).toFixed(1), cy: (rad * Math.sin(a)).toFixed(1), r: 6.4, fill: isP ? RED : GREY, stroke: '#fff', 'stroke-width': 1 }, gg); }
    return gg;
  }
  // shells with electrons orbiting; returns update(cx, cy, t)
  function shells(g, radii, counts) {
    const rs = radii.map((r) => ring(g, r)), es = []; counts.forEach((n, kk) => { for (let j = 0; j < n; j++) es.push({ k: kk, j: j, n: n, e: el(g) }); });
    return function (cx, cy, t, spin) { rs.forEach((c) => at(c, cx, cy)); es.forEach((o) => { const a = (o.j / o.n) * TAU - Math.PI / 2 + o.k * 0.6 + t * (spin || 0.35) * (o.k % 2 ? 1 : -1); at(o.e, cx + radii[o.k] * Math.cos(a), cy + radii[o.k] * Math.sin(a)); }); };
  }

  // ---------- Bab 2: atomic models ----------
  function atommodels(s) {
    const g = E('g', {}, s), cx = 300, cy = 178, names = ['Dalton', 'Thomson', 'Rutherford', 'Bohr'];
    const tl = names.map((n, i) => txt(g, 75 + i * 150, 30, n, 'xt xs'));
    const gD = E('g', {}, g), gT = E('g', {}, g), gR = E('g', {}, g), gB = E('g', {}, g), sub = txt(g, 300, 322, '', 'xt xs');
    E('circle', { cx: cx, cy: cy, r: 78, fill: '#9aa7b8', stroke: 'var(--ink)', 'stroke-width': 2 }, gD); txt(gD, cx, cy + 5, 'sfera pepejal', 'xnuc');
    E('circle', { cx: cx, cy: cy, r: 82, fill: '#f2a9a0', stroke: RED, 'stroke-width': 2 }, gT); txt(gT, cx, cy + 108, 'cas positif', 'xm xs');
    const eT = []; for (let i = 0; i < 9; i++) { const a = i * 2.4, rr = 18 + 50 * Math.sqrt((i + 1) / 9) * 0.95; eT.push({ x: cx + rr * Math.cos(a), y: cy + rr * Math.sin(a), e: el(gT), p: i }); }
    const NX = 400, NY = 178; E('circle', { cx: NX, cy: NY, r: 10, fill: RED }, gR); txt(gR, NX, NY - 20, 'nukleus', 'xt xs');
    const al = [-110, -78, -50, -24, 0, 20, 58, 92].map((b, i) => { const p = E('path', { fill: 'none', stroke: GOLD, 'stroke-width': 2, opacity: 0.6 }, gR); const d = E('circle', { r: 5, fill: '#c28a00' }, gR); return { b: b, p: p, d: d, i: i }; });
    const path = (b, u) => { const dev = Math.abs(b) < 30 ? (b === 0 ? 180 : (Math.abs(b) < 24 ? 62 : 32)) : 0, sg = b < 0 ? -1 : 1, T = dev ? [NX - (b === 0 ? 24 : 18 + Math.abs(b) * 0.3), NY + b * 0.8] : [NX, NY + b]; if (u < 0.5) return [lerp(40, T[0], u * 2), lerp(NY + b, T[1], u * 2)]; const f = (u - 0.5) * 2, th = dev * Math.PI / 180; return [T[0] + Math.cos(th) * 300 * f, T[1] + sg * Math.sin(th) * 300 * f]; };
    const tx = txt(gR, 300, 304, '', 'xm xs'); tx.setAttribute('opacity', 0);
    const nuB = cluster(gB, 4, 4), upB = shells(gB, [40, 66], [2, 4]); txt(gB, cx, cy + 100, 'petala berkuantum', 'xm xs'); txt(gB, cx, cy - 92, 'neutron (Chadwick, 1932)', 'xm xs');
    return function (t) {
      const a = (x0, x1, y0, y1) => lin(t, x0, x0 + 1) * (1 - lin(t, y0, y1));
      const oD = 1 - lin(t, 7.5, 8.5), oT = lin(t, 7.5, 8.5) * (1 - lin(t, 15.5, 16.5)), oR = lin(t, 15.5, 16.5) * (1 - lin(t, 26.5, 27.5)), oB = lin(t, 26.5, 27.5);
      op(gD, oD); op(gT, oT); op(gR, oR); op(gB, oB); tl.forEach((e, i) => op(e, [oD, oT, oR, oB][i] > 0.5 ? 1 : 0.4));
      eT.forEach((o) => at(o.e, o.x + 3 * Math.sin(t * 2.2 + o.p), o.y + 3 * Math.cos(t * 1.9 + o.p)));
      al.forEach((o) => { const u = lin(t, 17 + o.i * 0.7, 21.5 + o.i * 0.7), P = path(o.b, u); at(o.d, P[0], P[1]); op(o.d, u > 0 && u < 1 ? 1 : (u >= 1 ? 0 : 0)); o.p.setAttribute('d', u > 0 ? k.poly((x) => path(o.b, x), 0, u, 22) : ''); });
      const lab = lin(t, 24, 25); tx.setAttribute('opacity', lab); tx.textContent = 'Kebanyakan menembusi; sedikit terpesong; sangat sedikit dipantul';
      tr(nuB, cx, cy); upB(cx, cy, t, 0.5);
      sub.textContent = t < 8 ? 'Dalton (1803): atom ialah sfera pepejal yang tidak boleh dibahagi' : t < 16 ? 'Thomson (1897): elektron tertanam dalam sfera bercas positif' : t < 27 ? 'Rutherford (1911): nukleus kecil, padat dan bercas positif' : 'Bohr (1913): elektron mengorbit nukleus dalam petala tertentu';
    };
  }

  // ---------- Bab 2: isotopes ----------
  function isotopes(s) {
    const g = E('g', {}, s), cy = 138, xs = [170, 430], ns = [6, 8], names = ['Karbon-12', 'Karbon-14'], nuc = [], up = [];
    xs.forEach((x, i) => { nuc.push(cluster(g, 6, ns[i])); up.push(shells(g, [40, 70], [2, 4])); });
    const nm = names.map((n, i) => txt(g, xs[i], 40, n, 'xt xb')), sy = ['¹²₆C', '¹⁴₆C'].map((n, i) => { const e = txt(g, xs[i], 306, n, 'xt'); e.setAttribute('style', 'font-size:22px'); return e; });
    const cnt = [0, 1].map((i) => txt(g, xs[i], 236, 'Proton: 6 · Neutron: ' + ns[i], 'xt')), nk = [0, 1].map((i) => txt(g, xs[i], 262, 'Nombor nukleon: ' + (6 + ns[i]), 'xt')), ec = txt(g, 300, 334, 'Susunan elektron sama: 2.4', 'xt xb');
    const legend = [txt(g, 232, 120, '● proton', 'xt xs', 'start'), txt(g, 232, 140, '● neutron', 'xt xs', 'start')]; legend[0].style.fill = RED; legend[1].style.fill = GREY; legend.forEach((e) => e.setAttribute('x', 262)); legend[0].setAttribute('y', 100); legend[1].setAttribute('y', 120);
    return function (t) {
      xs.forEach((x, i) => { const o = lin(t, 2 + i, 4 + i); tr(nuc[i], x, cy); op(nuc[i], o); up[i](x, cy, t, 0.4); });
      nm.forEach((e, i) => op(e, lin(t, 2 + i, 4 + i))); cnt.forEach((e) => op(e, lin(t, 9, 11))); nk.forEach((e) => op(e, lin(t, 12, 14))); op(ec, lin(t, 17, 19)); sy.forEach((e) => op(e, lin(t, 14, 16))); legend.forEach((e) => op(e, lin(t, 9, 10)));
    };
  }

  // ---------- Bab 2: diffusion ----------
  function diffusion(s) {
    const g = E('g', {}, s), W = 220, bx = [50, 330], top = 100, bot = 290, N = 44, rnd = k.rng(3);
    const P = []; for (let i = 0; i < N; i++) P.push({ a: -Math.PI * (0.05 + 0.9 * rnd()), m: 0.25 + 0.75 * rnd(), ph: rnd() * TAU });
    const parts = [0, 1].map((b) => { const gg = E('g', {}, g); E('rect', { x: bx[b], y: top, width: W, height: bot - top, fill: '#bfe3f7', opacity: 0.55 }, gg); const tint = E('rect', { x: bx[b], y: top, width: W, height: bot - top, fill: '#8b3fb8', opacity: 0 }, gg); E('path', { d: 'M' + bx[b] + ' ' + (top - 20) + ' V' + bot + ' H' + (bx[b] + W) + ' V' + (top - 20), fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, gg); txt(gg, bx[b] + W / 2, 60, b ? 'Air panas' : 'Air sejuk', 'xt xb'); const cr = E('rect', { x: bx[b] + W / 2 - 9, y: bot - 14, width: 18, height: 12, rx: 2, fill: '#6a1b9a' }, gg); return { tint: tint, cr: cr, d: P.map(() => E('circle', { r: 4.5, fill: '#7b1fa2' }, gg)) }; });
    const note = txt(g, 300, 324, '', 'xm xs'), kk = [txt(g, bx[0] + W / 2, 90, 'KMnO₄', 'xm xs'), txt(g, bx[1] + W / 2, 90, 'KMnO₄', 'xm xs')]; kk.forEach((e) => op(e, 0));
    return function (t) {
      const u = lin(t, 4, 26);
      parts.forEach((p, b) => { const f = b ? 1 : 0.42, R = 220 * Math.sqrt(u * f), cx = bx[b] + W / 2, cy = bot - 12; p.d.forEach((e, i) => { const o = P[i], x = Math.max(bx[b] + 6, Math.min(bx[b] + W - 6, cx + R * o.m * Math.cos(o.a) * 1.1 + 2.5 * Math.sin(t * 3 + o.ph))), y = Math.max(top + 4, Math.min(bot - 6, cy + R * o.m * Math.sin(o.a) * 0.95 + 2.5 * Math.cos(t * 2.7 + o.ph))); at(e, x, y); op(e, t < 4 ? 0 : lin(t, 4, 5)); }); p.tint.setAttribute('opacity', (0.38 * Math.min(1, u * f * 1.4)).toFixed(3)); p.cr.setAttribute('width', (18 * (1 - 0.7 * u * (b ? 1 : 0.5))).toFixed(1)); });
      kk.forEach((e) => op(e, lin(t, 1, 2) * (1 - lin(t, 4, 5)))); note.textContent = t < 4 ? '' : t < 22 ? 'Zarah ungu bergerak daripada kawasan kepekatan tinggi ke rendah' : 'Resapan lebih pantas pada suhu yang lebih tinggi';
    };
  }

  // ---------- Bab 2: cooling curve ----------
  function cooling(s) {
    const g = E('g', {}, s), rnd = k.rng(9), N = 16, P = [];
    E('path', { d: 'M92 80 V272 H178 V80', fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, g);
    for (let i = 0; i < N; i++) P.push({ lx: 106 + 20 * (i % 4), ly: 204 + 20 * Math.floor(i / 4), qx: 104 + rnd() * 66, qy: 190 + rnd() * 72, ph: rnd() * TAU, el: E('circle', { r: 7, fill: BLUE, 'class': 'xpart' }, g) });
    const th = E('rect', { x: 206, y: 90, width: 12, height: 170, rx: 6, 'class': 'xbox' }, g), lv = E('rect', { x: 208, width: 8, fill: RED, rx: 4 }, g), rd = txt(g, 134, 304, '', 'xt xb'), st = txt(g, 134, 62, '', 'xt xb');
    const gx = 300, gy = 262, gw = 270, gh = 190, T = [[0, 92], [8, 80], [20, 80], [30, 62]], temp = (t) => { for (let i = 1; i < T.length; i++) if (t <= T[i][0]) return lerp(T[i - 1][1], T[i][1], (t - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T[3][1]; };
    const X0 = (t) => gx + t / 30 * gw, Y0 = (v) => gy - (v - 55) / 40 * gh;
    E('line', { x1: gx, y1: gy, x2: gx + gw, y2: gy, 'class': 'xaxis' }, g); E('line', { x1: gx, y1: gy, x2: gx, y2: gy - gh, 'class': 'xaxis' }, g); txt(g, gx + 4, gy - gh - 8, 'Suhu (°C)', 'xm xs', 'start'); txt(g, gx + gw, gy + 22, 'Masa →', 'xm xs', 'end');
    const cv = E('path', { fill: 'none', stroke: RED, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g), dot = E('circle', { r: 6, fill: RED, stroke: '#fff', 'stroke-width': 2 }, g), pl = txt(g, X0(15), Y0(80) - 30, 'takat beku = takat lebur: 80 °C', 'xt xs');
    return function (t) {
      const m = sm(t, 8, 20); P.forEach((o) => { const w = (1 - m) * 7 * (1 - 0.3 * lin(t, 0, 8)), j = m * 1.6 * Math.sin(t * 9 + o.ph); at(o.el, lerp(o.qx + w * Math.sin(t * 2.2 + o.ph), o.lx + j, m), lerp(o.qy + w * Math.cos(t * 1.8 + o.ph), o.ly + j, m)); });
      const T0 = temp(t), h = (T0 - 55) / 40 * 170; lv.setAttribute('height', h.toFixed(1)); lv.setAttribute('y', (260 - h).toFixed(1)); rd.textContent = T0.toFixed(0) + ' °C';
      st.textContent = t < 8 ? 'Cecair' : t < 20 ? 'Pemejalan' : 'Pepejal';
      let d = ''; for (let x = 0; x <= t + 0.001; x += 0.5) d += (x ? 'L' : 'M') + X0(x).toFixed(1) + ' ' + Y0(temp(x)).toFixed(1); d += 'L' + X0(t).toFixed(1) + ' ' + Y0(temp(t)).toFixed(1); cv.setAttribute('d', d); at(dot, X0(t), Y0(T0)); op(pl, lin(t, 12, 14));
    };
  }

  // ---------- Bab 3: the mole ----------
  function molecon(s) {
    const g = E('g', {}, s), px = 300, py = 150, HL = 150, base = E('path', { d: 'M300 150 L270 235 H330 Z', fill: 'var(--line)' }, g);
    const beam = E('line', { stroke: 'var(--ink)', 'stroke-width': 5, 'stroke-linecap': 'round' }, g), sl = [], pans = [0, 1].map(() => ({ s1: E('line', { stroke: 'var(--muted)', 'stroke-width': 2 }, g), s2: E('line', { stroke: 'var(--muted)', 'stroke-width': 2 }, g), pan: E('path', { fill: 'none', stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linecap': 'round' }, g) }));
    const items = [[], []]; for (let i = 0; i < 3; i++) { items[0].push(k.ball(g, 14, '#37474f', 'C')); const w = k.ball(g, 17, '#29a6c9', 'H₂O'); w.t.setAttribute('font-size', 12); items[1].push(w); }
    const ttl = [txt(g, 150, 62, '1 mol karbon', 'xt xb'), txt(g, 450, 62, '1 mol air', 'xt xb')], n = [txt(g, 150, 276, '6.02 × 10²³ atom C', 'xt xs'), txt(g, 450, 276, '6.02 × 10²³ molekul H₂O', 'xt xs')], ms = [txt(g, 150, 302, '12 g', 'xt xb'), txt(g, 450, 302, '18 g', 'xt xb')], fm = txt(g, 300, 328, 'n = jisim ÷ jisim molar    N = n × 6.02 × 10²³', 'xt xs');
    return function (t) {
      const th = 0.14 * sm(t, 12, 16), c = Math.cos(th), sn = Math.sin(th), L = [px - HL * c, py - HL * sn], Rr = [px + HL * c, py + HL * sn], ends = [L, Rr];
      beam.setAttribute('x1', L[0]); beam.setAttribute('y1', L[1]); beam.setAttribute('x2', Rr[0]); beam.setAttribute('y2', Rr[1]);
      ends.forEach((e, i) => { const p = pans[i], y = e[1] + 62; p.s1.setAttribute('x1', e[0]); p.s1.setAttribute('y1', e[1]); p.s1.setAttribute('x2', e[0] - 46); p.s1.setAttribute('y2', y); p.s2.setAttribute('x1', e[0]); p.s2.setAttribute('y1', e[1]); p.s2.setAttribute('x2', e[0] + 46); p.s2.setAttribute('y2', y); p.pan.setAttribute('d', 'M' + (e[0] - 52) + ' ' + y + ' H' + (e[0] + 52));
        items[i].forEach((b, j) => { const on = lin(t, 3 + j * 0.5, 4 + j * 0.5); b.mv(e[0] - 36 + j * 36, y - (i ? 18 : 15)); b.op(on); }); });
      ttl.forEach((e) => op(e, lin(t, 1, 3))); n.forEach((e) => op(e, lin(t, 8, 10))); ms.forEach((e) => op(e, lin(t, 16, 18))); op(fm, lin(t, 22, 24));
    };
  }

  // ---------- Bab 3: empirical formula ----------
  function empirical(s) {
    const g = E('g', {}, s);
    E('path', { d: 'M80 200 H210 L198 252 H92 Z', fill: 'var(--card)', 'class': 'xbox', 'stroke-width': 3 }, g);
    const rib = E('path', { d: 'M104 226 q10 -18 20 0 t20 0 t20 0 t20 0', fill: 'none', stroke: '#b0bac8', 'stroke-width': 5, 'stroke-linecap': 'round' }, g), pow = E('ellipse', { cx: 146, cy: 244, rx: 42, ry: 9, fill: '#e8edf3', stroke: GREY }, g);
    const glow = E('circle', { cx: 146, cy: 222, r: 38, fill: '#fff6c0' }, g), fl = E('path', { d: 'M146 300 q-26 -22 -14 -44 q8 14 14 4 q6 10 14 -4 q12 22 -14 44 z', fill: '#ff9d2e' }, g), bn = E('rect', { x: 136, y: 296, width: 20, height: 34, fill: '#7a8aa0' }, g);
    txt(g, 146, 178, 'mangkuk pijar', 'xm xs'); const sc = txt(g, 146, 150, '', 'xt xb');
    const R = [['Jisim Mg = 0.24 g', 12], ['Jisim MgO = 0.40 g, maka jisim O = 0.16 g', 15], ['Mol Mg = 0.24 ÷ 24 = 0.01', 19], ['Mol O = 0.16 ÷ 16 = 0.01', 22], ['Nisbah mol Mg : O = 1 : 1', 26], ['Formula empirik: MgO', 29]];
    const tx = R.map((r, i) => txt(g, 252, 70 + i * 40, r[0], i === 5 ? 'xt xb' : 'xt xs', 'start'));
    return function (t) {
      const heat = t >= 2 && t < 12 ? 1 : 0, fi = heat * (0.8 + 0.2 * Math.sin(t * 14)); op(fl, fi); op(bn, 1); op(glow, heat * lin(t, 3, 5) * (1 - lin(t, 9, 12)) * 0.9);
      op(rib, 1 - sm(t, 5, 10)); op(pow, sm(t, 6, 12)); sc.textContent = t < 2 ? 'Pita Mg' : t < 12 ? 'Pemanasan kuat' : 'Magnesium oksida';
      tx.forEach((e, i) => op(e, lin(t, R[i][1], R[i][1] + 1.2)));
    };
  }

  // ---------- Bab 4: noble gases ----------
  function noblegas(s) {
    const g = E('g', {}, s), cy = 150, X = [110, 300, 490], cfg = [[[24], [2], 'Helium', '2', 'duplet', '🎈'], [[24, 44], [2, 8], 'Neon', '2.8', 'oktet', '💡'], [[24, 44, 64], [2, 8, 8], 'Argon', '2.8.8', 'oktet', '🔆']];
    const up = cfg.map((c, i) => shells(g, c[0], c[1])), outer = cfg.map((c, i) => E('circle', { r: c[0][c[0].length - 1], fill: 'none', stroke: GOLD, 'stroke-width': 4 }, g)), nuc = cfg.map((c, i) => E('circle', { r: 11, fill: GREEN }, g));
    const nm = cfg.map((c, i) => txt(g, X[i], 52, c[2], 'xt xb')), ar = cfg.map((c, i) => txt(g, X[i], 246, c[3], 'xt xb')), nt = cfg.map((c, i) => txt(g, X[i], 270, c[4], 'xt')), em = cfg.map((c, i) => { const e = txt(g, X[i], 330, c[5], 'xt'); e.setAttribute('style', 'font-size:24px'); return e; }), msg = txt(g, 300, 300, 'Tidak menderma, menerima atau berkongsi elektron', 'xt xs');
    return function (t) {
      cfg.forEach((c, i) => { const o = lin(t, 1 + i * 1.5, 2.5 + i * 1.5); up[i](X[i], cy, t, 0.4); at(nuc[i], X[i], cy); at(outer[i], X[i], cy); op(outer[i], t >= 8 && t < 14 ? 0.5 + 0.5 * Math.sin(t * 5) : 0); op(nm[i], o); op(ar[i], lin(t, 6, 7)); op(nt[i], lin(t, 9, 10)); op(em[i], lin(t, 20, 21.5)); });
      op(msg, lin(t, 14, 16));
    };
  }

  // ---------- Bab 4: Group 1 and water ----------
  function group1(s) {
    const g = E('g', {}, s), CX = [105, 300, 495], names = ['Litium', 'Natrium', 'Kalium'], arr = ['2.1', '2.8.1', '2.8.8.1'], sp = [1.3, 3.2, 5.2], endT = [34, 27, 19], nb = [3, 6, 10], rb = k.rng(5);
    const B = CX.map((cx, i) => {
      const x0 = cx - 75; E('rect', { x: x0, y: 152, width: 150, height: 128, fill: '#bfe3f7', opacity: 0.7 }, g); const pk = E('rect', { x: x0, y: 152, width: 150, height: 128, fill: '#ee5fa0', opacity: 0 }, g);
      E('path', { d: 'M' + x0 + ' 118 V280 H' + (x0 + 150) + ' V118', fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, g);
      const m = k.ball(g, 11, '#cfd6e0', ''), fl = E('path', { d: 'M0 0 q-14 -16 -6 -34 q6 12 10 2 q4 10 10 -2 q8 18 -14 34 z', fill: '#b07cd6' }, g), bub = []; for (let j = 0; j < nb[i]; j++) bub.push({ e: E('circle', { r: 3.2, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.5 }, g), o: rb() });
      txt(g, cx, 304, names[i] + ' (' + arr[i] + ')', 'xt xs'); return { x0: x0, cx: cx, pk: pk, m: m, fl: fl, bub: bub, i: i };
    });
    const eq = txt(g, 300, 40, '', 'xt xb'), up = txt(g, 300, 334, 'Kereaktifan bertambah menuruni kumpulan →', 'xm xs');
    return function (t) {
      B.forEach((b) => {
        const i = b.i, go = t >= 4, u = lin(t, 4, endT[i]), r = 11 * (1 - 0.88 * u), drop = sm(t, 2.5, 4), A = 44 * (1 - 0.35 * u), x = b.cx + (go ? A * Math.sin((t - 4) * sp[i] * 0.9 + i) : 0), y = lerp(95, 148, drop) - (go ? 2 : 0) + (go ? 2.5 * Math.sin(t * 7 + i) : 0);
        b.m.mv(x, y); b.m.c.setAttribute('r', Math.max(0.1, r).toFixed(1)); b.m.op(t >= 1 ? 1 : lin(t, 0, 1)) ; if (u >= 1) b.m.op(0);
        const on = go && u < 1; b.bub.forEach((o, j) => { const ph = (t * (0.7 + nb[i] * 0.09) + o.o * 3 + j * 0.37) % 1; at(o.e, x + (o.o - 0.5) * 30, 150 + 110 * ph); op(o.e, on ? (1 - ph) : 0); });
        op(b.fl, i === 2 && t >= 5 && t < 18 ? 0.55 + 0.4 * Math.sin(t * 18) : 0); b.fl.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + (y - 4).toFixed(1) + ')'); b.pk.setAttribute('opacity', (0.55 * sm(t, 6 + i * 1.5, 24 - i * 2)).toFixed(3));
      });
      eq.textContent = t >= 10 ? '2M + 2H₂O → 2MOH + H₂' : 'Logam + air → hidroksida logam + hidrogen'; op(up, lin(t, 24, 26));
    };
  }

  // ---------- Bab 4: Group 17 displacement ----------
  function group17(s) {
    const g = E('g', {}, s); E('rect', { x: 60, y: 150, width: 170, height: 130, fill: '#e9f3fb' }, g); const liq = E('rect', { x: 60, y: 150, width: 170, height: 130, fill: '#e8962b', opacity: 0 }, g);
    E('path', { d: 'M60 118 V280 H230 V118', fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, g); k.line(g, 145, 70, 145, 250, GREY, 6); txt(g, 145, 62, 'gas Cl₂', 'xt xs'); txt(g, 145, 304, 'larutan KBr', 'xt xs'); txt(g, 450, 62, 'peringkat zarah', 'xm');
    const bub = []; for (let i = 0; i < 8; i++) bub.push(E('circle', { r: 4, fill: '#b6d94a', stroke: '#7b9a1b' }, g));
    const bond1 = k.line(g, 0, 0, 0, 0, 'var(--ink)', 5), bond2 = k.line(g, 0, 0, 0, 0, 'var(--ink)', 5), Cl = [k.ball(g, 16, GREEN, 'Cl'), k.ball(g, 16, GREEN, 'Cl')], Br = [k.ball(g, 16, ORANGE, 'Br⁻'), k.ball(g, 16, ORANGE, 'Br⁻')], eg = [E('circle', { r: 4.5, 'class': 'xe' }, g), E('circle', { r: 4.5, 'class': 'xe' }, g)], eq = txt(g, 300, 330, 'Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂', 'xt xb'), note = txt(g, 450, 300, '', 'xm xs');
    return function (t) {
      bub.forEach((e, i) => { const ph = (t * 0.6 + i / 8) % 1; at(e, 145 + 16 * Math.sin(i * 2 + t), 250 - 95 * ph); op(e, t >= 6 && t < 20 ? 1 - ph : 0); }); liq.setAttribute('opacity', (0.8 * sm(t, 9, 20)).toFixed(3));
      const approach = sm(t, 8, 11), sep = sm(t, 11, 14), tr1 = sm(t, 14, 17), mv = sm(t, 17, 22), cx = lerp(545, 480, approach);
      const a = [lerp(cx - 17, 470, sep), lerp(170, 110, sep)], b = [lerp(cx + 17, 470, sep), lerp(170, 230, sep)];
      Cl[0].mv(a[0], a[1]); Cl[1].mv(b[0], b[1]); [Cl[0], Cl[1]].forEach((c) => c.op(lin(t, 7, 8))); bond1.setAttribute('x1', a[0]); bond1.setAttribute('y1', a[1]); bond1.setAttribute('x2', b[0]); bond1.setAttribute('y2', b[1]); op(bond1, (1 - sep) * lin(t, 7, 8));
      const ion = tr1 > 0.98; Cl[0].set(ion ? 'Cl⁻' : 'Cl'); Cl[1].set(ion ? 'Cl⁻' : 'Cl');
      const p0 = [400, 110], p1 = [400, 230], q0 = [lerp(400, 383, mv), lerp(110, 160, mv)], q1 = [lerp(400, 417, mv), lerp(230, 160, mv)];
      Br[0].mv(q0[0], q0[1]); Br[1].mv(q1[0], q1[1]); Br.forEach((c, i) => { c.set(ion ? 'Br' : 'Br⁻'); c.c.setAttribute('fill', ion ? '#b8561b' : ORANGE); c.op(lin(t, 7, 8)); });
      const ca = [lerp(470, 510, mv), lerp(110, 90, mv)], cb = [lerp(470, 510, mv), lerp(230, 250, mv)]; if (mv > 0) { Cl[0].mv(ca[0], ca[1]); Cl[1].mv(cb[0], cb[1]); }
      bond2.setAttribute('x1', q0[0]); bond2.setAttribute('y1', q0[1]); bond2.setAttribute('x2', q1[0]); bond2.setAttribute('y2', q1[1]); op(bond2, lin(t, 21, 22.5));
      eg.forEach((e, i) => { const from = i ? p1 : p0, to = i ? [470, 230] : [470, 110]; at(e, lerp(from[0], to[0], tr1) + 0, lerp(from[1], to[1], tr1) - 26 * Math.sin(Math.PI * tr1)); op(e, t >= 14 && t < 17.3 ? 1 : 0); });
      op(eq, lin(t, 22, 24)); note.textContent = t < 8 ? '' : t < 14 ? 'Cl lebih reaktif daripada Br' : t < 22 ? 'Br⁻ menderma elektron kepada Cl' : 'Terbentuk Br₂ (perang jingga)';
    };
  }

  // ---------- Bab 4: Period 3 ----------
  function period3(s) {
    const g = E('g', {}, s), EL = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'], AR = ['2.8.1', '2.8.2', '2.8.3', '2.8.4', '2.8.5', '2.8.6', '2.8.7', '2.8.8'], X = EL.map((e, i) => 44 + i * 73.2);
    const c = EL.map((e, i) => k.ball(g, 22, i < 3 ? BLUE : i < 4 ? '#7b8da0' : i < 7 ? RED : GREEN, e)), ar = AR.map((a, i) => txt(g, X[i], 136, a, 'xt xs')), v = EL.map((e, i) => txt(g, X[i], 176, String(i + 1), 'xt xb'));
    const hd = [txt(g, 300, 30, 'Kala 3: Na → Ar', 'xt xb'), txt(g, 300, 204, 'bilangan elektron valens', 'xm xs')];
    const ox = ['Na₂O', 'MgO', 'Al₂O₃', 'SiO₂', 'P₄O₁₀', 'SO₂', '', ''], col = ['#3b6fd0', '#3b6fd0', '#8b5cd6', '#d9534f', '#d9534f', '#d9534f', '#ffffff', '#ffffff'];
    const bars = EL.map((e, i) => E('rect', { x: X[i] - 33, y: 224, width: 66, height: 22, rx: 4, fill: col[i], opacity: 0 }, g)), ot = ox.map((o, i) => txt(g, X[i], 264, o, 'xt xs')), lab = [txt(g, 81, 296, 'oksida bes', 'xt xs'), txt(g, 190, 296, 'amfoterik', 'xt xs'), txt(g, 337, 296, 'oksida asid', 'xt xs')], nm = txt(g, 300, 326, 'Sifat logam → bukan logam', 'xt xb');
    lab[0].style.fill = '#3b6fd0'; lab[1].style.fill = '#8b5cd6'; lab[2].style.fill = '#d9534f';
    return function (t) {
      EL.forEach((e, i) => { const o = lin(t, 0.5 + i * 0.4, 1.5 + i * 0.4), r = lerp(22, 30 - i * 2.2, sm(t, 14, 20)); c[i].mv(X[i], 80); c[i].op(o); c[i].c.setAttribute('r', r.toFixed(1)); op(ar[i], lin(t, 5 + i * 0.3, 6 + i * 0.3)); op(v[i], lin(t, 9 + i * 0.3, 10 + i * 0.3)); op(bars[i], lin(t, 20 + i * 0.3, 21 + i * 0.3) * (i < 6 ? 1 : 0)); op(ot[i], lin(t, 21 + i * 0.3, 22 + i * 0.3)); });
      op(hd[1], lin(t, 9, 10)); op(nm, lin(t, 26, 28)); lab.forEach((e, i) => op(e, lin(t, 23 + i * 0.7, 24 + i * 0.7)));
      hd[0].textContent = t < 14 ? 'Kala 3: Na → Ar' : t < 20 ? 'Saiz atom berkurang merentasi kala' : 'Sifat oksida berubah merentasi kala';
    };
  }

  X.register([
    { id: 'atommodels', nodes: ['b2n3'], ch: 2, icon: '⚛️', dur: 36, build: atommodels, en: 'Development of atomic models', ms: 'Perkembangan model atom',
      caps: [[0, 'Dalton menganggap atom sebagai sfera pepejal yang sangat kecil dan tidak boleh dibahagi.'], [8, 'Thomson menemui elektron dan mencadangkan atom ialah sfera bercas positif dengan elektron tertanam di dalamnya.'], [16, 'Rutherford menembak zarah alfa pada kerajang emas. Kebanyakan menembusi lurus, sedikit terpesong dan sangat sedikit dipantul balik.'], [24, 'Kesimpulan: atom mempunyai nukleus yang kecil, padat dan bercas positif, dikelilingi ruang kosong yang besar.'], [27, 'Bohr mencadangkan elektron mengorbit nukleus dalam petala tenaga tertentu. Chadwick kemudian menemui neutron dalam nukleus.']],
      q: { q: 'Apakah yang dibuktikan oleh sedikit zarah alfa yang dipantul balik dalam eksperimen Rutherford?', o: ['Elektron tertanam dalam sfera positif', 'Atom mempunyai nukleus yang kecil, padat dan bercas positif', 'Atom tidak boleh dibahagi'], a: 1, e: 'Zarah alfa yang dipantul balik berlanggar dengan sesuatu yang sangat padat dan bercas positif, iaitu nukleus.' } },
    { id: 'isotopes', nodes: ['b2n4'], ch: 2, icon: '🧬', dur: 28, build: isotopes, en: 'Isotopes: carbon-12 and carbon-14', ms: 'Isotop: karbon-12 dan karbon-14',
      caps: [[0, 'Isotop ialah atom bagi unsur yang sama dengan bilangan proton yang sama tetapi bilangan neutron yang berbeza.'], [2, 'Karbon-12 dan karbon-14 ialah dua isotop karbon. Proton berwarna merah, neutron berwarna kelabu.'], [9, 'Kedua-duanya mempunyai 6 proton. Karbon-12 mempunyai 6 neutron manakala karbon-14 mempunyai 8 neutron.'], [12, 'Nombor nukleon ialah jumlah proton dan neutron: 12 dan 14.'], [17, 'Bilangan elektron dan susunan elektron adalah sama, iaitu 2.4. Maka sifat kimia isotop adalah sama.'], [22, 'Jisimnya berbeza, maka sifat fizik seperti ketumpatan dan takat lebur sedikit berbeza.']],
      q: { q: 'Apakah yang sama bagi dua isotop sesuatu unsur?', o: ['Nombor nukleon', 'Bilangan neutron', 'Bilangan proton dan susunan elektron'], a: 2, e: 'Isotop mempunyai bilangan proton dan susunan elektron yang sama, tetapi bilangan neutron dan nombor nukleon berbeza.' } },
    { id: 'diffusion', nodes: ['b2n1'], ch: 2, icon: '🟣', dur: 28, build: diffusion, en: 'Diffusion and particle movement', ms: 'Resapan dan pergerakan zarah',
      caps: [[0, 'Satu hablur kalium manganat(VII) diletakkan di dasar air sejuk dan air panas.'], [4, 'Zarah hablur bergerak secara rawak daripada kawasan kepekatan tinggi ke kawasan kepekatan rendah. Ini dipanggil resapan.'], [12, 'Resapan berlaku kerana zarah sentiasa bergerak dan terdapat ruang antara zarah air.'], [22, 'Dalam air panas zarah mempunyai tenaga kinetik lebih tinggi, maka resapan berlaku lebih pantas.']],
      q: { q: 'Mengapakah resapan lebih pantas dalam air panas?', o: ['Zarah mempunyai tenaga kinetik yang lebih tinggi', 'Zarah menjadi lebih besar', 'Zarah berhenti bergerak'], a: 0, e: 'Suhu yang tinggi meningkatkan tenaga kinetik dan kelajuan zarah, maka resapan lebih pantas.' } },
    { id: 'cooling', nodes: ['b2n2'], ch: 2, icon: '📉', dur: 30, build: cooling, en: 'Cooling curve of naphthalene', ms: 'Lengkung penyejukan naftalena',
      caps: [[0, 'Naftalena cecair disejukkan. Zarah bergerak bebas dan suhu menurun.'], [8, 'Pada takat beku, 80 °C, suhu tidak berubah. Zarah mula tersusun rapat dan teratur membentuk pepejal.'], [14, 'Tenaga haba yang dibebaskan semasa pemejalan mengimbangi haba yang hilang ke persekitaran. Maka suhu kekal malar.'], [20, 'Semua zarah telah menjadi pepejal. Suhu menurun semula. Zarah hanya bergetar pada kedudukan tetap.']],
      q: { q: 'Mengapakah suhu kekal malar semasa naftalena membeku?', o: ['Haba yang dibebaskan semasa pemejalan mengimbangi haba yang hilang', 'Zarah berhenti bergerak', 'Tiada haba hilang ke persekitaran'], a: 0, e: 'Semasa zarah tersusun menjadi pepejal, tenaga dibebaskan. Tenaga ini mengimbangi haba yang hilang, maka suhu tidak berubah.' } },
    { id: 'molecon', nodes: ['b3n2', 'b3n3'], ch: 3, icon: '⚖️', dur: 30, build: molecon, en: 'The mole concept', ms: 'Konsep mol',
      caps: [[0, 'Satu mol ialah kuantiti bahan yang mengandungi 6.02 × 10²³ zarah, iaitu pemalar Avogadro.'], [3, 'Satu mol karbon dan satu mol air diletakkan pada penimbang.'], [8, 'Kedua-duanya mengandungi bilangan zarah yang sama, 6.02 × 10²³, walaupun jenis zarahnya berbeza.'], [12, 'Tetapi jisimnya berbeza. Jisim satu mol bahan ialah jisim molar: karbon 12 g dan air 18 g.'], [22, 'Gunakan n = jisim ÷ jisim molar dan N = n × 6.02 × 10²³. Contoh: 36 g air ialah 2 mol.']],
      q: { q: 'Berapakah bilangan mol dalam 36 g air? (jisim molar air = 18 g mol⁻¹)', o: ['0.5 mol', '2 mol', '18 mol'], a: 1, e: 'n = 36 ÷ 18 = 2 mol.' } },
    { id: 'empirical', nodes: ['b3n5'], ch: 3, icon: '🔥', dur: 34, build: empirical, en: 'Empirical formula of magnesium oxide', ms: 'Formula empirik magnesium oksida',
      caps: [[0, 'Pita magnesium yang telah ditimbang dipanaskan dalam mangkuk pijar bertutup.'], [2, 'Magnesium terbakar dengan nyalaan putih terang dan bergabung dengan oksigen membentuk serbuk putih magnesium oksida.'], [12, 'Jisim Mg ialah 0.24 g. Jisim MgO ialah 0.40 g. Maka jisim oksigen yang bergabung ialah 0.16 g.'], [19, 'Tukar jisim kepada mol: Mg 0.24 bahagi 24 ialah 0.01 mol. O 0.16 bahagi 16 ialah 0.01 mol.'], [26, 'Nisbah mol Mg kepada O ialah 1 : 1.'], [29, 'Formula empirik ialah MgO.']],
      q: { q: 'Dalam eksperimen ini, mengapakah jisim bahan bertambah selepas pembakaran?', o: ['Magnesium menjadi lebih ringan', 'Oksigen daripada udara bergabung dengan magnesium', 'Haba ditambah ke dalam magnesium'], a: 1, e: 'Atom oksigen daripada udara bergabung dengan magnesium membentuk magnesium oksida, maka jisim bertambah.' } },
    { id: 'noblegas', nodes: ['b4n3'], ch: 4, icon: '💡', dur: 26, build: noblegas, en: 'Noble gases: stable electron arrangement', ms: 'Gas adi: susunan elektron yang stabil',
      caps: [[0, 'Helium, neon dan argon ialah gas adi dalam Kumpulan 18.'], [6, 'Helium mempunyai 2 elektron (duplet). Neon ialah 2.8 dan argon ialah 2.8.8 (oktet).'], [8, 'Petala terluar yang penuh menjadikan atomnya sangat stabil.'], [14, 'Maka gas adi wujud sebagai atom monoatom dan tidak menderma, menerima atau berkongsi elektron. Ia tidak reaktif.'], [20, 'Kegunaan: helium dalam belon, neon dalam papan iklan dan argon dalam mentol lampu.']],
      q: { q: 'Mengapakah gas adi tidak reaktif?', o: ['Atomnya mempunyai petala terluar yang penuh', 'Atomnya sangat besar', 'Atomnya mempunyai satu elektron valens'], a: 0, e: 'Susunan elektron duplet atau oktet adalah stabil, maka atom gas adi tidak perlu bertindak balas.' } },
    { id: 'group1', nodes: ['b4n4'], ch: 4, icon: '💦', dur: 36, build: group1, en: 'Group 1 metals reacting with water', ms: 'Tindak balas logam Kumpulan 1 dengan air',
      caps: [[0, 'Litium, natrium dan kalium dimasukkan ke dalam air yang mengandungi fenolftalein.'], [4, 'Litium bergerak perlahan di permukaan air dan menghasilkan gelembung gas hidrogen.'], [8, 'Natrium bergerak lebih laju. Kalium bergerak paling laju dan terbakar dengan nyalaan ungu.'], [14, 'Larutan bertukar merah jambu kerana terbentuk alkali: logam hidroksida.'], [20, 'Menuruni kumpulan, saiz atom bertambah. Elektron valens lebih jauh daripada nukleus maka lebih mudah dilepaskan.'], [24, 'Kereaktifan logam Kumpulan 1 bertambah menuruni kumpulan.']],
      q: { q: 'Mengapakah kalium lebih reaktif daripada litium?', o: ['Atom kalium lebih kecil', 'Elektron valens kalium lebih jauh daripada nukleus, maka lebih mudah dilepaskan', 'Kalium mempunyai lebih banyak elektron valens'], a: 1, e: 'Semakin besar atom, semakin lemah tarikan nukleus ke atas elektron valens, maka semakin mudah elektron itu dilepaskan.' } },
    { id: 'group17', nodes: ['b4n5'], ch: 4, icon: '🟠', dur: 34, build: group17, en: 'Halogen displacement: chlorine and bromide', ms: 'Penyesaran halogen: klorin dan bromida',
      caps: [[0, 'Larutan kalium bromida tidak berwarna. Gas klorin akan dialirkan ke dalamnya.'], [6, 'Gas klorin dialirkan. Larutan beransur menjadi perang jingga.'], [8, 'Pada peringkat zarah, molekul klorin mendekati ion bromida.'], [14, 'Ion bromida menderma elektron kepada atom klorin.'], [17, 'Klorin menjadi ion klorida. Atom bromin bergabung membentuk molekul bromin yang berwarna perang jingga.'], [22, 'Klorin lebih reaktif daripada bromin maka klorin menyesarkan bromin: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂.']],
      q: { q: 'Mengapakah klorin dapat menyesarkan bromin daripada larutan kalium bromida?', o: ['Klorin kurang reaktif daripada bromin', 'Klorin lebih reaktif kerana lebih mudah menerima elektron', 'Klorin berwarna lebih gelap'], a: 1, e: 'Klorin lebih reaktif daripada bromin. Atom klorin lebih kuat menarik elektron, maka ia menyesarkan bromin.' } },
    { id: 'period3', nodes: ['b4n6'], ch: 4, icon: '📊', dur: 30, build: period3, en: 'Trends across Period 3', ms: 'Trend merentasi Kala 3',
      caps: [[0, 'Unsur Kala 3 ialah natrium, magnesium, aluminium, silikon, fosforus, sulfur, klorin dan argon.'], [5, 'Kesemuanya mempunyai tiga petala berisi elektron. Susunan elektronnya ialah 2.8.1 hingga 2.8.8.'], [9, 'Bilangan elektron valens bertambah daripada 1 hingga 8 dari kiri ke kanan.'], [14, 'Cas nukleus bertambah, maka tarikan ke atas elektron lebih kuat dan saiz atom berkurang.'], [20, 'Sifat oksida berubah: oksida bes, kemudian amfoterik, kemudian oksida asid.'], [26, 'Sifat unsur berubah daripada logam kepada bukan logam merentasi kala.']],
      q: { q: 'Apakah yang berlaku kepada saiz atom merentasi Kala 3 dari kiri ke kanan?', o: ['Bertambah', 'Berkurang', 'Tidak berubah'], a: 1, e: 'Bilangan proton bertambah tetapi bilangan petala sama, maka tarikan nukleus lebih kuat dan saiz atom berkurang.' } }
  ]);
})();
