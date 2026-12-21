// "Predict first" helper used by the labs. Student commits to a prediction before the experiment; verdict is shown afterwards.
(function () {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lang = () => (window.UIKit && UIKit.S().lang) || 'en';
  const tr = (en, ms) => (lang() === 'ms' ? ms : en);
  const KEY = 'kimiaT4:predict', CAP = 5;
  function on() { try { return localStorage.getItem(KEY) !== '0'; } catch (e) { return true; } }
  function setOn(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) { /* ignore */ } }
  function toggleHTML() { return '<label class="vlpred"><input type="checkbox" data-predict' + (on() ? ' checked' : '') + '> 🔮 ' + tr('Predict first', 'Ramal dahulu') + '</label>'; }
  function bind(host) { host.addEventListener('change', (e) => { if (e.target.matches && e.target.matches('[data-predict]')) { setOn(e.target.checked); host.querySelectorAll('[data-predict]').forEach((x) => { x.checked = e.target.checked; }); } }); }
  function shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
  // spec = { title, items: [{ q, opts: [..], a: index, why }] }
  function ask(box, spec, cb) {
    const ans = new Array(spec.items.length).fill(-1);
    function draw() {
      box.innerHTML = '<div class="card vlq vlpq"><b>🔮 ' + esc(spec.title || tr('Predict before you run it', 'Ramal sebelum menjalankan')) + '</b>' +
        spec.items.map((it, i) => '<div class="vlpi"><div>' + esc(it.q) + '</div><div class="vlpo">' + it.opts.map((o, j) => '<button type="button" class="chip' + (ans[i] === j ? ' on' : '') + '" data-pi="' + i + ':' + j + '">' + esc(o) + '</button>').join('') + '</div></div>').join('') +
        '<div class="actions row"><button type="button" class="btn" data-pgo' + (ans.every((x) => x >= 0) ? '' : ' disabled') + '>▶ ' + tr('Go', 'Teruskan') + '</button><button type="button" class="btn ghost" data-pskip>' + tr('Skip', 'Langkau') + '</button></div></div>';
    }
    box.onclick = (e) => {
      const p = e.target.closest('[data-pi]'); if (p) { const [i, j] = p.dataset.pi.split(':').map(Number); ans[i] = j; draw(); return; }
      if (e.target.closest('[data-pgo]') && ans.every((x) => x >= 0)) { box.onclick = null; box.innerHTML = '<div class="vlnote muted">🔮 ' + tr('Prediction saved. Watch what happens…', 'Ramalan disimpan. Perhatikan apa yang berlaku…') + '</div>'; cb(ans.slice()); return; }
      if (e.target.closest('[data-pskip]')) { box.onclick = null; box.innerHTML = ''; cb(null); }
    };
    draw();
  }
  function award(n) {
    const C = window.Core; if (!C || !n) return 0; const key = 'pred:' + C.dayKey(), d = C.S.ex.done, used = +d[key] || 0, give = Math.max(0, Math.min(n, CAP - used)); if (!give) return 0;
    d[key] = used + give; C.addXP(give); C.touchStreak(); C.save(); if (window.UIKit) UIKit.toast('🔮 +' + give + ' XP'); return give;
  }
  function reveal(box, spec, ans) {
    if (!ans) return; let ok = 0;
    const rows = spec.items.map((it, i) => { const good = ans[i] === it.a; if (good) ok++; return '<div class="vlpr ' + (good ? 'ok' : 'no') + '">' + (good ? '✅' : '❌') + ' <b>' + esc(it.q) + '</b><br>' + tr('You predicted', 'Ramalan anda') + ': ' + esc(it.opts[ans[i]]) + (good ? '' : '<br>' + tr('Result', 'Keputusan') + ': <b>' + esc(it.opts[it.a]) + '</b>') + (it.why ? '<br><small>' + esc(it.why) + '</small>' : '') + '</div>'; }).join('');
    const g = award(ok);
    box.innerHTML = '<div class="card vlq ' + (ok === spec.items.length ? 'ok' : '') + '"><b>🔮 ' + tr('Prediction check', 'Semakan ramalan') + ': ' + ok + ' / ' + spec.items.length + '</b>' + rows + (g ? '<small>+' + g + ' XP</small>' : '') + '</div>';
  }
  window.Predict = { on, setOn, toggleHTML, bind, ask, reveal, shuffle, award };
})();
