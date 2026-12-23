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

const MOD = 998244353;
const MAXN = 200005;
const pow2 = new Int32Array(MAXN);
pow2[0] = 1;
for (let i = 1; i < MAXN; i++) {
  let v = pow2[i - 1] * 2;
  if (v >= MOD) v -= MOD;
  pow2[i] = v;
}

function mul(a, b) {
  return Number((BigInt(a) * BigInt(b)) % 998244353n);
}

function modPow(a, b) {
  let res = 1n;
  let base = BigInt(a);
  let e = BigInt(b);
  const M = 998244353n;
  while (e > 0n) {
    if (e & 1n) res = (res * base) % M;
    base = (base * base) % M;
    e >>= 1n;
  }
  return Number(res);
}

function solve() {
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const cnt = new Int32Array(n + 2);
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      if (v <= n + 1) cnt[v]++;
    }
    const M = 998244353n;
    let rem = n;
    let zeros = 0;
    let nzProd = 1n;
    let sumInv = 0n;
    let ans = 0n;

    for (let x = 0; x <= n + 1; x++) {
      const c = cnt[x];
      rem -= c;
      let pv = pow2[c] - 1;
      if (pv < 0) pv += MOD;
      if (pv === 0) {
        zeros++;
      } else {
        const bp = BigInt(pv);
        nzProd = (nzProd * bp) % M;
        sumInv = (sumInv + BigInt(modPow(pv, MOD - 2))) % M;
      }
      if (zeros >= 2) break;
      let ways = 0n;
      if (zeros === 0) {
        ways = (nzProd + (nzProd * sumInv) % M) % M;
      } else {
        ways = nzProd;
      }
      ans = (ans + ways * BigInt(pow2[rem])) % M;
    }
    ans = (ans - 1n + M) % M;
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
