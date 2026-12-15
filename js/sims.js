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

  // ---------------- 1. equation balancer ----------------
  const EQS = [
    { r: ['H2', 'O2'], p: ['H2O'], c: [2, 1, 2] }, { r: ['N2', 'H2'], p: ['NH3'], c: [1, 3, 2] }, { r: ['Mg', 'O2'], p: ['MgO'], c: [2, 1, 2] },
    { r: ['Na', 'H2O'], p: ['NaOH', 'H2'], c: [2, 2, 2, 1] }, { r: ['CH4', 'O2'], p: ['CO2', 'H2O'], c: [1, 2, 1, 2] }, { r: ['Al', 'O2'], p: ['Al2O3'], c: [4, 3, 2] },
    { r: ['Fe', 'O2'], p: ['Fe2O3'], c: [4, 3, 2] }, { r: ['CaCO3', 'HCl'], p: ['CaCl2', 'H2O', 'CO2'], c: [1, 2, 1, 1, 1] }, { r: ['Al', 'HCl'], p: ['AlCl3', 'H2'], c: [2, 6, 2, 3] },
    { r: ['Fe2O3', 'CO'], p: ['Fe', 'CO2'], c: [1, 3, 2, 3] }, { r: ['C3H8', 'O2'], p: ['CO2', 'H2O'], c: [1, 5, 3, 4] }, { r: ['Ca(OH)2', 'HCl'], p: ['CaCl2', 'H2O'], c: [1, 2, 1, 2] },
    { r: ['Cu(NO3)2'], p: ['CuO', 'NO2', 'O2'], c: [2, 2, 4, 1] }, { r: ['Al', 'CuSO4'], p: ['Al2(SO4)3', 'Cu'], c: [2, 3, 1, 3] }
  ];
  function balance(host, X) {
    const t = X.t; let idx = Math.floor(Math.random() * EQS.length), co, done = false;
    const all = (e) => e.r.concat(e.p);
    function draw() {
      const e = EQS[idx], L = {}, R = {};
      e.r.forEach((f, i) => sum(L, Object.fromEntries(Object.entries(count(f)).map(([k, v]) => [k, v * co[i]]))));
      e.p.forEach((f, i) => sum(R, Object.fromEntries(Object.entries(count(f)).map(([k, v]) => [k, v * co[e.r.length + i]]))));
      const els = [...new Set([...Object.keys(L), ...Object.keys(R)])]; const ok = els.every((k) => (L[k] || 0) === (R[k] || 0));
      const term = (f, i) => '<div class="sp"><div class="cf"><button data-i="' + i + '" data-d="-1" aria-label="-">−</button><b>' + co[i] + '</b><button data-i="' + i + '" data-d="1" aria-label="+">+</button></div><div class="fm">' + fh(f) + '</div></div>';
      host.innerHTML = '<div class="card sim"><div class="eq">' + e.r.map((f, i) => term(f, i)).join('<span class="op">+</span>') + '<span class="op">→</span>' + e.p.map((f, i) => term(f, e.r.length + i)).join('<span class="op">+</span>') + '</div>' +
        '<h3>' + t('atoms') + '</h3><table class="atoms"><tr><th></th>' + els.map((k) => '<th>' + k + '</th>').join('') + '</tr><tr><td>' + t('reactants') + '</td>' + els.map((k) => '<td class="' + ((L[k] || 0) === (R[k] || 0) ? 'ok' : 'no') + '">' + (L[k] || 0) + '</td>').join('') + '</tr><tr><td>' + t('products') + '</td>' + els.map((k) => '<td class="' + ((L[k] || 0) === (R[k] || 0) ? 'ok' : 'no') + '">' + (R[k] || 0) + '</td>').join('') + '</tr></table>' +
        '<div class="fb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ ' + t('balanced') : t('notBalanced')) + '</b></div><div class="actions row"><button class="btn" data-a="next">' + t('newEq') + '</button><button class="btn ghost" data-a="ans">' + t('showAns') + '</button></div></div>';
    }
    function newEq() { let n; do { n = Math.floor(Math.random() * EQS.length); } while (n === idx && EQS.length > 1); idx = n; co = all(EQS[idx]).map(() => 1); draw(); }
    co = all(EQS[idx]).map(() => 1); draw();
    host.addEventListener('click', (ev) => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.i !== undefined) { const i = +b.dataset.i; co[i] = Math.max(1, Math.min(12, co[i] + +b.dataset.d)); draw(); }
      else if (b.dataset.a === 'next') newEq(); else if (b.dataset.a === 'ans') { co = EQS[idx].c.slice(); draw(); }
    });
  }

  // ---------------- 2. electron arrangement ----------------
  const EL = ['H Hidrogen', 'He Helium', 'Li Litium', 'Be Berilium', 'B Boron', 'C Karbon', 'N Nitrogen', 'O Oksigen', 'F Fluorin', 'Ne Neon', 'Na Natrium', 'Mg Magnesium', 'Al Aluminium', 'Si Silikon', 'P Fosforus', 'S Sulfur', 'Cl Klorin', 'Ar Argon', 'K Kalium', 'Ca Kalsium'];
  const CAP = [2, 8, 8, 2];
  function std(z) { const a = []; let r = z; CAP.forEach((c) => { const n = Math.min(c, r); if (n > 0) a.push(n); r -= n; }); return a; }
  function shells(host, X) {
    const t = X.t; let z = 11, cnt = [0, 0, 0, 0];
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
        '<div class="actions row"><button class="btn ghost" data-a="auto">' + t('autoFill') + '</button><button class="btn ghost" data-a="clear">' + t('reset') + '</button></div></div>';
    }
    draw();
    host.addEventListener('change', (e) => { if (e.target.id === 'zsel') { z = +e.target.value; cnt = [0, 0, 0, 0]; draw(); } });
    host.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.s !== undefined) { const i = +b.dataset.s, d = +b.dataset.d, total = cnt.reduce((a, c) => a + c, 0); const nv = cnt[i] + d; if (nv >= 0 && nv <= CAP[i] && total + d <= z) { cnt[i] = nv; draw(); } }
      else if (b.dataset.a === 'auto') { const s = std(z); cnt = [0, 0, 0, 0].map((_, i) => s[i] || 0); draw(); } else if (b.dataset.a === 'clear') { cnt = [0, 0, 0, 0]; draw(); }
    });
  }

  // ---------------- 3. reaction rate / collision lab ----------------
  function collide(host, X) {
    const t = X.t; let temp = 2, conc = 24, cat = false, raf = 0;
    host.innerHTML = '<div class="card sim"><canvas id="cv" width="640" height="360" aria-label="particles"></canvas><div class="stats3"><div><b id="sRate">0</b><small>' + t('rate') + '</small></div><div><b id="sEff">0</b><small>' + t('effective') + '</small></div><div><b id="sTot">0</b><small>' + t('total') + '</small></div></div>' +
      '<canvas id="gr" width="640" height="150" aria-label="graph"></canvas>' +
      '<div class="ctl"><label>' + t('temp') + ' <input id="iT" type="range" min="1" max="4" step="0.5" value="2"></label><label>' + t('conc') + ' <input id="iC" type="range" min="8" max="60" step="4" value="24"></label><label class="between"><span>' + t('catalyst') + '</span><span class="seg"><button id="cOff" class="on">' + t('off') + '</button><button id="cOn">' + t('on') + '</button></span></label></div>' +
      '<div class="actions row"><button class="btn ghost" id="rs">' + t('reset') + '</button></div><p class="muted"><small>' + t('collideTip') + '</small></p></div>';
    const cv = host.querySelector('#cv'), g = cv.getContext('2d'), gr = host.querySelector('#gr'), gg = gr.getContext('2d'), W = cv.width, H = cv.height, EA = () => (cat ? 2.2 : 5.5);
    const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || '#888';
    let P = [], eff = 0, tot = 0, frame = 0, hist = [], times = [];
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
    host.querySelector('#iT').oninput = (e) => { temp = +e.target.value; P.forEach((p) => { const s = Math.hypot(p.vx, p.vy) || 1, ns = temp * (0.5 + Math.random()); p.vx = p.vx / s * ns; p.vy = p.vy / s * ns; }); };
    host.querySelector('#iC').onchange = (e) => { conc = +e.target.value; spawn(); };
    host.querySelector('#cOn').onclick = () => { cat = true; host.querySelector('#cOn').classList.add('on'); host.querySelector('#cOff').classList.remove('on'); };
    host.querySelector('#cOff').onclick = () => { cat = false; host.querySelector('#cOff').classList.add('on'); host.querySelector('#cOn').classList.remove('on'); };
    host.querySelector('#rs').onclick = spawn;
    spawn(); loop();
  }
  window.Sims = { balance, shells, collide };
})();
