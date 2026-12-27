const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353;
const MODN = 998244353n;

function modPow(base, exp) {
  let res = 1n;
  let b = BigInt(base) % MODN;
  let e = BigInt(exp);
  while (e > 0n) {
    if (e & 1n) res = (res * b) % MODN;
    b = (b * b) % MODN;
    e >>= 1n;
  }
  return res;
}

function solve() {
  const T = readInt();
  const cases = new Array(T);
  let maxN = 0;
  for (let t = 0; t < T; t++) {
    const c = new Int32Array(26);
    let n = 0;
    for (let i = 0; i < 26; i++) {
      c[i] = readInt();
      n += c[i];
    }
    if (n > maxN) maxN = n;
    cases[t] = { c, n };
  }

  const fact = new BigInt64Array(maxN + 1);
  const invFact = new BigInt64Array(maxN + 1);
  fact[0] = 1n;
  for (let i = 1; i <= maxN; i++) {
    fact[i] = (fact[i - 1] * BigInt(i)) % MODN;
  }
  invFact[maxN] = modPow(fact[maxN], MODN - 2n);
  for (let i = maxN - 1; i >= 0; i--) {
    invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MODN;
  }

  for (let t = 0; t < T; t++) {
    const { c, n } = cases[t];
    const odd = (n + 1) >> 1;
    const even = n >> 1;
    const dp = new Int32Array(odd + 1);
    dp[0] = 1;
    let invProd = 1n;
    for (let i = 0; i < 26; i++) {
      const ci = c[i];
      if (ci === 0) continue;
      invProd = (invProd * invFact[ci]) % MODN;
      for (let s = odd; s >= ci; s--) {
        let v = dp[s] + dp[s - ci];
        if (v >= MOD) v -= MOD;
        dp[s] = v;
      }
    }
    const ways = BigInt(dp[odd]);
    const ans = (((ways * fact[odd]) % MODN) * ((fact[even] * invProd) % MODN)) % MODN;
    print(ans.toString());
  }
}

solve();
printAll();
