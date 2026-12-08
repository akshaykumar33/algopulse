const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  const pref = new Float64Array(n + 1);
  const first = new Map();
  const last = new Map();
  for (let i = 0; i < n; i++) {
    const v = parseInt(toks[ptr++], 10);
    a[i] = v;
    pref[i + 1] = pref[i] + (v > 0 ? v : 0);
    if (!first.has(v)) first.set(v, i);
    last.set(v, i);
  }
  let best = -1e18;
  let bestL = -1;
  let bestR = -1;
  for (const [v, l] of first.entries()) {
    const r = last.get(v);
    if (r > l) {
      const val = a[l] + a[r] + (pref[r] - pref[l + 1]);
      if (val > best) {
        best = val;
        bestL = l;
        bestR = r;
      }
    }
  }
  const cut = [];
  for (let i = 0; i < n; i++) {
    if (i < bestL || i > bestR || (i > bestL && i < bestR && a[i] < 0)) {
      cut.push(i + 1);
    }
  }
  console.log(best + ' ' + cut.length);
  console.log(cut.join(' '));
}

solve();
