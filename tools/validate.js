// Usage: node tools/validate.js [bab3 ...] [--partial]   (no args = validate every chapter)
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const flags = process.argv.slice(2).filter(a => a.startsWith('--')), only = process.argv.slice(2).filter(a => !a.startsWith('--'));
const partial = flags.includes('--partial');
const figs = new Set(fs.readdirSync(path.join(root, 'assets/fig')));
let errors = 0, warns = 0;
const E = (m) => { errors++; console.log('  ERROR ' + m); };
const W = (m) => { warns++; console.log('  warn  ' + m); };
const BLOCKS = new Set(['p', 'key', 'warn', 'list', 'steps', 'table', 'fig', 'h']);
const QT = new Set(['mcq', 'tf', 'num', 'fill', 'match', 'order']);
// All content files share one sandbox (chapters may be split over files such as bab3.js + bab3b.js).
const files = fs.readdirSync(path.join(root, 'content')).filter(f => /^bab\d+[a-z]?\.js$/.test(f)).sort();
const sandbox = { window: {} }; sandbox.window.window = sandbox.window;
for (const f of files) {
  try { vm.runInNewContext(fs.readFileSync(path.join(root, 'content', f), 'utf8'), sandbox, { filename: f }); }
  catch (e) { if (!only.length || only.some(o => f.startsWith(o))) { console.log(f); E('cannot run: ' + e.message); } }
}
const chs = (sandbox.window.KIMIA || {}).chapters || {};
{
  for (const [key, ch] of Object.entries(chs)) {
    if (only.length && !only.includes(key)) continue;
    console.log(key);
    if (!ch.id || !ch.no || !ch.title || !ch.blurb) E(key + ': chapter needs id,no,title,blurb');
    if (!Array.isArray(ch.nodes) || (!partial && (ch.nodes.length < 3 || ch.nodes.length > 7))) E(key + ': 3-7 nodes expected');
    const ids = new Set(); const nodeIds = new Set();
    for (const n of ch.nodes || []) { if (nodeIds.has(n.id)) E('duplicate node id ' + n.id); nodeIds.add(n.id); }
    for (const n of ch.nodes || []) {
      const P = n.id + ': ';
      if (!/^b\d+n\d+$/.test(n.id || '')) E(P + 'bad node id');
      if (!n.title) E(P + 'no title');
      if (!(n.minutes >= 3 && n.minutes <= 12)) W(P + 'minutes odd');
      if (!Array.isArray(n.goals) || n.goals.length < 2) E(P + 'need >=2 goals');
      if (!Array.isArray(n.learn) || n.learn.length < 5) E(P + 'need >=5 learn blocks');
      for (const b of n.learn || []) {
        if (!BLOCKS.has(b.t)) { E(P + 'bad block type ' + b.t); continue; }
        if (['p', 'key', 'warn', 'h'].includes(b.t) && !b.h) E(P + 'block ' + b.t + ' without h');
        if (['list', 'steps'].includes(b.t) && !(b.items && b.items.length)) E(P + 'block ' + b.t + ' without items');
        if (b.t === 'table') { if (!b.head || !b.rows) E(P + 'table incomplete'); else b.rows.forEach(r => { if (r.length !== b.head.length) E(P + 'table row length mismatch'); }); }
        if (b.t === 'fig') { if (!figs.has(b.src)) E(P + 'missing figure ' + b.src); if (!b.cap) W(P + 'figure without caption'); }
      }
      const ex = n.example;
      if (!ex || !ex.title || !ex.problem || !Array.isArray(ex.steps) || ex.steps.length < 2) E(P + 'example incomplete');
      const qs = n.questions || [];
      if (qs.length < 10) E(P + 'need >=10 questions (has ' + qs.length + ')');
      const dc = { 1: 0, 2: 0, 3: 0 }, tc = {};
      for (const q of qs) {
        const Q = P + (q.id || '?') + ': ';
        if (!q.id || ids.has(q.id)) E(Q + 'missing/duplicate id'); ids.add(q.id);
        if (!q.id || !q.id.startsWith(n.id + 'q')) E(Q + 'id must start with ' + n.id + 'q');
        if (!QT.has(q.t)) { E(Q + 'bad type'); continue; }
        tc[q.t] = (tc[q.t] || 0) + 1; if (![1, 2, 3].includes(q.d)) E(Q + 'd must be 1-3'); else dc[q.d]++;
        if (!q.q) E(Q + 'no q text'); if (!q.e) E(Q + 'no explanation');
        if (q.h && !Array.isArray(q.h)) E(Q + 'h must be array');
        if (q.t === 'mcq') {
          if (!Array.isArray(q.o) || q.o.length !== 4) E(Q + 'mcq needs 4 options');
          else { if (new Set(q.o).size !== 4) E(Q + 'duplicate options'); if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) E(Q + 'a must be 0-3'); }
        }
        if (q.t === 'tf' && typeof q.a !== 'boolean') E(Q + 'tf a must be boolean');
        if (q.t === 'num') { if (typeof q.a !== 'number' || !isFinite(q.a)) E(Q + 'num a must be number'); if (q.tol == null && q.tolr == null) E(Q + 'num needs tol or tolr'); }
        if (q.t === 'fill' && !(Array.isArray(q.a) && q.a.length)) E(Q + 'fill needs a[]');
        if (q.t === 'match') { if (!Array.isArray(q.pairs) || q.pairs.length < 3 || q.pairs.length > 5) E(Q + 'match needs 3-5 pairs'); else if (new Set(q.pairs.map(p => p[1])).size !== q.pairs.length) E(Q + 'duplicate match targets'); }
        if (q.t === 'order') { if (!Array.isArray(q.items) || q.items.length < 3 || q.items.length > 6) E(Q + 'order needs 3-6 items'); }
      }
      if (dc[1] < 3 || dc[2] < 4 || dc[3] < 3) W(P + 'difficulty mix ' + JSON.stringify(dc));
      if ((tc.mcq || 0) < 5) W(P + 'fewer than 5 mcq');
    }
    console.log('  ' + key + ': ' + (ch.nodes || []).length + ' nodes, ' + (ch.nodes || []).reduce((s, n) => s + (n.questions || []).length, 0) + ' questions');
  }
}
console.log(errors ? ('FAILED: ' + errors + ' errors, ' + warns + ' warnings') : ('OK: 0 errors, ' + warns + ' warnings'));
process.exit(errors ? 1 : 0);
