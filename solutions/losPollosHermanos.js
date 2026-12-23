const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

const MOD = 1000000007;
const MAXN = 100005;
const pow2 = new Int32Array(MAXN);
pow2[0] = 1;
for (let i = 1; i < MAXN; i++) {
  let v = pow2[i - 1] * 2;
  if (v >= MOD) v -= MOD;
  pow2[i] = v;
}

function solve() {
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const ord = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = nextInt();
      ord[i] = i;
    }
    ord.sort((x, y) => a[y] - a[x]);
    const ans = new Int32Array(n);
    const M = 1000000007n;
    for (let r = 0; r < n; r++) {
      const rb = BigInt(r);
      const comb = (1n + rb + (rb * (rb - 1n)) / 2n) % M;
      let val = (comb * BigInt(pow2[n - 1 - r]) - 1n) % M;
      if (val < 0n) val += M;
      ans[ord[r]] = Number(val);
    }
    const row = new Array(n);
    for (let i = 0; i < n; i++) row[i] = ans[i];
    out.push(row.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
