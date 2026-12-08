const fs = require('fs');
const buf = fs.readFileSync(0);
const len = buf.length;
let ptr = 0;

const nextInt = () => {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  if (ptr >= len) return null;
  let neg = false;
  if (buf[ptr] === 45) {
    neg = true;
    ptr++;
  }
  let res = 0;
  while (ptr < len && buf[ptr] > 32) {
    res = res * 10 + (buf[ptr++] - 48);
  }
  return neg ? -res : res;
};

const MOD = 998244353;

const mul = (a, b) => {
  const ah = a >>> 15;
  const al = a & 32767;
  return (((ah * b) % MOD) * 32768 + al * b) % MOD;
};

const modPow = (base, exp) => {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mul(res, b);
    b = mul(b, b);
    e >>>= 1;
  }
  return res;
};

function solve() {
  const t = nextInt();
  if (t === null) return;
  const maxN = 200000;
  const fact = new Int32Array(maxN + 1);
  fact[0] = 1;
  for (let i = 1; i <= maxN; i++) {
    fact[i] = mul(fact[i - 1], i);
  }
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    let max1 = -1;
    let cnt1 = 0;
    let cnt2 = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      if (v > max1) {
        cnt2 = v === max1 + 1 ? cnt1 : 0;
        max1 = v;
        cnt1 = 1;
      } else if (v === max1) {
        cnt1++;
      } else if (v === max1 - 1) {
        cnt2++;
      }
    }
    if (cnt1 >= 2) {
      out.push(fact[n]);
    } else if (cnt2 === 0) {
      out.push(0);
    } else {
      const ans = mul(mul(fact[n], cnt2), modPow(cnt2 + 1, MOD - 2));
      out.push(ans);
    }
  }
  console.log(out.join('\n'));
}

solve();
