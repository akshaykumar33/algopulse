const fs = require('fs');
const raw = fs.readFileSync(0, 'utf8').trim();
const tokens = raw.length ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const t = +tokens[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +tokens[ptr++];
    const c = BigInt(tokens[ptr++]);
    const d = +tokens[ptr++];
    const dBig = BigInt(d);
    const arr = new Array(n);
    for (let i = 0; i < n; i++) arr[i] = BigInt(tokens[ptr++]);
    arr.sort((x, y) => (y > x ? 1 : y < x ? -1 : 0));

    const pref = new Array(n + 1);
    pref[0] = 0n;
    for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + arr[i];

    if (pref[Math.min(n, d)] >= c) {
      out.push('Infinity');
      continue;
    }
    if (arr[0] * dBig < c) {
      out.push('Impossible');
      continue;
    }

    let lo = 0;
    let hi = d;
    let ans = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const len = mid + 1;
      const q = BigInt(Math.floor(d / len));
      const r = d % len;
      const sum = q * pref[Math.min(n, len)] + pref[Math.min(n, r)];
      if (sum >= c) {
        ans = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
