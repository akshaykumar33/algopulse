const fs = require('fs');
const s = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = s.length;

function readInt() {
  while (ptr < len && s.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = s.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const output = [];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    a.sort();
    const L = new Int32Array(n + 1);
    const R = new Int32Array(n + 1);
    let curL = 1;
    let curR = 2000000000;
    let sign = 1;
    let c = 0;
    L[0] = curL;
    R[0] = curR;
    for (let i = 0; i < n; i++) {
      const m = a[n - 1 - i];
      if (sign === 1) {
        const nr = m - 1 - c;
        if (nr < curR) curR = nr;
      } else {
        const nl = c - m + 1;
        if (nl > curL) curL = nl;
      }
      L[i + 1] = curL;
      R[i + 1] = curR;
      sign = -sign;
      c = m - c;
    }
    const ans = new Array(q);
    for (let i = 0; i < q; i++) {
      const k = readInt();
      let lo = 0;
      let hi = n;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (L[mid] <= k && k <= R[mid]) {
          lo = mid;
        } else {
          hi = mid - 1;
        }
      }
      ans[i] = lo;
    }
    output.push(ans.join(' '));
  }
}

solve();
console.log(output.join('\n'));
