const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function lnds(arr) {
  const tails = [];
  for (let i = 0; i < arr.length; i++) {
    const v = arr[i];
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] <= v) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = v;
  }
  return tails.length;
}

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    const b = new Int32Array(m);
    for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
    for (let i = 0; i < m; i++) b[i] = parseInt(toks[ptr++], 10);
    out.push(lnds(a) + lnds(b));
  }
  console.log(out.join('\n'));
}

solve();
