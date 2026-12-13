const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function readInt() {
  return parseInt(tokens[ptr++], 10);
}

const output = [];

function solve() {
  if (ptr >= tokens.length) return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const evens = [];
    const odds = [];
    for (let i = 0; i < n; i++) {
      const v = readInt();
      if ((v & 1) === 0) evens.push(v);
      else odds.push(v);
    }
    if ((evens.length & 1) !== 0 || (odds.length & 1) !== 0) {
      output.push('-1');
      continue;
    }
    evens.sort((a, b) => b - a);
    odds.sort((a, b) => b - a);
    const half = n >> 1;
    const ans = new Int32Array(n);
    let idx = 0;
    const eh = evens.length >> 1;
    for (let i = 0; i < eh; i++) {
      const p = evens[i];
      const q = evens[i + eh];
      ans[idx] = (p + q) >> 1;
      ans[idx + half] = (p - q) >> 1;
      idx++;
    }
    const oh = odds.length >> 1;
    for (let i = 0; i < oh; i++) {
      const p = odds[i];
      const q = odds[i + oh];
      ans[idx] = (p + q) >> 1;
      ans[idx + half] = (p - q) >> 1;
      idx++;
    }
    output.push(ans.join(' '));
  }
}

solve();
console.log(output.join('\n'));
