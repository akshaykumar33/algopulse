const fs = require('fs');

function isqrt(n) {
  let lo = 0n;
  let hi = 1n;
  while (hi * hi <= n) hi <<= 1n;
  lo = hi >> 1n;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1n;
    const sq = mid * mid;
    if (sq === n) return mid;
    if (sq < n) lo = mid + 1n;
    else hi = mid - 1n;
  }
  return hi;
}

function digSum(x) {
  let s = 0;
  while (x > 0n) {
    s += Number(x % 10n);
    x /= 10n;
  }
  return s;
}

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const n = BigInt(s);
  let best = -1n;
  for (let sd = 1; sd <= 90; sd++) {
    const sb = BigInt(sd);
    const D = sb * sb + 4n * n;
    const r = isqrt(D);
    if (r * r !== D) continue;
    const num = r - sb;
    if (num <= 0n || (num & 1n) === 1n) continue;
    const x = num >> 1n;
    if (digSum(x) === sd) {
      if (best === -1n || x < best) best = x;
    }
  }
  console.log(best.toString());
}

solve();
