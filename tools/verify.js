// Checks every problem: the in-browser interpreter must print exactly what gcc/g++ prints.
// Usage: node tools/verify.js [--show] [id-filter]
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..');
global.window = global;
const items = []; global.CN = { items, add: d => items.push(d) };
const CTrace = require(path.join(root, 'assets/js/cinterp.js'));
for (const f of fs.readdirSync(path.join(root, 'assets/data'))) require(path.join(root, 'assets/data', f));
const show = process.argv.includes('--show');
const filter = process.argv.slice(2).find(a => !a.startsWith('--'));
const tmp = path.join(os.tmpdir(), 'cnv-cache');
fs.mkdirSync(tmp, { recursive: true });
const crypto = require('crypto');
let bad = 0, n = 0, runs = 0;
for (const d of CN.items) {
  if (filter && !d.id.includes(filter)) continue;
  n++;
  const lines = d.code.replace(/^\n/, '').replace(/\s+$/, '').split('\n');
  const code = lines.map(l => { const i = l.indexOf('//>'); return i >= 0 ? l.slice(0, i).replace(/\s+$/, '') : l; }).join('\n');
  const cpp = /cout|cin|iostream|bits\/stdc/.test(code);
  const hash = crypto.createHash('sha1').update(code).digest('hex').slice(0, 12);
  const src = path.join(tmp, hash + (cpp ? '.cpp' : '.c')), exe = path.join(tmp, hash);
  fs.writeFileSync(src, code);
  try {
    if (!fs.existsSync(exe)) execFileSync(cpp ? 'g++' : 'gcc', ['-Wall', '-Wno-unused-variable', src, '-o', exe, '-lm'], { stdio: ['ignore', 'ignore', 'pipe'] });
  } catch (e) { bad++; console.log('✗ COMPILE', d.id, String(e.stderr || e.message).slice(0, 400)); continue; }
  const allIn = [d.input || ''].concat(d.tests || []);
  for (let ii = 0; ii < allIn.length; ii++) {
    const input = allIn[ii];
    runs++;
    let real;
    try { real = execFileSync(exe, /scanf|cin|getchar/.test(code) ? { input: input + '\n' } : { stdio: ['ignore', 'pipe', 'pipe'] }).toString(); }
    catch (e) { bad++; console.log('✗ RUN', d.id, input, e.message.slice(0, 200)); continue; }
    if (d.expect && d.expect[ii] != null) { // the class sheet's sample output (whitespace-insensitive)
      const norm = x => String(x).replace(/_/g, ' ').split('\n').map(l => l.trim().replace(/\s+/g, ' ')).filter(Boolean).join('\n');
      if (norm(real) !== norm(d.expect[ii])) { bad++; console.log('✗ SHEET', d.id, JSON.stringify(input)); console.log('sheet:', JSON.stringify(d.expect[ii])); console.log('gcc  :', JSON.stringify(real)); }
    }
    if (d.noTrace) { if (d.staticOut !== real) { bad++; console.log('✗ STATIC', d.id, JSON.stringify(real)); } continue; }
    const r = CTrace.run(code, input);
    let mine = r.out;
    for (const [a, b] of r.inputs.slice().reverse()) mine = mine.slice(0, a) + mine.slice(b);
    if (r.error || mine !== real) { bad++; console.log('✗', d.id, JSON.stringify(input), r.error || ''); console.log('gcc :', JSON.stringify(real)); console.log('mine:', JSON.stringify(mine)); }
    if (show) console.log('── ' + d.id + ' [' + input + '] (' + r.steps.length + ' steps)\n' + real);
  }
}
console.log(n + ' programs checked (' + runs + ' runs), ' + bad + ' problems');
process.exit(bad ? 1 : 0);
