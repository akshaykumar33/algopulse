const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function upperBound(arr, target) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] <= target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
    const b = new Int32Array(n);
    let cnt1 = 0;
    let cnt3 = 0;
    let cntGe5 = 0;
    for (let i = 0; i < n; i++) {
      const v = parseInt(tokens[ptr++], 10);
      b[i] = v;
      if (v === 1) cnt1++;
      else if (v === 3) cnt3++;
      if (v >= 5) cntGe5++;
    }
    b.sort();
    let total = 0;
    for (let i = 0; i < n; i++) {
      const x = a[i];
      if (x === 1) continue;
      if (x === 2 || x === 4) {
        total += cnt1 + cntGe5;
      } else if (x === 3) {
        total += n - cnt3;
      } else {
        total += cnt1 + (n - upperBound(b, x));
      }
    }
    out.push((total / n).toFixed(6));
  }
  console.log(out.join('\n'));
}

solve();
