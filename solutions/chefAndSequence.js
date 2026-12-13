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
  const n = readInt();
  const k = readInt();
  const a = new Array(n);
  for (let i = 0; i < n; i++) {
    a[i] = readInt();
  }
  const lim = Math.min(n - 1, k + 1);
  let found = false;
  let bestA0 = 0;
  let bestD = 0;
  for (let i = 0; i <= lim; i++) {
    for (let j = i + 1; j <= lim; j++) {
      const step = j - i;
      const diff = a[j] - a[i];
      if (diff % step !== 0) continue;
      const d = diff / step;
      const a0 = a[i] - i * d;
      let bad = 0;
      for (let m = 0; m < n; m++) {
        if (a[m] !== a0 + m * d) {
          bad++;
          if (bad > k) break;
        }
      }
      if (bad <= k) {
        if (!found || a0 < bestA0 || (a0 === bestA0 && d < bestD)) {
          found = true;
          bestA0 = a0;
          bestD = d;
        }
      }
    }
  }
  const res = new Array(n);
  for (let i = 0; i < n; i++) {
    const v = bestA0 + i * bestD;
    res[i] = v === 0 ? 0 : v;
  }
  output.push(res.join(' '));
}

solve();
console.log(output.join('\n'));
