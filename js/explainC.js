// Animated explainers, batch C: Bab 5 (chemical bonds) and Bab 6 (acids, bases and salts). Pure functions of time t.
(function () {
  'use strict';
  const X = window.Explain, k = X.kit, E = k.E, lin = k.lin, sm = k.sm, lerp = k.lerp, op = k.op, at = k.at, txt = k.txt, TAU = k.TAU;
  const BLUE = k.BLUE, GREEN = k.GREEN, ORANGE = k.ORANGE, RED = k.RED, GOLD = k.GOLD, GREY = '#8a96a8', WATER = '#bfe3f7';
  const el = (g) => E('circle', { r: 4.2, 'class': 'xe' }, g), dg = (g) => E('circle', { r: 3.6, 'class': 'xe' }, g);
  const pulse = (t, a, b) => (t >= a && t < b ? 0.55 + 0.45 * Math.sin(t * 6) : 0);
  const col = (e, c) => { e.style.fill = c; return e; };
  const jit = (t, ph, a) => [a * Math.sin(t * 2.3 + ph), a * Math.cos(t * 1.9 + ph * 1.3)];
  function beaker(g, x0, y0, w, h) { return E('path', { d: 'M' + x0 + ' ' + y0 + ' V' + (y0 + h) + ' H' + (x0 + w) + ' V' + y0, fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, g); }

  // ---------- Bab 5: MgCl2 ----------
  function mgcl2(s) {
    k.defs(s); const g = E('g', {}, s), cy = 165, RM = 40, RC = 36;
    const mgR = E('circle', { r: RM, 'class': 'xring' }, g), cR = [E('circle', { r: RC, 'class': 'xring' }, g), E('circle', { r: RC, 'class': 'xring' }, g)];
    const mgN = E('circle', { r: 14, fill: BLUE }, g), cN = [E('circle', { r: 12, fill: GREEN }, g), E('circle', { r: 12, fill: GREEN }, g)], mT = txt(g, 0, 0, 'Mg', 'xnuc'), cT = [txt(g, 0, 0, 'Cl', 'xnuc'), txt(g, 0, 0, 'Cl', 'xnuc')];
    const mE = [el(g), el(g)], cE = [[], []]; for (let c = 0; c < 2; c++) for (let j = 0; j < 7; j++) cE[c].push(el(g));
    const slotAng = (c, j) => (c === 0 ? (j + 1) : (j + 1)) * Math.PI / 4 + (c === 0 ? 0 : Math.PI), glow = [E('circle', { r: 9, fill: 'none', stroke: GOLD, 'stroke-width': 2.5 }, g), E('circle', { r: 9, fill: 'none', stroke: GOLD, 'stroke-width': 2.5 }, g)];
    const bdg = [E('circle', { r: 13, fill: RED }, g), E('circle', { r: 11, fill: BLUE }, g), E('circle', { r: 11, fill: BLUE }, g)], bt = [txt(g, 0, 0, '2+', 'xbadge'), txt(g, 0, 0, '−', 'xbadge'), txt(g, 0, 0, '−', 'xbadge')];
    bt.forEach((e) => e.setAttribute('style', 'font-size:15px'));
    const lb = [txt(g, 300, 255, 'Mg (2.8.2)', 'xt xs'), txt(g, 120, 255, 'Cl (2.8.7)', 'xt xs'), txt(g, 480, 255, 'Cl (2.8.7)', 'xt xs'), txt(g, 300, 255, 'Mg²⁺ (2.8)', 'xt xs'), txt(g, 130, 255, 'Cl⁻ (2.8.8)', 'xt xs'), txt(g, 470, 255, 'Cl⁻ (2.8.8)', 'xt xs')];
    const al = [k.line(g, 0, cy, 0, cy, RED, 3), k.line(g, 0, cy, 0, cy, RED, 3)], t1 = txt(g, 300, 296, 'Elektron valens sahaja ditunjukkan. Mg menderma 2 elektron, setiap Cl menerima 1.', 'xm xs'), t2 = txt(g, 300, 326, 'Magnesium klorida, MgCl₂ (nisbah Mg²⁺ : Cl⁻ = 1 : 2)', 'xt xb'), tt = txt(g, 300, 34, '', 'xt xb');
    return function (t) {
      const ap = sm(t, 4, 9), c2 = sm(t, 22, 27), xs = [lerp(95, 205, ap) + 0 * c2 + 12 * c2, lerp(505, 395, ap) - 12 * c2], mx = 300, ion = sm(t, 19, 21), tr = sm(t, 13, 19);
      at(mgR, mx, cy); op(mgR, 1 - ion); at(mgN, mx, cy); mT.setAttribute('x', mx); mT.setAttribute('y', cy + 5);
      for (let c = 0; c < 2; c++) {
        at(cR[c], xs[c], cy); at(cN[c], xs[c], cy); cT[c].setAttribute('x', xs[c]); cT[c].setAttribute('y', cy + 5); const bo = Math.sin(t * 2 + c);
        for (let j = 0; j < 7; j++) { const a = slotAng(c, j); at(cE[c][j], xs[c] + RC * Math.cos(a), cy + RC * Math.sin(a)); }
        const ma = c === 0 ? Math.PI : 0, sx = mx + RM * Math.cos(ma), ex = xs[c] + RC * Math.cos(c === 0 ? 0 : Math.PI), q = sm(t, 13 + c * 1.5, 18 + c * 1.5);
        at(mE[c], lerp(sx, ex, q), cy - Math.sin(Math.PI * q) * 34 * (c ? 1 : -1) * 0.8 + 0); at(glow[c], sx, cy); op(glow[c], pulse(t, 9, 13)); const em = E; void em; void bo; void tr;
        at(bdg[c + 1], xs[c], 112); bt[c + 1].setAttribute('x', xs[c]); bt[c + 1].setAttribute('y', 118); op(bdg[c + 1], ion); op(bt[c + 1], ion); lb[1 + c].setAttribute('x', xs[c]); lb[4 + c].setAttribute('x', xs[c]); op(lb[1 + c], 1 - ion); op(lb[4 + c], ion);
        al[c].setAttribute('x1', c ? mx + 46 : xs[c] + 40); al[c].setAttribute('x2', c ? xs[c] - 40 : mx - 46); op(al[c], t >= 22 ? (0.55 + 0.45 * Math.sin(t * 5)) * lin(t, 22, 23) : 0);
      }
      at(bdg[0], mx, 98); bt[0].setAttribute('x', mx); bt[0].setAttribute('y', 104); op(bdg[0], ion); op(bt[0], ion); op(lb[0], 1 - ion); op(lb[3], ion);
      op(t1, lin(t, 4, 5) * (1 - lin(t, 26, 27))); op(t2, lin(t, 27, 29)); tt.textContent = t < 13 ? 'Pembentukan magnesium klorida' : t < 22 ? 'Pemindahan elektron' : 'Tarikan elektrostatik antara ion';
    };
  }

  // ---------- Bab 5: multiple covalent bonds (CO2 and N2), Lewis style ----------
  function multibond(s) {
    const g = E('g', {}, s), cy = 160;
    function scene(atoms, bonds) {
      const gg = E('g', {}, g), bl = bonds.map((b) => { const ls = []; for (let i = 0; i < b.n; i++) ls.push(k.line(gg, b.x1, cy + (i - (b.n - 1) / 2) * 12, b.x2, cy + (i - (b.n - 1) / 2) * 12, 'var(--ink)', 4)); return ls; });
      const A = atoms.map((a) => { const c = E('circle', { cx: a.x, cy: cy, r: 20, fill: a.col }, gg); txt(gg, a.x, cy + 5, a.lab, 'xnuc'); return c; });
      const D = []; atoms.forEach((a) => a.dots.forEach((d) => { D.push({ e: dg(gg), fx: a.x + d.f[0], fy: cy + d.f[1], tx: d.t ? d.t[0] : null, ty: d.t ? cy + d.t[1] : null }); }));
      return { g: gg, bl: bl, D: D, A: A };
    }
    const ang = (a, r) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r];
    const R = 33, mkO = (x, side) => { const d = []; const toward = side > 0 ? 0 : 180; [-14, 14].forEach((o, i) => d.push({ f: ang(toward + o, R), t: [(side > 0 ? 75 : -75) + (side > 0 ? -5 : 5), (i ? 7 : -7)] })); [-90, 90].forEach((b) => [-14, 14].forEach((o) => d.push({ f: ang(b + o, R) }))); return { x: x, lab: 'O', col: RED, dots: d }; };
    const co2 = scene([mkO(150, 1), { x: 300, lab: 'C', col: '#37474f', dots: [{ f: ang(166, R), t: [-75 + 5, -7] }, { f: ang(194, R), t: [-75 + 5, 7] }, { f: ang(-14, R), t: [75 - 5, -7] }, { f: ang(14, R), t: [75 - 5, 7] }] }, mkO(450, -1)], [{ n: 2, x1: 172, x2: 278 }, { n: 2, x1: 322, x2: 428 }]);
    // shared targets are relative to the atom x of each dot owner; convert so both owners land at the bond midpoint
    const nn = (x, side) => { const d = []; [-20, 0, 20].forEach((o, i) => d.push({ f: ang((side > 0 ? 0 : 180) + (side > 0 ? o : -o), R), t: [side > 0 ? 100 - 5 : -100 + 5, (i - 1) * 12] })); [-14, 14].forEach((o) => d.push({ f: ang((side > 0 ? 180 : 0) + o, R) })); return { x: x, lab: 'N', col: BLUE, dots: d }; };
    const n2 = scene([nn(200, 1), nn(400, -1)], [{ n: 3, x1: 222, x2: 378 }]);
    const lab1 = [txt(g, 225, 108, 'ikatan ganda dua', 'xt xs'), txt(g, 375, 108, 'ikatan ganda dua', 'xt xs')], lab2 = txt(g, 300, 108, 'ikatan ganda tiga', 'xt xs'), ttl = txt(g, 300, 34, '', 'xt xb'), nt = txt(g, 300, 300, '', 'xt xs'), fm = txt(g, 300, 330, '', 'xt xb');
    return function (t) {
      const o1 = 1 - lin(t, 15.5, 16.5), o2 = lin(t, 15.5, 16.5); op(co2.g, o1); op(n2.g, o2);
      const f = (S, a0, a1, l0, l1) => { const u = sm(t, a0, a1), v = lin(t, l0, l1); S.D.forEach((d) => { if (d.tx == null) { at(d.e, d.fx, d.fy); op(d.e, 1); return; } const tx = d.tx; at(d.e, lerp(d.fx, d.tx + (d.fx < 300 && S === co2 ? 0 : 0) , 0) , 0); void tx; }); void u; void v; };
      void f;
      // dots: owner atoms have target relative to the bond midpoint; compute absolute target per dot
      const mids = [225, 375, 300];
      const place = (S, mapMid, a0, a1, l0, l1) => { const u = sm(t, a0, a1), v = lin(t, l0, l1); S.D.forEach((d, i) => { if (d.tx == null) { at(d.e, d.fx, d.fy); op(d.e, 1); return; } const mid = mapMid(d), x = mid + (d.tx > 0 ? (d.tx < 0 ? 0 : 0) : 0), tgt = [mid + (d.owner === 0 ? -5 : 5), d.ty]; void x; at(d.e, lerp(d.fx, tgt[0], u), lerp(d.fy, tgt[1], u)); op(d.e, 1 - v); }); S.bl.forEach((ls) => ls.forEach((l) => op(l, v))); };
      // assign owner/mid once
      if (!co2.D[0].owner && co2.D[0].owner !== 0) {
        const own = (S, spec) => S.D.forEach((d, i) => { const sp = spec(i, d); d.owner = sp[0]; d.mid = sp[1]; });
        // CO2 dots order: O1(6: 2 toward then 4 lone), C(4), O2(6)
        own(co2, (i, d) => (i < 2 ? [0, 225] : i < 6 ? [-1, 0] : i < 8 ? [1, 225] : i < 10 ? [1, 375] : i < 12 ? [-1, 0] : [0, 375]));
        own(n2, (i, d) => (i < 3 ? [0, 300] : i < 5 ? [-1, 0] : i < 8 ? [1, 300] : [-1, 0]));
      }
      const plc = (S, a0, a1, l0, l1) => { const u = sm(t, a0, a1), v = lin(t, l0, l1); S.D.forEach((d) => { if (d.tx == null || d.owner === -1) { at(d.e, d.fx, d.fy); op(d.e, 1); return; } const tgx = d.mid + (d.owner === 0 ? -5 : 5); at(d.e, lerp(d.fx, tgx, u), lerp(d.fy, d.ty, u)); op(d.e, 1 - v); }); S.bl.forEach((ls) => ls.forEach((l) => op(l, v))); };
      void place; plc(co2, 3, 8, 9, 11); plc(n2, 19, 24, 24.5, 26.5);
      lab1.forEach((e) => op(e, lin(t, 11, 12.5) * o1)); op(lab2, lin(t, 26.5, 28) * o2);
      ttl.textContent = t < 16 ? 'Karbon dioksida, CO₂' : 'Nitrogen, N₂'; nt.textContent = t < 3 ? '' : t < 9 ? 'Elektron dikongsi' : t < 16 ? 'Setiap pasangan dikongsi = 1 ikatan' : t < 24 ? 'Setiap N berkongsi 3 elektron' : '';
      op(fm, t < 16 ? lin(t, 12, 14) * o1 : lin(t, 28, 30)); fm.textContent = t < 16 ? 'O = C = O  (semua atom mencapai oktet)' : 'N ≡ N  (setiap N mencapai oktet)';
    };
  }

  // ---------- Bab 5: conductivity of ionic and covalent compounds ----------
  function conduct(s) {
    const g = E('g', {}, s), x0 = 170, x1 = 430, cyb = 300, rnd = k.rng(21);
    E('rect', { x: x0, y: 168, width: x1 - x0, height: cyb - 168, fill: WATER, opacity: 0.35 }, g); E('path', { d: 'M' + x0 + ' 160 V' + cyb + ' H' + x1 + ' V160', fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, g);
    [[201, '−'], [399, '+']].forEach((e) => { E('rect', { x: e[0] - 6, y: 110, width: 12, height: 175, rx: 3, fill: '#7a8aa0' }, g); col(txt(g, e[0], 100, e[1], 'xt xb'), e[1] === '+' ? RED : BLUE); });
    const wire = (a, b, c, d) => k.line(g, a, b, c, d, 'var(--ink)', 3); wire(201, 110, 201, 68); wire(201, 68, 222, 68); wire(238, 68, 282, 68); wire(318, 68, 399, 68); wire(399, 68, 399, 110);
    k.line(g, 224, 56, 224, 80, 'var(--ink)', 3); k.line(g, 234, 62, 234, 74, 'var(--ink)', 3);
    const glow = E('circle', { cx: 300, cy: 68, r: 34, fill: '#ffe45e' }, g); E('circle', { cx: 300, cy: 68, r: 17, fill: 'var(--card)', stroke: 'var(--ink)', 'stroke-width': 3 }, g); k.line(g, 292, 74, 300, 62, 'var(--ink)', 2); k.line(g, 300, 62, 308, 74, 'var(--ink)', 2);
    const ions = []; for (let i = 0; i < 18; i++) { const c = i % 6, r2 = Math.floor(i / 6), pos = (c + r2) % 2 === 0, b = k.ball(g, pos ? 10 : 12, pos ? BLUE : GREEN, pos ? '+' : '−'); ions.push({ b: b, pos: pos, x: 222 + c * 30, y: 205 + r2 * 30, ph: rnd() * TAU, s: 0.6 + rnd() * 0.8 }); }
    const mol = []; for (let i = 0; i < 12; i++) { const b = k.ball(g, 11, GREY, ''); mol.push({ b: b, x: 215 + rnd() * 170, y: 190 + rnd() * 95, ph: rnd() * TAU }); }
    const st = txt(g, 300, 36, '', 'xt xb'), nt = txt(g, 300, 326, '', 'xt xs');
    return function (t) {
      const melt = sm(t, 10, 13), back = sm(t, 22, 23.5), drift = Math.max(0, t - 10) * 22 * lin(t, 11, 14) * (1 - back), on = (t >= 14 && t < 22) ? Math.min(1, lin(t, 14, 16)) * (0.8 + 0.2 * Math.sin(t * 9)) : 0;
      ions.forEach((o) => { const j = jit(t, o.ph, 1.8), W = 170, fx = 215 + (((o.x - 215) + (o.pos ? -1 : 1) * drift * o.s) % W + W) % W, fy = o.y + 14 * Math.sin(t * 1.7 * o.s + o.ph) * melt, x = lerp(o.x + j[0], fx, melt), y = lerp(o.y + j[1], Math.max(180, Math.min(290, fy)), melt); o.b.mv(x, y); o.b.op(1 - back); });
      mol.forEach((o) => { const x = Math.max(215, Math.min(385, o.x + 30 * Math.sin(t * 0.8 + o.ph))), y = Math.max(190, Math.min(285, o.y + 20 * Math.cos(t * 0.7 + o.ph))); o.b.mv(x, y); o.b.op(back); });
      op(glow, on * 0.85);
      st.textContent = t < 10 ? 'NaCl pepejal' : t < 22 ? 'NaCl lebur atau akueus' : 'Sebatian kovalen (cth. glukosa, naftalena)';
      nt.textContent = t < 10 ? 'Ion terikat kuat dalam kekisi, tidak bebas bergerak: mentol tidak menyala' : t < 22 ? (t < 14 ? 'Kekisi runtuh, ion menjadi bebas' : 'Ion bebas bergerak ke elektrod: mentol menyala') : 'Molekul neutral, tiada ion bebas: mentol tidak menyala';
    };
  }

  // ---------- Bab 5: simple molecules vs giant ionic lattice (melting) ----------
  function simplegiant(s) {
    const g = E('g', {}, s), rnd = k.rng(33), BX = [40, 330], BW = 230, top = 70, bot = 270;
    BX.forEach((x, i) => { E('path', { d: 'M' + x + ' ' + top + ' V' + bot + ' H' + (x + BW) + ' V' + top, fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, g); txt(g, x + BW / 2, 44, i ? 'NaCl (kekisi gergasi)' : 'Molekul ringkas', 'xt xb'); });
    const P = [[], []], L = [[], []];
    for (let b = 0; b < 2; b++) for (let i = 0; i < 12; i++) { const c = i % 4, r2 = Math.floor(i / 4), x = BX[b] + 40 + c * 50, y = 130 + r2 * 40; P[b].push({ x: x, y: y, qx: BX[b] + 20 + rnd() * (BW - 40), qy: 200 + rnd() * 60, ph: rnd() * TAU, ball: b ? k.ball(g, 11, (c + r2) % 2 ? GREEN : BLUE, (c + r2) % 2 ? '−' : '+') : k.ball(g, 11, GREY, '') }); }
    for (let b = 0; b < 2; b++) for (let i = 0; i < 12; i++) { const c = i % 4, r2 = Math.floor(i / 4); if (c < 3) L[b].push([i, i + 1]); if (r2 < 2) L[b].push([i, i + 4]); }
    const lines = [0, 1].map((b) => L[b].map((p) => k.line(g, 0, 0, 0, 0, b ? RED : GREY, b ? 3.5 : 1.5, b ? null : '3 4')));
    const T = [[0, 25], [7, 78], [10, 80], [16, 300], [23, 800], [26, 801], [30, 850]], temp = (t) => { for (let i = 1; i < T.length; i++) if (t <= T[i][0]) return lerp(T[i - 1][1], T[i][1], (t - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return 850; };
    const rd = txt(g, 300, 322, '', 'xt xb'), nm = [txt(g, 155, 290, '', 'xt xs'), txt(g, 445, 290, '', 'xt xs')], fl = txt(g, 300, 345, '', 'xt');
    const lbl = [txt(g, 155, 92, 'daya antara molekul: lemah', 'xm xs'), txt(g, 445, 92, 'ikatan ion: sangat kuat', 'xm xs')];
    return function (t) {
      const m = [sm(t, 7, 10), sm(t, 23, 26)], heat = lin(t, 0, 26);
      for (let b = 0; b < 2; b++) {
        P[b].forEach((o) => { const a = (1 - m[b]) * (0.8 + 4 * heat * (b ? 0.8 : 1)), x = lerp(o.x + a * Math.sin(t * 9 + o.ph), o.qx + 18 * Math.sin(t * 2 + o.ph), m[b]), y = lerp(o.y + a * Math.cos(t * 8 + o.ph), o.qy + 12 * Math.cos(t * 1.7 + o.ph), m[b]); o.x1 = x; o.y1 = y; o.ball.mv(x, y); });
        L[b].forEach((p, i) => { const a = P[b][p[0]], c = P[b][p[1]], l = lines[b][i]; l.setAttribute('x1', a.x1); l.setAttribute('y1', a.y1); l.setAttribute('x2', c.x1); l.setAttribute('y2', c.y1); op(l, (1 - m[b]) * lin(t, 2, 4)); });
      }
      rd.textContent = 'Suhu pemanasan: ' + Math.round(temp(t)) + ' °C'; nm[0].textContent = t < 7 ? 'pepejal' : t < 10 ? 'melebur (≈ 80 °C)' : 'cecair'; nm[1].textContent = t < 23 ? 'pepejal' : t < 26 ? 'melebur (≈ 801 °C)' : 'cecair';
      lbl.forEach((e) => op(e, lin(t, 4, 5.5)));
    };
  }

  // ---------- Bab 5: metallic bonding ----------
  function metallic(s) {
    k.defs(s); const g = E('g', {}, s), rnd = k.rng(8), ions = [], es = [];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) ions.push({ i: i, j: j, b: k.ball(g, 15, '#3f6fc9', '+') });
    for (let i = 0; i < 40; i++) es.push({ x: 175 + rnd() * 250, y: 85 + rnd() * 175, ph: rnd() * TAU, v: 0.5 + rnd(), e: E('circle', { r: 4, 'class': 'xe' }, g) });
    const bulb = txt(g, 480, 64, '💡', 'xt'); bulb.setAttribute('style', 'font-size:30px'); const arr = k.arrow(g, 190, 52, 400, 52, GOLD, 4), ar2 = k.arrow(g, 120, 108, 165, 108, RED, 5), fT = txt(g, 112, 96, 'daya', 'xt xs'), tl = txt(g, 300, 34, '', 'xt xb'), nt = txt(g, 300, 304, '', 'xt xs'), lg = txt(g, 300, 330, '', 'xm xs');
    return function (t) {
      const slide = 46 * sm(t, 17, 21), drift = Math.max(0, lin(t, 8, 9)) * (t < 16 ? (t - 8) * 40 : 8 * 40);
      ions.forEach((o) => { o.b.mv(185 + o.i * 46 + (o.j < 2 ? slide : 0), 100 + o.j * 44); });
      es.forEach((o) => { const sp = t >= 8 && t < 16, bx = o.x + 18 * Math.sin(t * o.v + o.ph), x = 175 + (((bx - 175) + (sp ? drift * o.v * 0.6 : 0) + (t >= 16 ? 8 * 40 * 0.6 * o.v : 0)) % 250 + 250) % 250; at(o.e, x, o.y + 14 * Math.cos(t * 1.1 * o.v + o.ph)); });
      op(bulb, t >= 8 && t < 16 ? lin(t, 9, 11) * (0.7 + 0.3 * Math.sin(t * 8)) : 0.15); op(arr, t >= 8 && t < 16 ? 1 : 0); op(ar2, t >= 16 && t < 22 ? 1 : 0); op(fT, t >= 16 && t < 22 ? 1 : 0);
      tl.textContent = t < 8 ? 'Ikatan logam' : t < 16 ? 'Pengaliran elektrik' : 'Kebolehtempaan';
      nt.textContent = t < 8 ? 'Ion logam positif dikelilingi lautan elektron bebas' : t < 16 ? 'Elektron bebas bergerak membawa cas' : 'Lapisan atom menggelongsor, ikatan logam tidak putus';
      op(lg, lin(t, 22, 24)); lg.textContent = 'Daya tarikan antara ion positif dan lautan elektron kekal.';
    };
  }

  // ---------- Bab 6: strong vs weak acid ----------
  function strongweak(s) {
    const g = E('g', {}, s), BX = [30, 320], BW = 250, top = 76, bot = 252, M = [[], []], rnd = k.rng(14);
    BX.forEach((x, i) => { E('rect', { x: x, y: top, width: BW, height: bot - top, rx: 8, 'class': 'xbox' }, g); txt(g, x + BW / 2, 44, i ? 'Asid lemah: CH₃COOH' : 'Asid kuat: HCl', 'xt xb'); });
    for (let b = 0; b < 2; b++) for (let i = 0; i < 8; i++) M[b].push({ x: BX[b] + 42 + (i % 4) * 55, y: 118 + Math.floor(i / 4) * 62, ph: rnd() * TAU, ha: k.ball(g, 15, '#8a96a8', 'HA'), h: k.ball(g, 9, RED, '+'), a: k.ball(g, 11, BLUE, '−') });
    const eq = [txt(g, 155, 274, 'HCl → H⁺ + Cl⁻', 'xt xs'), txt(g, 445, 274, 'CH₃COOH ⇌ H⁺ + CH₃COO⁻', 'xt xs')], ph = [txt(g, 155, 306, 'pH = 1', 'xt xb'), txt(g, 445, 306, 'pH = 3', 'xt xb')], nt = txt(g, 300, 332, '', 'xm xs');
    const ionised = (b, i, t) => (b === 0 ? sm(t, 6 + i * 0.5, 9 + i * 0.5) : (i === 2 || i === 6) ? sm(Math.sin(t * 0.9 + (i === 2 ? 0 : 2.6)), 0.1, 0.5) * lin(t, 6, 8) : 0);
    return function (t) {
      for (let b = 0; b < 2; b++) M[b].forEach((o, i) => { const f = ionised(b, i, t), j = jit(t, o.ph, 3); o.ha.mv(o.x + j[0], o.y + j[1]); o.ha.op(1 - f); o.h.mv(o.x - 18 * f + j[0] * 2, o.y - 12 * f + j[1] * 2); o.a.mv(o.x + 20 * f - j[0] * 2, o.y + 14 * f - j[1] * 2); o.h.op(f); o.a.op(f); });
      eq.forEach((e) => op(e, lin(t, 5, 7))); ph.forEach((e) => op(e, lin(t, 20, 22))); op(nt, lin(t, 24, 26)); nt.textContent = 'Kepekatan ion H⁺ tinggi pada asid kuat, rendah pada asid lemah';
    };
  }

  // ---------- Bab 6: pH scale ----------
  function phscale(s) {
    const g = E('g', {}, s), C = ['#e8203a', '#ee3b31', '#f2612a', '#f58a25', '#f7b320', '#f6d91f', '#c6dc2d', '#7fc241', '#3aa86a', '#2d9aa0', '#2d7fc1', '#3a62bd', '#4f4aae', '#6a3a9e', '#7a2f96'], rnd = k.rng(6);
    C.forEach((c, i) => { E('rect', { x: 40 + i * 32, y: 84, width: 32.5, height: 26, fill: c }, g); txt(g, 40 + (i + 0.5) * 32, 130, String(i), 'xt xs'); }); txt(g, 300, 154, 'skala pH (0 → 14)', 'xm xs');
    const ptr = E('path', { d: 'M-9 -12 L9 -12 L0 0 Z', fill: 'var(--ink)' }, g), val = txt(g, 0, 60, '', 'xt xb'); val.setAttribute('style', 'font-size:22px');
    E('rect', { x: 60, y: 176, width: 480, height: 110, rx: 10, 'class': 'xbox' }, g);
    const D = []; for (let i = 0; i < 40; i++) D.push({ x: 75 + rnd() * 450, y: 190 + rnd() * 84, ph: rnd() * TAU, h: E('circle', { r: 6, fill: RED }, g), o: E('circle', { r: 6, fill: BLUE }, g), ox: 75 + rnd() * 450, oy: 190 + rnd() * 84 });
    const kh = txt(g, 120, 168, '● H⁺', 'xt xs'), ko = txt(g, 200, 168, '● OH⁻', 'xt xs'); col(kh, RED); col(ko, BLUE); kh.setAttribute('text-anchor', 'start'); ko.setAttribute('text-anchor', 'start'); kh.setAttribute('x', 62); ko.setAttribute('x', 122);
    const nm = txt(g, 300, 314, '', 'xt xb'), nt = txt(g, 300, 336, '', 'xm xs');
    const K = [[0, 1], [6, 1], [12, 7], [16, 7], [24, 13], [30, 13]], pH = (t) => { for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return lerp(K[i - 1][1], K[i][1], sm(t, K[i - 1][0], K[i][0])); return 13; };
    return function (t) {
      const p = pH(t), x = 40 + (p + 0.5) * 32, nH = 1 + 34 * Math.exp(-(p - 1) * 0.8), nO = 1 + 34 * Math.exp(-(13 - p) * 0.8);
      ptr.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 82)'); val.setAttribute('x', x); val.setAttribute('y', 52); val.textContent = 'pH ' + p.toFixed(1);
      D.forEach((d, i) => { const j = jit(t, d.ph, 4); at(d.h, d.x + j[0], d.y + j[1]); at(d.o, d.ox - j[0], d.oy - j[1]); op(d.h, clampi(nH - i)); op(d.o, clampi(nO - i)); });
      nm.textContent = p < 4 ? 'Asid kuat: banyak H⁺' : p < 10 ? 'Neutral: H⁺ sama dengan OH⁻' : 'Alkali kuat: banyak OH⁻'; nt.textContent = t < 6 ? 'pH rendah bermakna kepekatan H⁺ tinggi' : t < 16 ? 'Setiap kenaikan 1 unit pH, kepekatan H⁺ menjadi 10 kali lebih rendah' : 'pH tinggi bermakna kepekatan OH⁻ tinggi';
    };
    function clampi(v) { return Math.max(0, Math.min(1, v)); }
  }

  // ---------- Bab 6: neutralisation at ion level ----------
  function neutral(s) {
    const g = E('g', {}, s), bx0 = 50, bx1 = 470, top = 86, bot = 290, rnd = k.rng(2);
    E('rect', { x: bx0, y: top, width: bx1 - bx0, height: bot - top, rx: 8, fill: WATER, opacity: 0.4 }, g); E('rect', { x: bx0, y: top, width: bx1 - bx0, height: bot - top, rx: 8, 'class': 'xbox' }, g);
    const dv = k.line(g, 260, top, 260, bot, GREY, 2, '5 4'); txt(g, 155, 66, 'HCl', 'xt xb'); txt(g, 365, 66, 'NaOH', 'xt xb');
    const P = [];
    for (let i = 0; i < 6; i++) {
      const hy = 112 + i * 28, mx = 90 + rnd() * 340, my = 112 + rnd() * 165, mx2 = 90 + rnd() * 340, my2 = 112 + rnd() * 165, qx = 90 + rnd() * 340, qy = 112 + rnd() * 165, rx = 90 + rnd() * 340, ry = 112 + rnd() * 165;
      P.push({ H: { b: k.ball(g, 9, RED, '+'), a: [80 + (i % 2) * 40, hy], m: [mx, my] }, C: { b: k.ball(g, 11, GREEN, '−'), a: [180 + (i % 2) * 40, hy], m: [mx2, my2] }, N: { b: k.ball(g, 10, GREY, '+'), a: [310 + (i % 2) * 40, hy], m: [qx, qy] }, O: { b: k.ball(g, 11, BLUE, '−'), a: [400 + (i % 2) * 20, hy], m: [rx, ry] }, w: k.ball(g, 13, '#29a6c9', 'H₂O'), ph: rnd() * TAU });
    }
    P.forEach((p) => p.w.t.setAttribute('font-size', 10));
    const th = E('rect', { x: 508, y: 100, width: 14, height: 170, rx: 7, 'class': 'xbox' }, g), lv = E('rect', { x: 510.5, width: 9, fill: RED, rx: 4 }, g), tt = txt(g, 515, 296, '', 'xt xs'), eq = txt(g, 300, 322, '', 'xt xb'), nt = txt(g, 260, 336, '', 'xm xs');
    return function (t) {
      const mix = sm(t, 4, 9), pair = sm(t, 12, 16), wat = sm(t, 16, 18);
      P.forEach((p, i) => {
        const j = jit(t, p.ph, 5);
        ['H', 'C', 'N', 'O'].forEach((k2) => { const o = p[k2], x0 = lerp(o.a[0], o.m[0], mix), y0 = lerp(o.a[1], o.m[1], mix); let x = x0 + j[0], y = y0 + j[1]; if (k2 === 'H' || k2 === 'O') { const mp = [(p.H.m[0] + p.O.m[0]) / 2, (p.H.m[1] + p.O.m[1]) / 2], off = k2 === 'H' ? -9 : 9; x = lerp(x, mp[0] + off, pair); y = lerp(y, mp[1], pair); o.b.op(1 - wat); } else o.b.op(1); o.b.mv(x, y); });
        const mp = [(p.H.m[0] + p.O.m[0]) / 2, (p.H.m[1] + p.O.m[1]) / 2]; p.w.mv(mp[0], mp[1]); p.w.op(wat);
      });
      op(dv, 1 - lin(t, 3, 5)); const h = 170 * (0.25 + 0.65 * sm(t, 12, 20)); lv.setAttribute('height', h.toFixed(1)); lv.setAttribute('y', (268 - h).toFixed(1)); tt.textContent = t < 12 ? '' : 'suhu naik';
      eq.textContent = t < 17 ? '' : 'H⁺ + OH⁻ → H₂O'; nt.textContent = t < 22 ? '' : 'Na⁺ dan Cl⁻ ialah ion pemerhati: terbentuk garam NaCl dan air'; op(nt, lin(t, 22, 24)); op(eq, lin(t, 17, 18.5));
    };
  }

  // ---------- Bab 6: standard solution ----------
  function standard(s) {
    const d = E('defs', {}, s), cp = E('clipPath', { id: 'xflask' }, d); E('path', { d: 'M483 60 V140 C440 150 430 190 430 215 C430 260 460 285 495 285 C530 285 560 260 560 215 C560 190 550 150 507 140 V60 Z' }, cp);
    const g = E('g', {}, s), FL = 'M483 60 V140 C440 150 430 190 430 215 C430 260 460 285 495 285 C530 285 560 260 560 215 C560 190 550 150 507 140 V60';
    const fg = E('g', {}, g), fliq = E('rect', { x: 425, width: 140, height: 240, fill: '#8fb8ee', 'clip-path': 'url(#xflask)', opacity: 0.85 }, fg); E('path', { d: FL, fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, fg); k.line(fg, 474, 100, 516, 100, RED, 3); txt(g, 566, 104, 'tanda', 'xm xs', 'end');
    const stp = E('rect', { x: 478, y: 46, width: 34, height: 16, rx: 3, fill: GREY }, fg), drp = E('circle', { r: 4, fill: '#8fb8ee' }, g), dropper = E('path', { d: 'M495 12 v34', stroke: GREY, 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
    E('rect', { x: 30, y: 262, width: 120, height: 12, rx: 3, fill: '#7a8aa0' }, g); E('rect', { x: 45, y: 276, width: 90, height: 26, rx: 4, fill: '#1f2a37' }, g); const rd = txt(g, 90, 296, '', 'xnuc'); rd.setAttribute('style', 'font-size:15px');
    const pile = E('ellipse', { cx: 90, cy: 256, rx: 18, ry: 7, fill: '#e8edf3', stroke: GREY }, g), bk = beaker(g, 218, 150, 100, 120), bliq = E('rect', { x: 221, width: 94, fill: '#bfe3f7', opacity: 0.7 }, g), grain = E('ellipse', { rx: 10, ry: 5, fill: '#e8edf3', stroke: GREY }, g);
    const stream = E('path', { d: 'M318 178 C400 120 470 70 495 64', fill: 'none', stroke: '#8fb8ee', 'stroke-width': 4, 'stroke-dasharray': '6 5' }, g);
    const T = [txt(g, 90, 40, 'Timbang', 'xt xb'), txt(g, 268, 40, 'Larutkan', 'xt xb'), txt(g, 470, 30, '', 'xt xb', 'end')], c1 = txt(g, 230, 316, '', 'xt xs'), c2 = txt(g, 230, 334, '', 'xt xb'); void T[2];
    const sub = txt(g, 270, 130, 'Na₂CO₃ + air suling', 'xm xs'), fl2 = txt(g, 495, 299, 'kelalang volumetrik 250 mL', 'xm xs');
    return function (t) {
      const w = sm(t, 1, 5), pr = sm(t, 6, 8), fillB = sm(t, 8, 10), tr = lin(t, 12, 15), rinse = sm(t, 15, 18), top2 = sm(t, 19, 27);
      rd.textContent = (2.65 * w).toFixed(2) + ' g'; pile.setAttribute('rx', (18 * w * (1 - pr)).toFixed(1)); pile.setAttribute('ry', (7 * w * (1 - pr)).toFixed(1));
      const gp = pr, gx = lerp(90, 268, gp), gy = lerp(250, 212, gp) - Math.sin(Math.PI * gp) * 40; at(grain, gx, gy); grain.setAttribute('cx', gx.toFixed(1)); grain.setAttribute('cy', gy.toFixed(1)); op(grain, t >= 6 && t < 9 ? 1 : 0);
      const bl = 0.6 * fillB * (1 - 0.7 * sm(t, 12, 16)) + 0.12 * rinse * 0, by = 270 - 100 * (bl * 0.9 + 0.0); bliq.setAttribute('y', by.toFixed(1)); bliq.setAttribute('height', (270 - by).toFixed(1));
      op(stream, t >= 12 && t < 16 ? 1 : 0); stream.setAttribute('stroke-dashoffset', (-t * 18).toFixed(1));
      const L = 0.38 * sm(t, 12, 16) + 0.12 * rinse + 0.5 * top2; fliq.setAttribute('y', (285 - 185 * L).toFixed(1));
      const dp = (t * 1.5) % 1; at(drp, 495, 62 + 28 * dp); op(drp, t >= 23 && t < 27 ? 1 : 0); op(dropper, t >= 19 && t < 27 ? 1 : 0);
      const sk = t >= 28 && t < 32 ? 9 * Math.sin((t - 28) * 7) : 0; fg.setAttribute('transform', 'rotate(' + sk.toFixed(1) + ' 495 200)'); op(stp, t >= 27.5 ? 1 : 0);
      c1.textContent = t < 30 ? '' : 'n = 2.65 ÷ 106 = 0.025 mol'; c2.textContent = t < 32 ? '' : 'M = 0.025 ÷ 0.250 = 0.100 mol dm⁻³'; op(c1, lin(t, 30, 31)); op(c2, lin(t, 32, 33.5)); op(sub, fillB * (1 - lin(t, 12, 14))); op(fl2, lin(t, 12, 14));
      T[2].textContent = t < 12 ? '' : t < 19 ? 'Pindahkan' : t < 27 ? 'Tambah air' : 'Goncang';
    };
  }

  // ---------- Bab 6: acid reactions ----------
  function acidreact(s) {
    const g = E('g', {}, s), gA = E('g', {}, g), gB = E('g', {}, g), rnd = k.rng(4);
    const tube = (gr, x, y, w, h, liqCol) => { E('rect', { x: x + 3, y: y + 40, width: w - 6, height: h - 40, fill: liqCol, opacity: 0.6 }, gr); return E('path', { d: 'M' + x + ' ' + y + ' V' + (y + h - w / 2) + ' a' + (w / 2) + ' ' + (w / 2) + ' 0 0 0 ' + w + ' 0 V' + y, fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, gr); };
    // A: acid + magnesium
    tube(gA, 70, 120, 64, 170, WATER); const mg = E('path', { d: 'M90 220 q8 -20 16 0 t16 0', fill: 'none', stroke: '#b0bac8', 'stroke-width': 7, 'stroke-linecap': 'round' }, gA); txt(gA, 102, 312, 'HCl + Mg', 'xt xs');
    E('path', { d: 'M102 120 V84 H270 V252 H318', fill: 'none', stroke: GREY, 'stroke-width': 4 }, gA);
    E('path', { d: 'M290 100 V235 a30 30 0 0 0 60 0 V100', fill: 'none', 'class': 'xbox', 'stroke-width': 3, opacity: 0 }, gA);
    const inv = E('path', { d: 'M296 110 H350 V240 H296 Z', fill: 'none', 'class': 'xbox', 'stroke-width': 3, 'stroke-dasharray': '' }, gA), gas = E('rect', { x: 298, y: 112, width: 50, height: 0, fill: '#b9dcf5', opacity: 0.9 }, gA); txt(gA, 323, 262, 'tabung terbalik', 'xm xs');
    const bA = []; for (let i = 0; i < 8; i++) bA.push({ e: E('circle', { r: 3.5, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.5 }, gA), o: rnd() });
    const bD = []; for (let i = 0; i < 5; i++) bD.push(E('circle', { r: 3, fill: '#b9dcf5', stroke: GREY }, gA));
    const sp = k.line(gA, 470, 220, 400, 220, '#a07a3a', 5), fl = E('path', { d: 'M0 0 q-10 -12 -4 -26 q5 9 8 1 q3 8 8 -1 q6 14 -12 26 z', fill: '#ff9d2e' }, gA), pop = E('g', {}, gA); const star = E('path', { d: 'M323 130 l8 22 22 -4 -14 16 14 18 -22 -4 -8 22 -8 -22 -22 4 14 -18 -14 -16 22 4 z', fill: '#ffd23a', stroke: '#e08a00' }, pop), popT = txt(pop, 323, 188, 'POP!', 'xt xb');
    const tA = txt(gA, 300, 36, 'Asid + logam reaktif', 'xt xb'), rA = txt(gA, 300, 336, '', 'xt xs');
    // B: acid + carbonate
    tube(gB, 60, 130, 90, 160, WATER); const chips = []; for (let i = 0; i < 5; i++) chips.push(E('rect', { x: 78 + i * 12, y: 262 - (i % 2) * 6, width: 10, height: 9, fill: '#f3f0e8', stroke: GREY }, gB)); txt(gB, 105, 312, 'HCl + CaCO₃', 'xt xs');
    E('path', { d: 'M105 130 V90 H330 V262', fill: 'none', stroke: GREY, 'stroke-width': 4 }, gB); tube(gB, 290, 170, 80, 130, '#f0f7ff'); const milk = E('rect', { x: 293, y: 210, width: 74, height: 88, fill: '#ffffff', opacity: 0 }, gB), mk = E('rect', { x: 293, y: 210, width: 74, height: 88, fill: '#d8dee6', opacity: 0 }, gB); txt(gB, 330, 322, 'air kapur', 'xt xs');
    const bB = [], bT = []; for (let i = 0; i < 8; i++) bB.push({ e: E('circle', { r: 3.5, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.5 }, gB), o: rnd() }); for (let i = 0; i < 6; i++) bT.push(E('circle', { r: 3, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.5 }, gB));
    const tB = txt(gB, 300, 36, 'Asid + karbonat logam', 'xt xb'), rB = txt(gB, 300, 336, '', 'xt xs');
    return function (t) {
      const oA = 1 - lin(t, 15.5, 16.5), oB = lin(t, 15.5, 16.5); op(gA, oA); op(gB, oB);
      const r1 = t >= 1 && t < 14 ? 1 : 0; op(mg, 1 - 0.85 * lin(t, 1, 12)); bA.forEach((b, i) => { const ph = (t * 0.9 + b.o + i * 0.2) % 1; at(b.e, 102 + (b.o - 0.5) * 36, 255 - 120 * ph); op(b.e, r1 * (1 - ph)); });
      bD.forEach((e, i) => { const ph = (t * 0.8 + i * 0.2) % 1; at(e, 322 + (i - 2) * 6, 238 - 90 * ph); op(e, t >= 2 && t < 11 ? 1 - ph * 0.5 : 0); }); const gl = 120 * sm(t, 2, 11); gas.setAttribute('height', gl.toFixed(1));
      const near = sm(t, 9, 12); sp.setAttribute('x1', lerp(470, 345, near) + 25); sp.setAttribute('x2', lerp(470, 345, near) + 95); at(fl, lerp(470, 345, near), 214); fl.setAttribute('transform', 'translate(' + lerp(470, 345, near).toFixed(1) + ' 214)'); op(fl, t >= 8 && t < 14 ? 0.7 + 0.3 * Math.sin(t * 18) : 0); op(sp, t >= 8 && t < 14 ? 1 : 0); op(pop, t >= 12 && t < 14 ? 1 : 0);
      rA.textContent = t < 12 ? 'Mg + 2HCl → MgCl₂ + H₂' : 'Gas hidrogen: bunyi "pop" dengan kayu uji menyala';
      const r2 = t >= 17 && t < 31 ? 1 : 0; bB.forEach((b, i) => { const ph = (t * 1.1 + b.o + i * 0.17) % 1; at(b.e, 105 + (b.o - 0.5) * 60, 265 - 110 * ph); op(b.e, r2 * (1 - ph)); }); bT.forEach((e, i) => { const ph = (t * 0.9 + i * 0.17) % 1; at(e, 330 + (i - 3) * 6, 290 - 70 * ph); op(e, t >= 19 ? 1 - ph : 0); });
      chips.forEach((c) => op(c, 1 - 0.7 * lin(t, 17, 30))); const mo = 0.9 * sm(t, 21, 29); milk.setAttribute('opacity', mo.toFixed(3)); mk.setAttribute('opacity', (0.25 * mo).toFixed(3));
      rB.textContent = t < 24 ? 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂' : 'Gas CO₂ menjadikan air kapur keruh';
    };
  }

  // ---------- Bab 6: salt preparation ----------
  function salts(s) {
    const g = E('g', {}, s), gA = E('g', {}, g), gB = E('g', {}, g), rnd = k.rng(12);
    // A: precipitation
    beaker(gA, 40, 120, 90, 120); E('rect', { x: 43, y: 150, width: 84, height: 87, fill: WATER, opacity: 0.6 }, gA); txt(gA, 85, 262, 'Pb(NO₃)₂', 'xt xs'); beaker(gA, 150, 120, 90, 120); E('rect', { x: 153, y: 150, width: 84, height: 87, fill: WATER, opacity: 0.6 }, gA); txt(gA, 195, 262, 'KI', 'xt xs');
    beaker(gA, 340, 150, 150, 130); const mlq = E('rect', { x: 343, width: 144, fill: WATER, opacity: 0.6 }, gA); const s1 = E('path', { d: 'M110 130 Q200 90 360 150', fill: 'none', stroke: WATER, 'stroke-width': 4, 'stroke-dasharray': '6 5' }, gA), s2 = E('path', { d: 'M215 130 Q300 100 400 150', fill: 'none', stroke: WATER, 'stroke-width': 4, 'stroke-dasharray': '6 5' }, gA);
    const Y = []; for (let i = 0; i < 36; i++) Y.push({ x: 350 + rnd() * 130, y0: 170 + rnd() * 60, t0: 6.5 + rnd() * 5, e: E('circle', { r: 5, fill: '#f2d11b', stroke: '#c9a800' }, gA) });
    const tA = txt(gA, 300, 36, 'Garam tak terlarutkan: tindak balas pemendakan', 'xt xb'), eA = txt(gA, 300, 316, '', 'xt xb'), nA = txt(gA, 300, 338, '', 'xm xs');
    // B: soluble salt from acid + metal oxide
    beaker(gB, 40, 130, 110, 130); const aq = E('rect', { x: 43, y: 175, width: 104, height: 82, fill: WATER, opacity: 0.6 }, gB), bl = E('rect', { x: 43, y: 175, width: 104, height: 82, fill: '#2d83d6', opacity: 0 }, gB); txt(gB, 95, 282, 'H₂SO₄ + CuO', 'xt xs');
    const blk = []; for (let i = 0; i < 12; i++) blk.push({ x: 60 + rnd() * 70, t0: 1.5 + rnd() * 4, ex: i < 3, e: E('circle', { r: 4, fill: '#1c1c1c' }, gB) });
    E('path', { d: 'M240 130 H350 L310 190 H280 Z', fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, gB); const res = E('ellipse', { cx: 295, cy: 160, rx: 22, ry: 5, fill: '#1c1c1c', opacity: 0 }, gB); txt(gB, 295, 118, 'turas', 'xm xs'); const fl = beaker(gB, 262, 236, 66, 60), fq = E('rect', { x: 265, width: 60, fill: '#2d83d6', opacity: 0.7 }, gB);
    const dr = E('circle', { r: 3.5, fill: '#2d83d6' }, gB);
    E('path', { d: 'M440 220 Q490 290 540 220', fill: 'none', 'class': 'xbox', 'stroke-width': 3 }, gB); const cr = []; for (let i = 0; i < 7; i++) cr.push({ t0: 32 + i * 0.7, x: 462 + i * 12, y: 240 + (i % 2) * 6, e: E('path', { d: 'M0 -7 L7 0 L0 7 L-7 0 Z', fill: '#2d83d6', stroke: '#1a5da3' }, gB) });
    const fire = E('path', { d: 'M490 300 q-16 -14 -8 -28 q5 9 8 2 q3 8 8 -2 q8 14 -8 28 z', fill: '#ff9d2e' }, gB); txt(gB, 490, 324, 'penyejatan', 'xm xs');
    const tB = txt(gB, 300, 36, 'Garam terlarutkan: asid + oksida logam', 'xt xb'), eB = txt(gB, 300, 336, '', 'xt xb');
    return function (t) {
      const oA = 1 - lin(t, 17.5, 18.5), oB = lin(t, 17.5, 18.5); op(gA, oA); op(gB, oB);
      const lvl = sm(t, 3, 7); mlq.setAttribute('y', (278 - 100 * lvl).toFixed(1)); mlq.setAttribute('height', (100 * lvl).toFixed(1)); op(s1, t >= 3 && t < 7.5 ? 1 : 0); op(s2, t >= 3 && t < 7.5 ? 1 : 0); s1.setAttribute('stroke-dashoffset', (-t * 14).toFixed(1)); s2.setAttribute('stroke-dashoffset', (-t * 14).toFixed(1));
      Y.forEach((o) => { const u = lin(t, o.t0, o.t0 + 3); at(o.e, o.x, lerp(o.y0, 268, u * u)); op(o.e, t >= o.t0 ? 1 : 0); });
      eA.textContent = t < 13 ? '' : 'Pb²⁺ + 2I⁻ → PbI₂ (mendakan kuning)'; nA.textContent = t < 15 ? '' : 'Turas, bilas dengan air suling, kemudian keringkan'; op(eA, lin(t, 13, 14.5)); op(nA, lin(t, 15, 16.5));
      const bu = sm(t, 4, 9); bl.setAttribute('opacity', (0.65 * bu).toFixed(3)); blk.forEach((o) => { const u = lin(t, 18 + o.t0 * 0.9, 18 + o.t0 * 0.9 + 1.2); void u; });
      blk.forEach((o) => { const tt = t - 18, u = lin(tt, o.t0 - 1, o.t0 + 1.5), y = lerp(105, 250, u); at(o.e, o.x, y); op(o.e, tt >= o.t0 - 1 ? (o.ex || tt < o.t0 + 6 ? 1 : 1 - lin(tt, o.t0 + 6, o.t0 + 8)) : 0); });
      const fil = sm(t, 26, 31); op(res, lin(t, 26, 28)); fq.setAttribute('y', (294 - 50 * fil).toFixed(1)); fq.setAttribute('height', (50 * fil).toFixed(1)); const dp = (t * 1.6) % 1; at(dr, 295, 192 + 44 * dp); op(dr, t >= 26 && t < 31 ? 1 : 0);
      cr.forEach((o) => { o.e.setAttribute('transform', 'translate(' + o.x + ' ' + o.y + ')'); op(o.e, lin(t, o.t0, o.t0 + 1)); }); op(fire, t >= 31 && t < 38 ? 0.7 + 0.3 * Math.sin(t * 15) : 0);
      eB.textContent = t < 20 ? '' : 'CuO + H₂SO₄ → CuSO₄ + H₂O'; op(eB, lin(t, 20, 22));
    };
  }

  X.register([
    { id: 'mgcl2', nodes: ['b5n2'], ch: 5, icon: '🧲', dur: 30, build: mgcl2, en: 'Ionic bond: magnesium chloride (MgCl₂)', ms: 'Ikatan ion: magnesium klorida (MgCl₂)',
      caps: [[0, 'Atom magnesium (2.8.2) mempunyai 2 elektron valens. Setiap atom klorin (2.8.7) mempunyai 7 elektron valens.'], [4, 'Dua atom klorin mendekati satu atom magnesium.'], [9, 'Magnesium perlu melepaskan 2 elektron. Setiap klorin perlu menerima 1 elektron untuk mencapai oktet.'], [13, 'Satu elektron dipindahkan kepada setiap atom klorin.'], [19, 'Magnesium menjadi ion Mg²⁺ dan setiap klorin menjadi ion Cl⁻.'], [22, 'Ion positif dan negatif saling menarik melalui daya tarikan elektrostatik yang kuat.'], [27, 'Formula ialah MgCl₂ kerana satu ion Mg²⁺ memerlukan dua ion Cl⁻ untuk mengimbangi cas.']],
      q: { q: 'Mengapakah formula magnesium klorida ialah MgCl₂?', o: ['Magnesium menerima dua elektron', 'Satu ion Mg²⁺ memerlukan dua ion Cl⁻ untuk mengimbangi cas', 'Klorin menderma elektron kepada magnesium'], a: 1, e: 'Cas +2 pada Mg²⁺ diimbangi oleh dua ion Cl⁻, setiap satu bercas −1.' } },
    { id: 'multibond', nodes: ['b5n3'], ch: 5, icon: '🔗', dur: 32, build: multibond, en: 'Double and triple covalent bonds (CO₂ and N₂)', ms: 'Ikatan kovalen ganda dua dan ganda tiga (CO₂ dan N₂)',
      caps: [[0, 'Dalam karbon dioksida, atom karbon mempunyai 4 elektron valens dan setiap atom oksigen mempunyai 6.'], [3, 'Karbon berkongsi 2 elektron dengan setiap oksigen. Setiap oksigen menyumbang 2 elektron.'], [9, 'Setiap dua pasangan elektron yang dikongsi menjadi ikatan kovalen ganda dua. Semua atom mencapai oktet.'], [16, 'Dalam nitrogen, setiap atom mempunyai 5 elektron valens dan memerlukan 3 lagi untuk mencapai oktet.'], [19, 'Dua atom nitrogen berkongsi 3 elektron setiap satu, iaitu tiga pasangan elektron.'], [26, 'Tiga pasangan dikongsi membentuk ikatan kovalen ganda tiga. Setiap nitrogen juga mempunyai satu pasangan elektron bebas.']],
      q: { q: 'Berapakah pasangan elektron yang dikongsi dalam molekul nitrogen, N₂?', o: ['Satu', 'Dua', 'Tiga'], a: 2, e: 'Setiap atom N memerlukan 3 elektron untuk mencapai oktet, maka dikongsi 3 pasangan membentuk ikatan ganda tiga.' } },
    { id: 'conduct', nodes: ['b5n4'], ch: 5, icon: '💡', dur: 34, build: conduct, en: 'Electrical conductivity: ionic and covalent compounds', ms: 'Kekonduksian elektrik: sebatian ion dan kovalen',
      caps: [[0, 'Natrium klorida pepejal: ion terikat kuat dalam kekisi dan tidak bebas bergerak. Mentol tidak menyala.'], [10, 'Apabila dileburkan atau dilarutkan dalam air, kekisi runtuh dan ion menjadi bebas bergerak.'], [14, 'Ion positif bergerak ke elektrod negatif dan ion negatif ke elektrod positif. Ion membawa cas, maka mentol menyala.'], [22, 'Sebatian kovalen terdiri daripada molekul neutral. Tiada ion bebas, maka ia tidak mengalirkan elektrik.']],
      q: { q: 'Mengapakah natrium klorida pepejal tidak mengalirkan elektrik?', o: ['Tiada ion dalam natrium klorida pepejal', 'Ion tidak bebas bergerak', 'Elektron terlalu banyak'], a: 1, e: 'Ion wujud dalam pepejal tetapi terikat tetap dalam kekisi. Hanya ion yang bebas bergerak dapat membawa cas.' } },
    { id: 'simplegiant', nodes: ['b5n4'], ch: 5, icon: '🌡️', dur: 30, build: simplegiant, en: 'Melting points: simple molecules and ionic lattice', ms: 'Takat lebur: molekul ringkas dan kekisi ion',
      caps: [[0, 'Dua bahan dipanaskan dengan cara yang sama: sebatian kovalen ringkas dan natrium klorida.'], [4, 'Dalam sebatian kovalen ringkas, atom terikat kuat dalam molekul tetapi daya tarikan antara molekul adalah lemah.'], [7, 'Daya yang lemah mudah diatasi dengan sedikit tenaga haba, maka takat lebur rendah.'], [12, 'Dalam natrium klorida, setiap ion ditarik kuat oleh banyak ion bercas bertentangan melalui ikatan ion.'], [22, 'Tenaga haba yang sangat banyak diperlukan untuk mengatasi daya yang kuat itu, maka takat lebur tinggi.']],
      q: { q: 'Mengapakah sebatian kovalen ringkas mempunyai takat lebur yang rendah?', o: ['Daya tarikan antara molekul lemah', 'Ikatan kovalen dalam molekul lemah', 'Ia mengandungi ion'], a: 0, e: 'Semasa peleburan, hanya daya tarikan antara molekul diatasi, bukan ikatan kovalen dalam molekul. Daya itu lemah.' } },
    { id: 'metallic', nodes: ['b5n6'], ch: 5, icon: '🔩', dur: 28, build: metallic, en: 'Metallic bonding', ms: 'Ikatan logam',
      caps: [[0, 'Dalam logam, atom melepaskan elektron valens. Terbentuk ion logam positif yang tersusun dalam kekisi.'], [4, 'Elektron valens bergerak bebas di antara ion, dipanggil lautan elektron.'], [8, 'Apabila beza keupayaan dikenakan, elektron bebas mengalir dan membawa cas. Logam mengalirkan elektrik.'], [16, 'Apabila logam ditempa, lapisan ion menggelongsor melepasi satu sama lain.'], [22, 'Ikatan logam tidak putus kerana lautan elektron masih menarik ion positif. Maka logam boleh ditempa dan ditarik.']],
      q: { q: 'Apakah yang membolehkan logam mengalirkan elektrik?', o: ['Ion positif bergerak bebas', 'Elektron bebas dalam lautan elektron', 'Molekul neutral'], a: 1, e: 'Elektron valens yang bebas bergerak membawa cas apabila beza keupayaan dikenakan.' } },
    { id: 'strongweak', nodes: ['b6n2'], ch: 6, icon: '⚡', dur: 34, build: strongweak, en: 'Strong and weak acids: ionisation', ms: 'Asid kuat dan asid lemah: pengionan',
      caps: [[0, 'Dua asid dengan kepekatan yang sama: asid hidroklorik dan asid etanoik. Setiap molekul asid ditunjukkan sebagai HA.'], [5, 'Asid kuat mengion lengkap dalam air. Semua molekul menghasilkan ion H⁺.'], [12, 'Asid lemah mengion separa. Hanya sedikit molekul menjadi ion dan tindak balas boleh berbalik.'], [20, 'Asid kuat mempunyai kepekatan ion H⁺ yang lebih tinggi, maka pH-nya lebih rendah.'], [24, 'Kekuatan asid bergantung pada darjah pengionan, bukan pada kepekatan asid.']],
      q: { q: 'Apakah yang menjadikan sesuatu asid itu kuat?', o: ['Ia mengion lengkap dalam air', 'Ia mempunyai kepekatan yang tinggi', 'Ia mempunyai banyak atom hidrogen'], a: 0, e: 'Asid kuat mengion sepenuhnya dalam air untuk menghasilkan kepekatan ion H⁺ yang tinggi.' } },
    { id: 'phscale', nodes: ['b6n2'], ch: 6, icon: '🌈', dur: 30, build: phscale, en: 'The pH scale and ion concentration', ms: 'Skala pH dan kepekatan ion',
      caps: [[0, 'Skala pH daripada 0 hingga 14 mengukur keasidan atau kealkalian larutan.'], [0, 'Pada pH 1, larutan sangat berasid. Terdapat banyak ion H⁺.'], [6, 'Apabila pH meningkat, kepekatan ion H⁺ berkurang. Setiap kenaikan 1 unit pH, kepekatan H⁺ menjadi sepuluh kali lebih rendah.'], [12, 'Pada pH 7, larutan neutral. Kepekatan H⁺ sama dengan OH⁻.'], [16, 'Apabila pH melebihi 7, kepekatan OH⁻ semakin tinggi.'], [24, 'Pada pH 13, larutan sangat beralkali dengan banyak ion OH⁻.']],
      q: { q: 'Apakah yang berlaku kepada kepekatan ion H⁺ apabila pH meningkat daripada 3 kepada 4?', o: ['Menjadi sepuluh kali lebih rendah', 'Menjadi sepuluh kali lebih tinggi', 'Tidak berubah'], a: 0, e: 'pH ialah skala logaritma. Setiap kenaikan 1 unit pH bermakna kepekatan H⁺ menjadi sepuluh kali lebih rendah.' } },
    { id: 'neutral', nodes: ['b6n4'], ch: 6, icon: '⚖️', dur: 30, build: neutral, en: 'Neutralisation at the ion level', ms: 'Peneutralan pada peringkat ion',
      caps: [[0, 'Asid hidroklorik mengandungi ion H⁺ dan Cl⁻. Natrium hidroksida mengandungi ion Na⁺ dan OH⁻.'], [4, 'Apabila dicampur, semua ion bergerak bebas dalam larutan.'], [12, 'Ion H⁺ daripada asid bergabung dengan ion OH⁻ daripada alkali.'], [16, 'Terbentuk molekul air. Tindak balas ini membebaskan haba, maka suhu meningkat.'], [22, 'Ion Na⁺ dan Cl⁻ tidak berubah. Ia kekal dalam larutan sebagai garam natrium klorida.']],
      q: { q: 'Apakah persamaan ion bagi tindak balas peneutralan?', o: ['Na⁺ + Cl⁻ → NaCl', 'H⁺ + OH⁻ → H₂O', 'H₂ + O₂ → H₂O'], a: 1, e: 'Dalam semua peneutralan asid dengan alkali, ion H⁺ bergabung dengan ion OH⁻ membentuk air.' } },
    { id: 'standard', nodes: ['b6n3'], ch: 6, icon: '🧴', dur: 36, build: standard, en: 'Preparing a standard solution', ms: 'Penyediaan larutan piawai',
      caps: [[0, 'Untuk menyediakan 250 mL larutan natrium karbonat 0.100 mol dm⁻³, timbang tepat 2.65 g natrium karbonat.'], [6, 'Pindahkan pepejal ke dalam bikar dan larutkan dengan sedikit air suling.'], [12, 'Pindahkan larutan ke dalam kelalang volumetrik 250 mL menggunakan corong. Bilas bikar dan corong dengan air suling dan masukkan bilasan.'], [19, 'Tambahkan air suling sehingga hampir tanda, kemudian gunakan penitis sehingga bahagian bawah meniskus tepat pada tanda.'], [27, 'Sumbat kelalang dan songsangkan beberapa kali untuk mencampurkan larutan.'], [30, 'Kepekatan: bilangan mol = 2.65 ÷ 106 = 0.025 mol. Kepekatan = 0.025 ÷ 0.250 = 0.100 mol dm⁻³.']],
      q: { q: 'Mengapakah air suling ditambah dengan penitis menghampiri tanda pada kelalang volumetrik?', o: ['Supaya larutan menjadi lebih pekat', 'Supaya isi padu larutan tepat pada tanda', 'Supaya pepejal larut lebih cepat'], a: 1, e: 'Isi padu larutan mesti tepat 250 mL supaya kepekatan yang dikira adalah tepat.' } },
    { id: 'acidreact', nodes: ['b6n1'], ch: 6, icon: '🧯', dur: 32, build: acidreact, en: 'Acids reacting with metals and carbonates', ms: 'Tindak balas asid dengan logam dan karbonat',
      caps: [[0, 'Asid hidroklorik bertindak balas dengan magnesium. Pita magnesium semakin susut dan gelembung gas terhasil.'], [2, 'Gas dikumpulkan dalam tabung uji terbalik.'], [9, 'Kayu uji menyala didekatkan. Gas terbakar dengan bunyi "pop", maka gas ialah hidrogen. Garam yang terbentuk ialah magnesium klorida.'], [16, 'Asid hidroklorik bertindak balas dengan kalsium karbonat. Gelembung gas terhasil.'], [19, 'Gas dialirkan ke dalam air kapur.'], [24, 'Air kapur menjadi keruh. Maka gas ialah karbon dioksida. Hasil lain ialah garam dan air.']],
      q: { q: 'Bagaimanakah gas karbon dioksida dikenal pasti?', o: ['Kayu uji menyala berbunyi "pop"', 'Menukarkan air kapur menjadi keruh', 'Menukarkan kertas litmus biru menjadi merah'], a: 1, e: 'Karbon dioksida menjadikan air kapur keruh kerana terbentuk mendakan kalsium karbonat.' } },
    { id: 'salts', nodes: ['b6n5'], ch: 6, icon: '🧂', dur: 38, build: salts, en: 'Preparing salts', ms: 'Penyediaan garam',
      caps: [[0, 'Garam tak terlarutkan disediakan melalui tindak balas pemendakan. Larutan plumbum(II) nitrat dicampurkan dengan larutan kalium iodida.'], [7, 'Mendakan kuning plumbum(II) iodida terbentuk dan mendak ke dasar.'], [13, 'Persamaan ion: Pb²⁺ + 2I⁻ → PbI₂. Mendakan ditapis, dibilas dengan air suling dan dikeringkan.'], [18, 'Garam terlarutkan disediakan daripada asid dan oksida logam. Serbuk kuprum(II) oksida ditambah kepada asid sulfurik panas sehingga berlebihan.'], [26, 'Campuran ditapis untuk membuang kuprum(II) oksida yang berlebihan. Hasil turasan ialah larutan biru kuprum(II) sulfat.'], [31, 'Larutan dipanaskan untuk menyejat sebahagian air dan disejukkan supaya hablur garam terbentuk.']],
      q: { q: 'Mengapakah kuprum(II) oksida ditambah sehingga berlebihan semasa menyediakan kuprum(II) sulfat?', o: ['Supaya semua asid bertindak balas', 'Supaya larutan menjadi lebih panas', 'Supaya warna larutan lebih gelap'], a: 0, e: 'Oksida yang berlebihan memastikan semua asid bertindak balas. Lebihan pepejal yang tidak larut kemudian ditapis.' } }
  ]);
})();
