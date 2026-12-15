const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const freq = new Map();
    let zeros = 0;
    for (let i = 0; i < n; i++) {
      const v = parseInt(tokens[ptr++], 10);
      if (v === 0) {
        zeros++;
      } else {
        freq.set(v, (freq.get(v) || 0) + 1);
      }
    }
    let maxFreq = 0;
    let ans = 0;
    for (const c of freq.values()) {
      if (c > maxFreq) maxFreq = c;
      ans += (c * (c - 1)) / 2;
    }
    if (zeros > 0) {
      ans -= (maxFreq * (maxFreq - 1)) / 2;
      const nf = maxFreq + zeros;
      ans += (nf * (nf - 1)) / 2;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
