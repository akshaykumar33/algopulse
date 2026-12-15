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
    const a = new Int32Array(n);
    let total = 0;
    for (let i = 0; i < n; i++) {
      const v = parseInt(tokens[ptr++], 10);
      a[i] = v;
      total += v;
    }
    a.sort();
    const bigTotal = BigInt(total);
    let pref = 0;
    let best = 0n;
    const half = n >> 1;
    for (let k = 1; k <= half; k++) {
      pref += a[n - k];
      const val = BigInt(pref) * BigInt(n - 2 * k) + bigTotal * BigInt(k);
      if (val > best) best = val;
    }
    out.push(best.toString());
  }
  console.log(out.join('\n'));
}

solve();
