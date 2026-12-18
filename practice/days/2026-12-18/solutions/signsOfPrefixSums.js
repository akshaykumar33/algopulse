const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

function ok(s, n, C) {
  let L = 0, R = 0, h = null;
  for (let i = 0; i < n; i++) {
    let nl, nr, nh = null;
    if (C === 1) {
      nl = L - 1; nr = R + 1;
    } else if (L === R && h === null) {
      nl = L - C; nr = R + C; nh = L;
    } else {
      nl = L - C; nr = R + C;
    }
    const c = s[i];
    let lo = -Infinity, hi = Infinity;
    if (c === '+') lo = 1; else if (c === '-') hi = -1; else lo = hi = 0;
    if (C === 1 && lo > nl) lo += (lo - nl) % 2 !== 0 ? 1 : 0;
    if (C === 1 && hi < nr) hi -= (nr - hi) % 2 !== 0 ? 1 : 0;
    L = Math.max(nl, lo); R = Math.min(nr, hi);
    h = nh !== null && nh >= L && nh <= R ? nh : null;
    if (L > R) return false;
    if (h !== null && L === R) return false;
    if (h !== null && h === L) { L++; h = null; }
    else if (h !== null && h === R) { R--; h = null; }
    if (L > R) return false;
  }
  return true;
}

function solve() {
  const t = +input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++], s = input[idx++];
    let lo = 1, hi = 2 * n + 5;
    if (!ok(s, n, hi)) { out.push(-1); continue; }
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (ok(s, n, m)) hi = m; else lo = m + 1;
    }
    out.push(lo);
  }
  console.log(out.join('\n'));
}

solve();
