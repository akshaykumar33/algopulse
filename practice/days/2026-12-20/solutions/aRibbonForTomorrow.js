const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 998244353;

function mul(a, b) {
  const al = a & 0x7fff;
  const ah = a >>> 15;
  return (((ah * b) % MOD) * 32768 + al * b) % MOD;
}

function modPow(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mul(res, b);
    b = mul(b, b);
    e >>= 1;
  }
  return res;
}

function solve() {
  const T = Number(data[ptr++]);
  const ns = new Int32Array(T);
  const ss = new Array(T);
  let maxN = 1;
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    const s = data[ptr++];
    ns[t] = n;
    ss[t] = s;
    if (n > maxN) maxN = n;
  }

  const fact = new Int32Array(maxN + 1);
  const invFact = new Int32Array(maxN + 1);
  fact[0] = 1;
  for (let i = 1; i <= maxN; i++) {
    fact[i] = mul(fact[i - 1], i);
  }
  invFact[maxN] = modPow(fact[maxN], MOD - 2);
  for (let i = maxN; i >= 1; i--) {
    invFact[i - 1] = mul(invFact[i], i);
  }

  const comb = (n, k) => {
    if (k < 0 || k > n) return 0;
    return mul(fact[n], mul(invFact[k], invFact[n - k]));
  };

  const out = [];
  for (let t = 0; t < T; t++) {
    const n = ns[t];
    const s = ss[t];
    let r0 = 0;
    let r1 = 0;
    let c0 = 0;
    let c1 = 0;
    for (let i = 0; i < n; ) {
      const ch = s.charCodeAt(i);
      let j = i + 1;
      while (j < n && s.charCodeAt(j) === ch) j++;
      if (ch === 48) {
        r0++;
        c0 += j - i - 1;
      } else {
        r1++;
        c1 += j - i - 1;
      }
      i = j;
    }
    const f0 = r0 === 0 ? 1 : comb(c0 + r0 - 1, r0 - 1);
    const f1 = r1 === 0 ? 1 : comb(c1 + r1 - 1, r1 - 1);
    out.push(mul(f0, f1));
  }
  console.log(out.join('\n'));
}

solve();
