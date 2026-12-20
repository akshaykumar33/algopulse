const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function check(p, n, a, b, cnt) {
  const step = 1 << (p + 1);
  for (let l = 0; l < n; l += step) {
    let r = l + step;
    if (r > n) r = n;
    let bad = 0;
    for (let i = l; i < r; i++) {
      const av = a[i];
      if (cnt[av] === 0) bad++;
      cnt[av]++;
      if (cnt[av] === 0) bad--;
      const bv = b[i];
      if (cnt[bv] === 0) bad++;
      cnt[bv]--;
      if (cnt[bv] === 0) bad--;
    }
    if (bad !== 0) {
      for (let i = l; i < r; i++) {
        cnt[a[i]] = 0;
        cnt[b[i]] = 0;
      }
      return false;
    }
  }
  return true;
}

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    ptr++;
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const v = Number(data[ptr++]);
      a[i] = v;
      b[i] = v;
    }
    b.sort();
    let sorted = true;
    for (let i = 0; i < n; i++) {
      if (a[i] !== b[i]) {
        sorted = false;
        break;
      }
    }
    if (sorted) {
      out.push(0);
      continue;
    }
    const vals = [];
    let prev = -1;
    for (let i = 0; i < n; i++) {
      if (b[i] !== prev) {
        vals.push(b[i]);
        prev = b[i];
      }
    }
    const m = vals.length;
    const comp = (x) => {
      let lo = 0;
      let hi = m - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (vals[mid] < x) lo = mid + 1;
        else hi = mid;
      }
      return lo;
    };
    const ca = new Int32Array(n);
    const cb = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      ca[i] = comp(a[i]);
      cb[i] = comp(b[i]);
    }
    let maxP = 0;
    while ((1 << (maxP + 1)) < n) maxP++;
    const cnt = new Int32Array(m);
    let lo = 0;
    let hi = maxP;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (check(mid, n, ca, cb, cnt)) hi = mid;
      else lo = mid + 1;
    }
    out.push(1 << lo);
  }
  console.log(out.join('\n'));
}

solve();
