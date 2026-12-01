const fs = require('fs');
const data = fs.readFileSync(0);
let pos = 0;
const nextInt = () => {
  while (pos < data.length && data[pos] <= 32) pos++;
  let x = 0;
  while (pos < data.length && data[pos] > 32) x = x * 10 + (data[pos++] - 48);
  return x;
};

function canSort(a, n, b) {
  const M = b < 0 ? 0 : (b === 30 ? 0x7fffffff : (1 << (b + 1)) - 1);
  let prev = 0;
  for (let i = 0; i < n; i++) {
    const x = a[i];
    if (b < 0) {
      if (x < prev) return false;
      prev = x;
      continue;
    }
    if ((x | M) < prev) return false;
    if (x >= prev) { prev = x; continue; }
    const xm = x & M, pm = prev & M;
    const extra = xm & ~pm;
    if (extra === 0) {
      prev = x | pm;
    } else {
      const hb = 31 - Math.clz32(extra);
      const mask = hb === 0 ? 0 : (1 << hb) - 1;
      prev = x | (pm & ~mask);
    }
  }
  return true;
}

function solve() {
  if (!data.length) return;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    if (canSort(a, n, -1)) { out.push(0); continue; }
    let lo = 0, hi = 30, ans = 30;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (canSort(a, n, mid)) { ans = mid; hi = mid - 1; }
      else lo = mid + 1;
    }
    out.push(1 << ans);
  }
  console.log(out.join('\n'));
}

solve();
