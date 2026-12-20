// Animated explainers, batch D: Bab 7 (rate of reaction) and Bab 8 (alloys). Pure functions of time t.
(function () {
  'use strict';
  const X = window.Explain, k = X.kit, E = k.E, lin = k.lin, sm = k.sm, lerp = k.lerp, op = k.op, at = k.at, txt = k.txt, TAU = k.TAU;
  const BLUE = k.BLUE, GREEN = k.GREEN, ORANGE = k.ORANGE, RED = k.RED, GOLD = k.GOLD, GREY = '#8a96a8';
  const jit = (t, ph, a) => [a * Math.sin(t * 2.3 + ph), a * Math.cos(t * 1.9 + ph * 1.3)];

  // ---------- rate graph: volume vs time ----------
  function rategraph(s) {
    const g = E('g', {}, s), X0 = 80, Y0 = 280, W = 440, H = 200, TM = 60, VM = 50;
    const px = (tt) => X0 + tt / TM * W, py = (v) => Y0 - v / VM * H, V = (tt) => VM * (1 - Math.exp(-tt / 18));
    k.line(g, X0, Y0, X0 + W, Y0, 'var(--ink)', 2.5); k.line(g, X0, Y0, X0, Y0 - H - 10, 'var(--ink)', 2.5);
    txt(g, X0 + W / 2, 318, 'Masa / s', 'xm xs'); const yl = txt(g, 24, 180, 'Isi padu gas / cm³', 'xm xs'); yl.setAttribute('transform', 'rotate(-90 24 180)');
    [0, 20, 40, 60].forEach((v) => txt(g, px(v), 298, String(v), 'xm xs')); [0, 25, 50].forEach((v) => txt(g, 66, py(v) + 4, String(v), 'xm xs', 'end'));
    let d = ''; for (let i = 0; i <= 60; i++) d += (i ? 'L' : 'M') + px(i).toFixed(1) + ' ' + py(V(i)).toFixed(1); E('path', { d: d, fill: 'none', stroke: 'var(--line, #c8d0dc)', 'stroke-width': 3, opacity: 0.5 }, g);
    const cur = E('path', { d: '', fill: 'none', stroke: BLUE, 'stroke-width': 4 }, g), dot = E('circle', { r: 6, fill: BLUE }, g);
    const tan = k.line(g, 0, 0, 0, 0, RED, 3.5), tdot = E('circle', { r: 6, fill: RED }, g);
    const avl = k.line(g, px(0), py(0), px(0), py(0), GREEN, 3.5, '7 5'), avh = k.line(g, px(0), py(0), px(0), py(0), GOLD, 3, '4 4'), avv = k.line(g, px(0), py(0), px(0), py(0), GOLD, 3, '4 4');
    const t1 = txt(g, 300, 34, '', 'xt xb'), t2 = txt(g, 392, 150, '', 'xt xs'), t3 = txt(g, 300, 336, '', 'xt xs');
    return function (t) {
      const ct = Math.min(60, t * 60 / 18); let p = ''; for (let i = 0; i <= 60; i++) { if (i > ct) break; p += (i ? 'L' : 'M') + px(i).toFixed(1) + ' ' + py(V(i)).toFixed(1); } if (ct < 60) p += 'L' + px(ct).toFixed(1) + ' ' + py(V(ct)).toFixed(1); cur.setAttribute('d', p); at(dot, px(ct), py(V(ct))); op(dot, 1 - lin(t, 18, 19));
      // average rate: 0 to 30 s (t 19..25)
      const ua = sm(t, 19, 22), a1 = 30, av = V(a1) / a1; op(avl, ua * (1 - lin(t, 38, 39))); avl.setAttribute('x1', px(0)); avl.setAttribute('y1', py(0)); avl.setAttribute('x2', lerp(px(0), px(a1), ua)); avl.setAttribute('y2', lerp(py(0), py(V(a1)), ua));
      const hv = sm(t, 22, 25); op(avh, hv * (1 - lin(t, 38, 39))); avh.setAttribute('x1', px(a1)); avh.setAttribute('y1', py(0)); avh.setAttribute('x2', px(a1)); avh.setAttribute('y2', lerp(py(0), py(V(a1)), hv)); op(avv, hv * (1 - lin(t, 38, 39))); avv.setAttribute('x1', px(0)); avv.setAttribute('y1', py(V(a1))); avv.setAttribute('x2', lerp(px(0), px(a1), hv)); avv.setAttribute('y2', py(V(a1)));
      // tangent at 15 s (t 28..38)
      const tt = 15, sl = (VM / 18) * Math.exp(-tt / 18), up = sm(t, 28, 31), len = 15 * up, x0 = px(tt), y0 = py(V(tt)), dx = len * W / TM, dy = len * sl * H / VM;
      op(tan, up * (1 - lin(t, 44, 45))); tan.setAttribute('x1', x0 - dx); tan.setAttribute('y1', y0 + dy); tan.setAttribute('x2', x0 + dx); tan.setAttribute('y2', y0 - dy); at(tdot, x0, y0); op(tdot, up * (1 - lin(t, 44, 45)));
      t1.textContent = t < 18 ? 'Graf isi padu gas melawan masa' : t < 28 ? 'Kadar tindak balas purata' : 'Kadar tindak balas pada masa tertentu';
      t2.textContent = t < 25 ? '' : t < 38 ? '' : ''; t3.textContent = t < 18 ? 'Graf semakin landai: tindak balas semakin perlahan' : t < 28 ? 'Kadar purata = jumlah perubahan ÷ jumlah masa = ' + av.toFixed(2) + ' cm³ s⁻¹' : 'Kadar pada 15 s = kecerunan tangen pada titik itu = ' + sl.toFixed(2) + ' cm³ s⁻¹';
      op(t3, 1);
    };
  }

  // ---------- factors: concentration, size, temperature-free (pressure) with deterministic collisions ----------
  function factors(s) {
    const g = E('g', {}, s), rnd = k.rng(17), BX = [[40, 'Kepekatan rendah'], [320, 'Kepekatan tinggi']], pts = [[], []], P = [[], []];
    BX.forEach((b, i) => { E('rect', { x: b[0], y: 76, width: 240, height: 170, rx: 8, 'class': 'xbox' }, g); txt(g, b[0] + 120, 54, b[1], 'xt xb'); });
    const big = [12, 28];
    for (let b = 0; b < 2; b++) for (let i = 0; i < big[b]; i++) { pts[b].push({ x: BX[b][0] + 14 + rnd() * 212, y: 90 + rnd() * 142, fx: 0.5 + rnd(), fy: 0.5 + rnd(), ph: rnd() * TAU, e: E('circle', { r: 5, fill: i % 4 === 0 ? ORANGE : BLUE }, g) }); }
    const flash = [[], []]; for (let b = 0; b < 2; b++) for (let i = 0; i < 12; i++) flash[b].push({ ph: rnd() * 8, e: E('circle', { r: 10, fill: 'none', stroke: GOLD, 'stroke-width': 3 }, g) });
    const cnt = [txt(g, 160, 272, '', 'xt xs'), txt(g, 440, 272, '', 'xt xs')], nt = txt(g, 300, 306, '', 'xt xb'), n2 = txt(g, 300, 332, '', 'xm xs');
    return function (t) {
      const hit = [0, 0];
      for (let b = 0; b < 2; b++) {
        pts[b].forEach((o) => { const x0 = BX[b][0] + 14, w = 212, ux = (o.x - x0) / w + 0.1 * o.fx * t * 0.35, tx = Math.abs(((ux % 2) + 2) % 2 - 1), uy = (o.y - 90) / 142 + 0.1 * o.fy * t * 0.35, ty = Math.abs(((uy % 2) + 2) % 2 - 1); at(o.e, x0 + tx * w, 90 + ty * 142); });
        flash[b].forEach((f, i) => { const rate = b ? 1 : 0.35, ph = ((t * rate * 0.9 + f.ph) % 3) / 3; const active = ph < 0.35; const o = pts[b][i % pts[b].length]; at(f.e, +o.e.getAttribute('cx'), +o.e.getAttribute('cy')); f.e.setAttribute('r', (6 + ph * 22).toFixed(1)); op(f.e, active ? 1 - ph / 0.35 : 0); if (active && ph < 0.05) hit[b]++; });
      }
      const sec = t < 1 ? 0 : t;
      cnt[0].textContent = 'Perlanggaran berkesan: sedikit'; cnt[1].textContent = 'Perlanggaran berkesan: banyak'; op(cnt[0], lin(t, 4, 6)); op(cnt[1], lin(t, 4, 6)); void sec;
      nt.textContent = t < 8 ? 'Zarah lebih banyak dalam isi padu yang sama' : t < 18 ? 'Zarah lebih rapat, perlanggaran lebih kerap' : 'Kadar tindak balas lebih tinggi';
      n2.textContent = t < 18 ? 'Kekerapan perlanggaran berkesan meningkat' : 'Sama untuk tekanan tinggi dan zarah lebih kecil';
    };
  }

  // ---------- alloys ----------
  function alloys(s) {
    const g = E('g', {}, s), rnd = k.rng(9), A = [], B = [];
    E('rect', { x: 30, y: 70, width: 260, height: 190, rx: 8, 'class': 'xbox' }, g); E('rect', { x: 310, y: 70, width: 260, height: 190, rx: 8, 'class': 'xbox' }, g); txt(g, 160, 50, 'Logam tulen', 'xt xb'); txt(g, 440, 50, 'Aloi', 'xt xb');
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { A.push({ i: i, j: j, b: k.ball(g, 17, '#3f6fc9', '') }); const big = (i + j * 2) % 7 === 3; B.push({ i: i, j: j, big: big, b: k.ball(g, big ? 23 : 17, big ? ORANGE : '#3f6fc9', '') }); }
    const ar = k.arrow(g, 20, 130, 60, 130, RED, 5), ar2 = k.arrow(g, 300, 130, 340, 130, RED, 5), nt = txt(g, 160, 286, '', 'xt xs'), nt2 = txt(g, 440, 286, '', 'xt xs'), kt = txt(g, 300, 322, '', 'xt xb');
    return function (t) {
      const slide = 36 * sm(t, 8, 12), force = lin(t, 7, 8) * (1 - lin(t, 14, 15)), blockp = sm(t, 8, 10), back = sm(t, 12, 14);
      A.forEach((o) => { o.b.mv(60 + o.i * 36 + (o.j < 2 ? slide : 0), 100 + o.j * 38); });
      B.forEach((o) => { const x = 340 + o.i * 36 + (o.j < 2 ? 36 * 0.25 * blockp : 0) * (1 - 0 * back); o.b.mv(x, 100 + o.j * 38 + (o.big ? 0 : 0)); });
      op(ar, force); op(ar2, force);
      nt.textContent = t < 8 ? 'Atom sama saiz, susunan teratur' : 'Lapisan mudah menggelongsor';
      nt2.textContent = t < 8 ? 'Atom berlainan saiz mengganggu susunan' : 'Atom asing menghalang gelongsoran';
      kt.textContent = t < 16 ? '' : 'Contoh: gangsa, loyang, keluli, piuter'; op(kt, lin(t, 16, 18));
    };
  }

  X.register([
    { id: 'rategraph', nodes: ['b7n2'], ch: 7, icon: '📈', dur: 48, build: rategraph, en: 'Reading the rate from a graph', ms: 'Membaca kadar tindak balas daripada graf',
      caps: [[0, 'Isi padu gas yang dibebaskan diplotkan melawan masa. Graf mula curam kemudian semakin landai.'], [18, 'Graf menjadi landai kerana bahan tindak balas semakin habis dan kadar tindak balas berkurang.'], [19, 'Kadar tindak balas purata ialah jumlah isi padu gas dibahagi jumlah masa. Contohnya antara 0 hingga 30 saat.'], [28, 'Kadar tindak balas pada masa tertentu ditentukan dengan melukis tangen pada titik itu. Kecerunan tangen ialah kadar tindak balas pada masa tersebut.']],
      q: { q: 'Bagaimanakah kadar tindak balas pada masa tertentu ditentukan daripada graf?', o: ['Kecerunan tangen pada titik itu', 'Isi padu akhir dibahagi masa akhir', 'Luas di bawah graf'], a: 0, e: 'Kecerunan tangen pada titik masa tertentu memberi kadar tindak balas pada masa itu.' } },
    { id: 'factors', nodes: ['b7n3'], ch: 7, icon: '🎯', dur: 28, build: factors, en: 'Factors: concentration and effective collisions', ms: 'Faktor: kepekatan dan perlanggaran berkesan',
      caps: [[0, 'Dua bekas mengandungi bahan tindak balas yang sama. Bekas kanan mempunyai kepekatan yang lebih tinggi, maka lebih banyak zarah.'], [8, 'Dalam isi padu yang sama, zarah lebih rapat. Perlanggaran antara zarah menjadi lebih kerap.'], [18, 'Kekerapan perlanggaran berkesan meningkat, maka kadar tindak balas lebih tinggi. Prinsip sama untuk tekanan gas dan saiz zarah yang lebih kecil.']],
      q: { q: 'Mengapakah kadar tindak balas meningkat apabila kepekatan meningkat?', o: ['Kekerapan perlanggaran berkesan meningkat', 'Tenaga pengaktifan berkurang', 'Zarah bergerak lebih perlahan'], a: 0, e: 'Lebih banyak zarah per unit isi padu menyebabkan perlanggaran berkesan lebih kerap.' } },
    { id: 'alloys', nodes: ['b8n1'], ch: 8, icon: '🛠️', dur: 24, build: alloys, en: 'Why alloys are harder than pure metals', ms: 'Mengapa aloi lebih keras daripada logam tulen',
      caps: [[0, 'Dalam logam tulen, atom yang sama saiz tersusun teratur dalam lapisan.'], [7, 'Apabila daya dikenakan, lapisan atom mudah menggelongsor. Logam tulen lembut dan mudah ditempa.'], [8, 'Dalam aloi, atom unsur lain yang berbeza saiz menggangu susunan teratur.'], [10, 'Atom asing menghalang lapisan daripada menggelongsor. Maka aloi lebih keras dan kuat.']],
      q: { q: 'Mengapakah aloi lebih keras daripada logam tulen?', o: ['Atom asing menghalang lapisan daripada menggelongsor', 'Atom dalam aloi bergerak lebih laju', 'Aloi mengandungi molekul'], a: 0, e: 'Atom yang berbeza saiz mengganggu susunan teratur lalu menghalang gelongsoran lapisan atom.' } }
  ]);
})();
