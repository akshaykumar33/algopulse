const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const MAXA = 1000005;
const cnt = new Int32Array(MAXA);
const suf = new Int32Array(MAXA);
const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    let maxA = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      cnt[v]++;
      if (v > maxA) maxA = v;
    }

    suf[maxA + 1] = 0;
    for (let x = maxA; x >= 0; x--) {
      suf[x] = suf[x + 1] + cnt[x];
    }

    const can = (k) => {
      if (k === 0) return true;
      let avail = 2 * k + 1 <= maxA ? suf[2 * k + 1] : 0;
      let missing = 0;
      for (let m = k - 1; m >= 0; m--) {
        if (cnt[m] === 0) missing++;
        const x1 = 2 * m + 1;
        const x2 = 2 * m + 2;
        if (x1 <= maxA) {
          avail += x1 < k ? (cnt[x1] > 1 ? cnt[x1] - 1 : 0) : cnt[x1];
        }
        if (x2 <= maxA) {
          avail += x2 < k ? (cnt[x2] > 1 ? cnt[x2] - 1 : 0) : cnt[x2];
        }
        if (missing > avail) return false;
      }
      return true;
    };

    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (can(mid)) lo = mid;
      else hi = mid - 1;
    }
    out.push(lo);

    for (let x = 0; x <= maxA + 1; x++) {
      cnt[x] = 0;
      suf[x] = 0;
    }
  }
}

solve();
console.log(out.join('\n'));
