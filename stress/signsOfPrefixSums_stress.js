const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/signsOfPrefixSums.js');
const sg = (p) => (p > 0 ? '+' : p < 0 ? '-' : '0');
function brute(s) {
  for (let C = 1; C <= 2 * s.length + 2; C++) {
    let cur = new Set([0]);
    for (const c of s) {
      const nx = new Set();
      for (const p of cur) for (let d = -C; d <= C; d++) if (d && sg(p + d) === c && Math.abs(p + d) <= 30) nx.add(p + d);
      cur = nx;
    }
    if (cur.size) return C;
  }
  return -1;
}
const T = 1500; let inp = T + '\n'; const exp = [];
for (let t = 0; t < T; t++) {
  const n = 1 + Math.floor(Math.random() * 7); let s = '';
  for (let i = 0; i < n; i++) s += '+-0'[Math.floor(Math.random() * 3)];
  inp += n + '\n' + s + '\n'; exp.push(brute(s));
}
const got = execSync(`node "${sol}"`, { input: inp }).toString().trim().split('\n');
let bad = 0; got.forEach((g, i) => { if (+g !== exp[i] && bad++ < 3) console.log('bad', inp.split('\n')[2 * i + 2], g, exp[i]); });
console.log(bad ? 'FAIL' : 'ok');
