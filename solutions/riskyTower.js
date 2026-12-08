const fs = require('fs');

const buf = fs.readFileSync(0);
const BLEN = buf.length;
let bpos = 0;

function readInt() {
  while (bpos < BLEN && buf[bpos] <= 32) bpos++;
  let res = 0;
  while (bpos < BLEN && buf[bpos] > 32) {
    res = res * 10 + (buf[bpos] - 48);
    bpos++;
  }
  return res;
}

function sortDesc(a, l, r) {
  if (r - l <= 1) return;
  if (r - l === 2) {
    if (a[l] < a[l + 1]) {
      const t = a[l];
      a[l] = a[l + 1];
      a[l + 1] = t;
    }
    return;
  }
  const stkL = [l];
  const stkR = [r - 1];
  while (stkL.length > 0) {
    const lo = stkL.pop();
    const hi = stkR.pop();
    if (lo >= hi) continue;
    if (hi - lo < 16) {
      for (let i = lo + 1; i <= hi; i++) {
        const key = a[i];
        let j = i - 1;
        while (j >= lo && a[j] < key) {
          a[j + 1] = a[j];
          j--;
        }
        a[j + 1] = key;
      }
      continue;
    }
    const piv = a[(lo + hi) >> 1];
    let i = lo;
    let j = hi;
    while (i <= j) {
      while (a[i] > piv) i++;
      while (a[j] < piv) j--;
      if (i <= j) {
        const t = a[i];
        a[i] = a[j];
        a[j] = t;
        i++;
        j--;
      }
    }
    if (lo < j) {
      stkL.push(lo);
      stkR.push(j);
    }
    if (i < hi) {
      stkL.push(i);
      stkR.push(hi);
    }
  }
}

function solve() {
  if (BLEN === 0) return;
  const t = readInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    const v = new Int32Array(n);
    for (let i = 0; i < n; i++) v[i] = readInt();
    const grid = new Int32Array(n * m);
    const total = n * m;
    for (let i = 0; i < total; i++) grid[i] = readInt();
    if (m === 1) {
      out.push(1);
      continue;
    }
    for (let r = 0; r < n; r++) {
      sortDesc(grid, r * m, (r + 1) * m);
    }
    let ans = m;
    let top = new Int32Array(m);
    let nxt = new Int32Array(m);
    let topLen = 0;
    for (let r = n - 1; r >= 0; r--) {
      const base = r * m;
      const limit = ans;
      let p1 = 0;
      let p2 = 0;
      let np = 0;
      while (np < limit && (p1 < topLen || p2 < m)) {
        if (p2 >= m || (p1 < topLen && top[p1] >= grid[base + p2])) {
          nxt[np++] = top[p1++];
        } else {
          nxt[np++] = grid[base + p2++];
        }
      }
      const tmp = top;
      top = nxt;
      nxt = tmp;
      topLen = np;
      let sum = 0;
      const target = v[r];
      for (let i = 0; i < topLen; i++) {
        sum += top[i];
        if (sum >= target) {
          if (i + 1 < ans) ans = i + 1;
          break;
        }
      }
      if (ans === 1) break;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
