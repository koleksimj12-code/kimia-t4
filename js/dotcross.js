// Dot-and-cross diagram builder: ionic transfer and covalent sharing. Registers Sims.dotcross.
// UI chrome follows the app language; chemistry content stays in Bahasa Melayu.
(function () {
  'use strict';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lang = () => (window.UIKit && UIKit.S().lang) || 'en';
  const tr = (en, ms) => (lang() === 'ms' ? ms : en);
  const RAD = Math.PI / 180;
  const CX = 180, CY = 112;

  const EL = {
    H: { v: 1, r: 24, n: 'hidrogen' }, Li: { v: 1, r: 34, n: 'litium', ion: 1, arr: '2' }, Na: { v: 1, r: 36, n: 'natrium', ion: 1, arr: '2.8' },
    Mg: { v: 2, r: 36, n: 'magnesium', ion: 2, arr: '2.8' }, Ca: { v: 2, r: 36, n: 'kalsium', ion: 2, arr: '2.8.8' },
    C: { v: 4, r: 36, n: 'karbon' }, N: { v: 5, r: 36, n: 'nitrogen' }, O: { v: 6, r: 36, n: 'oksigen', ion: -2, arr: '2.8' },
    F: { v: 7, r: 36, n: 'fluorin', ion: -1, arr: '2.8' }, Cl: { v: 7, r: 36, n: 'klorin', ion: -1, arr: '2.8.8' }
  };
  const SUP = { '1': '⁺', '2': '²⁺', '-1': '⁻', '-2': '²⁻' };
  const IONIC = {
    nacl: { f: 'NaCl', n: 'Natrium klorida', at: [['Na', -80, 0], ['Cl', 80, 0]] },
    lif: { f: 'LiF', n: 'Litium fluorida', at: [['Li', -80, 0], ['F', 80, 0]] },
    mgo: { f: 'MgO', n: 'Magnesium oksida', at: [['Mg', -80, 0], ['O', 80, 0]] },
    mgcl2: { f: 'MgCl₂', n: 'Magnesium klorida', at: [['Cl', -118, 0], ['Mg', 0, 0], ['Cl', 118, 0]] },
    na2o: { f: 'Na₂O', n: 'Natrium oksida', at: [['Na', -118, 0], ['O', 0, 0], ['Na', 118, 0]] },
    cacl2: { f: 'CaCl₂', n: 'Kalsium klorida', at: [['Cl', -118, 0], ['Ca', 0, 0], ['Cl', 118, 0]] }
  };
  const COV = {
    h2: { f: 'H₂', n: 'Hidrogen', at: [['H', -31, 0], ['H', 31, 0]], b: [[0, 1, 1]] },
    cl2: { f: 'Cl₂', n: 'Klorin', at: [['Cl', -43, 0], ['Cl', 43, 0]], b: [[0, 1, 1]] },
    o2: { f: 'O₂', n: 'Oksigen', at: [['O', -43, 0], ['O', 43, 0]], b: [[0, 1, 2]] },
    n2: { f: 'N₂', n: 'Nitrogen', at: [['N', -43, 0], ['N', 43, 0]], b: [[0, 1, 3]] },
    hcl: { f: 'HCl', n: 'Hidrogen klorida', at: [['H', -37, 0], ['Cl', 37, 0]], b: [[0, 1, 1]] },
    h2o: { f: 'H₂O', n: 'Air', at: [['O', 0, -30], ['H', -58, 15], ['H', 58, 15]], b: [[0, 1, 1], [0, 2, 1]] },
    nh3: { f: 'NH₃', n: 'Ammonia', at: [['N', 0, -30], ['H', -60, 22], ['H', 60, 22], ['H', 0, 44]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
    ch4: { f: 'CH₄', n: 'Metana', at: [['C', 0, 0], ['H', -74, 0], ['H', 74, 0], ['H', 0, -74], ['H', 0, 74]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
    co2: { f: 'CO₂', n: 'Karbon dioksida', at: [['O', -86, 0], ['C', 0, 0], ['O', 86, 0]], b: [[0, 1, 2], [1, 2, 2]] }
  };
  const ALL = Object.assign({}, IONIC, COV);
  const once = (key, xp, msg) => { const C = window.Core; if (!C || C.S.ex.done[key]) return false; C.S.ex.done[key] = 1; C.addXP(xp); C.touchStreak(); C.save(); if (window.UIKit) UIKit.toast('⚛️ ' + msg + ' +' + xp + ' XP'); return true; };
  const isDone = (k) => !!(window.Core && Core.S.ex.done[k]);
  const angDiff = (a, b) => { let d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };

  // ---- build model
  function build(id) {
    const ionic = !!IONIC[id], D = ALL[id];
    const K = ionic ? 1 : 1.12, atoms = D.at.map((a, i) => ({ i: i, s: a[0], x: CX + a[1] * K, y: CY + a[2] * K, r: EL[a[0]].r, v: EL[a[0]].v }));
    const toks = []; let tid = 0;
    if (ionic) {
      const metals = atoms.filter((a) => EL[a.s].ion > 0), non = atoms.filter((a) => EL[a.s].ion < 0);
      // vacancies per nonmetal (in order), each facing the metal
      const vac = []; non.forEach((a) => { const need = 8 - a.v; for (let k = 0; k < need; k++) vac.push(a); });
      const slotAng = (a, dirDeg) => { // 8 slots: 4 sides x 2; order by distance from direction (nearest first)
        const s = []; for (let q = 0; q < 4; q++) { s.push(q * 90 - 12); s.push(q * 90 + 12); }
        return s.sort((p, q) => angDiff(p, dirDeg) - angDiff(q, dirDeg));
      };
      non.forEach((a) => {
        const m = metals.slice().sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y))[0], dir = Math.atan2(m.y - a.y, m.x - a.x) / RAD, sl = slotAng(a, dir);
        a.slots = sl; // nearest-to-metal slots are vacancies (taken last), farthest are own crosses
        const own = sl.slice().reverse().slice(0, a.v); a.free = sl.filter((x) => !own.includes(x)); // vacancies, nearest metal first
        own.forEach((ang) => toks.push({ id: tid++, a: a.i, t: 'x', ang: ang, home: a.i }));
      });
      const vseq = []; // interleave vacancies so each metal electron has a target
      const slots = {}; non.forEach((a) => { slots[a.i] = a.free.slice(); });
      vac.forEach((a) => { vseq.push({ a: a.i, ang: slots[a.i].shift() }); });
      let mi = 0;
      metals.forEach((m) => { for (let k = 0; k < m.v; k++) { const tg = vseq[mi++]; if (!tg) break; const dir = Math.atan2(atoms[tg.a].y - m.y, atoms[tg.a].x - m.x) / RAD; toks.push({ id: tid++, a: m.i, t: 'd', ang: dir + (k ? 14 : -14), home: m.i, tg: tg }); } });
      return { id, ionic, D, atoms, toks, bonds: [], metals: metals.map((m) => m.i), non: non.map((n) => n.i) };
    }
    // covalent
    const bonds = D.b.map((b) => ({ a: b[0], b: b[1], o: b[2], pairs: 0 }));
    const nbr = (i) => bonds.filter((b) => b.a === i || b.b === i).map((b) => ({ j: b.a === i ? b.b : b.a, o: b.o, bi: bonds.indexOf(b) }));
    atoms.forEach((a, idx) => {
      const used = [], t = idx === 0 || nbr(idx).length > 1 ? 'd' : 'x', ns = nbr(idx); let nb = 0;
      ns.forEach((n) => {
        const dir = Math.atan2(atoms[n.j].y - a.y, atoms[n.j].x - a.x) / RAD, offs = n.o === 1 ? [0] : n.o === 2 ? [-13, 13] : [-26, 0, 26];
        offs.forEach((o) => { toks.push({ id: tid++, a: idx, t: t, ang: dir + o, kind: 'b', bi: n.bi, home: idx }); nb++; }); used.push(dir);
      });
      const lone = a.v - nb, pairs = Math.max(0, Math.floor(lone / 2)), odd = lone - pairs * 2;
      const pts = used.slice();
      for (let p = 0; p < pairs + odd; p++) {
        let best = null, bd = -1; for (let ang = 0; ang < 360; ang += 15) { const d = Math.min.apply(null, pts.map((q) => angDiff(q, ang)).concat([360])); if (d > bd) { bd = d; best = ang; } }
        pts.push(best);
        if (p < pairs) { toks.push({ id: tid++, a: idx, t: t, ang: best - 12, kind: 'l', home: idx }); toks.push({ id: tid++, a: idx, t: t, ang: best + 12, kind: 'l', home: idx }); } else toks.push({ id: tid++, a: idx, t: t, ang: best, kind: 'l', home: idx });
      }
    });
    // atom type of tokens: bonded neighbour electrons use the other symbol for contrast
    return { id, ionic, D, atoms, toks, bonds };
  }

  function dotcross(host) {
    let id = 'nacl', M = null, hist = [], sel = null, done = false, msg = '', predAns = null, predSpec = null, hint = false;
    const $ = (s) => host.querySelector(s);
    function pos(tk) {
      if (tk.mid) return tk.mid;
      const a = M.atoms[tk.cur !== undefined ? tk.cur : tk.a], r = a.r;
      return { x: a.x + r * Math.cos(tk.ang * RAD), y: a.y + r * Math.sin(tk.ang * RAD) };
    }
    function shell() {
      return '<div class="card vl"><div class="vlind" id="dcPick">' + Object.keys(IONIC).map((k) => '<button type="button" class="chip' + (k === id ? ' on' : '') + '" data-id="' + k + '">' + IONIC[k].f + (isDone('vl:dc:' + k) ? ' ✓' : '') + '</button>').join('') + '<span class="muted">|</span>' + Object.keys(COV).map((k) => '<button type="button" class="chip' + (k === id ? ' on' : '') + '" data-id="' + k + '">' + COV[k].f + (isDone('vl:dc:' + k) ? ' ✓' : '') + '</button>').join('') + '</div>' +
        '<div class="vlrow">' + Predict.toggleHTML() + '</div><div id="dcPred"></div><p id="dcTask" class="muted"></p><svg id="dcSvg" viewBox="0 0 360 224" class="vlsvg" role="img" aria-label="dot and cross diagram"></svg><div class="vlnote" id="dcMsg"></div>' +
        '<div class="actions row wrap"><button type="button" class="btn ghost" id="dcUndo">↶ ' + tr('Undo', 'Buat asal') + '</button><button type="button" class="btn ghost" id="dcReset">🔄 ' + tr('Reset', 'Set semula') + '</button><button type="button" class="btn ghost" id="dcHint">💡 ' + tr('Hint', 'Petunjuk') + '</button></div><div id="dcRes"></div></div>';
    }
    function snapshot() { return JSON.stringify({ t: M.toks.map((t) => ({ c: t.cur, m: t.mid, d: t.done, p: t.pairWith })), b: M.bonds.map((b) => b.pairs) }); }
    function restore(s) { const o = JSON.parse(s); M.toks.forEach((t, i) => { t.cur = o.t[i].c; t.mid = o.t[i].m; t.done = o.t[i].d; t.pairWith = o.t[i].p; }); M.bonds.forEach((b, i) => { b.pairs = o.b[i]; }); }
    function load(k) {
      id = k; M = build(k); hist = []; sel = null; done = false; msg = ''; hint = false; host.innerHTML = shell(); Predict.bind(host);
      $('#dcTask').textContent = M.ionic ? tr('Tap an electron of the metal to transfer it to the non-metal.', 'Ketik elektron logam untuk memindahkannya kepada bukan logam.') : tr('Tap an electron of one atom, then an electron of the bonded atom, to share them as a pair.', 'Ketik elektron satu atom, kemudian elektron atom yang berikatan, untuk dikongsi sebagai pasangan.');
      initSvg(); update();
      predAns = null; predSpec = null;
      if (Predict.on()) {
        const tot = M.ionic ? M.toks.filter((t) => t.tg).length : M.bonds.reduce((s, b) => s + b.o, 0);
        const opts = ['1', '2', '3', '4'];
        predSpec = { title: tr('Predict first', 'Ramal dahulu'), items: [{ q: M.ionic ? 'Berapakah jumlah elektron yang dipindahkan dalam ' + M.D.f + '?' : 'Berapakah jumlah pasangan elektron yang dikongsi dalam ' + M.D.f + '?', opts: opts, a: Math.max(0, Math.min(3, tot - 1)), why: M.ionic ? 'Atom bukan logam menerima elektron sehingga susunan oktet (8) atau duplet.' : 'Setiap atom berkongsi elektron sehingga mencapai susunan oktet (8) atau duplet (2).' }] };
        Predict.ask($('#dcPred'), predSpec, (a) => { predAns = a; });
      }
    }
    function initSvg() {
      let s = '';
      M.atoms.forEach((a) => { s += '<circle class="dcat" id="dca' + a.i + '" cx="' + a.x + '" cy="' + a.y + '" r="' + a.r + '" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="' + a.x + '" y="' + (a.y + 5) + '" text-anchor="middle" class="dcsym" fill="currentColor" opacity=".45">' + a.s + '</text>'; });
      s += '<g id="dcOv"></g>';
      M.toks.forEach((t) => { const p = pos(t); s += '<g class="dctok" id="dct' + t.id + '" data-tk="' + t.id + '" style="transform:translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)"><circle r="6" fill="transparent"/>' + (t.t === 'd' ? '<circle r="4.2" fill="var(--ink)"/>' : '<path d="M-3.6 -3.6 L3.6 3.6 M3.6 -3.6 L-3.6 3.6" stroke="#2563eb" stroke-width="2.4" stroke-linecap="round"/>') + '<circle class="dcring" r="9" fill="none" stroke="var(--pri,#7c3aed)" stroke-width="2" opacity="0"/></g>'; });
      $('#dcSvg').innerHTML = s;
    }
    function count(i) { // electrons in valence shell for atom i
      if (M.ionic) return M.toks.filter((t) => (t.cur !== undefined ? t.cur : t.a) === i).length;
      let n = M.toks.filter((t) => t.a === i && !t.mid).length; M.toks.forEach((t) => { if (t.mid && (t.a === i || t.pairWith === i)) n++; }); return n;
    }
    function update() {
      M.toks.forEach((t) => { const g = $('#dct' + t.id), p = pos(t); g.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)'; g.querySelector('.dcring').setAttribute('opacity', sel === t.id ? 1 : 0); g.classList.toggle('used', !!(t.done)); });
      let ov = '';
      if (done) {
        M.atoms.forEach((a) => {
          if (M.ionic) {
            const z = EL[a.s].ion, c = '<text x="' + (a.x + a.r + 13) + '" y="' + (a.y - a.r - 2) + '" class="dcchg" fill="currentColor">' + (Math.abs(z) > 1 ? Math.abs(z) : '') + (z > 0 ? '+' : '−') + '</text><text x="' + a.x + '" y="' + (a.y + a.r + 16) + '" text-anchor="middle" class="xs" fill="#16a34a">' + a.s + (SUP[String(z)] || '') + ' (' + EL[a.s].arr + ')</text>';
            ov += '<path d="M' + (a.x - a.r - 7) + ' ' + (a.y - a.r - 6) + ' h-5 v' + (2 * a.r + 12) + ' h5" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M' + (a.x + a.r + 7) + ' ' + (a.y - a.r - 6) + ' h5 v' + (2 * a.r + 12) + ' h-5" fill="none" stroke="var(--ink)" stroke-width="2.5"/>' + c;
            const ok = document.getElementById('dca' + a.i); if (ok) ok.setAttribute('stroke', '#16a34a');
          } else {
            const n = count(a.i), ok = document.getElementById('dca' + a.i); if (ok) ok.setAttribute('stroke', '#16a34a');
            ov += '<text x="' + a.x + '" y="' + (a.y + a.r + 14) + '" text-anchor="middle" class="xs" fill="#16a34a">' + n + (n === 2 ? ' (duplet)' : ' (oktet)') + '</text>';
          }
        });
      }
      $('#dcOv').innerHTML = ov;
      $('#dcMsg').innerHTML = msg;
    }
    function check() {
      const fin = M.ionic ? M.toks.filter((t) => t.tg).every((t) => t.cur !== undefined) : M.bonds.every((b) => b.pairs >= b.o);
      if (!fin || done) return;
      done = true; sel = null; update();
      let h = '', xp = once('vl:dc:' + id, 4, M.D.f + ' ' + tr('built', 'dibina'));
      if (M.ionic) {
        const parts = M.atoms.map((a) => { const e = EL[a.s], z = e.ion; return a.s + '<sup>' + (SUP[String(z)] || '') + '</sup> (' + e.arr + ')'; });
        h = '<div class="card vlq ok"><b>✅ ' + esc(M.D.n) + ', ' + M.D.f + '</b><p>Ion terbentuk: ' + parts.join(' dan ') + '. Setiap ion mencapai susunan elektron gas adi (oktet atau duplet). Daya tarikan elektrostatik yang kuat antara ion bercas bertentangan membentuk <b>ikatan ion</b>.</p>' + (xp ? '<small>+4 XP</small>' : '') + '</div>';
      } else {
        const tp = M.bonds.map((b) => b.o === 1 ? 'tunggal' : b.o === 2 ? 'ganda dua' : 'ganda tiga');
        h = '<div class="card vlq ok"><b>✅ ' + esc(M.D.n) + ', ' + M.D.f + '</b><p>' + M.bonds.length + ' ikatan kovalen (' + tp.join(', ') + '). Setiap atom mencapai susunan oktet atau duplet melalui perkongsian elektron. Pasangan elektron yang tidak dikongsi dipanggil <b>pasangan elektron sunyi</b>.</p>' + (xp ? '<small>+4 XP</small>' : '') + '</div>';
      }
      const all = Object.keys(ALL).every((k) => isDone('vl:dc:' + k)); if (all && once('vl:dc:all', 15, tr('All diagrams complete', 'Semua gambar rajah lengkap'))) h += '<div class="vlnote">🏆 ' + tr('All 15 compounds completed!', 'Kesemua 15 sebatian selesai!') + '</div>';
      $('#dcRes').innerHTML = h;
      const pick = $('#dcPick'); if (pick) pick.querySelectorAll('[data-id]').forEach((b) => { if (b.dataset.id === id && !/✓/.test(b.textContent)) b.textContent += ' ✓'; });
      if (predAns && predSpec) Predict.reveal($('#dcPred'), predSpec, predAns);
    }
    host.addEventListener('click', (e) => {
      const b = e.target.closest('[data-id]'); if (b) { load(b.dataset.id); return; }
      if (e.target.closest('#dcReset')) { load(id); return; }
      if (e.target.closest('#dcUndo')) { if (hist.length) { restore(hist.pop()); done = false; sel = null; msg = ''; $('#dcRes').innerHTML = ''; M.atoms.forEach((a) => { const c = document.getElementById('dca' + a.i); if (c) c.setAttribute('stroke', 'var(--ink)'); }); update(); } return; }
      if (e.target.closest('#dcHint')) {
        const h = M.ionic ? 'Logam melepaskan elektron valens. Bukan logam menerimanya sehingga ada 8 elektron (oktet). Ion bercas bertentangan saling menarik.' : 'Setiap atom perlu 8 elektron (H perlu 2). Pilih elektron tunggal yang menghadap atom jiran; pasangan sunyi tidak dikongsi.';
        msg = '💡 ' + h; update(); return;
      }
      const g = e.target.closest('[data-tk]'); if (!g || done) return;
      const t = M.toks[+g.dataset.tk];
      if (M.ionic) {
        if (!t.tg || t.cur !== undefined) { msg = t.tg ? '' : '⚠️ ' + tr('This electron belongs to the non-metal. Tap a metal electron.', 'Elektron ini milik bukan logam. Ketik elektron logam.'); update(); return; }
        hist.push(snapshot()); t.cur = t.tg.a; t.ang = t.tg.ang; msg = '➡️ ' + tr('Electron transferred.', 'Elektron dipindahkan.') + ' ' + M.atoms[t.home].s + ' ' + tr('loses an electron.', 'melepaskan elektron.'); update(); check(); return;
      }
      // covalent
      if (t.done) return;
      if (t.kind !== 'b') { msg = '⚠️ ' + tr('This is a lone pair. Choose an electron facing the neighbouring atom.', 'Ini pasangan elektron sunyi. Pilih elektron yang menghadap atom jiran.'); sel = null; update(); return; }
      if (sel === null) { sel = t.id; msg = ''; update(); return; }
      const s = M.toks[sel];
      if (s.id === t.id) { sel = null; update(); return; }
      if (s.bi !== t.bi || s.a === t.a) { sel = t.id; msg = '⚠️ ' + tr('Pick an electron from the other bonded atom.', 'Pilih elektron daripada atom lain yang berikatan.'); update(); return; }
      const bd = M.bonds[s.bi]; if (bd.pairs >= bd.o) { msg = '⚠️ ' + tr('This bond is already complete.', 'Ikatan ini sudah lengkap.'); sel = null; update(); return; }
      hist.push(snapshot());
      const A = M.atoms[s.a], B = M.atoms[t.a], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
      const k = bd.pairs, off = (k - (bd.o - 1) / 2) * 12, mx = (A.x + A.r * ux + B.x - B.r * ux) / 2, my = (A.y + A.r * uy + B.y - B.r * uy) / 2;
      s.mid = { x: mx - ux * 5 + px * off, y: my - uy * 5 + py * off }; t.mid = { x: mx + ux * 5 + px * off, y: my + uy * 5 + py * off };
      s.done = t.done = true; s.pairWith = t.a; t.pairWith = s.a; bd.pairs++; sel = null; msg = '🤝 ' + tr('Shared pair formed.', 'Sepasang elektron dikongsi terbentuk.'); update(); check();
    });
    load('nacl');
  }

  window.Sims = Object.assign(window.Sims || {}, { dotcross: dotcross });
  window.SimsMeta = Object.assign(window.SimsMeta || {}, {
    dotcross: { ico: '⚛️', en: 'Dot-and-cross builder', ms: 'Pembina gambar rajah titik dan silang', den: 'Build ionic and covalent bonds electron by electron for 15 compounds.', dms: 'Bina ikatan ion dan kovalen elektron demi elektron untuk 15 sebatian.' }
  });
})();
