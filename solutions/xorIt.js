const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

function solve() {
  const n = readInt();
  let k = readInt();
  const a = new Uint32Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt() >>> 0;
  a.sort();

  const lo = new Int32Array(n);
  const hi = new Int32Array(n);
  const midArr = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    lo[i] = 0;
    hi[i] = n - 1;
  }

  const res = [];
  let limit = 0;
  for (let b = 30; b >= 0; b--) {
    let zeroOrdered = 0;
    for (let i = 0; i < n; i++) {
      const l = lo[i];
      const r = hi[i];
      if (l > r) {
        midArr[i] = l;
        continue;
      }
      let p = l;
      let q = r + 1;
      while (p < q) {
        const m = (p + q) >> 1;
        if (((a[m] >>> b) & 1) === 0) p = m + 1;
        else q = m;
      }
      midArr[i] = p;
      const bi = (a[i] >>> b) & 1;
      const h0l = bi === 0 ? l : p;
      const h0r = bi === 0 ? p - 1 : r;
      if (h0l <= h0r) {
        let cnt = h0r - h0l + 1;
        if (i >= h0l && i <= h0r) cnt--;
        zeroOrdered += cnt;
      }
    }
    const zeroPairs = zeroOrdered / 2;
    if (zeroPairs >= k) {
      for (let i = 0; i < n; i++) {
        if (lo[i] > hi[i]) continue;
        const bi = (a[i] >>> b) & 1;
        if (bi === 0) hi[i] = midArr[i] - 1;
        else lo[i] = midArr[i];
      }
    } else {
      for (let i = 0; i < n; i++) {
        const l = lo[i];
        const r = hi[i];
        if (l > r) continue;
        const p = midArr[i];
        const bi = (a[i] >>> b) & 1;
        const h0l = bi === 0 ? l : p;
        const h0r = bi === 0 ? p - 1 : r;
        const start = h0l > i + 1 ? h0l : i + 1;
        for (let j = start; j <= h0r; j++) {
          res.push((a[i] ^ a[j]) >>> 0);
        }
        if (bi === 0) lo[i] = p;
        else hi[i] = p - 1;
      }
      k -= zeroPairs;
      limit |= 1 << b;
    }
  }

  const limVal = limit >>> 0;
  while (res.length < k + res.length && k > 0) {
    res.push(limVal);
    k--;
  }
  res.sort((x, y) => x - y);
  console.log(res.join(' '));
}

solve();
