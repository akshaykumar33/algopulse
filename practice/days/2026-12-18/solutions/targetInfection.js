const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = +input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++], m = +input[idx++], k = +input[idx++];
    const l = new Array(n), r = new Array(n), pre = new Array(n + 1);
    pre[0] = 0;
    for (let i = 0; i < n; i++) {
      l[i] = +input[idx++]; r[i] = +input[idx++];
      pre[i + 1] = pre[i] + r[i] - l[i] + 1;
    }
    const cnt = (x) => {
      let lo = 0, hi = n;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (l[mid] <= x) lo = mid + 1; else hi = mid;
      }
      if (lo === 0) return 0;
      return pre[lo - 1] + Math.min(x, r[lo - 1]) - l[lo - 1] + 1;
    };
    const f = (s) => cnt(s + m - 1) - cnt(s - 1);
    const end = r[n - 1] + 1;
    if (k === 0) { out.push(end); continue; }
    let best = -1, bs = 0;
    for (let i = 0; i < n; i++) {
      for (const s of [l[i], Math.max(1, r[i] - m + 1)]) {
        const v = f(s);
        if (v > best) { best = v; bs = s; }
      }
    }
    if (best < k) { out.push(-1); continue; }
    let lo = bs, hi = end;
    while (hi - lo > 1) {
      const mid = Math.floor((lo + hi) / 2);
      if (f(mid) >= k) lo = mid; else hi = mid;
    }
    out.push(lo);
  }
  console.log(out.join('\n'));
}

solve();
