'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const MAXA = 1000001;
  const spf = new Int32Array(MAXA);
  for (let i = 2; i < MAXA; i++) {
    if (spf[i] === 0) {
      for (let j = i; j < MAXA; j += i) if (spf[j] === 0) spf[j] = i;
    }
  }
  const h1 = new BigUint64Array(MAXA);
  let seed = 0x9e3779b97f4a7c15n;
  for (let i = 2; i < MAXA; i++) {
    if (spf[i] === i) {
      seed = (seed * 6364136223846793005n + 1442695040888963407n) & ((1n << 64n) - 1n);
      h1[i] = seed;
    }
  }
  const sfHash = new BigUint64Array(MAXA);
  for (let i = 2; i < MAXA; i++) {
    const p = spf[i];
    sfHash[i] = sfHash[(i / p) | 0] ^ h1[p];
  }
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const freq = new Map();
    const aHash = new BigUint64Array(n);
    let pref = 0n;
    for (let i = 0; i < n; i++) {
      const h = sfHash[nextInt()];
      aHash[i] = h;
      pref ^= h;
      freq.set(pref, (freq.get(pref) || 0) + 1);
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
      ans += freq.get(aHash[i]) || 0;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

