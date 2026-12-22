const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextBigInt = () => BigInt(data[ptr++]);

function sumDigitsUpTo(n) {
  let res = 0n;
  let p = 1n;
  while (p <= n) {
    const hi = n / (p * 10n);
    const cur = (n / p) % 10n;
    const lo = n % p;
    res += hi * 45n * p;
    res += ((cur * (cur - 1n)) >> 1n) * p;
    res += cur * (lo + 1n);
    p *= 10n;
  }
  return res;
}

function solve() {
  if (!data[0]) return;
  const t = Number(data[ptr++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    let k = nextBigInt();
    let d = 1n;
    let cnt = 9n;
    let start = 1n;
    while (k > cnt * d) {
      k -= cnt * d;
      d += 1n;
      cnt *= 10n;
      start *= 10n;
    }
    const full = (k - 1n) / d;
    const rem = Number((k - 1n) % d) + 1;
    const lastFull = start - 1n + full;
    let ans = sumDigitsUpTo(lastFull);
    const numStr = String(start + full);
    for (let i = 0; i < rem; i++) {
      ans += BigInt(numStr.charCodeAt(i) - 48);
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
