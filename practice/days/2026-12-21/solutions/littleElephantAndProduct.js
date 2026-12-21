const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function maxProd(c4, c7, rem) {
  let a = c4;
  let b = c7;
  for (let i = 0; i < rem; i++) {
    if (a <= b) a++;
    else b++;
  }
  return a * b;
}

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    let L = input[ptr++];
    const R = input[ptr++];
    const n = R.length;
    if (L.length < n) L = '0'.repeat(n - L.length) + L;
    let p = 0;
    let c4 = 0;
    let c7 = 0;
    while (p < n && L[p] === R[p]) {
      if (L[p] === '4') c4++;
      else if (L[p] === '7') c7++;
      p++;
    }
    if (p === n) {
      out.push(c4 * c7);
      continue;
    }
    let ans = 0;
    const dl = L.charCodeAt(p) - 48;
    const dr = R.charCodeAt(p) - 48;
    for (let d = dl + 1; d < dr; d++) {
      const nc4 = c4 + (d === 4 ? 1 : 0);
      const nc7 = c7 + (d === 7 ? 1 : 0);
      const v = maxProd(nc4, nc7, n - 1 - p);
      if (v > ans) ans = v;
    }
    let l4 = c4 + (dl === 4 ? 1 : 0);
    let l7 = c7 + (dl === 7 ? 1 : 0);
    for (let q = p + 1; q < n; q++) {
      const dq = L.charCodeAt(q) - 48;
      for (let d = dq + 1; d <= 9; d++) {
        const v = maxProd(l4 + (d === 4 ? 1 : 0), l7 + (d === 7 ? 1 : 0), n - 1 - q);
        if (v > ans) ans = v;
      }
      if (dq === 4) l4++;
      else if (dq === 7) l7++;
    }
    if (l4 * l7 > ans) ans = l4 * l7;
    let r4 = c4 + (dr === 4 ? 1 : 0);
    let r7 = c7 + (dr === 7 ? 1 : 0);
    for (let q = p + 1; q < n; q++) {
      const dq = R.charCodeAt(q) - 48;
      for (let d = 0; d < dq; d++) {
        const v = maxProd(r4 + (d === 4 ? 1 : 0), r7 + (d === 7 ? 1 : 0), n - 1 - q);
        if (v > ans) ans = v;
      }
      if (dq === 4) r4++;
      else if (dq === 7) r7++;
    }
    if (r4 * r7 > ans) ans = r4 * r7;
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
