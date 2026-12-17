// node tools/validate-extra.js [bab3 ...]   - checks content/extra/babN.js (why-explanations, mistakes, one-page sheet)
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), sandbox = { window: { KIMIA: { chapters: {} } } }; vm.createContext(sandbox);
fs.readdirSync(path.join(root, 'content')).filter((f) => /^bab\d/.test(f)).sort().forEach((f) => vm.runInContext(fs.readFileSync(path.join(root, 'content', f), 'utf8'), sandbox, { filename: f }));
const ed = path.join(root, 'content/extra'); if (fs.existsSync(ed)) fs.readdirSync(ed).filter((f) => /\.js$/.test(f)).sort().forEach((f) => vm.runInContext(fs.readFileSync(path.join(ed, f), 'utf8'), sandbox, { filename: 'extra/' + f }));
const K = sandbox.window.KIMIA, want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(K.chapters), ex = K.extra || {};
let err = 0, warn = 0; const E = (m) => { err++; console.log('ERROR', m); }, W = (m) => { warn++; console.log('warn ', m); };
const strip = (h) => String(h).replace(/<[^>]+>/g, '');
const tagsOk = (h, where) => { const bad = String(h).match(/<\/?(?!b\b|i\b|sub\b|sup\b|br\b|code\b)[a-z][^>]*>/gi); if (bad) E(where + ': tag not allowed ' + bad[0]); };
want.forEach((id) => {
  const ch = K.chapters[id], x = ex[id]; if (!ch) return E(id + ': chapter missing'); if (!x) return E(id + ': content/extra/' + id + '.js missing or not registered');
  const mcqs = []; ch.nodes.forEach((n) => n.questions.forEach((q) => { if (q.t === 'mcq') mcqs.push(q); }));
  const why = x.why || {}; let n = 0;
  mcqs.forEach((q) => { const w = why[q.id]; if (!Array.isArray(w) || w.length !== q.o.length) return E(id + ' ' + q.id + ': why must be an array of ' + q.o.length);
    w.forEach((s, i) => { if (i === q.a) { if (s !== null) E(id + ' ' + q.id + ': correct option index ' + i + ' must be null'); } else { if (typeof s !== 'string' || strip(s).length < 15) E(id + ' ' + q.id + '[' + i + ']: explanation missing/too short'); else { n++; tagsOk(s, id + ' ' + q.id); if (strip(s).length > 230) W(id + ' ' + q.id + '[' + i + ']: long (' + strip(s).length + ' chars)'); if (strip(s).trim() === strip(q.o[i]).trim()) E(id + ' ' + q.id + '[' + i + ']: just repeats the option'); } } }); });
  Object.keys(why).forEach((k) => { if (!mcqs.some((q) => q.id === k)) E(id + ': why has unknown/non-mcq id ' + k); });
  const m = x.mistakes; if (!Array.isArray(m) || m.length < 6 || m.length > 10) E(id + ': mistakes must have 6-10 items'); else m.forEach((o, i) => { if (!o || !o.w || !o.r) E(id + ' mistakes[' + i + '] needs w and r'); else { tagsOk(o.w + o.r, id + ' mistakes'); if (strip(o.w).length > 140 || strip(o.r).length > 200) W(id + ' mistakes[' + i + '] long'); } });
  const s = x.sheet || {}; const T = s.terms || [], F = s.formulas || [], TB = s.tables || [], TP = s.tips || [];
  if (T.length < 12 || T.length > 20) E(id + ': sheet.terms must have 12-20 items (has ' + T.length + ')'); T.forEach((t, i) => { if (!Array.isArray(t) || t.length !== 2) E(id + ' terms[' + i + '] must be [istilah, takrif]'); else { tagsOk(t.join(' '), id + ' terms'); if (strip(t[1]).split(/\s+/).length > 20) W(id + ' terms[' + i + '] definition > 20 words'); } });
  if (F.length > 10) E(id + ': sheet.formulas max 10'); F.forEach((f, i) => { if (!Array.isArray(f) || f.length < 2) E(id + ' formulas[' + i + '] must be [nama, formula, nota?]'); else tagsOk(f.join(' '), id + ' formulas'); });
  if (TB.length > 1) E(id + ': sheet.tables max 1'); TB.forEach((t) => { if (!t.title || !t.head || !t.rows) E(id + ' table needs title/head/rows'); else { if (t.rows.length > 7 || t.head.length > 5) E(id + ' table too big (max 7 rows, 5 cols)'); t.rows.forEach((r) => { if (r.length !== t.head.length) E(id + ' table row width mismatch'); tagsOk(r.join(' '), id + ' table'); }); } });
  if (TP.length < 3 || TP.length > 4) E(id + ': sheet.tips must have 3-4 items'); TP.forEach((t) => tagsOk(t, id + ' tips'));
  console.log(id + ': mcq ' + mcqs.length + ', why-explanations ' + n + ', mistakes ' + (m || []).length + ', terms ' + T.length + ', formulas ' + F.length);
});
console.log(err + ' errors, ' + warn + ' warnings'); process.exit(err ? 1 : 0);
