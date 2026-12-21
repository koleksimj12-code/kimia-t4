// Interactive virtual labs: pH & indicators, titration, rate of reaction. Registers into window.Sims.
// UI chrome follows the app language; all chemistry content stays in Bahasa Melayu.
(function () {
  'use strict';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
  const toHex = (r) => '#' + r.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
  function colAt(st, x) {
    if (x <= st[0][0]) return st[0][1]; if (x >= st[st.length - 1][0]) return st[st.length - 1][1];
    for (let i = 1; i < st.length; i++) if (x <= st[i][0]) { const u = (x - st[i - 1][0]) / (st[i][0] - st[i - 1][0]), a = hex(st[i - 1][1]), b = hex(st[i][1]); return toHex(a.map((v, j) => lerp(v, b[j], u))); }
    return st[0][1];
  }
  const nameAt = (names, x) => { for (let i = 0; i < names.length; i++) if (x < names[i][0]) return names[i][1]; return names[names.length - 1][1]; };
  const lang = () => (window.UIKit && UIKit.S().lang) || 'en';
  const tr = (en, ms) => (lang() === 'ms' ? ms : en);
  const WATER = '#cfe9f7';
  function once(key, xp, msg) {
    const C = window.Core; if (!C) return false; const d = C.S.ex.done; if (d[key]) return false;
    d[key] = 1; C.addXP(xp); C.touchStreak(); C.save(); if (window.UIKit) UIKit.toast('🧪 ' + msg + ' +' + xp + ' XP'); return true;
  }
  const isDone = (key) => !!(window.Core && Core.S.ex.done[key]);
  const alive = (host) => document.body.contains(host);
  const fmt = (v, d) => (+v).toFixed(d);
  const hfmt = (h) => { if (h >= 0.001) return fmt(h, 3); const e = Math.floor(Math.log10(h) + 1e-9), m = h / Math.pow(10, e); return m.toFixed(1) + ' × 10' + ('⁻' + String(-e).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')); };

  // ======================================================================
  // 1. pH and indicator lab
  // ======================================================================
  const SOL = [
    { id: 'hcl', n: 'Asid hidroklorik, HCl', type: 'sa', conc: true, ph: (c) => -Math.log10(c) },
    { id: 'eth', n: 'Asid etanoik, CH₃COOH', type: 'wa', conc: true, ph: (c) => -Math.log10(Math.sqrt(1.8e-5 * c)) },
    { id: 'lem', n: 'Jus lemon', type: 'wa', ph: () => 2.2 },
    { id: 'rain', n: 'Air hujan', type: 'wa', ph: () => 5.6 },
    { id: 'water', n: 'Air suling', type: 'ne', ph: () => 7 },
    { id: 'salt', n: 'Larutan natrium klorida, NaCl', type: 'ne', ph: () => 7 },
    { id: 'soda', n: 'Larutan soda penaik, NaHCO₃', type: 'wb', ph: () => 8.3 },
    { id: 'nh3', n: 'Ammonia akueus, NH₃', type: 'wb', conc: true, ph: (c) => 14 + Math.log10(Math.sqrt(1.8e-5 * c)) },
    { id: 'naoh', n: 'Natrium hidroksida, NaOH', type: 'sb', conc: true, ph: (c) => 14 + Math.log10(c) }
  ];
  const TYPES = { sa: 'Asid kuat', wa: 'Asid lemah', ne: 'Neutral', wb: 'Alkali lemah', sb: 'Alkali kuat' };
  const IND = {
    uni: { n: 'Penunjuk semesta', st: [[0, '#e0182d'], [2, '#ef4b2b'], [3, '#f47a2a'], [4, '#f6a623'], [5, '#f4d03f'], [6, '#b8d83a'], [7, '#4caf50'], [8, '#2fa7a0'], [9, '#2f80c9'], [10, '#3d5fc0'], [11, '#5b4aa8'], [12, '#7a3c97'], [14, '#8a2a85']], names: [[1.5, 'merah'], [3.5, 'jingga kemerahan'], [5.5, 'jingga kekuningan'], [6.5, 'kuning kehijauan'], [7.5, 'hijau'], [9.5, 'biru'], [12, 'biru keunguan'], [15, 'ungu']] },
    lit: { n: 'Larutan litmus', st: [[0, '#e0314b'], [5, '#e0314b'], [6.5, '#8e5bb0'], [8, '#3b6fd0'], [14, '#3b6fd0']], names: [[5.5, 'merah'], [7.5, 'ungu'], [15, 'biru']] },
    mo: { n: 'Metil jingga', st: [[0, '#e53935'], [3.1, '#e53935'], [3.8, '#f5841f'], [4.4, '#f9d62e'], [14, '#f9d62e']], names: [[3.3, 'merah'], [4.2, 'jingga'], [15, 'kuning']] },
    pp: { n: 'Fenolftalein', st: [[0, WATER], [8.2, WATER], [10, '#e83e8c'], [14, '#e83e8c']], names: [[8.4, 'tanpa warna'], [9.6, 'merah jambu pucat'], [15, 'merah jambu']] },
    bb: { n: 'Biru bromotimol', st: [[0, '#f2d531'], [6, '#f2d531'], [7, '#52b05a'], [7.6, '#2f6fd0'], [14, '#2f6fd0']], names: [[6.4, 'kuning'], [7.3, 'hijau'], [15, 'biru']] }
  };
  const indCol = (id, ph) => (id ? colAt(IND[id].st, ph) : WATER);

  function phlab(host) {
    let si = 0, ci = 1, ind = null, log = {}, mission = null, answered = false, tick = 0, drop = 0;
    const CONC = [0.01, 0.1, 1];
    host.innerHTML = '<div class="card vl">' +
      '<div class="vlrow" id="pRow"><label>' + tr('Solution', 'Bahan') + '<select id="pSol">' + SOL.map((s, i) => '<option value="' + i + '">' + esc(s.n) + '</option>').join('') + '</select></label>' +
      '<label id="pCW">' + tr('Concentration', 'Kepekatan') + ' (mol dm⁻³)<select id="pConc">' + CONC.map((c, i) => '<option value="' + i + '"' + (i === 1 ? ' selected' : '') + '>' + c + '</option>').join('') + '</select></label>' + Predict.toggleHTML() + '</div>' +
      '<svg id="pSvg" viewBox="0 0 360 258" class="vlsvg" role="img" aria-label="test tube and ions"></svg>' +
      '<div class="vlind" id="pInd"></div>' +
      '<div class="vlnote muted" id="pNote"></div>' +
      '<div class="vlread" id="pRead"></div>' +
      '<table class="vltab" id="pLog"></table>' +
      '<div class="actions row"><button class="btn ghost" id="pClean">🧼 ' + tr('New clean tube', 'Tiub bersih baharu') + '</button><button class="btn" id="pMis">🎯 ' + tr('Mystery solution', 'Larutan misteri') + '</button></div>' +
      '<div id="pPred"></div><div id="pQuiz"></div><p class="muted"><small>' + tr('Tip: use a fresh tube for each indicator, just like a real lab.', 'Petua: guna tiub baharu untuk setiap penunjuk, seperti dalam makmal sebenar.') + '</small></p></div>';
    const $ = (s) => host.querySelector(s), svg = $('#pSvg');
    $('#pInd').innerHTML = Object.keys(IND).map((k) => '<button class="chip" data-ind="' + k + '">💧 ' + IND[k].n + '</button>').join('');
    const sol = () => SOL[si], conc = () => CONC[ci], pH = () => sol().ph(sol().conc ? conc() : 1);
    // jitter dots
    const DOTS = []; let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 30; i++) DOTS.push({ x: 215 + rnd() * 125, y: 70 + rnd() * 130, ph: rnd() * 6.28, hx: rnd() * 6.28 });
    function build() {
      let s = '';
      s += '<path d="M115 40 V196 a35 35 0 0 0 70 0 V40" fill="none" stroke="var(--ink)" stroke-width="3"/>';
      s += '<rect id="pLiq" x="118" y="90" width="64" height="150" fill="' + WATER + '" clip-path="url(#pClip)"/>';
      s += '<defs><clipPath id="pClip"><path d="M118 40 V196 a32 32 0 0 0 64 0 V40 Z"/></clipPath></defs>';
      s += '<circle id="pDrop" r="5" fill="#8b5cf6" cx="150" cy="10" opacity="0"/>';
      s += '<text x="100" y="238" text-anchor="middle" class="xs" fill="currentColor" id="pLabel"></text><text x="100" y="250" text-anchor="middle" class="xs" fill="currentColor" id="pLabel2"></text>';
      s += '<rect x="200" y="40" width="152" height="170" rx="10" fill="none" stroke="var(--line)" stroke-width="2"/><text x="276" y="32" text-anchor="middle" class="xs" fill="currentColor">' + tr('Ions in the solution', 'Ion dalam larutan') + '</text>';
      s += DOTS.map((d, i) => '<circle class="pd" data-i="' + i + '" r="5.5" fill="' + (i < 15 ? '#e0314b' : '#2f6fd0') + '"/>').join('');
      s += '<text x="215" y="230" class="xs" style="fill:#e0314b">● H⁺</text><text x="275" y="230" class="xs" style="fill:#2f6fd0">● OH⁻</text>';
      svg.innerHTML = s;
    }
    build();
    const liq = $('#pLiq');
    function counts() { const p = pH(); return [clamp(Math.round(2 + 4 * (7 - p)), 1, 15), clamp(Math.round(2 + 4 * (p - 7)), 1, 15)]; }
    function paint() {
      const p = pH(), nm = mission && !answered;
      liq.setAttribute('fill', indCol(ind, p)); $('#pLabel').textContent = nm ? tr('Solution X', 'Larutan X') : sol().n; $('#pLabel2').textContent = !nm && sol().conc ? conc() + ' mol dm⁻³' : '';
      host.querySelectorAll('[data-ind]').forEach((b) => b.classList.toggle('on', b.dataset.ind === ind));
      // conc selector visibility
      $('#pCW').style.display = sol().conc && !nm ? '' : 'none'; $('#pSol').parentNode.style.display = nm ? 'none' : '';
      $('#pRead').innerHTML = nm ? '<b>' + tr('pH meter', 'Meter pH') + ':</b> ? &nbsp; <small>' + tr('Use indicators to find out what Solution X is.', 'Guna penunjuk untuk mengenal pasti Larutan X.') + '</small>' :
        '<b>' + tr('pH meter', 'Meter pH') + ':</b> <span class="phv">' + fmt(p, 1) + '</span> &nbsp; [H⁺] = ' + hfmt(Math.pow(10, -p)) + ' mol dm⁻³ &nbsp; <span class="vltag ' + sol().type + '">' + TYPES[sol().type] + '</span>';
      const rows = Object.keys(log);
      $('#pLog').innerHTML = '<tr><th>' + tr('Indicator', 'Penunjuk') + '</th><th>' + tr('Colour', 'Warna') + '</th></tr>' + (rows.length ? rows.map((k) => '<tr><td>' + IND[k].n + '</td><td><i class="sw" style="background:' + indCol(k, p) + '"></i> ' + log[k] + '</td></tr>').join('') : '<tr><td colspan="2" class="muted">' + tr('Add indicators to fill in this table.', 'Tambah penunjuk untuk mengisi jadual ini.') + '</td></tr>');
      let note = '';
      if (nm) note = '';
      else if (sol().type === 'sa' || sol().type === 'wa') note = sol().type === 'sa' ? 'Asid kuat mengion lengkap dalam air, maka kepekatan ion H⁺ tinggi dan pH rendah.' : 'Asid lemah mengion separa sahaja, maka kepekatan ion H⁺ lebih rendah daripada asid kuat yang sama kepekatan.';
      else if (sol().type === 'ne') note = 'Larutan neutral: kepekatan ion H⁺ sama dengan ion OH⁻ (pH 7).';
      else note = sol().type === 'sb' ? 'Alkali kuat mengion lengkap, maka kepekatan ion OH⁻ tinggi dan pH tinggi.' : 'Alkali lemah mengion separa, maka kepekatan ion OH⁻ lebih rendah.';
      $('#pNote').textContent = note;
    }
    function animDot() {
      const [nh, no] = counts(); let k = 0;
      svg.querySelectorAll('.pd').forEach((c) => {
        const i = +c.dataset.i, d = DOTS[i], isH = i < 15, idx = isH ? i : i - 15, on = idx < (isH ? nh : no);
        c.setAttribute('cx', (d.x + 10 * Math.sin(tick * 0.04 + d.ph)).toFixed(1)); c.setAttribute('cy', (d.y + 8 * Math.cos(tick * 0.035 + d.hx)).toFixed(1)); c.setAttribute('opacity', on ? 1 : 0); k++;
      });
      const dr = $('#pDrop'); if (dr) { if (drop > 0) { drop -= 1; const u = 1 - drop / 24; dr.setAttribute('cy', (10 + u * 100).toFixed(1)); dr.setAttribute('opacity', drop > 0 ? 1 : 0); dr.setAttribute('fill', ind ? colAt(IND[ind].st, 4) : '#8b5cf6'); } }
    }
    (function loop() { if (!alive(host)) return; tick++; animDot(); requestAnimationFrame(loop); })();
    function predInd(k) {
      if (!Predict.on() || mission) { $('#pPred').innerHTML = ''; addInd(k); return; }
      const right = nameAt(IND[k].names, pH()); let pool = Array.from(new Set(IND[k].names.map((x) => x[1]).concat(['merah', 'kuning', 'biru', 'hijau', 'ungu', 'tanpa warna']))).filter((x) => x !== right);
      const opts = Predict.shuffle(Predict.shuffle(pool).slice(0, 3).concat([right])), spec = { title: tr('What colour will it turn?', 'Apakah warna yang akan terhasil?'), items: [{ q: IND[k].n + ' + ' + sol().n + ' (pH ' + fmt(pH(), 1) + '?)', opts: opts, a: opts.indexOf(right), why: pH() < 7 ? 'pH < 7: larutan berasid.' : pH() > 7 ? 'pH > 7: larutan beralkali.' : 'pH 7: neutral.' }] };
      spec.items[0].q = tr('Colour of ', 'Warna ') + IND[k].n + tr(' in ', ' dalam ') + sol().n + '?';
      Predict.ask($('#pPred'), spec, (a) => { addInd(k); if (a) Predict.reveal($('#pPred'), spec, a); });
    }
    function addInd(k) {
      ind = k; drop = 24; log[k] = nameAt(IND[k].names, pH()); paint();
    }
    host.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ind]'); if (b) { predInd(b.dataset.ind); return; }
      if (e.target.closest('#pClean')) { ind = null; paint(); return; }
      if (e.target.closest('#pMis')) { startMission(); return; }
      const a = e.target.closest('[data-ans]'); if (a && mission && !answered) answer(a.dataset.ans);
      if (e.target.closest('#pEnd')) { mission = null; answered = false; $('#pQuiz').innerHTML = ''; log = {}; ind = null; paint(); }
    });
    $('#pSol').addEventListener('change', (e) => { si = +e.target.value; log = {}; ind = null; paint(); });
    $('#pConc').addEventListener('change', (e) => { ci = +e.target.value; log = {}; ind = null; paint(); });
    function startMission() {
      const pool = SOL.filter((s) => s.id !== 'lem' && s.id !== 'rain'); let n; do { n = SOL.indexOf(pool[Math.floor(Math.random() * pool.length)]); } while (n === si && pool.length > 1 && Math.random() < 0.7);
      si = n; ci = 1; $('#pSol').value = si; $('#pConc').value = 1; mission = sol().id; answered = false; log = {}; ind = null; paint();
      $('#pQuiz').innerHTML = '<div class="card vlq"><b>🎯 ' + tr('Mission: identify Solution X', 'Misi: kenal pasti Larutan X') + '</b><p class="muted">' + tr('Test it with indicators, then choose the type of solution (0.1 mol dm⁻³).', 'Uji dengan penunjuk, kemudian pilih jenis larutan (0.1 mol dm⁻³).') + '</p>' + Object.keys(TYPES).map((k) => '<button class="btn ghost" data-ans="' + k + '">' + TYPES[k] + '</button>').join('') + '</div>';
    }
    function answer(k) {
      answered = true; const ok = k === sol().type, p = pH();
      let msg = (ok ? '✅ <b>' + tr('Correct!', 'Betul!') + '</b> ' : '❌ <b>' + tr('Not quite.', 'Belum tepat.') + '</b> ') + 'Larutan X ialah <b>' + esc(sol().n) + '</b> (0.1 mol dm⁻³), pH ' + fmt(p, 1) + ', ' + TYPES[sol().type].toLowerCase() + '. ';
      msg += p < 7 ? 'pH di bawah 7 menunjukkan larutan berasid. ' : p > 7 ? 'pH di atas 7 menunjukkan larutan beralkali. ' : 'pH 7 menunjukkan larutan neutral. ';
      if (sol().type === 'sa') msg += 'Bandingkan dengan asid etanoik 0.1 mol dm⁻³ (pH 2.9): asid kuat mempunyai pH lebih rendah pada kepekatan yang sama.';
      if (sol().type === 'wa') msg += 'pH 2.9 lebih tinggi daripada HCl 0.1 mol dm⁻³ (pH 1) kerana pengionan separa.';
      let x = ''; if (ok && once('vl:ph:' + sol().id, 4, tr('Mission complete', 'Misi selesai'))) x = ' <b>+4 XP</b>';
      $('#pQuiz').innerHTML = '<div class="card vlq ' + (ok ? 'ok' : 'no') + '"><p>' + msg + x + '</p><button class="btn" id="pEnd">' + tr('Back to free testing', 'Kembali ke ujian bebas') + '</button></div>'; paint();
    }
    paint();
  }

  // ======================================================================
  // 2. Titration lab
  // ======================================================================
  const KW = 1e-14;
  const SCEN = {
    hcl: { id: 'hcl', n: 'HCl + NaOH', acid: 'asid hidroklorik, HCl', eq: 'HCl + NaOH → NaCl + H₂O', nA: 1, ratio: [1, 1], Ka: Infinity, ind: ['pp', 'mo'] },
    h2so4: { id: 'h2so4', n: 'H₂SO₄ + NaOH', acid: 'asid sulfurik, H₂SO₄', eq: 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O', nA: 2, ratio: [1, 2], Ka: Infinity, ind: ['pp', 'mo'] },
    eth: { id: 'eth', n: 'CH₃COOH + NaOH', acid: 'asid etanoik, CH₃COOH', eq: 'CH₃COOH + NaOH → CH₃COONa + H₂O', nA: 1, ratio: [1, 1], Ka: 1.8e-5, ind: ['pp', 'mo'] }
  };
  const CB = 0.1, VA = 25;
  function titrPH(sc, Ca, Vb) {
    const V = (VA + Vb) / 1000, na = sc.nA * Ca * VA / 1000, nb = CB * Vb / 1000; let lo = -14, hi = 1;
    const f = (h) => { const A = sc.Ka === Infinity ? na / V : (na / V) * sc.Ka / (sc.Ka + h); return h + nb / V - KW / h - A; };
    for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (f(Math.pow(10, m)) > 0) hi = m; else lo = m; }
    return -(lo + hi) / 2;
  }
  const veOf = (sc, Ca) => (sc.nA * Ca * VA) / CB;

  function titrlab(host) {
    let sc = SCEN.hcl, ind = 'pp', Ca = 0.1, r0 = 0.4, r = 0.4, recs = [], flow = 0, timer = 0, calcDone = false, msg = '', dropT = 0, swirl = 0;
    const newAcid = () => { Ca = Math.round((0.08 + Math.random() * 0.04) * 200) / 200; };
    const newR0 = () => { r0 = Math.round(Math.random() * 10) / 10; r = r0; };
    newAcid(); newR0();
    host.innerHTML = '<div class="card vl">' +
      '<div class="vlrow"><label>' + tr('Reaction', 'Tindak balas') + '<select id="tSc">' + Object.keys(SCEN).map((k) => '<option value="' + k + '">' + SCEN[k].n + '</option>').join('') + '</select></label>' +
      '<label>' + tr('Indicator', 'Penunjuk') + '<select id="tInd"><option value="pp">' + IND.pp.n + '</option><option value="mo">' + IND.mo.n + '</option></select></label>' + Predict.toggleHTML() + '</div><div id="tPred"></div>' +
      '<p class="muted" id="tInfo"></p>' +
      '<svg id="tSvg" viewBox="0 0 360 410" class="vlsvg tall" role="img" aria-label="burette and conical flask"></svg>' +
      '<div class="vlread" id="tRead"></div>' +
      '<div class="actions row wrap"><button class="btn ghost" data-f="1">+1.0 mL</button><button class="btn ghost" data-f="0.1">+0.1 mL</button><button class="btn ghost" data-f="0.05">💧 ' + tr('1 drop', '1 titik') + '</button><button class="btn ghost" id="tFlow">▶ ' + tr('Run', 'Alir') + '</button></div>' +
      '<div class="actions row wrap"><button class="btn" id="tRec">📝 ' + tr('Record end point', 'Rekod takat akhir') + '</button><button class="btn ghost" id="tNew">🔄 ' + tr('New titration', 'Titrasi baharu') + '</button><button class="btn ghost" id="tAcid">🧪 ' + tr('New unknown acid', 'Asid tidak diketahui baharu') + '</button></div>' +
      '<div class="vlnote" id="tMsg"></div>' +
      '<table class="vltab" id="tTab"></table>' +
      '<div id="tCalc"></div>' +
      '<h3 class="vlh">' + tr('pH curve', 'Lengkung pH') + '</h3><svg id="tCur" viewBox="0 0 360 230" class="vlsvg" role="img" aria-label="pH curve"></svg>' +
      '<div class="vltips"><b>' + tr('Good technique', 'Teknik yang baik') + '</b><ul><li>Bilas buret dengan larutan NaOH sebelum diisi.</li><li>Keluarkan corong dan pastikan tiada gelembung udara.</li><li>Baca bahagian bawah meniskus pada paras mata.</li><li>Putar kelalang sambil menitis; guna jubin putih sebagai latar.</li><li>Titrasi kasar dahulu, kemudian titrasi tepat dengan titisan perlahan hampir takat akhir.</li></ul></div></div>';
    const $ = (s) => host.querySelector(s), svg = $('#tSvg'), cur = $('#tCur');
    const Vb = () => Math.max(0, r - r0), pHnow = () => titrPH(sc, Ca, Vb()), Ve = () => veOf(sc, Ca);
    const YB = (v) => 42 + v * 4.0; // burette scale: 0 mL at y=42, 50 mL at y=242
    function app() {
      const p = pHnow(), liqCol = indCol(ind, p), lvl = Vb() / 100 * 14;
      let s = '<defs><clipPath id="tFl"><path d="M135 318 L135 336 L96 392 H224 L185 336 V318 Z"/></clipPath></defs>';
      s += '<rect x="148" y="26" width="24" height="216" fill="#f4f7fb" stroke="var(--ink)" stroke-width="2.5" rx="3"/>';
      s += '<rect x="150" y="' + YB(r).toFixed(1) + '" width="20" height="' + (242 - YB(r)).toFixed(1) + '" fill="#bcd7f5" opacity="0.95"/>';
      s += '<path d="M150 ' + (YB(r) + 1.5).toFixed(1) + ' q10 5 20 0" fill="none" stroke="#5a8fcf" stroke-width="1.5"/>';
      for (let m = 0; m <= 50; m += 1) { const y = YB(m), big = m % 10 === 0, mid = m % 5 === 0; s += '<line x1="' + (big ? 172 : mid ? 172 : 172) + '" y1="' + y + '" x2="' + (big ? 186 : mid ? 181 : 177) + '" y2="' + y + '" stroke="var(--ink)" stroke-width="' + (big ? 1.6 : 0.8) + '"/>'; if (big) s += '<text x="190" y="' + (y + 4) + '" class="xs" fill="currentColor">' + m + '</text>'; }
      s += '<text x="40" y="18" class="xs b" fill="currentColor">' + tr('Burette: NaOH 0.100 mol dm⁻³', 'Buret: NaOH 0.100 mol dm⁻³') + '</text>';
      s += '<rect x="154" y="242" width="12" height="18" fill="#9aa7b8"/><rect x="132" y="250" width="22" height="6" rx="3" fill="#d04f3a"/><path d="M158 260 v8" stroke="#9aa7b8" stroke-width="4"/>';
      if (dropT > 0) { const u = 1 - dropT / 14; s += '<circle cx="160" cy="' + (270 + u * (330 - 270 - lvl)).toFixed(1) + '" r="4" fill="#8bb5e8"/>'; }
      s += '<rect x="90" y="396" width="140" height="8" fill="#fff" stroke="var(--line)"/>';
      const sw = swirl > 0 ? Math.sin(swirl * 0.6) * 3 : 0; s += '<g transform="translate(' + sw.toFixed(1) + ' 0)"><path d="M135 318 L135 336 L96 392 H224 L185 336 V318" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="90" y="' + (372 - lvl).toFixed(1) + '" width="140" height="' + (22 + lvl).toFixed(1) + '" fill="' + liqCol + '" clip-path="url(#tFl)" opacity="0.95"/></g>';
      s += '<text x="160" y="410" text-anchor="middle" class="xs" fill="currentColor">' + tr('25.0 mL ' + sc.acid.split(',')[0] + ' + 2–3 drops of ', '25.0 mL ' + sc.acid.split(',')[0] + ' + 2–3 titis ') + IND[ind].n.toLowerCase() + '</text>';
      svg.innerHTML = s;
    }
    function curve() {
      const X0 = 40, X1 = 345, Y0 = 195, Y1 = 14, XM = 50, px = (v) => X0 + v / XM * (X1 - X0), py = (p) => Y0 - p / 14 * (Y0 - Y1);
      let s = '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="var(--ink)" stroke-width="2"/><line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + Y1 + '" stroke="var(--ink)" stroke-width="2"/>';
      [0, 7, 14].forEach((p) => { s += '<text x="34" y="' + (py(p) + 4) + '" text-anchor="end" class="xs" fill="currentColor">' + p + '</text><line x1="' + X0 + '" x2="' + X1 + '" y1="' + py(p) + '" y2="' + py(p) + '" stroke="var(--line)" stroke-dasharray="3 3"/>'; });
      [0, 10, 20, 30, 40, 50].forEach((v) => { s += '<text x="' + px(v) + '" y="212" text-anchor="middle" class="xs" fill="currentColor">' + v + '</text>'; });
      s += '<text x="195" y="228" text-anchor="middle" class="xs" fill="currentColor">' + tr('Volume of NaOH added / mL', 'Isi padu NaOH ditambah / mL') + '</text>';
      s += '<text x="10" y="110" class="xs" fill="currentColor" transform="rotate(-90 10 110)" text-anchor="middle">pH</text>';
      if (recs.length) { const lo = ind === 'mo' ? 3.1 : 8.2, hi = ind === 'mo' ? 4.4 : 10; s += '<rect x="' + X0 + '" y="' + py(hi) + '" width="' + (X1 - X0) + '" height="' + (py(lo) - py(hi)) + '" fill="' + (ind === 'mo' ? '#f5841f' : '#e83e8c') + '" opacity="0.18"/><text x="' + (X1 - 4) + '" y="' + (py(hi) - 3) + '" text-anchor="end" class="xs" fill="currentColor">' + tr('indicator range', 'julat penunjuk') + '</text>'; }
      if (recs.length >= 2 || calcDone) s += '<line x1="' + px(Ve()) + '" x2="' + px(Ve()) + '" y1="' + Y0 + '" y2="' + Y1 + '" stroke="#1b8a5a" stroke-dasharray="5 4"/><text x="' + px(Ve()) + '" y="' + (Y1 + 8) + '" text-anchor="' + (Ve() > 35 ? 'end' : 'start') + '" class="xs" style="fill:#1b8a5a">' + tr('equivalence point', 'titik kesetaraan') + '</text>';
      const vmax = Vb(); let d = ''; for (let v = 0; v <= vmax + 1e-9; v += 0.1) d += (v ? 'L' : 'M') + px(v).toFixed(1) + ' ' + py(titrPH(sc, Ca, v)).toFixed(1); d += 'L' + px(vmax).toFixed(1) + ' ' + py(titrPH(sc, Ca, vmax)).toFixed(1);
      s += '<path d="' + d + '" fill="none" stroke="#2f6fd0" stroke-width="3"/><circle cx="' + px(vmax) + '" cy="' + py(titrPH(sc, Ca, vmax)) + '" r="5" fill="#2f6fd0"/>';
      cur.innerHTML = s;
    }
    function table() {
      const names = ['Kasar', '1', '2', '3']; let h = '<tr><th>' + tr('Titration', 'Titrasi') + '</th><th>' + tr('Initial', 'Awal') + '</th><th>' + tr('Final', 'Akhir') + '</th><th>' + tr('Volume', 'Isi padu') + '</th></tr>';
      for (let i = 0; i < 4; i++) { const x = recs[i]; h += '<tr><td>' + names[i] + '</td>' + (x ? '<td>' + fmt(x.a, 2) + '</td><td>' + fmt(x.b, 2) + '</td><td><b>' + fmt(x.b - x.a, 2) + '</b></td>' : '<td>–</td><td>–</td><td>–</td>') + '</tr>'; }
      $('#tTab').innerHTML = h;
    }
    function concordant() {
      const v = recs.slice(1).map((x) => x.b - x.a); let best = null;
      for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) if (Math.abs(v[i] - v[j]) <= 0.101 + 1e-9) { const d = Math.abs(v[i] - v[j]); if (!best || d < best.d) best = { avg: (v[i] + v[j]) / 2, d: d }; }
      return best;
    }
    function calcPanel() {
      const c = concordant(); const box = $('#tCalc');
      if (calcDone) return;
      if (!c) { box.innerHTML = recs.length >= 2 ? '<p class="muted">📏 ' + tr('Do accurate titrations until two readings agree within 0.10 mL.', 'Lakukan titrasi tepat sehingga dua bacaan berbeza tidak lebih 0.10 mL.') + '</p>' : ''; return; }
      box.innerHTML = '<div class="card vlq"><b>🧮 ' + tr('Calculate the concentration of the acid', 'Kira kepekatan asid') + '</b><p>Purata isi padu NaOH = <b>' + fmt(c.avg, 2) + ' mL</b> · M<sub>b</sub> = 0.100 mol dm⁻³ · V<sub>a</sub> = 25.0 mL</p><p class="muted">' + sc.eq + ' → a : b = ' + sc.ratio[0] + ' : ' + sc.ratio[1] + '</p>' +
        '<label class="vlin">M<sub>a</sub> = <input id="tAns" type="text" inputmode="decimal" placeholder="0.000"> mol dm⁻³</label> <button class="btn" id="tChk">' + tr('Check', 'Semak') + '</button><div id="tRes"></div></div>';
      box.dataset.avg = c.avg;
    }
    function steps(avg) {
      const nb = CB * avg / 1000, na = nb * sc.ratio[0] / sc.ratio[1], ma = na / (VA / 1000);
      return '<ol><li>n(NaOH) = MV ÷ 1000 = 0.100 × ' + fmt(avg, 2) + ' ÷ 1000 = ' + fmt(nb, 5) + ' mol</li><li>Daripada persamaan, ' + sc.ratio[1] + ' mol NaOH ≡ ' + sc.ratio[0] + ' mol asid → n(asid) = ' + fmt(na, 5) + ' mol</li><li>M<sub>a</sub> = n ÷ V = ' + fmt(na, 5) + ' ÷ 0.0250 = <b>' + fmt(ma, 3) + ' mol dm⁻³</b></li></ol>';
    }
    function readout() {
      const p = pHnow(), v = Vb(); $('#tRead').innerHTML = '<b>' + tr('Burette reading', 'Bacaan buret') + ':</b> <span class="phv">' + fmt(r, 2) + ' mL</span> &nbsp; <b>' + tr('Added', 'Ditambah') + ':</b> ' + fmt(v, 2) + ' mL &nbsp; <b>pH:</b> ' + fmt(p, 1);
      $('#tMsg').innerHTML = msg;
    }
    function render() { app(); curve(); readout(); table(); }
    function info() {
      $('#tInfo').innerHTML = 'Dalam kelalang kon: <b>25.0 mL ' + sc.acid + '</b> (kepekatan tidak diketahui). Dalam buret: <b>NaOH 0.100 mol dm⁻³</b>. Cari kepekatan asid.' + (sc.id === 'eth' ? ' <i>Cuba kedua-dua penunjuk dan perhatikan lengkung pH.</i>' : '');
    }
    let tPred = 0, tAns = null, tSpec = null;
    function tPredSpec() {
      const o = ['tanpa warna → merah jambu', 'merah jambu → tanpa warna', 'merah → kuning', 'kuning → merah'];
      const a = ind === 'pp' ? 0 : 2; return { title: tr('Predict the end point', 'Ramal takat akhir'), items: [{ q: tr('Which colour change shows the end point in the flask (acid + ', 'Perubahan warna manakah menunjukkan takat akhir dalam kelalang (asid + ') + IND[ind].n + ')?', opts: o, a: a, why: ind === 'pp' ? 'Fenolftalein tanpa warna dalam asid dan merah jambu dalam alkali.' : 'Metil jingga merah dalam asid dan kuning dalam alkali.' }] };
    }
    function add(dv, anim) {
      if (Predict.on() && !tPred && Vb() < 0.05 && recs.length === 0 && dv > 0) { stopFlow(); tPred = 1; tSpec = tPredSpec(); Predict.ask($('#tPred'), tSpec, (a) => { tAns = a; }); return; }
      if (r + dv > 50.001) { r = 50; msg = '⚠️ ' + tr('The burette is empty. Press New titration to refill.', 'Buret kosong. Tekan Titrasi baharu untuk mengisi semula.'); stopFlow(); render(); return; }
      r = Math.round((r + dv) * 100) / 100; if (anim) dropT = 14; swirl = 12; msg = ''; render();
    }
    (function loop() { if (!alive(host)) { stopFlow(); return; } if (dropT > 0) { dropT--; app(); } if (swirl > 0) { swirl--; app(); } requestAnimationFrame(loop); })();
    function stopFlow() { flow = 0; clearInterval(timer); const b = $('#tFlow'); if (b) b.textContent = '▶ ' + tr('Run', 'Alir'); }
    host.addEventListener('click', (e) => {
      const f = e.target.closest('[data-f]'); if (f) { stopFlow(); add(+f.dataset.f, +f.dataset.f <= 0.1); return; }
      if (e.target.closest('#tFlow')) { if (flow) { stopFlow(); return; } flow = 1; $('#tFlow').textContent = '⏸ ' + tr('Stop', 'Henti'); timer = setInterval(() => { if (!alive(host)) { stopFlow(); return; } add(0.05, false); if (r >= 50) stopFlow(); }, 100); return; }
      if (e.target.closest('#tNew')) { stopFlow(); newR0(); msg = '🔄 ' + tr('Burette refilled; new flask prepared.', 'Buret diisi semula; kelalang baharu disediakan.'); render(); calcPanel(); return; }
      if (e.target.closest('#tAcid')) { stopFlow(); tPred = 0; tAns = null; $('#tPred').innerHTML = ''; newAcid(); newR0(); recs = []; calcDone = false; msg = '🧪 ' + tr('New unknown acid prepared.', 'Asid tidak diketahui baharu disediakan.'); $('#tCalc').innerHTML = ''; render(); return; }
      if (e.target.closest('#tRec')) { stopFlow(); record(); return; }
      if (e.target.closest('#tChk')) check();
    });
    function record() {
      const v = Vb(); if (v < 0.2) { msg = tr('Add some NaOH first.', 'Tambah NaOH dahulu.'); render(); return; } if (recs.length >= 4) { msg = tr('You already have 4 titrations. Press New unknown acid to restart.', 'Anda sudah ada 4 titrasi. Tekan Asid tidak diketahui baharu untuk mula semula.'); render(); return; }
      const d = v - Ve(), a = Math.abs(d); recs.push({ a: r0, b: r }); if (tAns) { Predict.reveal($('#tPred'), tSpec, tAns); tAns = null; }
      if (a <= 0.1) msg = '✅ <b>' + tr('Excellent end point!', 'Takat akhir yang tepat!') + '</b> Warna berubah kekal dengan satu titik sahaja.';
      else if (d < -0.1 && sc.id === 'eth' && ind === 'mo') msg = '⚠️ Metil jingga berubah warna terlalu awal untuk asid lemah. Takat akhir sebenar lebih tinggi. Lihat julat penunjuk pada lengkung pH, dan cuba fenolftalein.';
      else if (d < 0) msg = '⚠️ ' + tr('Too little: the end point has not been reached yet. Repeat with more care.', 'Terlalu sedikit: takat akhir belum dicapai. Ulang dengan lebih berhati-hati.');
      else if (a <= 0.3) msg = '⚠️ ' + tr('Slightly over the end point. Add drops more slowly near the colour change.', 'Melebihi takat akhir sedikit. Titiskan lebih perlahan berhampiran perubahan warna.');
      else msg = '❌ ' + tr('Overshot the end point; the colour is too dark. Repeat the titration.', 'Melebihi takat akhir; warna terlalu pekat. Ulang titrasi.');
      if (recs.length === 1) msg += ' <i>(' + tr('This is the rough titration.', 'Ini titrasi kasar.') + ')</i>';
      render(); calcPanel();
    }
    function check() {
      const box = $('#tCalc'), avg = +box.dataset.avg, nb = CB * avg / 1000, mine = nb * sc.ratio[0] / sc.ratio[1] / (VA / 1000), ans = parseFloat(($('#tAns').value || '').replace(',', '.'));
      if (!isFinite(ans)) { $('#tRes').innerHTML = '<p class="muted">' + tr('Type a number first.', 'Taip nombor dahulu.') + '</p>'; return; }
      const ok = Math.abs(ans - mine) / mine <= 0.015, err = Math.abs(mine - Ca) / Ca * 100;
      if (ok) {
        calcDone = true; let xp = once('vl:tit:' + sc.id, 10, tr('Titration solved', 'Titrasi selesai')); let bonus = false; if (err <= 2 && once('vl:titacc:' + sc.id, 5, tr('Accurate titration', 'Titrasi tepat'))) bonus = true;
        box.innerHTML = '<div class="card vlq ok"><b>✅ ' + tr('Correct!', 'Betul!') + '</b>' + steps(avg) + '<p>Kepekatan sebenar asid ialah <b>' + fmt(Ca, 3) + ' mol dm⁻³</b>. Ralat eksperimen anda: ' + fmt(err, 1) + '%. ' + (err <= 2 ? 'Teknik titrasi anda sangat baik!' : 'Cuba titrasi lebih perlahan pada akhir untuk keputusan yang lebih tepat.') + '</p>' + (xp ? '<p><b>+10 XP</b>' + (bonus ? ' · <b>+5 XP</b> ' + tr('accuracy bonus', 'bonus ketepatan') : '') + '</p>' : '') + '</div>'; render();
      } else $('#tRes').innerHTML = '<p class="vlbad">❌ ' + tr('Not quite. Remember n = MV ÷ 1000, then use the mole ratio from the equation.', 'Belum tepat. Ingat n = MV ÷ 1000, kemudian guna nisbah mol daripada persamaan.') + '</p>' + steps(avg).replace(/<b>.*?<\/b>/, '<b>?</b>');
    }
    $('#tSc').addEventListener('change', (e) => { stopFlow(); tPred = 0; tAns = null; $('#tPred').innerHTML = ''; sc = SCEN[e.target.value]; newAcid(); newR0(); recs = []; calcDone = false; msg = ''; $('#tCalc').innerHTML = ''; info(); render(); });
    $('#tInd').addEventListener('change', (e) => { ind = e.target.value; tPred = 0; tAns = null; $('#tPred').innerHTML = ''; render(); });
    info(); render();
  }

  // ======================================================================
  // 3. Rate of reaction lab
  // ======================================================================
  const RX = {
    a: { id: 'a', n: 'CaCO₃ + HCl → CO₂', desc: '1.0 g kalsium karbonat bertindak balas dengan 25 cm³ asid hidroklorik. Gas CO₂ dikumpul dalam picagari gas.', gas: 'CO₂', vars: ['conc', 'temp', 'size'], cname: 'Kepekatan HCl', copts: [0.5, 1, 2] },
    b: { id: 'b', n: 'H₂O₂ → H₂O + O₂', desc: '10 cm³ hidrogen peroksida terurai kepada air dan gas O₂, dikumpul dalam picagari gas. Mangkin: mangan(IV) oksida.', gas: 'O₂', vars: ['conc', 'temp', 'cat'], cname: 'Kepekatan H₂O₂', copts: [0.5, 1, 2] }
  };
  const SIZES = [['large', 'Ketulan besar', 0.35], ['small', 'Ketulan kecil', 1], ['powder', 'Serbuk', 4]];
  const COL = ['#2f6fd0', '#e8762b', '#1b8a5a', '#a63fb6', '#c0392b'];
  const LABELS = { conc: 'Kepekatan', temp: 'Suhu', size: 'Saiz bahan', cat: 'Mangkin' };
  function rateModel(rx, p) {
    let k, vmax;
    if (rx === 'a') { const sz = SIZES.find((s) => s[0] === p.size)[2]; k = 0.012 * p.conc * sz * Math.pow(2, (p.temp - 30) / 10); vmax = 240 * Math.min(1, 0.025 * p.conc / 0.02); }
    else { k = 0.012 * p.conc * (p.cat ? 1 : 0.02) * Math.pow(2, (p.temp - 30) / 10); vmax = 120 * p.conc; }
    return { k, vmax };
  }
  function ratelab(host) {
    let rx = 'a', P = { conc: 1, temp: 30, size: 'small', cat: false }, runs = [], anim = null, tsel = 10, msg = '';
    host.innerHTML = '<div class="card vl">' +
      '<div class="vlrow"><label>' + tr('Experiment', 'Eksperimen') + '<select id="rRx">' + Object.keys(RX).map((k) => '<option value="' + k + '">' + RX[k].n + '</option>').join('') + '</select></label>' + Predict.toggleHTML() + '</div><div id="rPred"></div>' +
      '<p class="muted" id="rDesc"></p><div class="vlrow" id="rCtl"></div>' +
      '<svg id="rApp" viewBox="0 0 360 190" class="vlsvg" role="img" aria-label="reaction apparatus"></svg>' +
      '<div class="actions row wrap"><button class="btn" id="rRun">▶ ' + tr('Run experiment', 'Jalankan eksperimen') + '</button><button class="btn ghost" id="rClr">🗑 ' + tr('Clear graph', 'Kosongkan graf') + '</button></div>' +
      '<div class="vlnote" id="rMsg"></div>' +
      '<svg id="rGr" viewBox="0 0 360 260" class="vlsvg" role="img" aria-label="gas volume against time"></svg>' +
      '<div class="vlrange"><span>' + tr('Show rate at time', 'Tunjuk kadar pada masa') + ':</span><b id="rTv"></b><input id="rT" type="range" min="0" max="100" value="10"></div>' +
      '<table class="vltab" id="rTab"></table><div class="vlbadges" id="rBad"></div>' +
      '<div class="vltips" id="rWhy"></div></div>';
    const $ = (s) => host.querySelector(s), app = $('#rApp'), gr = $('#rGr');
    function ctl() {
      const R = RX[rx]; let h = '<label>' + R.cname + ' (mol dm⁻³)<select data-p="conc">' + R.copts.map((c) => '<option' + (c === P.conc ? ' selected' : '') + '>' + c + '</option>').join('') + '</select></label>' +
        '<label>' + tr('Temperature', 'Suhu') + ' (°C)<select data-p="temp">' + [30, 40, 50, 60].map((c) => '<option' + (c === P.temp ? ' selected' : '') + '>' + c + '</option>').join('') + '</select></label>';
      h += rx === 'a' ? '<label>' + tr('Size of CaCO₃', 'Saiz CaCO₃') + '<select data-p="size">' + SIZES.map((s) => '<option value="' + s[0] + '"' + (s[0] === P.size ? ' selected' : '') + '>' + s[1] + '</option>').join('') + '</select></label>' : '<label>' + tr('Catalyst MnO₂', 'Mangkin MnO₂') + '<select data-p="cat"><option value="0"' + (P.cat ? '' : ' selected') + '>' + tr('none', 'tiada') + '</option><option value="1"' + (P.cat ? ' selected' : '') + '>' + tr('added', 'ditambah') + '</option></select></label>';
      $('#rCtl').innerHTML = h; $('#rDesc').textContent = R.desc;
    }
    const tmaxOf = () => { let m = 20; runs.forEach((r) => { m = Math.max(m, 4.6 / r.k); }); return clamp(Math.ceil(m / 40) * 40, 40, 1200); };
    const VOL = (r, t) => r.vmax * (1 - Math.exp(-r.k * t));
    function apparatus(vol, bub) {
      const y = 150 - (vol / 250) * 110; let s = '<path d="M40 70 v60 l-24 40 h96 l-24 -40 v-60" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M28 150 l-12 20 h96 l-12 -20z" fill="#cfe9f7" opacity=".9"/>';
      s += '<path d="M66 62 V30 H215 V90" fill="none" stroke="var(--ink)" stroke-width="3"/>';
      s += '<rect x="190" y="85" width="140" height="44" rx="5" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/><rect x="' + (192 + (vol / 250) * 114).toFixed(1) + '" y="91" width="12" height="32" fill="#9aa7b8"/><rect x="192" y="95" width="' + ((vol / 250) * 114).toFixed(1) + '" height="24" fill="#bcd7f5" opacity=".85"/>';
      for (let v = 0; v <= 250; v += 50) s += '<text x="' + (192 + v / 250 * 114) + '" y="148" class="xs" text-anchor="middle" fill="currentColor">' + v + '</text>';
      s += '<text x="260" y="168" class="xs" text-anchor="middle" fill="currentColor">' + tr('gas syringe / cm³', 'picagari gas / cm³') + '</text><text x="260" y="76" class="xs b" text-anchor="middle" fill="currentColor" id="rVol">' + fmt(vol, 0) + ' cm³ ' + RX[rx].gas + '</text>';
      for (let i = 0; i < 6; i++) { const u = ((bub * 0.02 + i / 6) % 1); s += '<circle cx="' + (50 + (i % 3) * 14) + '" cy="' + (140 - u * 60) + '" r="3" fill="none" stroke="var(--ink)" opacity="' + (bub > 0 ? 1 - u : 0) + '"/>'; }
      app.innerHTML = s;
    }
    function graph(tmax, upTo) {
      const X0 = 46, X1 = 345, Y0 = 215, Y1 = 14, VM = 250, px = (t) => X0 + t / tmax * (X1 - X0), py = (v) => Y0 - v / VM * (Y0 - Y1);
      let s = '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="var(--ink)" stroke-width="2"/><line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + Y1 + '" stroke="var(--ink)" stroke-width="2"/>';
      [0, 50, 100, 150, 200, 250].forEach((v) => { s += '<text x="40" y="' + (py(v) + 4) + '" text-anchor="end" class="xs" fill="currentColor">' + v + '</text><line x1="' + X0 + '" x2="' + X1 + '" y1="' + py(v) + '" y2="' + py(v) + '" stroke="var(--line)" stroke-dasharray="3 3"/>'; });
      for (let i = 0; i <= 4; i++) { const t = tmax * i / 4; s += '<text x="' + px(t) + '" y="231" text-anchor="middle" class="xs" fill="currentColor">' + Math.round(t) + '</text>'; }
      s += '<text x="195" y="252" text-anchor="middle" class="xs" fill="currentColor">' + tr('Time / s', 'Masa / s') + '</text><text x="10" y="115" class="xs" fill="currentColor" transform="rotate(-90 10 115)" text-anchor="middle">' + tr('Volume of gas / cm³', 'Isi padu gas / cm³') + '</text>';
      runs.forEach((r, i) => { const lim = r === anim ? upTo : tmax; let d = ''; for (let k = 0; k <= 60; k++) { const t = Math.min(lim, tmax * k / 60); d += (k ? 'L' : 'M') + px(t).toFixed(1) + ' ' + py(VOL(r, t)).toFixed(1); if (t >= lim) break; } s += '<path d="' + d + '" fill="none" stroke="' + r.col + '" stroke-width="3"/><text x="' + (X1 - 2) + '" y="' + (py(VOL(r, Math.min(lim, tmax))) - 4) + '" text-anchor="end" class="xs b" style="fill:' + r.col + '">' + r.id + '</text>'; });
      const last = runs[runs.length - 1]; if (last && last !== anim) { const t = (tsel / 100) * tmax, v = VOL(last, t), sl = last.vmax * last.k * Math.exp(-last.k * t), dx = tmax * 0.18; s += '<line x1="' + px(t - dx) + '" y1="' + py(v - sl * dx) + '" x2="' + px(t + dx) + '" y2="' + py(v + sl * dx) + '" stroke="#c0392b" stroke-width="2.5" stroke-dasharray="6 4"/><circle cx="' + px(t) + '" cy="' + py(v) + '" r="5" fill="#c0392b"/>'; $('#rTv').textContent = Math.round(t) + ' s · ' + tr('rate', 'kadar') + ' = ' + sl.toFixed(sl < 1 ? 2 : 1) + ' cm³ s⁻¹ (' + last.id + ')'; } else $('#rTv').textContent = '–';
      gr.innerHTML = s;
    }
    function table() {
      let h = '<tr><th></th><th>' + tr('Conc.', 'Kepek.') + '</th><th>°C</th><th>' + tr('Other', 'Lain') + '</th><th>' + tr('Initial rate', 'Kadar awal') + '</th><th>' + tr('Final vol.', 'Isi padu akhir') + '</th></tr>';
      runs.forEach((r) => { h += '<tr><td><i class="sw" style="background:' + r.col + '"></i>' + r.id + '</td><td>' + r.p.conc + '</td><td>' + r.p.temp + '</td><td>' + (r.rx === 'a' ? SIZES.find((s) => s[0] === r.p.size)[1] : (r.p.cat ? 'MnO₂' : '–')) + '</td><td>' + fmt(r.vmax * r.k, r.vmax * r.k < 10 ? 2 : 1) + ' cm³ s⁻¹</td><td>' + fmt(r.vmax, 0) + ' cm³</td></tr>'; });
      $('#rTab').innerHTML = runs.length ? h : '';
      const fs = RX[rx].vars, done = (k) => isDone('vl:rate:' + k); $('#rBad').innerHTML = fs.map((k) => '<span class="vlbadge ' + (done(k) ? 'on' : '') + '">' + (done(k) ? '✓ ' : '') + LABELS[k] + '</span>').join('');
      $('#rMsg').innerHTML = msg;
    }
    function why(lastDiff) {
      const W = { conc: 'Kepekatan lebih tinggi: lebih banyak zarah per unit isi padu, perlanggaran lebih kerap, maka kekerapan perlanggaran berkesan meningkat dan kadar tindak balas lebih tinggi. Isi padu akhir bergantung pada bahan pembatas.', temp: 'Suhu lebih tinggi: zarah bergerak lebih laju dan lebih banyak zarah mempunyai tenaga sama atau melebihi tenaga pengaktifan, maka kekerapan perlanggaran berkesan meningkat. Isi padu akhir tidak berubah.', size: 'Saiz lebih kecil: jumlah luas permukaan terdedah lebih besar, maka lebih banyak zarah boleh berlanggar. Isi padu akhir tidak berubah.', cat: 'Mangkin menyediakan laluan alternatif dengan tenaga pengaktifan lebih rendah, maka lebih banyak perlanggaran adalah berkesan. Mangkin tidak mengubah isi padu akhir.' };
      $('#rWhy').innerHTML = lastDiff ? '<b>💡 ' + LABELS[lastDiff] + '</b><p>' + W[lastDiff] + '</p>' : '<b>' + tr('How to explore', 'Cara meneroka') + '</b><p class="muted">Jalankan satu eksperimen, ubah <b>satu</b> pemboleh ubah sahaja, kemudian jalankan lagi. Bandingkan lengkung dan kadar awal. Selesaikan semua faktor untuk bonus XP!</p>';
    }
    let asking = false;
    function run() {
      if (anim || asking) return; const prev = runs[runs.length - 1];
      if (Predict.on() && prev) {
        const ks = RX[rx].vars.filter((k) => prev.p[k] !== P[k]);
        if (ks.length === 1) {
          const nb = rateModel(rx, P), r1 = nb.k * nb.vmax, r0_ = prev.k * prev.vmax, cmp = (x, y) => Math.abs(x - y) <= 0.01 * Math.max(x, y, 1e-9) ? 1 : x > y ? 0 : 2;
          const spec = { title: tr('Predict run ', 'Ramal larian ') + 'R' + (+prev.id.slice(1) + 1), items: [
            { q: tr('Compared with the last run, the curve will be…', 'Berbanding larian terakhir, lengkung akan…'), opts: [tr('steeper at the start', 'lebih curam pada awal'), tr('equally steep', 'sama curam'), tr('less steep at the start', 'kurang curam pada awal')], a: cmp(r1, r0_), why: 'Kecerunan awal = kadar tindak balas awal.' },
            { q: tr('The final volume of gas will be…', 'Isi padu gas akhir akan…'), opts: [tr('higher', 'lebih tinggi'), tr('the same', 'sama'), tr('lower', 'lebih rendah')], a: cmp(nb.vmax, prev.vmax), why: 'Isi padu akhir bergantung pada kuantiti bahan pembatas, bukan pada kadar tindak balas.' }] };
          asking = true; Predict.ask($('#rPred'), spec, (a) => { asking = false; doRun(); if (a) setTimeout(() => { if (alive(host)) Predict.reveal($('#rPred'), spec, a); }, 5400); });
          return;
        }
      }
      $('#rPred').innerHTML = ''; doRun();
    }
    function doRun() {
      if (anim) return; const base = rateModel(rx, P), id = 'R' + (runs.length ? +runs[runs.length - 1].id.slice(1) + 1 : 1);
      const r = { id: id, rx: rx, p: Object.assign({}, P), k: base.k, vmax: base.vmax, col: COL[(runs.length ? COL.indexOf(runs[runs.length - 1].col) + 1 : 0) % COL.length] };
      runs.push(r); if (runs.length > 5) runs.shift();
      // fair-test detection against previous run
      const prev = runs[runs.length - 2]; let diff = null; msg = '';
      if (prev) { const ks = RX[rx].vars.filter((k) => prev.p[k] !== r.p[k]); if (ks.length === 1) { diff = ks[0]; const first = once('vl:rate:' + diff, 3, LABELS[diff] + ' ' + tr('tested', 'diuji')); msg = '✅ <b>' + tr('Fair test', 'Ujian adil') + '</b>: hanya ' + LABELS[diff].toLowerCase() + ' diubah. ' + (first ? '<b>+3 XP</b>' : ''); if (RX[rx].vars.every((k) => isDone('vl:rate:' + k)) && once('vl:rate:all', 10, tr('All factors explored', 'Semua faktor diteroka'))) msg += ' 🏆 <b>' + tr('All factors explored! +10 XP', 'Semua faktor diteroka! +10 XP') + '</b>'; } else if (ks.length > 1) msg = '⚠️ ' + tr('You changed more than one variable, so the comparison is not a fair test. Change only one.', 'Anda mengubah lebih daripada satu pemboleh ubah, maka perbandingan bukan ujian adil. Ubah satu sahaja.'); else msg = tr('Nothing changed from the last run. Change one variable.', 'Tiada perubahan daripada larian terakhir. Ubah satu pemboleh ubah.'); }
      anim = r; const t0 = performance.now(), T = 5200, tmax = tmaxOf();
      $('#rRun').disabled = true; why(diff);
      (function step(now) { if (!alive(host)) { anim = null; return; } const u = clamp((now - t0) / T, 0, 1), t = u * tmax; graph(tmax, t); apparatus(VOL(r, t), now - t0); if (u < 1) requestAnimationFrame(step); else { anim = null; $('#rRun').disabled = false; graph(tmaxOf(), tmaxOf()); apparatus(VOL(r, tmax), 0); table(); } })(t0);
    }
    host.addEventListener('change', (e) => {
      if (e.target.id === 'rRx') { rx = e.target.value; runs = []; P = { conc: 1, temp: 30, size: 'small', cat: false }; msg = ''; ctl(); draw(); why(null); table(); return; }
      const k = e.target.dataset.p; if (!k) return; P[k] = k === 'size' ? e.target.value : k === 'cat' ? e.target.value === '1' : +e.target.value;
    });
    host.addEventListener('click', (e) => { if (e.target.closest('#rRun')) run(); if (e.target.closest('#rClr')) { if (anim) return; runs = []; msg = ''; draw(); table(); why(null); } });
    $('#rT').addEventListener('input', (e) => { tsel = +e.target.value; if (!anim) graph(tmaxOf(), tmaxOf()); });
    function draw() { const m = tmaxOf(); graph(m, m); apparatus(0, 0); }
    ctl(); draw(); table(); why(null);
  }

  window.Sims = Object.assign(window.Sims || {}, { phlab: (h) => { phlab(h); Predict.bind(h); }, titrlab: (h) => { titrlab(h); Predict.bind(h); }, ratelab: (h) => { ratelab(h); Predict.bind(h); } });
  window.SimsMeta = {
    phlab: { ico: '🌈', en: 'pH and indicators lab', ms: 'Makmal pH dan penunjuk', den: 'Test acids and alkalis with five indicators, then identify a mystery solution.', dms: 'Uji asid dan alkali dengan lima penunjuk, kemudian kenal pasti larutan misteri.' },
    titrlab: { ico: '⚗️', en: 'Virtual titration', ms: 'Titrasi maya', den: 'Run a real titration drop by drop, record readings and calculate the acid concentration.', dms: 'Lakukan titrasi titis demi titis, rekod bacaan dan kira kepekatan asid.' },
    ratelab: { ico: '⏱️', en: 'Rate of reaction lab', ms: 'Makmal kadar tindak balas', den: 'Change concentration, temperature, size or catalyst and compare the gas-volume graphs.', dms: 'Ubah kepekatan, suhu, saiz atau mangkin dan bandingkan graf isi padu gas.' }
  };
})();
