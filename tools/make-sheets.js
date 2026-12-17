// Regenerates assets/sheets/babN.pdf (one A4 page each) from the app's own sheet pages.
// Needs: npm i playwright (chromium), poppler's pdfinfo, and a local server:  python3 -m http.server 8765   (run from the project folder)
// Usage:  node tools/make-sheets.js "$PWD"
const { chromium } = require('playwright'); const fs = require('fs'), cp = require('child_process');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 794, height: 1123 } }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const root = process.argv[2] || process.cwd(); const u = 'http://localhost:8765/index.html';
  for (let n = 1; n <= 8; n++) {
    await p.goto(u + '#/sheet/bab' + n); await p.waitForTimeout(300); await p.emulateMedia({ media: 'print' });
    let sz = 10, pages = 9, out = root + '/assets/sheets/bab' + n + '.pdf';
    while (sz >= 7.4) { await p.evaluate((s) => document.documentElement.style.setProperty('--sheetsz', s + 'pt'), sz); await p.pdf({ path: out, format: 'A4', margin: { top: '9mm', bottom: '9mm', left: '10mm', right: '10mm' }, printBackground: true });
      pages = +/Pages:\s+(\d+)/.exec(cp.execSync('pdfinfo "' + out + '"').toString())[1]; if (pages === 1) break; sz -= 0.3; }
    console.log('bab' + n, 'font', sz.toFixed(1) + 'pt', 'pages', pages, fs.statSync(out).size + ' bytes');
  }
  console.log('errs', errs); await b.close();
})();
