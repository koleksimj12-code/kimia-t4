// "Ask why" mode: after any answer the student can dig deeper: key terms used, the animation for the topic,
// explain-it-back, and one more question like it. Interface text follows EN/MS; learning content stays Bahasa Melayu.
(function () {
  'use strict';
  const K = () => window.UIKit, C = () => window.Core;
  const tr = (en, ms) => (K().S().lang === 'ms' ? ms : en);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = (s) => String(s == null ? '' : s).replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, ' ');
  const PREF = 'kimiaT4:aw';
  const open = () => { try { return localStorage.getItem(PREF) === '1'; } catch (e) { return false; } };
  const setOpen = (v) => { try { localStorage.setItem(PREF, v ? '1' : '0'); } catch (e) { /* ignore */ } };
  let cur = null; // { q, node, ch }

  function termsFor(q, ch) {
    const x = (window.KIMIA.extra || {})[ch.id], t = x && x.sheet && x.sheet.terms; if (!t) return [];
    const txt = plain([q.q, q.e].concat(Array.isArray(q.o) ? q.o : []).join(' ')).toLowerCase(), out = [];
    t.forEach((p) => { const k = plain(p[0]).toLowerCase().trim(); if (k.length >= 3 && txt.indexOf(k) >= 0 && out.length < 4) out.push(p); });
    return out;
  }
  function html(q, resp, ok) {
    const m = C().qMap[q.id]; if (!m) return ''; cur = { q, node: m.node, ch: m.ch };
    const terms = termsFor(q, m.ch), rich = K().rich, anim = window.Explain ? Explain.nodeCards(m.node.id).replace(/<a /g, '<a target="_blank" rel="noopener" ') : '';
    return '<details class="aw"' + (open() ? ' open' : '') + '><summary>🤔 ' + tr('Ask why', 'Tanya kenapa') + '</summary><div class="awbody">' +
      '<div class="awstep"><b>1. ' + tr('Explain it back', 'Terangkan semula') + '</b><p class="muted"><small>' + tr('Say it in your own words before you look at the model answer. Explaining is the fastest way to find gaps.', 'Terangkan dengan perkataan sendiri sebelum melihat jawapan model. Menerangkan ialah cara terpantas untuk mengesan jurang pemahaman.') + '</small></p>' +
      '<textarea id="awText" rows="2" placeholder="' + tr('Because…', 'Kerana…') + '" aria-label="' + tr('Your explanation', 'Penerangan anda') + '"></textarea><button class="btn ghost" data-aw="model">' + tr('Show model answer', 'Tunjuk jawapan model') + '</button><div id="awModel"></div></div>' +
      (terms.length ? '<div class="awstep"><b>2. ' + tr('Key terms used here', 'Istilah penting di sini') + '</b><ul class="pts">' + terms.map((p) => '<li><b>' + rich(p[0]) + '</b> ' + rich(p[1]) + '</li>').join('') + '</ul></div>' : '') +
      (anim ? '<div class="awstep"><b>' + (terms.length ? 3 : 2) + '. ' + tr('See it happen', 'Lihat ia berlaku') + '</b>' + anim + '</div>' : '') +
      '<div class="awstep"><b>' + (2 + (terms.length ? 1 : 0) + (anim ? 1 : 0)) + '. ' + tr('Try one more like it', 'Cuba satu lagi yang serupa') + '</b><div id="awMini"><button class="btn ghost" data-aw="mini">' + tr('Give me another question', 'Beri saya soalan lain') + '</button></div></div>' +
      '<div class="actions row"><a class="btn ghost" target="_blank" rel="noopener" href="#/node/' + m.node.id + '" data-aw="leave">📖 ' + tr('Re-read this topic', 'Baca semula topik ini') + '</a></div>' +
      '<label class="between awpref"><span><small>' + tr('Always open this panel', 'Sentiasa buka panel ini') + '</small></span><input type="checkbox" data-aw="pref"' + (open() ? ' checked' : '') + '></label></div></details>';
  }
  function xpOnce(key, n) {
    const ex = C().S.ex, d = C().dayKey(), cap = 'aw:' + d; ex.done[cap] = ex.done[cap] || 0; if (ex.done[key] || ex.done[cap] >= 10) return 0;
    ex.done[key] = 1; ex.done[cap] += n; C().addXP(n); C().touchStreak(); C().save(); return n;
  }
  function mini() {
    const pool = cur.node.questions.filter((x) => x.id !== cur.q.id && (x.t === 'mcq' || x.t === 'tf')), cand = pool.filter((x) => x.t === cur.q.t && x.d === cur.q.d), list = cand.length ? cand : pool;
    const box = document.getElementById('awMini'); if (!box) return;
    if (!list.length) { box.innerHTML = '<p class="muted">' + tr('No other question of this kind here.', 'Tiada soalan lain seperti ini di sini.') + '</p>'; return; }
    const q = list[Math.floor(Math.random() * list.length)]; cur.mini = q; const rich = K().rich;
    const opts = q.t === 'mcq' ? q.o.map((o, i) => '<button class="opt" data-aw="opt" data-v="' + i + '">' + rich(o) + '</button>').join('') : '<button class="opt" data-aw="opt" data-v="true">' + tr('True', 'Betul') + '</button><button class="opt" data-aw="opt" data-v="false">' + tr('False', 'Salah') + '</button>';
    box.innerHTML = '<div class="awq"><div class="qtext">' + rich(q.q) + '</div>' + opts + '<div id="awFb"></div></div>';
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-aw]'); if (!b || !cur) return; const a = b.dataset.aw;
    if (a === 'model') {
      const t = (document.getElementById('awText') || {}).value || ''; const x = t.trim().length >= 8 ? xpOnce('aw:' + cur.q.id, 2) : 0;
      document.getElementById('awModel').innerHTML = '<div class="box key"><small>' + tr('Model answer', 'Jawapan model') + '</small><div>' + K().rich(cur.q.e) + '</div><p class="muted"><small>' + tr('Does yours say the same idea? If not, find the missing step.', 'Adakah penerangan anda mengandungi idea yang sama? Jika tidak, cari langkah yang tertinggal.') + (x ? ' +' + x + ' XP' : '') + '</small></p></div>'; b.hidden = true;
    } else if (a === 'mini') mini();
    else if (a === 'opt') {
      const q = cur.mini; if (!q) return; const box = document.getElementById('awFb'); if (!box || box.dataset.done) return; box.dataset.done = 1;
      const resp = q.t === 'mcq' ? +b.dataset.v : b.dataset.v === 'true', ok = C().check(q, resp); C().recordAnswer(q.id, ok, true); C().save();
      document.querySelectorAll('.awq .opt').forEach((o) => { o.disabled = true; const v = q.t === 'mcq' ? +o.dataset.v : o.dataset.v === 'true'; if (v === q.a) o.classList.add('right'); else if (o === b) o.classList.add('wrong'); });
      box.innerHTML = '<div class="fb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ ' + tr('Correct!', 'Betul!') : '✗ ' + tr('Not quite', 'Belum tepat')) + '</b><div class="ex">' + K().rich(q.e) + '</div></div><button class="btn ghost" data-aw="mini">' + tr('Another one', 'Satu lagi') + '</button>';
    }
  });
  document.addEventListener('change', (e) => { const b = e.target; if (b && b.dataset && b.dataset.aw === 'pref') setOpen(b.checked); });
  window.AskWhy = { html };
})();
