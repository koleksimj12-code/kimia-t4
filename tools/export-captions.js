// Usage: node tools/export-captions.js
// Reads the animation captions from js/explain.js and writes tools/voice-script.json (+ a readable .txt) with
// pronunciation-friendly Malay text for the voice generator (tools/make-voice.py). Re-run after editing captions.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), noop = () => {};
const ctx = { window: { addEventListener: noop, matchMedia: () => ({ matches: false }) }, document: { addEventListener: noop }, console, Math, performance: { now: Date.now } };
ctx.window.window = ctx.window; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(root, 'js/explain.js'), 'utf8'), ctx);
const rules = [
  [/, Ea[′']\./g, '.'], [/, Ea\./g, '.'], [/natrium klorida, NaCl/gi, 'natrium klorida'], [/ion (Na⁺|Cl⁻)/g, '$1'],
  [/\(Ea\)/g, ''], [/Ea[′']/g, 'tenaga pengaktifan baharu'], [/\bEa\b/g, 'tenaga pengaktifan'],
  [/M₁V₁ \/ M₂V₂ = a \/ b/g, 'M satu V satu, per M dua V dua, sama dengan a per b'], [/a : b = 1 : 1/g, 'a berbanding b ialah satu berbanding satu'],
  [/Na⁺ \(2\.8\)/g, 'ion natrium, dua lapan'], [/Cl⁻ \(2\.8\.8\)/g, 'ion klorida, dua lapan lapan'], [/Na⁺/g, 'ion natrium'], [/Cl⁻/g, 'ion klorida'],
  [/\(2\.8\.1\)/g, '(dua lapan satu)'], [/\(2\.8\.7\)/g, '(dua lapan tujuh)'],
  [/H₂O/g, 'H dua O'], [/NaCl/g, 'natrium klorida'], [/NaOH/g, 'natrium hidroksida'],
  [/ΔH/g, 'delta H'], [/≥/g, 'sama dengan atau lebih besar daripada'], [/\bHCl\b/g, 'asid hidroklorik'], [/25\.0 mL/g, 'dua puluh lima mililiter'],
  [/\(/g, ', '], [/\)/g, ','], [/ ,/g, ','], [/,,/g, ','], [/:/g, ','], [/\s+/g, ' ']
];
const spoken = (s) => rules.reduce((a, [re, to]) => a.replace(re, to), s).replace(/,\s*\./g, '.').trim();
const out = {}, lines = [];
ctx.window.Explain.list.forEach((x) => { out[x.id] = x.caps.map((c) => spoken(c[1])); out[x.id].forEach((t, i) => lines.push(x.id + '/' + i + ': ' + t)); });
fs.writeFileSync(path.join(__dirname, 'voice-script.json'), JSON.stringify(out, null, 1)); fs.writeFileSync(path.join(__dirname, 'voice-script.txt'), lines.join('\n') + '\n');
console.log('Wrote ' + lines.length + ' lines to tools/voice-script.json');
