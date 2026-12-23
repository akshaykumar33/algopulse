const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextBigInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0n;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10n + BigInt(c - 48);
    idx++;
  }
  return num;
}

const MOD = 998244353n;

function rangeSum(l, r) {
  const cnt = r - l + 1n;
  return (((cnt * (l + r)) / 2n) % MOD);
}

function solve() {
  const T = Number(nextBigInt());
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextBigInt();
    const m = nextBigInt();
    const kr = n >> 1n;
    const kc = m >> 1n;
    const k = kr > kc ? kr : kc;
    let lr = n - k;
    if (lr < 1n) lr = 1n;
    let rr = k + 1n;
    if (rr > n) rr = n;
    let lc = m - k;
    if (lc < 1n) lc = 1n;
    let rc = k + 1n;
    if (rc > m) rc = m;
    const ans = (rangeSum(lr, rr) * rangeSum(lc, rc)) % MOD;
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
