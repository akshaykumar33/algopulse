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

  const MOD = 998244353;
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
  const inv2 = (MOD + 1) >> 1;
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const k = readInt();
    readInt();
    readInt();

    const invN = modPow(n, MOD - 2);
    const inv2N = mul(invN, inv2);
    const invN2 = mul(invN, invN);
    const inv2N2 = mul(invN2, inv2);

    const t00 = (1 - invN + invN2 + MOD) % MOD;
    const t01 = (invN - invN2 + MOD) % MOD;
    const t10 = inv2N2;
    const t11 = (1 - inv2N + MOD) % MOD;
    const t12 = (inv2N - inv2N2 + MOD) % MOD;
    const t21 = invN2;
    const t22 = (1 - invN2 + MOD) % MOD;

    let p0 = 1;
    let p1 = 0;
    let p2 = 0;
    for (let step = 0; step < k; step++) {
      const n0 = (mul(p0, t00) + mul(p1, t10)) % MOD;
      const n1 = (mul(p0, t01) + mul(p1, t11) + mul(p2, t21)) % MOD;
      const n2 = (mul(p1, t12) + mul(p2, t22)) % MOD;
      p0 = n0;
      p1 = n1;
      p2 = n2;
    }
    out.push(p0);
  }

  console.log(out.join('\n'));
}

solve();
