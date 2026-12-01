// Lists every code line that has no explanation (neither a //> note nor an automatic one).
// Usage: node tools/check-explanations.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const items = [];
global.window = global;
global.CN = { items, add: d => items.push(d), byId: {} };
global.document = { addEventListener() {} };
require(path.join(root, 'assets/js/site.js'));
for (const f of fs.readdirSync(path.join(root, 'assets/data'))) require(path.join(root, 'assets/data', f));
let miss = 0;
for (const d of CN.items) {
  CN.parseCode(d.code).lines.forEach((l, i) => { if (l.code.trim() && !l.why) { miss++; console.log(d.id, i + 1, l.code.trim()); } });
}
console.log(CN.items.length + ' programs, ' + miss + ' unexplained lines');
process.exit(miss ? 1 : 0);
