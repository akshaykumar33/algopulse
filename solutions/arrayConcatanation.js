const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  const readInt = () => {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    if (ptr >= len) return 0;
    let res = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      ptr++;
    }
    return res;
  };

  while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= len) return;

  const MOD = 1000000007;
  const mul = (a, b) => {
    const ah = a >>> 15;
    const al = a & 32767;
    return (((ah * b) % MOD) * 32768 + al * b) % MOD;
  };
  const modPow = (a, e) => {
    let r = 1;
    let x = a % MOD;
    while (e > 0) {
      if (e & 1) r = mul(r, x);
      x = mul(x, x);
      e >>>= 1;
    }
    return r;
  };

  const t = readInt();
  const qs = new Int32Array(2 * t);
  let maxN = 0;
  for (let i = 0; i < t; i++) {
    const a = readInt();
    const b = readInt();
    qs[2 * i] = a;
    qs[2 * i + 1] = b;
    if (a + b > maxN) maxN = a + b;
  }

  const fact = new Int32Array(maxN + 1);
  const invFact = new Int32Array(maxN + 1);
  fact[0] = 1;
  for (let i = 1; i <= maxN; i++) fact[i] = mul(fact[i - 1], i);
  invFact[maxN] = modPow(fact[maxN], MOD - 2);
  for (let i = maxN - 1; i >= 0; i--) invFact[i] = mul(invFact[i + 1], i + 1);

  const comb = (n, k) => {
    if (k < 0 || k > n) return 0;
    return mul(fact[n], mul(invFact[k], invFact[n - k]));
  };

  const out = [];
  for (let i = 0; i < t; i++) {
    const a = qs[2 * i];
    const b = qs[2 * i + 1];
    const n = a + b;
    const c0 = n >> 1;
    const cp = (n + 2) >> 2;
    const cm = n >> 2;
    let ans = 0;
    const lim = cm < (b >> 1) ? cm : b >> 1;
    for (let x = 0; x <= lim; x++) {
      const rem = b - 2 * x;
      if (rem > c0) continue;
      const ways = mul(comb(cp, x), mul(comb(cm, x), comb(c0, rem)));
      ans += ways;
      if (ans >= MOD) ans -= MOD;
    }
    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
