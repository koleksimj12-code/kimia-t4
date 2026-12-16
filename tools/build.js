// Usage: node tools/build.js   -> validates content, then regenerates sw.js (file list + version) so updates reach users.
const fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const r = cp.spawnSync('node', [path.join(__dirname, 'validate.js')], { stdio: 'inherit' });
if (r.status !== 0) { console.error('Content validation failed - fix the errors above first.'); process.exit(1); }
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const skip = /(^|\/)(tools|node_modules|\.git)(\/|$)|\.md$|sw\.js$|\.zip$|(^|\/)(VERSION|\.gitignore|\.nojekyll)$/;
const files = walk(root).map((f) => path.relative(root, f).split(path.sep).join('/')).filter((f) => !skip.test(f));
const hash = crypto.createHash('sha1'); files.sort().forEach((f) => { hash.update(f); hash.update(fs.readFileSync(path.join(root, f))); });
const version = 'kimia-t4-' + hash.digest('hex').slice(0, 10);
const list = ['./'].concat(files.map((f) => './' + f));
fs.writeFileSync(path.join(root, 'sw.js'), fs.readFileSync(path.join(__dirname, 'sw.template.js'), 'utf8').replace('__VERSION__', version).replace('__FILES__', JSON.stringify(list, null, 1)));
console.log('sw.js written: ' + list.length + ' files, version ' + version);
