const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/whatDoesTheCowSay.js');
const score = (s) => { let b = 0, c = 0; for (const ch of s) { c = ch === '(' ? c + 1 : 0; b = Math.max(b, c); } return b; };
function rbs(n) { let s = '', o = 0, c = 0; while (s.length < n) { if (o < n / 2 && (o === c || Math.random() < .5)) { s += '('; o++; } else { s += ')'; c++; } } return s; }
const T = 400; let inp = T + '\n'; const exp = [];
for (let t = 0; t < T; t++) {
  const n = 2 * (1 + Math.floor(Math.random() * 6)), k = Math.floor(Math.random() * (n / 2 + 1)), s = rbs(n);
  inp += `${n} ${k}\n${s}\n`;
  let cur = new Set([s]), best = score(s);
  for (let j = 0; j < k; j++) {
    const nx = new Set();
    for (const x of cur) for (let i = 0; i + 1 < n; i++) if (x[i] === '(' && x[i + 1] === ')') nx.add('(' + x.slice(0, i) + x.slice(i + 2) + ')');
    cur = nx; for (const x of cur) best = Math.max(best, score(x));
  }
  exp.push(best);
}
const got = execSync(`node "${sol}"`, { input: inp }).toString().trim();
console.log(got === exp.join('\n') ? 'ok' : 'MISMATCH');
