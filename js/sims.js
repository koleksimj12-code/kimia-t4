// Interactive labs: equation balancer, electron arrangement builder, reaction-rate (collision) lab.
(function () {
  'use strict';
  const fh = (f) => f.replace(/(\d+)/g, '<sub>$1</sub>');   // H2O -> H<sub>2</sub>O (charges not needed here)
  function count(f) {
    const st = [{}], re = /([A-Z][a-z]?)(\d*)|(\()|\)(\d*)/g; let m;
    while ((m = re.exec(f))) {
      if (m[1]) { const n = +m[2] || 1, top = st[st.length - 1]; top[m[1]] = (top[m[1]] || 0) + n; }
      else if (m[3]) st.push({});
      else { const k = +m[4] || 1, top = st.pop(), up = st[st.length - 1]; for (const e in top) up[e] = (up[e] || 0) + top[e] * k; }
    }
    return st[0];
  }
  const sum = (a, b) => { for (const k in b) a[k] = (a[k] || 0) + b[k]; return a; };


  // ---- explanation panel helpers (Bahasa Melayu: lab explanations are lesson content) ----
  const AR = { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65 };
  const mr = (f) => Object.entries(count(f)).reduce((a, [k, v]) => a + (AR[k] || 0) * v, 0);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const sup = (x) => '<sup>' + x + '</sup>';
  const pts = (a) => '<ul class="pts">' + a.filter(Boolean).map((i) => '<li>' + i + '</li>').join('') + '</ul>';
  const panel = (title, body, fig) => '<div class="card explain" aria-live="polite"><h3>🔎 ' + title + '</h3>' + (fig ? '<div class="xfig">' + fig + '</div>' : '') + body + '</div>';

  // ---------------- 1. equation balancer ----------------
  const EQS = [
    { r: ['H2', 'O2'], p: ['H2O'], c: [2, 1, 2] }, { r: ['N2', 'H2'], p: ['NH3'], c: [1, 3, 2] }, { r: ['Mg', 'O2'], p: ['MgO'], c: [2, 1, 2] },
    { r: ['Na', 'H2O'], p: ['NaOH', 'H2'], c: [2, 2, 2, 1] }, { r: ['CH4', 'O2'], p: ['CO2', 'H2O'], c: [1, 2, 1, 2] }, { r: ['Al', 'O2'], p: ['Al2O3'], c: [4, 3, 2] },
    { r: ['Fe', 'O2'], p: ['Fe2O3'], c: [4, 3, 2] }, { r: ['CaCO3', 'HCl'], p: ['CaCl2', 'H2O', 'CO2'], c: [1, 2, 1, 1, 1] }, { r: ['Al', 'HCl'], p: ['AlCl3', 'H2'], c: [2, 6, 2, 3] },
    { r: ['Fe2O3', 'CO'], p: ['Fe', 'CO2'], c: [1, 3, 2, 3] }, { r: ['C3H8', 'O2'], p: ['CO2', 'H2O'], c: [1, 5, 3, 4] }, { r: ['Ca(OH)2', 'HCl'], p: ['CaCl2', 'H2O'], c: [1, 2, 1, 2] },
    { r: ['Cu(NO3)2'], p: ['CuO', 'NO2', 'O2'], c: [2, 2, 4, 1] }, { r: ['Al', 'CuSO4'], p: ['Al2(SO4)3', 'Cu'], c: [2, 3, 1, 3] }
  ];
  function balance(host, X) {
    const t = X.t; let idx = Math.floor(Math.random() * EQS.length), co, done = false, last = null;
    const all = (e) => e.r.concat(e.p);

    function scaleSVG(L, R) {
      const sl = Object.values(L).reduce((a, b) => a + b, 0), sr = Object.values(R).reduce((a, b) => a + b, 0), a = Math.max(-16, Math.min(16, (sl - sr) * 2)) * Math.PI / 180;
      const ex = 90 * Math.cos(a), ey = 90 * Math.sin(a), lx = 150 - ex, ly = 38 + ey, rx = 150 + ex, ry = 38 - ey, ok = sl === sr;
      const pan = (x, y, n, lab) => '<path d="M' + x + ' ' + y + 'L' + (x - 24) + ' ' + (y + 30) + 'M' + x + ' ' + y + 'L' + (x + 24) + ' ' + (y + 30) + '" class="sl"/><path d="M' + (x - 30) + ' ' + (y + 30) + 'h60a30 12 0 0 1-60 0z" class="pan"/><text x="' + x + '" y="' + (y + 58) + '" text-anchor="middle" class="st">' + lab + ': ' + n + ' atom</text>';
      return '<svg viewBox="0 0 300 130" role="img" aria-label="neraca atom" class="xsvg"><path d="M150 38v62M120 100h60" class="sl"/><path d="M' + lx + ' ' + ly + 'L' + rx + ' ' + ry + '" class="beam ' + (ok ? 'ok' : '') + '"/><circle cx="150" cy="38" r="5" class="piv"/>' + pan(lx, ly, sl, 'Kiri') + pan(rx, ry, sr, 'Kanan') + '</svg>';
    }
    function explainBal(e, L, R, els, ok) {
      const b = [], F = all(e);
      if (last && last.ans) b.push('Anda melihat <b>jawapan</b>. Perhatikan nisbah pekali: ' + F.map((f, i) => '<b>' + EQS[idx].c[i] + '</b> ' + fh(f)).join(' ; ') + '.');
      else if (last && last.i !== undefined) {
        const f = F[last.i], side = last.i < e.r.length ? 'kiri' : 'kanan', tot = side === 'kiri' ? L : R;
        b.push('Anda menukar pekali <b>' + fh(f) + '</b> daripada <b>' + last.from + '</b> kepada <b>' + last.to + '</b>.');
        Object.entries(count(f)).forEach(([k, n]) => b.push('Atom <b>' + k + '</b> di sebelah ' + side + ': ' + (tot[k] - n * (last.to - last.from)) + ' → <b>' + tot[k] + '</b> (' + n + ' atom dalam setiap unit ' + fh(f) + ' × ' + last.to + ').'));
      }
      if (ok) {
        const ml = e.r.map((f, i) => co[i] + ' ' + fh(f)).join(' + '), mp = e.p.map((f, i) => co[e.r.length + i] + ' ' + fh(f)).join(' + '), ml2 = e.r.reduce((a, f, i) => a + co[i] * mr(f), 0), mp2 = e.p.reduce((a, f, i) => a + co[e.r.length + i] * mr(f), 0), g = co.reduce(gcd);
        b.push('✅ <b>Persamaan seimbang:</b> bilangan setiap jenis atom di kiri sama dengan di kanan.');
        b.push('Dalam perkataan: ' + ml.replace(/(\d+) /g, '$1 mol ') + ' → ' + mp.replace(/(\d+) /g, '$1 mol ') + '.');
        b.push('<b>Hukum keabadian jisim:</b> jumlah jisim formula relatif kiri = ' + +ml2.toFixed(1) + ' dan kanan = ' + +mp2.toFixed(1) + '. Jisim tidak dicipta atau dimusnahkan.');
        if (g > 1) b.push('⚠️ Semua pekali boleh dibahagi dengan <b>' + g + '</b>. Pekali mesti dalam <b>nisbah teringkas</b>.');
        else b.push('Pekali berada dalam nisbah paling ringkas (tiada faktor sepunya).');
      } else {
        const bad = els.filter((k) => (L[k] || 0) !== (R[k] || 0));
        bad.slice(0, 3).forEach((k) => { const l = L[k] || 0, r = R[k] || 0; b.push('Atom <b>' + k + '</b>: kiri ' + l + ', kanan ' + r + ' → ' + (l < r ? 'kurang ' + (r - l) + ' di <b>kiri</b>; naikkan pekali bahan tindak balas yang mengandungi ' + k + '.' : 'kurang ' + (l - r) + ' di <b>kanan</b>; naikkan pekali hasil yang mengandungi ' + k + '.')); });
        b.push('💡 Strategi: seimbangkan unsur yang hanya muncul dalam satu bahan di setiap sisi dahulu; seimbangkan O dan H pada akhir.');
      }
      b.push('Hanya <b>pekali</b> (nombor besar di hadapan formula) boleh diubah. <b>Subskrip</b> dalam formula tidak boleh diubah kerana ia menukar bahan kimia itu.');
      return panel(ok ? 'Mengapa persamaan ini seimbang?' : 'Apa yang berlaku?', pts(b), scaleSVG(L, R));
    }
    function draw() {
      const e = EQS[idx], L = {}, R = {};
      e.r.forEach((f, i) => sum(L, Object.fromEntries(Object.entries(count(f)).map(([k, v]) => [k, v * co[i]]))));
      e.p.forEach((f, i) => sum(R, Object.fromEntries(Object.entries(count(f)).map(([k, v]) => [k, v * co[e.r.length + i]]))));
      const els = [...new Set([...Object.keys(L), ...Object.keys(R)])]; const ok = els.every((k) => (L[k] || 0) === (R[k] || 0));
      const term = (f, i) => '<div class="sp"><div class="cf"><button data-i="' + i + '" data-d="-1" aria-label="-">−</button><b>' + co[i] + '</b><button data-i="' + i + '" data-d="1" aria-label="+">+</button></div><div class="fm">' + fh(f) + '</div></div>';
      host.innerHTML = '<div class="card sim"><div class="eq">' + e.r.map((f, i) => term(f, i)).join('<span class="op">+</span>') + '<span class="op">→</span>' + e.p.map((f, i) => term(f, e.r.length + i)).join('<span class="op">+</span>') + '</div>' +
        '<h3>' + t('atoms') + '</h3><table class="atoms"><tr><th></th>' + els.map((k) => '<th>' + k + '</th>').join('') + '</tr><tr><td>' + t('reactants') + '</td>' + els.map((k) => '<td class="' + ((L[k] || 0) === (R[k] || 0) ? 'ok' : 'no') + '">' + (L[k] || 0) + '</td>').join('') + '</tr><tr><td>' + t('products') + '</td>' + els.map((k) => '<td class="' + ((L[k] || 0) === (R[k] || 0) ? 'ok' : 'no') + '">' + (R[k] || 0) + '</td>').join('') + '</tr></table>' +
        '<div class="fb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ ' + t('balanced') : t('notBalanced')) + '</b></div><div class="actions row"><button class="btn" data-a="next">' + t('newEq') + '</button><button class="btn ghost" data-a="ans">' + t('showAns') + '</button></div></div>' + explainBal(e, L, R, els, ok);
    }
    function newEq() { let n; do { n = Math.floor(Math.random() * EQS.length); } while (n === idx && EQS.length > 1); idx = n; co = all(EQS[idx]).map(() => 1); last = null; draw(); }
    co = all(EQS[idx]).map(() => 1); draw();
    host.addEventListener('click', (ev) => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.i !== undefined) { const i = +b.dataset.i, from = co[i]; co[i] = Math.max(1, Math.min(12, co[i] + +b.dataset.d)); last = co[i] === from ? last : { i, from, to: co[i] }; draw(); }
      else if (b.dataset.a === 'next') newEq(); else if (b.dataset.a === 'ans') { co = EQS[idx].c.slice(); last = { ans: true }; draw(); }
    });
  }

  // ---------------- 2. electron arrangement ----------------
  const EL = ['H Hidrogen', 'He Helium', 'Li Litium', 'Be Berilium', 'B Boron', 'C Karbon', 'N Nitrogen', 'O Oksigen', 'F Fluorin', 'Ne Neon', 'Na Natrium', 'Mg Magnesium', 'Al Aluminium', 'Si Silikon', 'P Fosforus', 'S Sulfur', 'Cl Klorin', 'Ar Argon', 'K Kalium', 'Ca Kalsium'];
  const CAP = [2, 8, 8, 2];
  function std(z) { const a = []; let r = z; CAP.forEach((c) => { const n = Math.min(c, r); if (n > 0) a.push(n); r -= n; }); return a; }
  function shells(host, X) {
    const t = X.t; let z = 11, cnt = [0, 0, 0, 0], note = '';

    const NM = EL.map((e) => e.split(' ')[1]), SY = EL.map((e) => e.split(' ')[0]), arrStr = (a) => a.filter((c) => c > 0).join('.');
    const sym = (i) => SY[i - 1];
    function octetSVG(v, slots, ok) { let c = ''; for (let i = 0; i < slots; i++) c += '<circle cx="' + (30 + i * (240 / (slots - 1 || 1))) + '" cy="30" r="11" class="' + (i < v ? 'dotf' : 'dote') + '"/>'; return '<svg viewBox="0 0 300 74" role="img" aria-label="elektron valens" class="xsvg">' + c + '<text x="150" y="68" text-anchor="middle" class="st">Elektron valens: ' + v + ' daripada ' + slots + ' (' + (slots === 2 ? 'duplet' : 'oktet') + ')</text></svg>'; }
    function explainShells(placed, target, ok) {
      const b = [], nm = NM[z - 1], S1 = sym(z), v = target[target.length - 1], per = target.length, slots = per === 1 ? 2 : 8;
      b.push('Atom <b>' + nm + '</b> (' + S1 + ') mempunyai <b>' + z + ' proton</b>. Atom neutral, maka bilangan elektron = bilangan proton = <b>' + z + '</b>.');
      if (note) b.push(note);
      b.push('Kapasiti petala: petala 1 ≤ <b>2</b>, petala 2 ≤ <b>8</b>, petala 3 ≤ <b>8</b> (untuk 20 unsur pertama). Isi petala yang paling dekat dengan nukleus dahulu (tenaga paling rendah).');
      if (placed < z) { b.push('Elektron diletakkan: <b>' + placed + '/' + z + '</b>. Baki <b>' + (z - placed) + '</b> elektron lagi.'); return panel('Membina susunan elektron', pts(b)); }
      if (!ok) {
        const idxBad = cnt.findIndex((c, i) => c !== (target[i] || 0));
        b.push('❌ Susunan anda <b>' + arrStr(cnt) + '</b> belum betul. ' + (cnt.some((c, i) => c > 0 && cnt.slice(0, i).some((p, j) => p < CAP[j])) ? 'Petala dalam belum penuh tetapi petala luar sudah diisi.' : 'Semak bilangan elektron dalam petala ' + (idxBad + 1) + '.') + ' Susunan betul: <b>' + arrStr(target) + '</b>.');
        return panel('Semak susunan elektron', pts(b));
      }
      const grp = z === 2 || v === 8 ? 18 : (v <= 2 ? v : 10 + v);
      b.push('✅ Susunan elektron <b>' + arrStr(target) + '</b>: ' + per + ' petala berisi elektron → <b>Kala ' + per + '</b>; ' + v + ' elektron valens → <b>Kumpulan ' + grp + '</b>.');
      let beh;
      if (z === 2 || v === 8) beh = 'Petala valens <b>penuh</b> (' + (z === 2 ? 'duplet' : 'oktet') + ') → atom <b>stabil</b>; gas adi wujud sebagai atom monoatom dan sukar bertindak balas.';
      else if (z === 1) beh = 'Hidrogen mempunyai 1 elektron; ia boleh berkongsi elektron (membentuk H<sub>2</sub>, H<sub>2</sub>O) untuk mencapai duplet.';
      else if (v <= 3 && z !== 5) { const ion = std(z - v); beh = 'Cenderung <b>melepaskan ' + v + ' elektron</b> → ion positif <b>' + S1 + sup(v === 1 ? '+' : v + '+') + '</b> dengan susunan <b>' + arrStr(ion) + '</b> (sama seperti gas adi ' + SY[z - v - 1] + '). Ini ialah <b>logam</b>.'; }
      else if (v >= 5) { const g2 = 8 - v, ion = std(z + g2); beh = 'Cenderung <b>menerima ' + g2 + ' elektron</b> → ion negatif <b>' + S1 + sup(g2 === 1 ? '−' : g2 + '−') + '</b> dengan susunan <b>' + arrStr(ion) + '</b> (sama seperti gas adi ' + SY[z + g2 - 1] + '). Ini ialah <b>bukan logam</b>; ia juga boleh berkongsi elektron.'; }
      else beh = 'Dengan ' + v + ' elektron valens, atom ini biasanya <b>berkongsi elektron</b> (ikatan kovalen) untuk mencapai oktet.';
      b.push(beh);
      b.push('Elektron valens menentukan <b>sifat kimia</b> dan kumpulan unsur; bilangan petala menentukan kala.');
      return panel('Mengapa susunan ini penting?', pts(b), octetSVG(v, slots, true));
    }
    function draw() {
      const placed = cnt.reduce((a, b) => a + b, 0), target = std(z), arr = cnt.slice(), ok = placed === z && cnt.every((c, i) => c === (target[i] || 0));
      const used = arr.filter((c) => c > 0).length || 0, val = arr.filter((c) => c > 0).pop() || 0;
      const R = [34, 62, 90, 116], dots = [];
      cnt.forEach((c, si) => { for (let k = 0; k < c; k++) { const ang = (2 * Math.PI * k) / Math.max(c, 1) - Math.PI / 2 + si * 0.4; dots.push('<circle cx="' + (140 + R[si] * Math.cos(ang)).toFixed(1) + '" cy="' + (140 + R[si] * Math.sin(ang)).toFixed(1) + '" r="5.5" class="e"/>'); } });
      const sym = EL[z - 1].split(' ');
      const grp = z === 2 ? 18 : (target[target.length - 1] <= 2 && z !== 2 ? (z === 1 ? 1 : target[target.length - 1]) : target[target.length - 1] === 8 ? 18 : 10 + target[target.length - 1]);
      host.innerHTML = '<div class="card sim"><div class="between"><label>' + t('element') + ' <select id="zsel">' + EL.map((e, i) => '<option value="' + (i + 1) + '"' + (i + 1 === z ? ' selected' : '') + '>' + (i + 1) + ' – ' + e.split(' ')[0] + ' (' + e.split(' ')[1] + ')</option>').join('') + '</select></label><span><b>' + z + '</b> ' + t('protons') + '</span></div>' +
        '<svg viewBox="0 0 280 280" class="atomsvg" role="img" aria-label="atom">' + R.map((r) => '<circle cx="140" cy="140" r="' + r + '" class="shell"/>').join('') + '<circle cx="140" cy="140" r="22" class="nuc"/><text x="140" y="146" text-anchor="middle" class="nt">' + sym[0] + '</text>' + dots.join('') + '</svg>' +
        '<div class="shellctl">' + CAP.map((c, i) => '<div><small>' + t('shellN') + ' ' + (i + 1) + ' (≤ ' + c + ')</small><div class="cf"><button data-s="' + i + '" data-d="-1">−</button><b>' + cnt[i] + '</b><button data-s="' + i + '" data-d="1">+</button></div></div>').join('') + '</div>' +
        '<div class="stats3"><div><b>' + (placed ? arr.filter((c, i) => i < 4).join('.').replace(/(\.0)+$/, '') : '—') + '</b><small>' + t('arrangement') + '</small></div><div><b>' + placed + '/' + z + '</b><small>' + t('placed') + '</small></div><div><b>' + (placed === z ? val : '—') + '</b><small>' + t('valence') + '</small></div></div>' +
        (placed === z ? '<div class="fb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ ' + t('shellsOk') : t('shellsNo')) + '</b>' + (ok ? '<div>' + t('group') + ' ' + grp + ' · ' + t('period') + ' ' + target.length + '</div>' : '') + '</div>' : '') +
        '<div class="actions row"><button class="btn ghost" data-a="auto">' + t('autoFill') + '</button><button class="btn ghost" data-a="clear">' + t('reset') + '</button></div></div>' + explainShells(placed, target, ok);
    }
    draw();
    host.addEventListener('change', (e) => { if (e.target.id === 'zsel') { z = +e.target.value; cnt = [0, 0, 0, 0]; note = 'Anda memilih unsur nombor proton ' + z + ' (' + NM[z - 1] + '). Letakkan ' + z + ' elektron ke dalam petala.'; draw(); } });
    host.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.s !== undefined) { const i = +b.dataset.s, d = +b.dataset.d, total = cnt.reduce((a, c) => a + c, 0); const nv = cnt[i] + d; if (nv >= 0 && nv <= CAP[i] && total + d <= z) { cnt[i] = nv; const inner = cnt.slice(0, i).findIndex((c, j) => c < CAP[j]); note = (d > 0 ? 'Anda menambah 1 elektron ke petala ' + (i + 1) + ' (kini ' + nv + ').' : 'Anda mengeluarkan 1 elektron daripada petala ' + (i + 1) + ' (kini ' + nv + ').') + (d > 0 && inner >= 0 ? ' ⚠️ Petala ' + (inner + 1) + ' belum penuh; isi petala dalam dahulu.' : ''); draw(); } else { note = nv > CAP[i] ? '🚫 Petala ' + (i + 1) + ' sudah penuh (maksimum ' + CAP[i] + ' elektron).' : (total + d > z ? '🚫 Semua ' + z + ' elektron sudah diletakkan.' : ''); draw(); } }
      else if (b.dataset.a === 'auto') { const s = std(z); cnt = [0, 0, 0, 0].map((_, i) => s[i] || 0); note = 'Isi automatik mengikut peraturan: petala 1 (2), petala 2 (8), petala 3 (8), petala 4 (selebihnya).'; draw(); } else if (b.dataset.a === 'clear') { cnt = [0, 0, 0, 0]; note = ''; draw(); }
    });
  }

  // ---------------- 3. reaction rate / collision lab ----------------
  function collide(host, X) {
    const t = X.t; let temp = 2, conc = 24, cat = false, raf = 0;
    host.innerHTML = '<div class="card sim"><canvas id="cv" width="640" height="360" aria-label="particles"></canvas><div class="stats3"><div><b id="sRate">0</b><small>' + t('rate') + '</small></div><div><b id="sEff">0</b><small>' + t('effective') + '</small></div><div><b id="sTot">0</b><small>' + t('total') + '</small></div></div>' +
      '<canvas id="gr" width="640" height="150" aria-label="graph"></canvas>' +
      '<div class="ctl"><label>' + t('temp') + ' <input id="iT" type="range" min="1" max="4" step="0.5" value="2"></label><label>' + t('conc') + ' <input id="iC" type="range" min="8" max="60" step="4" value="24"></label><label class="between"><span>' + t('catalyst') + '</span><span class="seg"><button id="cOff" class="on">' + t('off') + '</button><button id="cOn">' + t('on') + '</button></span></label></div>' +
      '<div class="actions row"><button class="btn ghost" id="rs">' + t('reset') + '</button></div><p class="muted"><small>' + t('collideTip') + '</small></p></div><div id="xp"></div><div id="xt"></div>';
    const cv = host.querySelector('#cv'), g = cv.getContext('2d'), gr = host.querySelector('#gr'), gg = gr.getContext('2d'), W = cv.width, H = cv.height, EA = () => (cat ? 2.2 : 5.5);
    const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || '#888';
    let P = [], eff = 0, tot = 0, frame = 0, hist = [], times = [];

    // ---- explanations + experiment log ----
    let note = { k: 'init' }, rows = [], seg = { f0: 0, e0: 0, t0: 0 };
    const tname = (v) => (v <= 1.5 ? 'rendah' : v <= 2.5 ? 'sederhana' : v <= 3.5 ? 'tinggi' : 'sgt tinggi');
    const KT = () => 1.5 * temp, fracAbove = (ea, kt) => (1 + ea / kt) * Math.exp(-ea / kt);
    function distSVG() {
      const kt = KT(), ea = EA(), W0 = 300, H0 = 130, X0 = 28, X1 = 290, YB = 100, XM = 16, px = (e) => X0 + (e / XM) * (X1 - X0), ref = 1 / (1.5 * Math.E);
      const f = (e) => (e / (kt * kt)) * Math.exp(-e / kt), py = (v) => YB - (v / ref) * 70; let d = '', sh = '';
      for (let e = 0; e <= XM + 0.01; e += 0.25) { const y = Math.max(8, py(f(e))); d += (e ? 'L' : 'M') + px(e).toFixed(1) + ' ' + y.toFixed(1); }
      sh = 'M' + px(ea).toFixed(1) + ' ' + YB; for (let e = ea; e <= XM + 0.01; e += 0.25) sh += 'L' + px(e).toFixed(1) + ' ' + Math.max(8, py(f(e))).toFixed(1); sh += 'L' + px(XM) + ' ' + YB + 'Z';
      const ghost = cat ? '<path d="M' + px(5.5) + ' 20V' + YB + '" class="eaold"/><text x="' + (px(5.5) + 3) + '" y="33" class="st">Ea tanpa mangkin</text>' : '';
      return '<svg viewBox="0 0 ' + W0 + ' ' + H0 + '" role="img" aria-label="taburan tenaga kinetik" class="xsvg"><path d="M' + X0 + ' ' + YB + 'H' + X1 + 'M' + X0 + ' ' + YB + 'V6" class="ax"/><path d="' + sh + '" class="area"/><path d="' + d + '" class="curve"/>' + ghost +
        '<path d="M' + px(ea) + ' 18V' + YB + '" class="ea"/><text x="' + (px(ea) + 3) + '" y="15" class="st b">' + (cat ? 'Ea dengan mangkin' : 'Ea') + '</text><text x="' + (X0 + X1) / 2 + '" y="121" text-anchor="middle" class="st">Tenaga kinetik zarah →</text><text x="4" y="60" class="st" transform="rotate(-90 8 60)" text-anchor="middle">Bilangan zarah</text></svg>';
    }
    function explainCollide() {
      const kt = KT(), pc = Math.round(100 * fracAbove(EA(), kt)), b = [], n = note;
      if (n.k === 'temp') {
        const up = n.to > n.from;
        b.push('Anda <b>' + (up ? 'menaikkan' : 'menurunkan') + ' suhu</b> (kini ' + tname(n.to) + ').');
        b.push(up ? 'Zarah bergerak <b>lebih laju</b> → tenaga kinetik purata lebih tinggi.' : 'Zarah bergerak <b>lebih perlahan</b> → tenaga kinetik purata lebih rendah.');
        b.push(up ? 'Lebih banyak zarah mempunyai tenaga ≥ <b>tenaga pengaktifan (Ea)</b>: kawasan berlorek dalam graf bertambah.' : 'Kurang zarah mempunyai tenaga ≥ Ea: kawasan berlorek dalam graf mengecil.');
        b.push(up ? 'Perlanggaran juga lebih kerap. Maka <b>kekerapan perlanggaran berkesan</b> meningkat → kadar tindak balas <b>bertambah</b>.' : 'Perlanggaran kurang kerap dan kurang berkesan → kadar tindak balas <b>berkurang</b>.');
      } else if (n.k === 'conc') {
        const up = n.to > n.from;
        b.push('Anda <b>' + (up ? 'menambah' : 'mengurangkan') + ' bilangan zarah</b> (kepekatan) daripada ' + n.from + ' kepada <b>' + n.to + '</b> dalam isi padu yang sama.');
        b.push(up ? 'Zarah <b>lebih rapat</b> antara satu sama lain → kekerapan perlanggaran bertambah.' : 'Zarah <b>lebih jauh</b> antara satu sama lain → kekerapan perlanggaran berkurang.');
        b.push('Tenaga setiap zarah <b>tidak berubah</b> (suhu sama), maka peratusan perlanggaran yang berkesan hampir sama, tetapi bilangan perlanggaran berkesan setiap saat ' + (up ? '<b>bertambah</b>' : '<b>berkurang</b>') + '.');
        b.push('Kadar tindak balas ' + (up ? '<b>meningkat</b>.' : '<b>menurun</b>.'));
      } else if (n.k === 'cat') {
        b.push(n.to ? 'Anda <b>menambah mangkin</b>.' : 'Anda <b>mengeluarkan mangkin</b>.');
        b.push(n.to ? 'Mangkin menyediakan <b>lintasan tindak balas alternatif</b> dengan Ea yang <b>lebih rendah</b> (garis Ea beralih ke kiri dalam graf).' : 'Tindak balas kembali melalui lintasan asal dengan Ea yang <b>lebih tinggi</b>.');
        b.push(n.to ? 'Suhu dan bilangan zarah <b>sama</b>, tetapi lebih banyak zarah kini mempunyai tenaga ≥ Ea baharu → lebih banyak perlanggaran berkesan.' : 'Kurang zarah mempunyai tenaga ≥ Ea → perlanggaran berkesan berkurang.');
        b.push(n.to ? 'Kadar tindak balas <b>meningkat</b>. Mangkin <b>tidak terpakai</b> dan jisimnya kekal pada akhir tindak balas.' : 'Kadar tindak balas <b>menurun</b>.');
      } else if (n.k === 'reset') b.push('Eksperimen disetkan semula; jadual keputusan dikosongkan.');
      else b.push('Ubah <b>suhu</b>, <b>kepekatan</b> atau <b>mangkin</b>, kemudian perhatikan kadar (hasil / 5 s) selama beberapa saat.');
      b.push('Perlanggaran berkesan memerlukan <b>dua syarat</b>: (1) tenaga ≥ Ea dan (2) orientasi/zarah yang betul (A bertemu B).');
      b.push('Dalam graf, kira-kira <b>' + pc + '%</b> zarah mempunyai tenaga ≥ Ea pada tetapan sekarang (ilustrasi).');
      return panel('Apa yang berlaku?', pts(b), distSVG());
    }
    function tableHTML() {
      if (!rows.length) return '<div class="card"><h3>📋 Jadual keputusan eksperimen</h3><p class="muted"><small>Setiap kali anda menukar tetapan (dan membiarkan ia berjalan ≥ 3 saat), keputusan tetapan sebelumnya direkodkan di sini.</small></p></div>';
      const best = Math.max(...rows.map((r) => r.rate));
      return '<div class="card"><h3>📋 Jadual keputusan eksperimen</h3><div class="tw"><table><thead><tr><th>#</th><th>Suhu</th><th>Zarah</th><th>Mangkin</th><th>Kadar</th><th>% kes.</th></tr></thead><tbody>' + rows.map((r, i) => '<tr' + (r.rate === best ? ' class="best"' : '') + '><td>' + (i + 1) + '</td><td>' + r.temp + '</td><td>' + r.conc + '</td><td>' + (r.cat ? 'Ada' : 'Tiada') + '</td><td><b>' + r.rate + '</b></td><td>' + r.pc + '%</td></tr>').join('') + '</tbody></table></div><p class="muted"><small>Kadar = hasil / 5 s; % kes. = peratus perlanggaran berkesan. Bandingkan baris yang hanya berbeza satu pemboleh ubah untuk melihat kesannya (kaedah <b>pemboleh ubah dimanipulasikan</b> dan <b>pemboleh ubah bergerak balas</b>). Baris terbaik ditonjolkan.</small></p></div>';
    }
    function logRow() { const fr = frame - seg.f0; if (fr >= 180) { const e = eff - seg.e0, tt = tot - seg.t0; rows.push({ temp: tname(temp), conc: conc, cat: cat, rate: +(e / (fr / 300)).toFixed(1), pc: tt ? Math.round(100 * e / tt) : 0 }); if (rows.length > 8) rows.shift(); } }
    function mark() { seg = { f0: frame, e0: eff, t0: tot }; }
    function refresh() { host.querySelector('#xp').innerHTML = explainCollide(); host.querySelector('#xt').innerHTML = tableHTML(); }
    function spawn() { P = []; eff = 0; tot = 0; frame = 0; hist = []; times = []; for (let i = 0; i < conc; i++) { const a = Math.random() * 6.283, s = temp * (0.5 + Math.random()); P.push({ x: 12 + Math.random() * (W - 24), y: 12 + Math.random() * (H - 24), vx: Math.cos(a) * s, vy: Math.sin(a) * s, k: i % 2 }); } }
    function step() {
      const sc = 1.4; // pixels per frame scale
      for (const p of P) { p.x += p.vx * sc; p.y += p.vy * sc; if (p.x < 8) { p.x = 8; p.vx = Math.abs(p.vx); } if (p.x > W - 8) { p.x = W - 8; p.vx = -Math.abs(p.vx); } if (p.y < 8) { p.y = 8; p.vy = Math.abs(p.vy); } if (p.y > H - 8) { p.y = H - 8; p.vy = -Math.abs(p.vy); } }
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const a = P[i], b = P[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
        if (d2 < 256 && d2 > 0) {
          const rvx = a.vx - b.vx, rvy = a.vy - b.vy, ke = (rvx * rvx + rvy * rvy) / 2; tot++;
          if (((a.k === 0 && b.k === 1) || (a.k === 1 && b.k === 0)) && ke >= EA() && !(a.f > 0 || b.f > 0)) { a.f = b.f = 14; eff++; times.push(frame); }
          const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, dv = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
          if (dv > 0) { a.vx -= dv * nx; a.vy -= dv * ny; b.vx += dv * nx; b.vy += dv * ny; }
          const ov = 16 - d; a.x -= nx * ov / 2; a.y -= ny * ov / 2; b.x += nx * ov / 2; b.y += ny * ov / 2;
        }
      }
    }
    function draw() {
      g.clearRect(0, 0, W, H); const col = [css('--c1') || '#2A9D8F', css('--c2') || '#E67E22', css('--c3') || '#7a8794'];
      for (const p of P) { g.beginPath(); g.arc(p.x, p.y, 7, 0, 6.283); g.fillStyle = p.f > 0 ? '#2A9D8F' : p.k === 0 ? '#3b82c4' : '#E67E22'; g.fill(); if (p.f > 0) p.f--; }
      const win = 5 * 60; const rate = times.filter((f) => frame - f <= win).length; host.querySelector('#sRate').textContent = rate; host.querySelector('#sEff').textContent = eff; host.querySelector('#sTot').textContent = tot;
      if (frame % 6 === 0) hist.push(eff);
      gg.clearRect(0, 0, gr.width, gr.height); gg.strokeStyle = css('--line') || '#999'; gg.strokeRect(0.5, 0.5, gr.width - 1, gr.height - 1);
      const max = Math.max(10, conc / 2); gg.beginPath(); gg.strokeStyle = '#2A9D8F'; gg.lineWidth = 3; hist.forEach((v, i) => { const x = 6 + (i / 160) * (gr.width - 12), y = gr.height - 8 - (v / max) * (gr.height - 20); i ? gg.lineTo(x, y) : gg.moveTo(x, y); }); gg.stroke();
    }
    function loop() { if (!host.isConnected) return; step(); frame++; draw(); raf = requestAnimationFrame(loop); }
    host.querySelector('#iT').oninput = (e) => { const from = temp; logRow(); temp = +e.target.value; P.forEach((p) => { const s = Math.hypot(p.vx, p.vy) || 1, ns = temp * (0.5 + Math.random()); p.vx = p.vx / s * ns; p.vy = p.vy / s * ns; }); if (temp !== from) { const base = (note.k === 'temp' && !note.settle) ? note.base : from; note = { k: 'temp', from: base, to: temp, base }; mark(); refresh(); } };
    host.querySelector('#iT').onchange = () => { if (note.k === 'temp') note.settle = true; };
    host.querySelector('#iC').onchange = (e) => { logRow(); const from = conc; conc = +e.target.value; spawn(); mark(); note = { k: 'conc', from, to: conc }; refresh(); };
    host.querySelector('#cOn').onclick = () => { if (!cat) { logRow(); mark(); note = { k: 'cat', to: true }; } cat = true; refresh(); host.querySelector('#cOn').classList.add('on'); host.querySelector('#cOff').classList.remove('on'); };
    host.querySelector('#cOff').onclick = () => { if (cat) { logRow(); mark(); note = { k: 'cat', to: false }; } cat = false; refresh(); host.querySelector('#cOff').classList.add('on'); host.querySelector('#cOn').classList.remove('on'); };
    host.querySelector('#rs').onclick = () => { rows = []; spawn(); mark(); note = { k: 'reset' }; refresh(); };
    spawn(); refresh(); loop();
  }
  // ---------------- 4. mole calculator & converter ----------------
  Object.assign(AR, { Br: 80, I: 127, Ag: 108, Pb: 207, Ba: 137, Mn: 55, Sn: 119, Sr: 88 });
  const NA = 6.02e23, METALS = ['Li', 'Be', 'Na', 'Mg', 'Al', 'K', 'Ca', 'Fe', 'Cu', 'Zn', 'Ag', 'Pb', 'Ba', 'Mn', 'Sn', 'Sr'];
  const GASES = ['H2', 'He', 'N2', 'O2', 'F2', 'Cl2', 'Ne', 'Ar', 'CO', 'CO2', 'NH3', 'CH4', 'HCl', 'SO2', 'NO2', 'NO', 'H2S', 'C2H4', 'C3H8', 'C2H6'];
  const supn = (e) => sup(String(e).replace('-', '−'));
  const sci = (x) => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); return (+m.toFixed(2)) + ' × 10' + supn(e); };
  const fmt = (x) => { if (!isFinite(x)) return '—'; const a = Math.abs(x); if (a !== 0 && (a >= 1e5 || a < 1e-3)) return sci(x); return String(+x.toPrecision(3)); };
  const parseVal = (s) => { s = String(s).trim().replace(/\s+/g, '').replace(',', '.').replace(/[×x*]10\^?(-?\d+)/i, 'e$1'); const v = Number(s); return s !== '' && isFinite(v) && v > 0 ? v : null; };
  const unknownEl = (f) => Object.keys(count(f)).filter((k) => !(k in AR));
  const validF = (f) => /^[A-Za-z0-9()]+$/.test(f) && /^[A-Z(]/.test(f) && !/\(\)/.test(f) && (f.match(/\(/g) || []).length === (f.match(/\)/g) || []).length;
  const isGas = (f) => GASES.indexOf(f) >= 0;
  function entity(f) {
    const c = count(f), ks = Object.keys(c);
    if (ks.length === 1) return c[ks[0]] > 1 ? 'molekul' : 'atom';
    return ks.some((k) => METALS.indexOf(k) >= 0) ? 'unit formula' : 'molekul';
  }
  function solveMole(f, kind, val, Vm) { const M = mr(f); const n = kind === 'mass' ? val / M : kind === 'mol' ? val : kind === 'part' ? val / NA : val / Vm; return { M, n, m: n * M, N: n * NA, V: n * Vm }; }
  function moleSteps(f, kind, val, Vm, gasOk) {
    const s = solveMole(f, kind, val, Vm), c = count(f), ks = Object.keys(c), ent = entity(f), st = [];
    const parts = ks.map((k) => (c[k] > 1 ? '(' + c[k] + ' × ' + AR[k] + ')' : String(AR[k])));
    st.push('<b>Jisim molar (M)</b> bagi ' + fh(f) + (ks.length === 1 && c[ks[0]] === 1 ? ' = JAR ' + ks[0] + ' = ' : ' = ' + parts.join(' + ') + ' = ') + '<b>' + fmt(s.M) + ' g mol' + supn(-1) + '</b>');
    if (kind === 'mass') st.push('<b>Jisim → mol:</b> n = m ÷ M = ' + fmt(val) + ' ÷ ' + fmt(s.M) + ' = <b>' + fmt(s.n) + ' mol</b>');
    else if (kind === 'part') st.push('<b>Bilangan ' + ent + ' → mol:</b> n = N ÷ N<sub>A</sub> = ' + fmt(val) + ' ÷ ' + sci(NA) + ' = <b>' + fmt(s.n) + ' mol</b>');
    else if (kind === 'vol') st.push('<b>Isi padu gas → mol:</b> n = V ÷ V<sub>m</sub> = ' + fmt(val) + ' ÷ ' + Vm + ' = <b>' + fmt(s.n) + ' mol</b>');
    else st.push('<b>Mol diberi:</b> n = <b>' + fmt(val) + ' mol</b> (tiada penukaran diperlukan)');
    if (kind !== 'mass') st.push('<b>Mol → jisim:</b> m = n × M = ' + fmt(s.n) + ' × ' + fmt(s.M) + ' = <b>' + fmt(s.m) + ' g</b>');
    if (kind !== 'part') st.push('<b>Mol → bilangan ' + ent + ':</b> N = n × N<sub>A</sub> = ' + fmt(s.n) + ' × ' + sci(NA) + ' = <b>' + fmt(s.N) + '</b>');
    if (kind !== 'vol') st.push(gasOk ? '<b>Mol → isi padu gas:</b> V = n × V<sub>m</sub> = ' + fmt(s.n) + ' × ' + Vm + ' = <b>' + fmt(s.V) + ' dm' + sup(3) + '</b>' : '<b>Isi padu gas:</b> ' + fh(f) + ' bukan gas pada keadaan bilik, maka rumus V = n × V<sub>m</sub> tidak digunakan.');
    if (ks.length > 1 || c[ks[0]] > 1) st.push('<b>Bilangan atom setiap unsur</b> = bilangan ' + ent + ' × bilangan atom dalam satu ' + ent + ': ' + ks.map((k) => k + ' = ' + fmt(s.N) + ' × ' + c[k] + ' = <b>' + fmt(s.N * c[k]) + '</b>').join('; '));
    return { s, st, ent };
  }
  function moleMapSVG(kind) {
    const O = [150, 92], N = { mass: [150, 26, 'Jisim (g)'], part: [250, 158, 'Bil. zarah'], vol: [50, 158, 'Isi padu gas'] }, src = kind === 'mol' ? null : kind;
    const lab = { mass: ['÷ M', '× M'], part: ['÷ N<tspan font-size="8" dy="2">A</tspan>', '× N<tspan font-size="8" dy="2">A</tspan>'], vol: ['÷ V<tspan font-size="8" dy="2">m</tspan>', '× V<tspan font-size="8" dy="2">m</tspan>'] };
    let h = '<defs><marker id="mg" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" class="mmk"/></marker><marker id="ma" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" class="mma"/></marker><marker id="mb" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" class="mmb"/></marker></defs>';
    Object.keys(N).forEach((k) => {
      const p = N[k], dx = p[0] - O[0], dy = p[1] - O[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, px = -uy, py = ux, a0 = 36, a1 = d - (k === 'mass' ? 20 : 24);
      const arrow = (off, from, to, cls, mk) => '<path d="M' + (O[0] + ux * from + px * off) + ' ' + (O[1] + uy * from + py * off) + 'L' + (O[0] + ux * to + px * off) + ' ' + (O[1] + uy * to + py * off) + '" class="mme ' + cls + '" marker-end="url(#' + mk + ')"/>';
      const into = src === k, outof = src !== null && src !== k;   // node -> mol  /  mol -> node
      h += arrow(-6, a1, a0, into ? 'on1' : '', into ? 'ma' : 'mg') + arrow(6, a0, a1, (src === null || outof) ? (outof || src === null ? 'on2' : '') : '', (outof) ? 'mb' : 'mg');
      const mx = O[0] + ux * (a0 + a1) / 2, my = O[1] + uy * (a0 + a1) / 2;
      h += '<text x="' + (mx + px * -20) + '" y="' + (my + py * -20 + 3) + '" class="st mml' + (into ? ' on1' : '') + '" text-anchor="middle">' + lab[k][0] + '</text><text x="' + (mx + px * 20) + '" y="' + (my + py * 20 + 3) + '" class="st mml' + (outof ? ' on2' : '') + '" text-anchor="middle">' + lab[k][1] + '</text>';
    });
    Object.keys(N).forEach((k) => { const p = N[k]; h += '<rect x="' + (p[0] - 42) + '" y="' + (p[1] - 14) + '" width="84" height="28" rx="9" class="mmn' + (src === k ? ' src' : '') + '"/><text x="' + p[0] + '" y="' + (p[1] + 4) + '" text-anchor="middle" class="st b">' + p[2] + '</text>'; });
    h += '<circle cx="' + O[0] + '" cy="' + O[1] + '" r="28" class="mmc"/><text x="' + O[0] + '" y="' + (O[1] + 5) + '" text-anchor="middle" class="st b mmct">Mol (n)</text>';
    return '<svg viewBox="0 0 300 184" role="img" aria-label="peta mol" class="xsvg">' + h + '</svg>';
  }
  function mole(host, X) {
    const ms = X.lang === 'ms';
    const T = ms ? { calc: 'Kalkulator', prac: 'Latihan', formula: 'Formula bahan', known: 'Kuantiti yang diberi', value: 'Nilai', mass: 'Jisim (g)', mol: 'Mol', part: 'Zarah', vol: 'Isi padu gas (dm³)', vm: 'Isi padu molar (V<sub>m</sub>)', room: 'Suhu bilik 24', stp: 'STP 22.4', res: 'Keputusan', given: 'diberi', steps: 'Langkah pengiraan', bad: 'Formula tidak sah. Contoh: H2O, Ca(OH)2, Al2O3.', unk: 'Unsur tidak dikenali: ', nogas: 'Bukan gas', newq: 'Soalan baharu', check: 'Semak', hint: 'Petunjuk', answer: 'Jawapan anda', right: 'Betul!', wrong: 'Belum tepat.', correctIs: 'Jawapan', showAns: 'Lihat langkah', score: 'Betul', ph: 'cth 0.5 atau 3.01e23', volOnlyGas: 'Isi padu molar hanya untuk gas.' }
      : { calc: 'Calculator', prac: 'Practice', formula: 'Substance formula', known: 'Quantity you know', value: 'Value', mass: 'Mass (g)', mol: 'Moles', part: 'Particles', vol: 'Gas volume (dm³)', vm: 'Molar volume (V<sub>m</sub>)', room: 'Room temp 24', stp: 'STP 22.4', res: 'Results', given: 'given', steps: 'Working (step by step)', bad: 'Invalid formula. Examples: H2O, Ca(OH)2, Al2O3.', unk: 'Unknown element: ', nogas: 'Not a gas', newq: 'New question', check: 'Check', hint: 'Hint', answer: 'Your answer', right: 'Correct!', wrong: 'Not quite.', correctIs: 'Answer', showAns: 'Show working', score: 'Correct', ph: 'e.g. 0.5 or 3.01e23', volOnlyGas: 'Molar volume only applies to gases.' };
    let tab = 'calc', f = 'H2O', kind = 'mass', val = '36', Vm = 24, pq = null, sc = [0, 0], shown = false;
    const CH = ['H2O', 'CO2', 'NaCl', 'CaCO3', 'Mg', 'O2', 'NH3', 'Al2O3', 'H2SO4', 'Cu(NO3)2'], SUBS = ['H2O', 'CO2', 'NaCl', 'CaCO3', 'O2', 'NH3', 'Mg', 'Al2O3', 'H2SO4', 'CH4', 'CuO', 'Fe', 'N2', 'HCl', 'NaOH', 'MgO', 'SO2', 'Ca(OH)2'], NS = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 1.5, 2, 3, 4];
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    const KINDS = [['mass', T.mass], ['mol', T.mol], ['part', T.part], ['vol', T.vol]];
    function shell() {
      host.innerHTML = '<div class="card sim"><div class="seg modetab" role="tablist"><button data-m="calc" class="' + (tab === 'calc' ? 'on' : '') + '">🧮 ' + T.calc + '</button><button data-m="prac" class="' + (tab === 'prac' ? 'on' : '') + '">✏️ ' + T.prac + '</button></div><div id="mbody"></div></div><div id="mout"></div>';
      body();
    }
    function body() {
      const b = host.querySelector('#mbody');
      if (tab === 'calc') {
        b.innerHTML = '<label class="fld"><b>' + T.formula + '</b><input id="mf" type="text" value="' + f + '" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off" maxlength="24"></label><div class="chips">' + CH.map((x) => '<button class="chip" data-f="' + x + '">' + fh(x) + '</button>').join('') + '</div>' +
          '<div class="fld"><b>' + T.known + '</b><div class="seg kseg" role="group">' + KINDS.map((k) => '<button data-k="' + k[0] + '" class="' + (kind === k[0] ? 'on' : '') + '">' + k[1].replace(/ \(.*\)/, '') + '</button>').join('') + '</div></div>' +
          '<label class="fld"><b>' + T.value + ' <span class="muted" id="munit"></span></b><input id="mv" type="text" inputmode="decimal" value="' + val + '" placeholder="' + T.ph + '" autocomplete="off" autocapitalize="none" spellcheck="false"></label>' +
          '<div class="fld"><b>' + T.vm + '</b><div class="seg vseg" role="group"><button data-vm="24" class="' + (Vm === 24 ? 'on' : '') + '">' + T.room + '</button><button data-vm="22.4" class="' + (Vm === 22.4 ? 'on' : '') + '">' + T.stp + '</button></div></div>';
        calc();
      } else { prac(); }
    }
    const unitOf = () => ({ mass: 'g', mol: 'mol', part: '', vol: 'dm³' })[kind];
    function calc() {
      const out = host.querySelector('#mout'), u = host.querySelector('#munit'); if (u) u.textContent = unitOf() ? '(' + unitOf() + ')' : '';
      if (!validF(f)) { out.innerHTML = '<div class="card"><p class="fb no">' + T.bad + '</p></div>'; return; }
      const uk = unknownEl(f); if (uk.length) { out.innerHTML = '<div class="card"><p class="fb no">' + T.unk + uk.join(', ') + '</p></div>'; return; }
      const v = parseVal(val); if (v === null) { out.innerHTML = '<div class="card"><p class="muted">' + T.ph + '</p></div>'; return; }
      const gas = isGas(f); if (kind === 'vol' && !gas) { out.innerHTML = '<div class="card"><p class="fb no">' + T.volOnlyGas + ' (' + fh(f) + ')</p></div>'; return; }
      const r = moleSteps(f, kind, v, Vm, gas), s = r.s;
      const row = (k, lbl, x, unit) => '<tr class="' + (k === kind ? 'given' : '') + '"><th>' + lbl + '</th><td><b>' + x + '</b> ' + unit + '</td><td>' + (k === kind ? T.given : '') + '</td></tr>';
      const table = '<div class="card"><h3>📋 ' + T.res + ' — ' + fh(f) + '</h3><div class="tw"><table class="mres"><tbody>' + row('mass', ms ? 'Jisim' : 'Mass', fmt(s.m), 'g') + row('mol', 'Mol', fmt(s.n), 'mol') + row('part', (ms ? 'Bilangan ' : 'Number of ') + r.ent, fmt(s.N), '') + row('vol', ms ? 'Isi padu gas' : 'Gas volume', gas ? fmt(s.V) : '— (' + T.nogas + ')', gas ? 'dm' + sup(3) : '') + '</tbody></table></div></div>';
      const stepsCard = '<div class="card"><h3>🧾 ' + T.steps + '</h3><ol class="wsteps">' + r.st.map((x) => '<li>' + x + '</li>').join('') + '</ol></div>';
      const c = count(f), bul = [];
      bul.push('<b>Mol ialah jambatan.</b> Tukar kuantiti yang diberi kepada <b>mol</b> dahulu, kemudian tukar mol kepada kuantiti yang dikehendaki. Jalan anda: <b>' + ({ mass: 'jisim → mol → zarah / isi padu', mol: 'mol → jisim / zarah / isi padu', part: 'zarah → mol → jisim / isi padu', vol: 'isi padu → mol → jisim / zarah' })[kind] + '</b>.');
      bul.push('1 mol ' + fh(f) + ' mengandungi <b>6.02 × 10' + sup(23) + ' ' + r.ent + '</b> dan berjisim <b>' + fmt(s.M) + ' g</b>.' + (Object.keys(c).length === 1 && c[Object.keys(c)[0]] > 1 ? ' Satu molekul ' + fh(f) + ' ada ' + c[Object.keys(c)[0]] + ' atom, maka 1 mol ada ' + sci(NA * c[Object.keys(c)[0]]) + ' atom.' : ''));
      bul.push('Semak <b>unit</b>: g ÷ g mol' + supn(-1) + ' = mol dan mol × g mol' + supn(-1) + ' = g. Unit yang betul menunjukkan langkah yang betul.');
      bul.push(gas ? 'Isi padu molar gas: <b>24 dm³ mol' + supn(-1) + '</b> pada suhu bilik atau <b>22.4 dm³ mol' + supn(-1) + '</b> pada STP (0 °C, 1 atm). Jika isi padu diberi dalam cm³, bahagi dengan 1000 untuk dm³.' : 'Isi padu molar hanya digunakan untuk <b>gas</b>. Pepejal dan cecair tidak mempunyai isi padu molar 24 dm³ mol' + supn(-1) + '.');
      bul.push('Kesilapan lazim: menggunakan JAR (bukan jisim molar sebatian), menyamakan <b>atom</b> dengan <b>molekul</b>, dan lupa menukar cm³ kepada dm³.');
      out.innerHTML = table + panel(ms ? 'Bagaimana pengiraan ini dibuat?' : 'How was this calculated?', pts(bul), moleMapSVG(kind)).replace('<h3>🔎', '<h3>🔎') + stepsCard;
    }
    function genQ() {
      const types = ['m2n', 'n2m', 'n2N', 'N2n', 'V2n', 'n2V', 'm2N'], t = pick(types), g = t === 'V2n' || t === 'n2V', fo = g ? pick(['O2', 'CO2', 'NH3', 'CH4', 'N2', 'HCl', 'H2', 'SO2']) : pick(SUBS), M = mr(fo), n = pick(NS), ent = entity(fo), p3 = (x) => +x.toPrecision(3);
      const ars = Object.keys(count(fo)).map((k) => k + ' = ' + AR[k]).join(', ');
      let q, kd, given, ans, unit = '';
      if (t === 'm2n') { given = p3(n * M); ans = given / M; kd = 'mass'; q = 'Berapakah bilangan mol dalam <b>' + given + ' g</b> ' + fh(fo) + '?'; unit = 'mol'; }
      else if (t === 'n2m') { given = n; ans = n * M; kd = 'mol'; q = 'Hitung jisim <b>' + n + ' mol</b> ' + fh(fo) + '.'; unit = 'g'; }
      else if (t === 'n2N') { given = n; ans = n * NA; kd = 'mol'; q = 'Berapakah bilangan ' + ent + ' dalam <b>' + n + ' mol</b> ' + fh(fo) + '? <small>(tulis cth 1.2e24)</small>'; }
      else if (t === 'N2n') { given = p3(n * NA); ans = given / NA; kd = 'part'; q = 'Satu sampel mengandungi <b>' + sci(given) + '</b> ' + ent + ' ' + fh(fo) + '. Berapakah bilangan mol?'; unit = 'mol'; }
      else if (t === 'V2n') { given = p3(n * 24); ans = given / 24; kd = 'vol'; q = 'Berapakah bilangan mol dalam <b>' + given + ' dm³</b> gas ' + fh(fo) + ' pada suhu bilik?'; unit = 'mol'; }
      else if (t === 'n2V') { given = n; ans = n * 24; kd = 'mol'; q = 'Hitung isi padu <b>' + n + ' mol</b> gas ' + fh(fo) + ' pada suhu bilik.'; unit = 'dm³'; }
      else { given = p3(n * M); ans = given / M * NA; kd = 'mass'; q = 'Berapakah bilangan ' + ent + ' dalam <b>' + given + ' g</b> ' + fh(fo) + '? <small>(tulis cth 1.2e24)</small>'; }
      return { t, f: fo, kd, given, ans, unit, q, cons: '[JAR: ' + ars + (t === 'n2N' || t === 'N2n' || t === 'm2N' ? '; N<sub>A</sub> = 6.02 × 10' + sup(23) + ' mol' + supn(-1) : '') + (g ? '; V<sub>m</sub> = 24 dm³ mol' + supn(-1) : '') + ']' };
    }
    function prac() {
      const b = host.querySelector('#mbody'), out = host.querySelector('#mout'); if (!pq) pq = genQ();
      b.innerHTML = '<div class="between"><span class="muted">' + T.score + ' ' + sc[0] + '/' + sc[1] + '</span><button class="chip sm" data-pa="new">' + T.newq + '</button></div><div class="qtext">' + pq.q + '</div><p class="muted"><small>' + pq.cons + '</small></p><label class="fld"><b>' + T.answer + (pq.unit ? ' (' + pq.unit + ')' : '') + '</b><input id="pa" type="text" inputmode="decimal" placeholder="' + T.ph + '" autocomplete="off" autocapitalize="none" spellcheck="false"></label><div class="actions row"><button class="btn" data-pa="check">' + T.check + '</button><button class="btn ghost" data-pa="hint">💡 ' + T.hint + '</button></div><div id="pfb"></div>';
      out.innerHTML = '';
      if (shown) { const sol = moleSteps(pq.f, pq.kd, pq.given, 24, isGas(pq.f)); out.innerHTML = '<div class="card"><h3>🧾 ' + T.steps + '</h3><ol class="wsteps">' + sol.st.map((x) => '<li>' + x + '</li>').join('') + '</ol></div>'; }
    }
    function checkAns() {
      const v = parseVal(host.querySelector('#pa').value), fb = host.querySelector('#pfb'); if (v === null) { fb.innerHTML = '<p class="fb no">' + T.ph + '</p>'; return; }
      const ok = Math.abs(v - pq.ans) / pq.ans <= 0.02; sc[1]++; if (ok) sc[0]++;
      fb.innerHTML = '<p class="fb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ ' + T.right : '✗ ' + T.wrong) + '</b> ' + T.correctIs + ': <b>' + fmt(pq.ans) + '</b> ' + pq.unit + '</p>'; shown = true; prac();
      host.querySelector('#pfb').innerHTML = '<p class="fb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ ' + T.right : '✗ ' + T.wrong) + '</b> ' + T.correctIs + ': <b>' + fmt(pq.ans) + '</b> ' + pq.unit + '</p>'; host.querySelector('#mbody .between .muted').textContent = T.score + ' ' + sc[0] + '/' + sc[1];
    }
    host.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.m) { tab = b.dataset.m; shown = false; shell(); }
      else if (b.dataset.f) { f = b.dataset.f; const i = host.querySelector('#mf'); if (i) i.value = f; calc(); }
      else if (b.dataset.k) { kind = b.dataset.k; host.querySelectorAll('.kseg button').forEach((x) => x.classList.toggle('on', x === b)); if (kind === 'part' && val === '36') { val = '6.02e23'; host.querySelector('#mv').value = val; } calc(); }
      else if (b.dataset.vm) { Vm = +b.dataset.vm; host.querySelectorAll('.vseg button').forEach((x) => x.classList.toggle('on', x === b)); calc(); }
      else if (b.dataset.pa === 'new') { pq = genQ(); shown = false; prac(); }
      else if (b.dataset.pa === 'check') checkAns();
      else if (b.dataset.pa === 'hint') { const fb = host.querySelector('#pfb'); fb.innerHTML = '<div class="box key"><b>💡</b><div>' + ({ m2n: 'n = m ÷ M', n2m: 'm = n × M', n2N: 'N = n × N<sub>A</sub>', N2n: 'n = N ÷ N<sub>A</sub>', V2n: 'n = V ÷ V<sub>m</sub>', n2V: 'V = n × V<sub>m</sub>', m2N: 'jisim → mol (÷ M) → zarah (× N<sub>A</sub>)' })[pq.t] + '</div></div>'; }
    });
    host.addEventListener('input', (e) => {
      if (e.target.id === 'mf') { f = e.target.value.trim(); calc(); } else if (e.target.id === 'mv') { val = e.target.value; calc(); }
    });
    host.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'pa') { e.preventDefault(); checkAns(); } });
    shell();
  }

  window.Sims = { balance, shells, collide, mole };
})();
